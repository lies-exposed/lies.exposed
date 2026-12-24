import { type Group } from "@liexp/io/lib/http/index.js";
import type * as React from "react";
import { getHomeTokens } from "../../theme/home.js";
import { useTheme } from "../../theme/index.js";
import { useNavigateTo } from "../../utils/history.utils.js";
import QueriesRenderer from "../QueriesRenderer.js";
import { Box } from "../mui/index.js";
import { HomeEmptyState } from "./HomeEmptyState.js";

export interface OrganizationLogoRowProps {
  /** Max number of organisations to render (default 20). */
  count?: number;
  onClick?: (g: Group.Group) => void;
}

/** Resolve a group avatar (Media | undefined) to an image URL. */
const groupAvatarSrc = (avatar: Group.Group["avatar"]): string | undefined => {
  if (avatar === undefined || typeof avatar === "string") {
    return undefined;
  }
  return avatar.thumbnail ?? avatar.location;
};

const groupInitials = (g: Group.Group): string => {
  const name = g.name ?? g.username ?? "?";
  return name
    .split(/\s+/)
    .slice(0, 2)
    .map((w) => w.charAt(0).toUpperCase())
    .join("");
};

/**
 * OrganizationLogoRow — organisation logos (design-spec §2.4): uniform
 * height 32, grayscale by default → full colour on hover. Wrapping tile
 * row; monogram fallback tile (group colour) when no logo is set.
 */
const OrganizationLogoRow: React.FC<OrganizationLogoRowProps> = ({
  count = 20,
  onClick,
}) => {
  const theme = useTheme();
  const t = getHomeTokens(theme);
  const { navigateTo } = useNavigateTo();

  const handleClick = (g: Group.Group): void => {
    if (onClick) {
      onClick(g);
    } else {
      navigateTo(`/groups/${g.id}`);
    }
  };

  return (
    <QueriesRenderer
      queries={(Q) => ({
        groups: Q.Group.list.useQuery(
          undefined,
          {
            _sort: "updatedAt",
            _order: "DESC",
            _start: "0",
            _end: `${count}`,
          },
          true,
          "home-organization-logo-row",
        ),
      })}
      render={({ groups }) => {
        const items = groups?.data ?? [];
        if (items.length === 0) {
          return (
            <HomeEmptyState
              label="Organizations"
              message="No organizations yet."
            />
          );
        }

        return (
          <Box
            component="section"
            aria-label="Organizations"
            sx={{
              display: "flex",
              flexWrap: "wrap",
              alignItems: "center",
              justifyContent: "center",
              gap: `${t.spacing.space5}px ${t.spacing.space6}px`,
              padding: `${t.spacing.space5}px 0`,
            }}
          >
            {items.map((g) => {
              const src = groupAvatarSrc(g.avatar);
              return (
                <Box
                  key={g.id}
                  component="button"
                  type="button"
                  onClick={() => handleClick(g)}
                  aria-label={g.name ?? g.username}
                  sx={{
                    border: "none",
                    background: "none",
                    padding: 0,
                    cursor: "pointer",
                    lineHeight: 0,
                    "& img": {
                      filter: "grayscale(1)",
                      transition: "filter 120ms ease-in-out",
                    },
                    "&:hover img": {
                      filter: "grayscale(0)",
                    },
                  }}
                >
                  {src ? (
                    <Box
                      component="img"
                      src={src}
                      alt={g.name ?? g.username ?? "Organization logo"}
                      sx={{
                        height: 32,
                        width: "auto",
                        maxWidth: 160,
                        objectFit: "contain",
                        display: "block",
                      }}
                    />
                  ) : (
                    <Box
                      sx={{
                        height: 32,
                        minWidth: 32,
                        px: `${t.spacing.space2}px`,
                        borderRadius: t.radii.sm,
                        bgcolor: `#${g.color}`,
                        color: t.colors.onHeader,
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                        fontSize: t.fontSizes.caption,
                        fontWeight: t.fontWeights.bold,
                        lineHeight: 1,
                      }}
                    >
                      {groupInitials(g)}
                    </Box>
                  )}
                </Box>
              );
            })}
          </Box>
        );
      }}
    />
  );
};

export { OrganizationLogoRow };
export default OrganizationLogoRow;
