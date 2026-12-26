import { type Endpoints } from "@liexp/shared/lib/endpoints/api/index.js";
import { type QueryProviderCustomQueries } from "@liexp/shared/lib/providers/EndpointQueriesProvider/overrides.js";
import {
  type QueryObserverSuccessResult,
  type UseQueryResult,
} from "@tanstack/react-query";
import { type IOError } from "@ts-endpoint/core";
import { type EndpointsQueryProvider } from "@ts-endpoint/tanstack-query";
import { type ParseError } from "effect/ParseResult";
import * as React from "react";
import { useEndpointQueries } from "../hooks/useEndpointQueriesProvider.js";
import { ResettableErrorBox } from "./Common/ErrorBox.js";
import { FullSizeLoader } from "./Common/FullSizeLoader.js";
import { Loader } from "./Common/Loader.js";

type QueriesRecord = Record<
  string,
  UseQueryResult<unknown, IOError | ParseError>
>;
type QueriesProp =
  | QueriesRecord
  | ((
      qq: EndpointsQueryProvider<Endpoints, QueryProviderCustomQueries>,
    ) => QueriesRecord);

type RenderFnData<Q extends QueriesProp> = Q extends QueriesRecord
  ? {
      [K in keyof Q]: Q[K] extends UseQueryResult<infer A, IOError | ParseError>
        ? NonNullable<QueryObserverSuccessResult<A, IOError>["data"]>
        : never;
    }
  : Q extends (...args: never[]) => QueriesRecord
    ? {
        [K in keyof ReturnType<Q>]: ReturnType<Q>[K] extends UseQueryResult<
          infer A,
          IOError | ParseError
        >
          ? NonNullable<
              QueryObserverSuccessResult<A, IOError | ParseError>["data"]
            >
          : never;
      }
    : never;

type RenderFn<Q extends QueriesProp> = (
  data: RenderFnData<Q>,
) => React.ReactElement;

interface QueriesRendererProps<Q extends QueriesProp> {
  /**
   * Loading indicator: "fullsize" / "default" preset, or a custom node
   * (phase 3: DetailPageSkeleton). Additive — existing string values kept.
   */
  loader?: "fullsize" | "default" | React.ReactElement;
  queries: Q;
  debug?: boolean;
  render: RenderFn<Q>;
}

const QueriesRenderer = <Q extends QueriesProp>({
  queries,
  loader = "default",
  ...props
}: QueriesRendererProps<Q>): React.ReactNode => {
  const initialErrors: Record<string, IOError | ParseError> = {};

  interface QueryAcc {
    isLoading: boolean;
    isError: boolean;
    errors: Record<string, IOError | ParseError>;
    data: RenderFnData<Q>;
  }
  const endpointsQueryProvider = useEndpointQueries();
  const queriesObject =
    typeof queries === "function" ? queries(endpointsQueryProvider) : queries;

  const {
    isLoading,
    isError,
    data,
    errors: errorsMap,
  } = Object.entries(queriesObject).reduce<QueryAcc>(
    (acc, [key, value]) => {
      // if (!value.isSuccess) {
      //   // eslint-disable-next-line no-console
      // console.log(`query ${key}`, value);
      // }

      return {
        isLoading: !acc.isLoading ? value.isLoading : acc.isLoading,
        isError: !acc.isError ? value.isError : acc.isError,
        data: value.data
          ? {
              ...acc.data,
              [key]: value.data,
            }
          : acc.data,
        errors: value.error
          ? {
              ...acc.errors,
              [key]: value.error,
            }
          : acc.errors,
      };
    },
    {
      isLoading: false,
      isError: false,
      errors: initialErrors,
      data: {} as RenderFnData<Q>,
    },
  );

  // console.log("query render", { isLoading, data });

  if (isLoading) {
    if (typeof loader === "string") {
      if (loader === "default") {
        return <Loader key="loader" />;
      }
      return <FullSizeLoader key="full-size-loader" />;
    }
    return <React.Fragment key="custom-loader">{loader}</React.Fragment>;
  }

  if (props.debug) {
    // eslint-disable-next-line no-console
    console.log("data", data);
    if (errorsMap && Object.keys(errorsMap).length > 0) {
      const errors = Object.values(errorsMap);
      // eslint-disable-next-line no-console
      errors.forEach((error) => console.error(error));
    }
    return <div />;
  }

  if (isError) {
    const errors = Object.values(errorsMap);
    // eslint-disable-next-line no-console
    errors.forEach((error) => console.error(error));
    return (
      <div>
        {errors.map((err, i) => (
          // Phase 5 design spec §5/§7: resettable error with retry —
          // "Reset error" refetches the failed queries.
          <ResettableErrorBox
            error={err}
            key={i}
            resetErrorBoundary={() => {
              Object.values(queriesObject).forEach((q) => q.refetch());
            }}
          />
        ))}
      </div>
    );
  }

  return props.render(data);
};

export default QueriesRenderer;
