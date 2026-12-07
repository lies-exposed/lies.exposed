import { ThumbnailsExtraError } from "@liexp/io/lib/http/Media/MediaExtra.js";
import { Schema } from "effect";
import * as React from "react";
import {
  useRecordContext,
  useNotify,
  useRefresh,
  type FieldProps,
  Button,
  NumberInput,
} from "react-admin";
import { useDataProvider } from "../../../../hooks/useDataProvider.js";
import {
  Box,
  Dialog,
  DialogActions,
  DialogContent,
  DialogTitle,
  Stack,
  Typography,
} from "../../../mui/index.js";

const DEFAULT_ASPECT_RATIO = 9 / 16;

const ThumbnailTile: React.FC<{
  src: string;
  selected: boolean;
  aspectRatio: number;
  onSelect: () => void;
}> = ({ src, selected, aspectRatio, onSelect }) => {
  const [failed, setFailed] = React.useState(false);

  return (
    <Box
      role="button"
      tabIndex={0}
      aria-pressed={selected}
      onClick={onSelect}
      onKeyDown={(event) => {
        if (event.key === "Enter" || event.key === " ") {
          event.preventDefault();
          onSelect();
        }
      }}
      sx={{
        cursor: "pointer",
        border: selected ? "3px solid" : "2px solid",
        borderColor: selected ? "primary.main" : "grey.300",
        borderRadius: 1,
        overflow: "hidden",
        transition:
          "border-color 0.2s ease-in-out, box-shadow 0.2s ease-in-out",
        "&:hover": {
          borderColor: "primary.light",
          boxShadow: 2,
        },
        bgcolor: selected ? "action.selected" : "transparent",
      }}
    >
      <Box
        sx={{
          position: "relative",
          paddingTop: `${aspectRatio * 100}%`,
          width: "100%",
        }}
      >
        {failed ? (
          <Box
            sx={{
              position: "absolute",
              top: 0,
              left: 0,
              width: "100%",
              height: "100%",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              bgcolor: "grey.100",
              color: "text.secondary",
            }}
          >
            <Typography variant="caption">Unavailable</Typography>
          </Box>
        ) : (
          <img
            src={src}
            alt="Thumbnail option"
            loading="lazy"
            onError={() => setFailed(true)}
            style={{
              position: "absolute",
              top: 0,
              left: 0,
              width: "100%",
              height: "100%",
              objectFit: "cover",
              display: "block",
            }}
          />
        )}
      </Box>
    </Box>
  );
};

export const GenerateThumbnailButton: React.FC<FieldProps> = (props) => {
  const record = useRecordContext(props);
  const refresh = useRefresh();
  const notify = useNotify();
  const apiProvider = useDataProvider();
  const [open, setOpen] = React.useState(false);
  const [generating, setGenerating] = React.useState(false);
  const [selected, setSelected] = React.useState<string | undefined>(undefined);

  const handleThumbnailUpdate = React.useCallback(
    (thumbnail: string) => {
      if (record?.id) {
        const { thumbnails: _thumbnails, ...extra } = record?.extra ?? {};
        const data = {
          ...record,
          thumbnail,
          extra: {
            duration: undefined,
            ...extra,
            thumbnails: [],
          },
          overrideExtra: true,
        };
        void apiProvider
          .update(`media`, {
            id: record.id,
            data,
            previousData: record,
          })
          .then(() => {
            notify("Thumbnail updated", { type: "success" });
            refresh();
          })
          .catch((e: Error) => {
            notify(`Thumbnail update failed: ${e.message}`, { type: "error" });
          });
      }
    },
    [record?.id, record?.thumbnail, record?.extra],
  );

  const handleThumbnailsGenerate = React.useCallback(() => {
    if (record?.id) {
      setGenerating(true);
      void apiProvider
        .post(`media/${record.id}/thumbnails`)
        .then(() => {
          notify(
            "Thumbnail generation queued. Refresh in a few seconds to see the result.",
            { type: "info" },
          );
          refresh();
        })
        .catch((e: Error) => {
          notify(`Thumbnail generation failed: ${e.message}`, {
            type: "error",
          });
        })
        .finally(() => {
          setGenerating(false);
        });
    }
  }, [record?.id]);

  const thumbnails = React.useMemo<string[]>(() => {
    const value = record?.extra?.thumbnails;
    if (
      Array.isArray(value) &&
      !Schema.is(ThumbnailsExtraError)(value) &&
      value.every((item) => typeof item === "string")
    ) {
      return value;
    }
    return [];
  }, [record?.extra]);

  const aspectRatio = React.useMemo(() => {
    const { thumbnailHeight, thumbnailWidth } = record?.extra ?? {};
    if (thumbnailHeight && thumbnailWidth) {
      return thumbnailHeight / thumbnailWidth;
    }
    return DEFAULT_ASPECT_RATIO;
  }, [record?.extra?.thumbnailWidth, record?.extra?.thumbnailHeight]);

  const thumbnailsError = Schema.is(ThumbnailsExtraError)(
    record?.extra?.thumbnails,
  )
    ? record?.extra?.thumbnails.error
    : undefined;

  const openPicker = React.useCallback(() => {
    setSelected(record?.thumbnail ?? thumbnails[0]);
    setOpen(true);
  }, [record?.thumbnail, thumbnails]);

  const closePicker = React.useCallback(() => setOpen(false), []);

  const confirmSelection = React.useCallback(() => {
    if (selected) {
      handleThumbnailUpdate(selected);
    }
    setOpen(false);
  }, [selected, handleThumbnailUpdate]);

  const thumbnailExtra = React.useMemo(() => {
    if (record?.extra) {
      return (
        <Stack>
          <Stack direction="row" spacing={2}>
            <Box>
              <NumberInput
                source="extra.thumbnailWidth"
                label="Thumb Width"
                size="small"
              />
            </Box>
            <Box>
              <NumberInput
                source="extra.thumbnailHeight"
                label="Thumb Height"
                size="small"
              />
            </Box>
          </Stack>

          {thumbnails.length > 0 ? (
            <Button
              onClick={openPicker}
              label={`Pick a thumbnail (${thumbnails.length})`}
              variant="outlined"
            />
          ) : null}
        </Stack>
      );
    }

    return null;
  }, [record?.extra, thumbnails, openPicker]);

  return (
    <Stack direction="column" spacing={2}>
      {thumbnailExtra}
      {thumbnailsError ? (
        <Typography color="error" variant="body2">
          Last generation failed: {thumbnailsError}
        </Typography>
      ) : null}
      <Button
        onClick={handleThumbnailsGenerate}
        label={generating ? "Queueing..." : "Generate Thumbnail"}
        variant="contained"
        disabled={generating}
      />
      <Dialog open={open} onClose={closePicker} fullWidth maxWidth="md">
        <DialogTitle>Pick the thumbnail</DialogTitle>
        <DialogContent
          dividers
          sx={{ maxHeight: "60vh", overflowY: "auto", p: 2 }}
        >
          <Box
            sx={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fill, minmax(160px, 1fr))",
              gap: 2,
            }}
          >
            {thumbnails.map((thumbnail) => (
              <ThumbnailTile
                key={thumbnail}
                src={thumbnail}
                selected={selected === thumbnail}
                aspectRatio={aspectRatio}
                onSelect={() => setSelected(thumbnail)}
              />
            ))}
          </Box>
        </DialogContent>
        <DialogActions sx={{ px: 3, py: 2 }}>
          <Button onClick={closePicker} label="Cancel" />
          <Button
            onClick={confirmSelection}
            label="Use the thumbnail"
            variant="contained"
            disabled={!selected}
          />
        </DialogActions>
      </Dialog>
    </Stack>
  );
};
