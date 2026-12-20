import { fp } from "@liexp/core/lib/fp/index.js";
import { UUID, uuid } from "@liexp/io/lib/http/Common/UUID.js";
import { type MediaType } from "@liexp/io/lib/http/Media/MediaType.js";
import { generateRandomColor } from "@liexp/shared/lib/utils/colors.js";
import { throwTE } from "@liexp/shared/lib/utils/fp.utils.js";
import { uploadImages } from "@liexp/ui/lib/client/admin/MediaAPI.js";
import BlockNoteInput from "@liexp/ui/lib/components/admin/BlockNoteInput.js";
import { ColorInput } from "@liexp/ui/lib/components/admin/common/inputs/ColorInput.js";
import { TextWithSlugInput } from "@liexp/ui/lib/components/admin/common/inputs/TextWithSlugInput.js";
import { ReferenceMediaInputWithUpload } from "@liexp/ui/lib/components/admin/media/input/ReferenceMediaInputWithUpload.js";
import { ReferenceArrayNationInput } from "@liexp/ui/lib/components/admin/nations/ReferenceArrayNationInput.js";
import {
  Create,
  DateInput,
  FormDataConsumer,
  SelectInput,
  SimpleForm,
  TextInput,
  type CreateProps,
  type RaRecord,
} from "@liexp/ui/lib/components/admin/react-admin.js";
import { Grid } from "@liexp/ui/lib/components/mui/index.js";
import { useDataProvider } from "@liexp/ui/lib/hooks/useDataProvider.js";
import { type APIRESTClient } from "@ts-endpoint/react-admin";
import { Schema } from "effect";
import { toError } from "fp-ts/lib/Either";
import type * as TE from "fp-ts/lib/TaskEither.js";
import { pipe } from "fp-ts/lib/function";
import type * as React from "react";
import { transformActorRelation } from "../AdminActorRelation";

/**
 * Avatar fields hold either an existing media id, an uploaded file, or nothing.
 * Normalising to a discriminated union keeps the create/edit transforms from
 * inventing a media record when the form never received an avatar (HOM-1933).
 */
export type ResolvedActorAvatar =
  | { _tag: "Id"; id: string }
  | { _tag: "Upload"; type: MediaType; location: File };

export const resolveAvatar = (
  avatar: unknown,
  upload: unknown,
): ResolvedActorAvatar | undefined => {
  const toFile = (value: unknown): File | undefined =>
    typeof value === "object" &&
    value !== null &&
    "rawFile" in value &&
    value.rawFile instanceof File
      ? value.rawFile
      : undefined;

  // A newly chosen upload takes precedence over a selected media id.
  const file = toFile(upload) ?? toFile(avatar);
  if (file) {
    return { _tag: "Upload", type: file.type as MediaType, location: file };
  }

  // A ReferenceInput holds the selected media id; an API record may wrap it.
  const id =
    typeof avatar === "object" && avatar !== null && "id" in avatar
      ? (avatar as { id: unknown }).id
      : avatar;

  if (Schema.is(UUID)(id)) {
    return { _tag: "Id", id: id as string };
  }

  return undefined;
};

/**
 * Turn a resolved avatar into the media id the actor payload expects, uploading
 * the file and creating the media record only when an upload was chosen.
 */
export const avatarToMediaId =
  (dataProvider: APIRESTClient, actorId: string, fullName: unknown) =>
  (
    avatar: ResolvedActorAvatar | undefined,
  ): TE.TaskEither<Error, string | undefined> => {
    if (avatar === undefined) {
      return fp.TE.right(undefined);
    }

    if (avatar._tag === "Id") {
      return fp.TE.right(avatar.id);
    }

    return pipe(
      uploadImages(dataProvider)("actors", actorId, [
        { file: avatar.location, type: avatar.type },
      ]),
      fp.TE.chain(([uploaded]) =>
        pipe(
          fp.TE.tryCatch(
            () =>
              dataProvider.create("media", {
                data: {
                  type: uploaded.type,
                  location: uploaded.location,
                  label: fullName,
                  description: fullName,
                  events: [],
                  links: [],
                  keywords: [],
                  areas: [],
                },
              }),
            toError,
          ),
          fp.TE.map((r) => (r.data as { id: string }).id),
        ),
      ),
    );
  };

export const transformActor =
  (dataProvider: APIRESTClient) =>
  async (
    id: string,
    {
      newMemberIn = [],
      newRelationsAsSource = [],
      newAvatarUpload,
      ...data
    }: RaRecord<UUID>,
  ): Promise<RaRecord> => {
    if (data._from === "wikipedia") {
      return data;
    }

    const resolvedAvatar = resolveAvatar(data.avatar, newAvatarUpload);

    return pipe(
      fp.TE.Do,
      fp.TE.bind("avatar", () =>
        avatarToMediaId(dataProvider, id, data.fullName)(resolvedAvatar),
      ),
      fp.TE.chainFirst(() =>
        pipe(
          newRelationsAsSource.map((r: RaRecord) =>
            fp.TE.tryCatch(() => {
              return dataProvider.create("actor-relations", {
                data: transformActorRelation({
                  ...r,
                  actor: { id },
                  relatedActor: { id: r.relatedActor as string },
                }),
              });
            }, toError),
          ),
          fp.TE.sequenceArray,
        ),
      ),
      fp.TE.map(({ avatar }) => ({
        ...data,
        body: data.body,
        excerpt: data.excerpt,
        id,
        avatar,
        memberIn: (data.memberIn ?? []).concat(
          newMemberIn.map((m: Record<string, unknown>) => ({
            ...m,
            endDate: m.endDate !== "" ? m.endDate : undefined,
          })),
        ),
      })),
      throwTE,
    );
  };

const ActorCreate: React.FC<CreateProps> = (props) => {
  const dataProvider = useDataProvider();
  return (
    <Create
      {...props}
      resource="actors"
      title="Create an Actor"
      transform={(a) => transformActor(dataProvider)(uuid(), a)}
      data-testid="create-actor-form"
    >
      <SimpleForm>
        <SelectInput
          source="_from"
          choices={["wikipedia", "plain"].map((id) => ({ id, name: id }))}
          defaultValue="plain"
        />
        <FormDataConsumer>
          {({ formData }) => {
            if (formData._from === "wikipedia") {
              return <TextInput source="search" />;
            }

            return (
              <Grid container spacing={2}>
                <Grid
                  size={{ sm: 12, md: 6 }}
                  style={{ display: "flex", flexDirection: "column" }}
                >
                  <ColorInput
                    source="color"
                    defaultValue={generateRandomColor()}
                  />
                  <TextWithSlugInput source="fullName" slugSource="username" />
                  <DateInput source="bornOn" />
                  <DateInput source="diedOn" />
                  <ReferenceArrayNationInput
                    source="nationalities"
                    defaultValue={[]}
                  />
                </Grid>
                <Grid size={{ sm: 12, md: 6 }}>
                  <ReferenceMediaInputWithUpload
                    source="avatar"
                    uploadLabel="Upload avatar"
                    showPreview={false}
                    fullWidth
                  />
                </Grid>
                <Grid size={{ md: 12 }}>
                  <BlockNoteInput source="excerpt" onlyText={true} />
                  <BlockNoteInput source="body" />
                </Grid>
              </Grid>
            );
          }}
        </FormDataConsumer>
      </SimpleForm>
    </Create>
  );
};

export default ActorCreate;
