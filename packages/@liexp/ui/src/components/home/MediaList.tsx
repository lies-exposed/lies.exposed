import { type Media } from "@liexp/io/lib/http/index.js";
import type * as React from "react";
import { homeTokens } from "../../theme/home.js";
import { useNavigateTo } from "../../utils/history.utils.js";
import QueriesRenderer from "../QueriesRenderer.js";
import { Box, Typography } from "../mui/index.js";

export interface MediaListProps {
  /** Max number of media items to render (default 9). */
  count?: number;
  onClick?: (m: Media.Media) => void;
}

type MediaKind = "Audio" | "Video" | "Image" | "Document";

/** Media kind from the MIME type prefix (MediaType union). */
const mediaKind = (type: string): MediaKind => {
  if (type.startsWith("audio/")) return "Audio";
  if (type.startsWith("video/") || type.startsWith("iframe/video")) {
    return "Video";
  }
  if (type.startsWith("image/")) return "Image";
  return "Document";
};

/** Kind label colour: Audio→keyword.2, Video→keyword.1, Image→keyword.3. */
const kindColor = (kind: MediaKind): string => {
  switch (kind) {
    case "Audio":
      return homeTokens.colors.keyword[1];
    case "Video":
      return homeTokens.colors.keyword[0];
    case "Image":
      return homeTokens.colors.keyword[2];
    default:
      return homeTokens.colors.keyword[3];
  }
};

const mediaThumbSrc = (m: Media.Media): string | undefined =>
  m.thumbnail ?? m.location;

/**
 * MediaList — "Last Created Media" (design-spec heading): latest media in a
 * wrapping grid. Type label pills keyed off the MIME prefix (Audio/Video/
 * Image → keyword.2/.1/.3), thumbnail with initials fallback, radius.lg
 * surface cards. Click → `/media/:id`.
 */
const MediaList: React.FC<MediaListProps> = ({ count = 9, onClick }) => {
  const { navigateTo } = useNavigateTo();

  const handleClick = (m: Media.Media): void => {
    if (onClick) {
      onClick(m);
    } else {
      navigateTo(`/media/${m.id}`);
    }
  };

  return (
    <Box component="section" aria-label="Last Created Media">
      <Typography
        sx={{
          fontSize: homeTokens.fontSizes.subheading,
          fontWeight: homeTokens.fontWeights.bold,
          color: homeTokens.colors.onBackground,
          marginBottom: `${homeTokens.spacing.space4}px`,
        }}
      >
        Last Created Media
      </Typography>
      <QueriesRenderer
        queries={(Q) => ({
          media: Q.Media.list.useQuery(
            undefined,
            {
              _sort: "createdAt",
              _order: "DESC",
              _start: "0",
              _end: `${count}`,
            },
            true,
            "home-media-list",
          ),
        })}
        render={({ media }) => {
          const items = media?.data ?? [];
          if (items.length === 0) {
            return <></>;
          }

          return (
            <Box
              sx={{
                display: "grid",
                gridTemplateColumns: {
                  xs: "1fr",
                  sm: "repeat(2, 1fr)",
                  md: "repeat(3, 1fr)",
                },
                gap: `${homeTokens.spacing.space4}px`,
              }}
            >
              {items.map((m) => {
                const kind = mediaKind(m.type);
                const src = mediaThumbSrc(m);
                return (
                  <Box
                    key={m.id}
                    component="button"
                    type="button"
                    onClick={() => handleClick(m)}
                    sx={{
                      display: "flex",
                      flexDirection: "column",
                      alignItems: "flex-start",
                      gap: `${homeTokens.spacing.space3}px`,
                      textAlign: "left",
                      border: "none",
                      borderRadius: homeTokens.radii.lg,
                      bgcolor: homeTokens.colors.surface,
                      color: homeTokens.colors.onBackground,
                      padding: `${homeTokens.spacing.space4}px`,
                      cursor: "pointer",
                      transition: "box-shadow 120ms ease-in-out",
                      "&:hover": {
                        boxShadow: `0 0 0 2px ${homeTokens.colors.header}`,
                      },
                    }}
                  >
                    {src ? (
                      <Box
                        component="img"
                        src={src}
                        alt={m.label}
                        sx={{
                          width: "100%",
                          height: { xs: 120, sm: 140, md: 160 },
                          objectFit: "cover",
                          borderRadius: homeTokens.radii.md,
                          display: "block",
                        }}
                      />
                    ) : (
                      <Box
                        sx={{
                          width: "100%",
                          height: { xs: 120, sm: 140, md: 160 },
                          borderRadius: homeTokens.radii.md,
                          bgcolor: homeTokens.colors.background,
                          display: "flex",
                          alignItems: "center",
                          justifyContent: "center",
                          fontSize: homeTokens.fontSizes.display,
                          fontWeight: homeTokens.fontWeights.bold,
                          color: kindColor(kind),
                        }}
                      >
                        {kind.charAt(0)}
                      </Box>
                    )}
                    <Box
                      sx={{
                        display: "inline-flex",
                        alignItems: "center",
                        alignSelf: "flex-start",
                        px: `${homeTokens.spacing.space2}px`,
                        py: "2px",
                        borderRadius: homeTokens.radii.full,
                        bgcolor: kindColor(kind),
                        color: homeTokens.colors.onHeader,
                        fontSize: homeTokens.fontSizes.caption,
                        fontWeight: homeTokens.fontWeights.semibold,
                        lineHeight: 1.4,
                      }}
                    >
                      {kind}
                    </Box>
                    <Typography
                      sx={{
                        fontSize: homeTokens.fontSizes.body,
                        fontWeight: homeTokens.fontWeights.semibold,
                        lineHeight: 1.4,
                        display: "-webkit-box",
                        WebkitLineClamp: 2,
                        WebkitBoxOrient: "vertical",
                        overflow: "hidden",
                      }}
                    >
                      {m.label}
                    </Typography>
                  </Box>
                );
              })}
            </Box>
          );
        }}
      />
    </Box>
  );
};

export { MediaList };
export default MediaList;
