import { type Media } from "@liexp/io/lib/http/Media/Media.js";
import { type Link } from "@liexp/io/lib/http/index.js";
import get from "lodash/get.js";
import type * as React from "react";
import {
  AutocompleteInput,
  ReferenceInput,
  useRecordContext,
  type ReferenceInputProps,
  Button,
  useRedirect,
} from "react-admin";
import { useTheme } from "../../../theme/index.js";
import { Box, Stack, Typography, useMuiMediaQuery } from "../../mui/index.js";

export const matchLinkSuggestions = (
  filterValue: string,
  choice: Media,
): boolean => {
  return (choice?.label ?? choice?.description ?? "No description")
    ?.toLowerCase()
    .includes(filterValue.toLowerCase());
};

export const LinkAutocompleteOptionText: React.FC = () => {
  const record = useRecordContext<Link.Link>();
  const theme = useTheme();
  const isMobile = useMuiMediaQuery(theme.breakpoints.down("sm"));

  const imageSize = isMobile ? 60 : 100;

  return record?.id ? (
    <div style={{ display: "flex", gap: 10 }}>
      <img
        src={record.image?.thumbnail}
        style={{
          marginRight: 10,
          width: imageSize,
          height: imageSize,
          objectFit: "cover",
        }}
      />
      <Typography>{record.title}</Typography>
    </div>
  ) : (
    <span>No link</span>
  );
};

const ReferenceLinkInput: React.FC<
  Omit<ReferenceInputProps, "children"> & {
    source: string;
    fullWidth?: boolean;
  }
> = ({ ...props }) => {
  const redirect = useRedirect();
  const record = useRecordContext();
  const value = get(record, props.source);

  return (
    <Stack direction={"row"} spacing={2} alignItems={"center"}>
      <ReferenceInput {...props} reference="links">
        <AutocompleteInput
          size="small"
          fullWidth
          source="id"
          optionText={<LinkAutocompleteOptionText />}
          matchSuggestion={matchLinkSuggestions}
          inputText={(r) => r.title}
          filterToQuery={(q) => ({ q })}
        />
      </ReferenceInput>
      <Box>
        <Button
          label="Open URL"
          variant="contained"
          disabled={value?.length < 5}
          style={{ minWidth: 100 }}
          onClick={() => {
            redirect("edit", "links", value);
          }}
        />
      </Box>
    </Stack>
  );
};

export default ReferenceLinkInput;
