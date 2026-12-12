import { EventSuggestionStatus } from "@liexp/io/lib/http/EventSuggestion.js";
import type * as React from "react";
import { SelectInput, type SelectInputProps } from "react-admin";

export const EventSuggestionStatusInput: React.FC<SelectInputProps> = (
  props,
) => {
  return (
    <SelectInput
      label="Suggestion status"
      source="status"
      {...props}
      choices={EventSuggestionStatus.members.map((t) => ({
        id: t.literals[0],
        name: t.literals[0],
      }))}
    />
  );
};
