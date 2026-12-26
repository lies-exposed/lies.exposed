import * as React from "react";
import { getHomeTokens } from "../../theme/home.js";
import { useTheme } from "../../theme/index.js";
import { EntityBadge, type EntityBadgeKind } from "../Common/EntityBadge.js";
import { Box, Typography } from "../mui/index.js";

export interface BrowseListCardProps {
  /** Card title (entity name / label). */
  name: string;
  /** Optional meta line under the title (e.g. @username, member count). */
  subtitle?: React.ReactNode;
  /** Optional circular avatar source; initials fallback when omitted. */
  avatarSrc?: string | null;
  /**
   * Optional featured image (areas). When null/undefined a placeholder
   * block is rendered instead (phase 4: featuredImage-null placeholder).
   */
  imageSrc?: string | null;
  /** Alt text for the featured image (defaults to the card name). */
  imageAlt?: string;
  /** Optional kind pill (groups: Public / Private). */
  badge?: EntityBadgeKind;
  /** Navigation target; renders the whole card as a link. */
  href?: string;
  onClick?: React.MouseEventHandler<HTMLElement>;
  /** Accessible label (defaults to "View <name>"). */
  ariaLabel?: string;
}

/**
 * BrowseListCard — shared browse-list card for the listing pages
 * (phase 4, HOM-2096): surface fill, divider border, radius.lg, whole
 * card is a link with a focus-visible ring. Light + dark from the
 * phase 1 token set (no new colours).
 */
const BrowseListCard: React.FC<BrowseListCardProps> = ({
  name,
  subtitle,
  avatarSrc,
  imageSrc,
  imageAlt,
  badge,
  href,
  onClick,
  ariaLabel,
}) => {
  const theme = useTheme();
  const t = getHomeTokens(theme);

  const Component = href != null ? "a" : onClick != null ? "button" : "div";

  const initials = React.useMemo(
    () =>
      name
        .split(/\s+/)
        .filter(Boolean)
        .slice(0, 2)
        .map((w) => w[0]?.toUpperCase())
        .join(""),
    [name],
  );

  return (
    <Box
      component={Component}
      href={href}
      onClick={onClick}
      aria-label={ariaLabel ?? `View ${name}`}
      sx={{
        display: "flex",
        flexDirection: "column",
        gap: `${t.spacing.space3}px`,
        padding: `${t.spacing.space4}px`,
        backgroundColor: t.colors.surface,
        border: `1px solid ${t.colors.divider}`,
        borderRadius: `${t.radii.lg}px`,
        textDecoration: "none",
        color: t.colors.onBackground,
        fontFamily: t.fontFamily,
        textAlign: "left",
        cursor: href != null || onClick != null ? "pointer" : "default",
        transition: "border-color 120ms ease, transform 120ms ease",
        "&:hover": {
          borderColor: t.colors.header,
          transform: "translateY(-2px)",
        },
        "&:focus-visible": {
          // Phase 5 design spec §9: focus ring in primary.
          outline: `2px solid ${t.colors.header}`,
          outlineOffset: "2px",
        },
        "@media (prefers-reduced-motion: reduce)": {
          transition: "none",
          "&:hover": { transform: "none" },
        },
      }}
    >
      {imageSrc != null ? (
        <Box
          component="img"
          src={imageSrc}
          alt={imageAlt ?? name}
          loading="lazy"
          sx={{
            width: "100%",
            height: 160,
            objectFit: "cover",
            borderRadius: `${t.radii.md}px`,
            border: `1px solid ${t.colors.divider}`,
          }}
        />
      ) : imageSrc === null ? (
        <Box
          role="img"
          aria-label={`${name} has no featured image`}
          sx={{
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            width: "100%",
            height: 160,
            backgroundColor: t.colors.background,
            border: `1px dashed ${t.colors.divider}`,
            borderRadius: `${t.radii.md}px`,
            color: t.colors.onMuted,
            fontSize: t.fontSizes.subheading,
            fontWeight: t.fontWeights.semibold,
          }}
        >
          {initials || name[0]?.toUpperCase()}
        </Box>
      ) : null}

      <Box
        sx={{
          display: "flex",
          alignItems: "center",
          gap: `${t.spacing.space3}px`,
        }}
      >
        {avatarSrc != null ? (
          <Box
            component="img"
            src={avatarSrc}
            alt=""
            loading="lazy"
            sx={{
              width: 48,
              height: 48,
              borderRadius: `${t.radii.full}px`,
              objectFit: "cover",
              border: `1px solid ${t.colors.divider}`,
              flexShrink: 0,
            }}
          />
        ) : avatarSrc === null ? (
          <Box
            aria-hidden
            sx={{
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              width: 48,
              height: 48,
              borderRadius: `${t.radii.full}px`,
              backgroundColor: t.colors.header,
              color: t.colors.onHeader,
              fontWeight: t.fontWeights.semibold,
              flexShrink: 0,
            }}
          >
            {initials || name[0]?.toUpperCase()}
          </Box>
        ) : null}

        <Box sx={{ minWidth: 0 }}>
          <Typography
            component="h2"
            sx={{
              fontFamily: t.fontFamily,
              fontSize: t.fontSizes.heading,
              fontWeight: t.fontWeights.semibold,
              color: t.colors.onBackground,
              overflowWrap: "break-word",
            }}
          >
            {name}
          </Typography>
          {subtitle != null ? (
            <Typography
              component="p"
              sx={{
                fontFamily: t.fontFamily,
                fontSize: t.fontSizes.caption,
                color: t.colors.onMuted,
                marginTop: `${t.spacing.space1}px`,
              }}
            >
              {subtitle}
            </Typography>
          ) : null}
          {badge != null ? (
            <Box sx={{ marginTop: `${t.spacing.space2}px` }}>
              <EntityBadge kind={badge} />
            </Box>
          ) : null}
        </Box>
      </Box>
    </Box>
  );
};

export { BrowseListCard };
