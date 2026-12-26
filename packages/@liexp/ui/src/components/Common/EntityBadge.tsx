import type * as React from "react";
import { getHomeTokens } from "../../theme/home.js";
import { useTheme } from "../../theme/index.js";
import { Box } from "../mui/index.js";

export type EntityBadgeKind =
  | "Public"
  | "Private"
  | "Image"
  | "Video"
  | "Audio"
  | "Document"
  | "Book"
  | "Documentary";

export interface EntityBadgeProps {
  /**
   * Badge kind. Groups (phase 3 design spec §3): Public / Private.
   * Media (phase 5 design spec §4): Image / Video / Audio / Document,
   * mapped from the media MIME type via `mediaTypeToBadgeKind`.
   * Collections (phase 6 design spec, HOM-2101): Book / Documentary,
   * used by the books and documentaries browse pages.
   */
  kind: EntityBadgeKind;
  /** Accessible label override (defaults to the visible kind text). */
  ariaLabel?: string;
}

/**
 * Map a media MIME type (MediaType union) to a browse-list badge kind
 * (phase 5 design spec §4): image/jpg|jpeg|png → Image, video/mp4 +
 * iframe/video → Video, audio/mp3|ogg → Audio, application/pdf → Document.
 * Unknown types fall back to Document.
 */
export const mediaTypeToBadgeKind = (type: string): EntityBadgeKind => {
  switch (type) {
    case "image/jpg":
    case "image/jpeg":
    case "image/png":
      return "Image";
    case "video/mp4":
    case "iframe/video":
      return "Video";
    case "audio/mp3":
    case "audio/ogg":
      return "Audio";
    default:
      return "Document";
  }
};

/**
 * EntityBadge — kind pill for entity detail headers and browse-list
 * cards (phase 3, HOM-2073; extended phase 5, HOM-2097; phase 6,
 * HOM-2101: Book / Documentary). Kinds with a filled accent (Public,
 * Image, Book, Documentary) use the header coral with on.header text;
 * the remaining kinds use a surface fill with a divider border. All
 * from the phase 1 token set (no new colours), so light and dark both
 * resolve through getHomeTokens; radius.full, text label (not
 * icon-only) per WCAG 2.1 AA. The filled coral (#FF5E5B) with the
 * on.header ink (#1A1A1A) yields ~5.6:1 contrast in both variants,
 * above the 3:1 non-text / 4.5:1 text AA thresholds.
 */
const EntityBadge: React.FC<EntityBadgeProps> = ({ kind, ariaLabel }) => {
  const theme = useTheme();
  const t = getHomeTokens(theme);

  const filled =
    kind === "Public" ||
    kind === "Image" ||
    kind === "Book" ||
    kind === "Documentary";

  return (
    <Box
      component="span"
      aria-label={ariaLabel ?? kind}
      sx={{
        display: "inline-flex",
        alignItems: "center",
        fontFamily: t.fontFamily,
        fontSize: t.fontSizes.caption,
        fontWeight: t.fontWeights.semibold,
        lineHeight: 1.4,
        borderRadius: t.radii.full,
        paddingHorizontal: `${t.spacing.space3}px`,
        paddingY: `${t.spacing.space1}px`,
        backgroundColor: filled ? t.colors.header : t.colors.surface,
        color: filled ? t.colors.onHeader : t.colors.onBackground,
        border: filled ? "none" : `1px solid ${t.colors.divider}`,
      }}
    >
      {kind}
    </Box>
  );
};

export { EntityBadge };
export default EntityBadge;
