import { Schema, SchemaAST } from "effect";
import { isSome } from "effect/Option";
import { z } from "zod/v3";

type AnySchema =
  | SchemaAST.AST
  | SchemaAST.OptionalType
  | readonly SchemaAST.Type[]
  | SchemaAST.Type;

/** Internal type for PropertySignatureDeclaration AST nodes */
interface PropertySignatureDeclaration {
  type: SchemaAST.AST;
  isOptional: boolean;
}

/**
 * Converts a Schema.Struct to an object where each property is the corresponding Zod schema.
 *
 * The Zod schemas validate the *encoded* side and never decode, so they are
 * typed as `Encoded`: a field like `OptionFromNullishOr(String)` yields
 * `string | null | undefined`, not an `Option`. Decode with the original Effect
 * schema to get the `Type` side (`defineMcpTool` does it for MCP tools).
 */
export const effectToZodStruct = <A extends Schema.Struct.Fields>(
  schema: Schema.Struct<A>,
): {
  [K in keyof A]: z.ZodType<Schema.Schema.Encoded<A[K]>>;
} => {
  const ast = schema.ast;
  if (!("_tag" in ast)) {
    throw new Error("Invalid schema AST");
  }

  // For struct types the AST will have the fields directly on the type
  const fields = schema.fields;
  if (!fields || typeof fields !== "object") {
    throw new Error("Expected a Struct schema with fields");
  }

  const result: Record<string, z.ZodType> = {};
  for (const [key, value] of Object.entries(fields)) {
    result[key] = effectToZod(value);
  }

  return result as { [K in keyof A]: z.ZodType<Schema.Schema.Encoded<A[K]>> };
};

/**
 * Extracts title annotation from Effect schema AST
 */
const getTitleAnnotation = (ast: SchemaAST.AST): string | undefined => {
  try {
    const titleAnnotation = SchemaAST.getTitleAnnotation(ast);
    return isSome(titleAnnotation) ? titleAnnotation.value : undefined;
  } catch {
    return undefined;
  }
};

/**
 * Extracts description annotation from Effect schema AST
 */
const getDescriptionAnnotation = (ast: SchemaAST.AST): string | undefined => {
  try {
    const descriptionAnnotation = SchemaAST.getDescriptionAnnotation(ast);
    return isSome(descriptionAnnotation)
      ? descriptionAnnotation.value
      : undefined;
  } catch {
    return undefined;
  }
};

/**
 * Applies title and description annotations to a Zod schema
 */
const applyAnnotations = (
  zodSchema: z.ZodType,
  ast: SchemaAST.AST,
): z.ZodType => {
  const title = getTitleAnnotation(ast);
  const description = getDescriptionAnnotation(ast);

  // Check if we have custom annotations (not just default ones)
  const hasCustomTitle =
    title && !["string", "number", "boolean"].includes(title);
  const hasCustomDescription =
    description &&
    description !== "a string" &&
    description !== "a number" &&
    description !== "a boolean";

  if (hasCustomTitle || hasCustomDescription) {
    // Use custom description if available, otherwise use custom title
    const descriptionText = hasCustomDescription
      ? description
      : hasCustomTitle
        ? title
        : "";

    if (descriptionText) {
      return zodSchema.describe(descriptionText);
    }
  }

  return zodSchema;
};

export const effectToZod = <A, I = A>(
  schema: Schema.Schema<A, I>,
): z.ZodType<I> => {
  // Get the AST from schema._ast
  const ast = schema.ast;

  const convert = (ast: AnySchema): z.ZodType => {
    // Handle PropertySignatureDeclaration produced by Schema.optional()
    // This AST node has _tag but it's not part of the standard AST union
    if (
      "_tag" in ast &&
      (ast as { _tag: string })._tag === "PropertySignatureDeclaration"
    ) {
      const psd = ast as unknown as PropertySignatureDeclaration;
      const inner = convert(psd.type);
      return psd.isOptional ? inner.optional() : inner;
    }

    if ("_tag" in ast) {
      const baseSchema = (() => {
        switch (ast._tag) {
          // Base types
          case "StringKeyword":
            return z.string();
          case "NumberKeyword":
            return z.number();
          case "BooleanKeyword":
            return z.boolean();
          case "UndefinedKeyword":
            return z.undefined();
          case "VoidKeyword":
            return z.void();
          case "NeverKeyword":
            return z.never();
          case "UnknownKeyword":
            return z.unknown();
          case "AnyKeyword":
            return z.any();
          case "SymbolKeyword":
            return z.symbol();
          case "ObjectKeyword":
            return z.object({});
          case "Literal": {
            return z.literal(ast.literal);
          }
          case "TypeLiteral": {
            // console.log(ast.indexSignatures, ast.propertySignatures);
            const props = ast.propertySignatures.reduce((acc, p) => {
              const zodSchema = convert(p);
              return {
                ...acc,
                [p.name]: p.isOptional ? zodSchema.nullable() : zodSchema,
              };
            }, {});
            return z.object(props);
          }
          // Composite types
          case "TupleType": {
            // handle Schema.Array (tuple with 0 elements, 1 rest)
            if (ast.elements.length === 0) {
              if (ast.rest.length === 1) {
                return z.array(convert(ast.rest[0]));
              }
            }

            // handle Tuple
            const elements = ast.elements.map((type) =>
              convert(type as AnySchema),
            );
            const rest = ast.rest ? convert(ast.rest) : [];
            const arrayRest = Array.isArray(rest) ? rest : [];

            return z.tuple([...elements, ...arrayRest] as [
              z.ZodTypeAny,
              ...z.ZodTypeAny[],
            ]);
          }
          case "Union":
            if (ast.types.length < 2) {
              throw new Error("Union type must have at least 2 types");
            }
            return z.union([
              convert(ast.types[0]),
              convert(ast.types[1]),
              ...ast.types.slice(2).map(convert),
            ]);
          case "Refinement": {
            const baseSchema = convert(ast.from);
            return baseSchema.refine(
              (val: unknown) => {
                const result = ast.filter(val, { errors: "first" }, ast);

                if (isSome(result)) {
                  // Parse issue detected
                  return false;
                }
                return true;
              },
              {
                message: "Refinement check failed",
              },
            );
          }
          case "Transformation": {
            // The Zod struct describes the *encoded* side of a transformation:
            // MCP input is JSON, so it is validated against `from` and passed
            // through untouched. Decoding to the Effect Type happens once, in
            // the tool handler (`Schema.decodeUnknownSync`), against the
            // original schema — which is also what rejects values that merely
            // look valid at the JSON level (e.g. "abc" for a page index).
            // Composing `convert(ast.to).transform(v)` was wrong twice over:
            // it validated the already-decoded side (so JSON-encoded strings
            // were rejected) and `.transform` returned the ZodType instance
            // rather than a value, so handlers received an unparsed schema
            // object for every transformed field.
            return convert(ast.from);
          }
          case "Declaration": {
            // Declaration schemas represent custom/recursive schemas with typeParameters
            // For most cases, we convert the first type parameter if available
            if (ast.typeParameters.length > 0) {
              return convert(ast.typeParameters[0]);
            }
            // Fallback to unknown if no type parameters
            return z.unknown();
          }
          case "Suspend": {
            // Suspend schemas are for lazy/recursive schemas
            // Use z.lazy to handle the recursion properly
            return z.lazy(() => convert(ast.f()));
          }
          //   case "IntersectionType":
          //     if (ast.types.length < 2) {
          //       throw new Error("Intersection type must have at least 2 types")
          //     }
          //     return z.intersection(convert(ast.types[0]), convert(ast.types[1]))
          //   case "ObjectType":
          //     return z.object(
          //       Object.fromEntries(
          //         Object.entries(ast.properties).map(([key, value]) => [
          //           key,
          //           convert(value)
          //         ])
          //       )
          //     )
          default: {
            throw new Error(
              `Unsupported schema type: ${(ast as { _tag: string })._tag}`,
            );
          }
        }
      })();

      // Apply annotations to the base schema
      return applyAnnotations(baseSchema, ast);
    } else {
      // handle optional type
      if ("isOptional" in ast) {
        if (ast.isOptional) {
          return convert(ast.type).nullable();
        }
        return convert(ast.type);
      } else if (Array.isArray(ast)) {
        const schemas = ast.map((type) => convert(type));
        if (schemas.length < 2) return schemas[0];
        return z.union([schemas[0], schemas[1], ...schemas.slice(2)]);
      } else if ("type" in ast) {
        return convert(ast.type);
      }

      throw new Error(`Unsupported schema type: ${JSON.stringify(ast)}`);
    }
  };

  return convert(ast);
};

export const effectToZodObject = <T extends Schema.Struct.Fields>(
  schema: T,
): z.ZodObject<{ [K in keyof T]: z.ZodType<Schema.Schema.Encoded<T[K]>> }> => {
  return z.object(effectToZodStruct(Schema.Struct(schema)));
};
