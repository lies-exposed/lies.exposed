import {
  IframeVideoType,
  MP4Type,
} from "@liexp/io/lib/http/Media/MediaType.js";
import type * as React from "react";
import { TextInput } from "react-admin";
import { Box, Stack } from "../../../mui/index.js";
import ReferenceArrayActorInput from "../../actors/ReferenceArrayActorInput.js";
import ReferenceAreaInput from "../../areas/input/ReferenceAreaInput.js";
import ReferenceArrayGroupInput from "../../groups/ReferenceArrayGroupInput.js";
import ReferenceLinkInput from "../../links/ReferenceLinkInput.js";
import ReferenceMediaInput from "../../media/input/ReferenceMediaInput.js";

export const DocumentaryEditFormTab: React.FC = () => (
  <Box data-testid="documentary-edit-tab">
    <TextInput fullWidth source="payload.title" />
    <ReferenceAreaInput source="payload.location" />
    <ReferenceLinkInput source="payload.website" fullWidth />
    <ReferenceMediaInput
      allowedTypes={[MP4Type.literals[0], IframeVideoType.literals[0]]}
      source="payload.media"
    />

    <Stack direction={"column"} spacing={2}>
      {/** Authors */}
      <ReferenceArrayActorInput
        source="payload.authors.actors"
        defaultValue={[]}
      />
      <ReferenceArrayGroupInput
        source="payload.authors.groups"
        defaultValue={[]}
      />

      {/** Subjects */}
      <ReferenceArrayActorInput
        source="payload.subjects.actors"
        defaultValue={[]}
      />
      <ReferenceArrayGroupInput
        source="payload.subjects.groups"
        defaultValue={[]}
      />
    </Stack>
  </Box>
);
