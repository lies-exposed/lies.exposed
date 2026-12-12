import type * as React from "react";
import { TextInput } from "react-admin";
import { Stack } from "../../../mui/index.js";
import ReferenceArrayActorInput from "../../actors/ReferenceArrayActorInput.js";
import ReferenceGroupInput from "../../groups/ReferenceGroupInput.js";
import ReferenceLinkInput from "../../links/ReferenceLinkInput.js";

export const ScientificStudyEventEditTab: React.FC = () => {
  return (
    <Stack width="100%" data-testid="scientific-study-edit-tab">
      <TextInput source="payload.title" fullWidth />
      <ReferenceLinkInput source="payload.url" />
      <ReferenceGroupInput source="payload.publisher" />
      <ReferenceArrayActorInput source="payload.authors" />
    </Stack>
  );
};
