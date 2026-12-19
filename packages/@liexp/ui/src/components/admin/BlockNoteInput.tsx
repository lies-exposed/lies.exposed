import { type UUID } from "@liexp/io/lib/http/Common/UUID.js";
import { type ResourcesNames } from "@liexp/io/lib/http/index.js";
import { toInitialValue } from "@liexp/shared/lib/providers/blocknote/utils.js";
import get from "lodash/get.js";
import * as React from "react";
import {
  Labeled,
  useInput,
  useRecordContext,
  useResourceContext,
  type InputProps,
} from "react-admin";
import { ErrorBoundary } from "react-error-boundary";
import { reportBoundaryError } from "../../utils/error.utils.js";
import { BNEditor, type BNEditorProps } from "../Common/BlockNote/index.js";
import { ResettableErrorBox } from "../Common/ErrorBox.js";
import JSONInput from "../Common/JSON/JSONInput.js";
import { FormControlLabel, Paper, Stack, Switch } from "../mui/index.js";

export interface RaBlockNoteInputProps extends Omit<BNEditorProps, "content"> {
  className?: string;
  label?: string;
  source: string;
  style?: React.CSSProperties;
  variant?: "plain" | "extended";
}

// An empty field (`null` from the API, or a cleared `[]`) must still show an
// editor, otherwise the content can never be written. `BNEditor` treats an empty
// array as "no initial content". Other invalid values stay hidden, so that they
// are not overwritten by accident.
const formatValue = (value: unknown): unknown => {
  const isEmpty =
    value === null ||
    value === undefined ||
    value === "" ||
    (Array.isArray(value) && value.length === 0);

  return isEmpty ? [] : toInitialValue(value);
};

const RaBlockNoteInput: React.FC<RaBlockNoteInputProps> = ({
  label = "Content",
  source,
  style,
  onChange: _onChange,
  className,
  variant: _variant,
  readOnly,
}) => {
  const record = useRecordContext();
  const defaultValue = get(record, source) ?? [];

  const {
    field: { value, onChange },
  } = useInput({
    source,
    format: formatValue,
    defaultValue,
  });

  const [showJSONEditor, setShowJSONEditor] = React.useState(false);

  const handleClear = (): void => {
    onChange([]);
    setShowJSONEditor(false);
  };

  // Guard: only render the editor when the field value is a valid document
  // (an empty value counts as valid). Rendering with invalid content leads to a
  // TypeError during render. A record is not required, so the create form (no
  // record yet) still shows the editor.
  // See: https://github.com/TypeCellOS/BlockNote/issues/1021
  if (!value || !Array.isArray(value)) {
    return null;
  }

  return (
    <Labeled
      className={className}
      label={label}
      source={source}
      fullWidth
      component="div"
    >
      <Stack spacing={2}>
        <Stack direction="row" spacing={2}>
          <FormControlLabel
            style={{ marginBottom: 10, marginTop: 10 }}
            control={
              <Switch
                size="small"
                checked={!showJSONEditor}
                onChange={(ev, c) => {
                  setShowJSONEditor(!c);
                }}
              />
            }
            label={!showJSONEditor ? "RichEditor" : "JSON"}
          />
        </Stack>

        <ErrorBoundary
          onError={reportBoundaryError}
          fallbackRender={(props) => (
            <ResettableErrorBox {...props} style={{ maxWidth: 800 }} />
          )}
        >
          <Paper
            elevation={5}
            style={{
              overflow: "visible",
              padding: 16,
              ...style,
            }}
          >
            {!showJSONEditor ? (
              <BNEditor
                key={record?.id ?? source}
                content={value}
                readOnly={!!readOnly}
                onChange={onChange}
              />
            ) : (
              <JSONInput
                source={source}
                onClear={() => {
                  handleClear();
                }}
              />
            )}
          </Paper>
        </ErrorBoundary>
      </Stack>
    </Labeled>
  );
};

const BlockNoteInput: React.FC<
  InputProps & {
    className?: string;
    onlyText?: boolean;
    readOnly?: boolean;
  }
> = ({ onlyText = false, readOnly = false, ...props }) => {
  const resource = useResourceContext<{ resource: ResourcesNames }>() as
    ResourcesNames | undefined;
  const record = useRecordContext<{ id: UUID }>();

  return (
    <RaBlockNoteInput
      {...props}
      label={typeof props.label === "string" ? props.label : props.source}
      variant={onlyText ? "plain" : "extended"}
      readOnly={readOnly}
      resource={resource}
      resourceId={record?.id}
    />
  );
};

export default BlockNoteInput;
