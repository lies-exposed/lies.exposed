import type * as React from "react";
import { getHomeTokens } from "../../theme/home.js";
import { useTheme } from "../../theme/index.js";
import { Box } from "../mui/index.js";

export type EntityBadgeKind = "Public" | "Private";

export interface EntityBadgeProps {
  /** Group kind (phase 3 design spec §3): Public or Private. */
  kind: EntityBadgeKind;
}

/**
 * EntityBadge — kind pill for entity detail headers (phase 3, HOM-2073).
 * Public = header coral fill with on.header text; Private = surface fill with
 * a divider border and on.background text. Both from the phase 1 token set
 * (no new colours), radius.full, text label (not icon-only) per WCAG 2.1 AA.
 */
const EntityBadge: React.FC<EntityBadgeProps> = ({ kind }) => {
  const theme = useTheme();
  const t = getHomeTokens(theme);

  const isPublic = kind === "Public";

  return (
    <Box
      component="span"
      aria-label={`${kind} group`}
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
        backgroundColor: isPublic ? t.colors.header : t.colors.surface,
        color: isPublic ? t.colors.onHeader : t.colors.onBackground,
        border: isPublic ? "none" : `1px solid ${t.colors.divider}`,
      }}
    >
      {kind}
    </Box>
  );
};

export { EntityBadge };
export default EntityBadge;
