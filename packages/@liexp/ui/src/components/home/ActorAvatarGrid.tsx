import { type Actor } from "@liexp/io/lib/http/index.js";
import type * as React from "react";
import { getHomeTokens } from "../../theme/home.js";
import { useTheme } from "../../theme/index.js";
import { useNavigateTo } from "../../utils/history.utils.js";
import QueriesRenderer from "../QueriesRenderer.js";
import { Avatar, Box, Typography, useMuiMediaQuery } from "../mui/index.js";
import { HomeEmptyState } from "./HomeEmptyState.js";

export interface ActorAvatarGridProps {
  /** Max number of actors to render (default 20). */
  count?: number;
  onClick?: (a: Actor.Actor) => void;
}

/** Resolve an actor avatar (UUID | Media | undefined) to an image URL. */
const actorAvatarSrc = (avatar: Actor.Actor["avatar"]): string | undefined => {
  if (avatar === undefined || typeof avatar === "string") {
    return undefined;
  }
  return avatar.thumbnail ?? avatar.location;
};

const actorInitials = (a: Actor.Actor): string => {
  const name = a.fullName ?? a.username ?? "?";
  return name.charAt(0).toUpperCase();
};

/**
 * ActorAvatarGrid — circular actor avatars (radius.full, 64px desktop /
 * 48px mobile) with name captions (caption size, on.muted). Wrapping grid;
 * hover ring 2px `color.header`.
 */
const ActorAvatarGrid: React.FC<ActorAvatarGridProps> = ({
  count = 20,
  onClick,
}) => {
  const theme = useTheme();
  const t = getHomeTokens(theme);
  const isDesktop = useMuiMediaQuery("(min-width: 1024px)");
  const avatarSize = isDesktop ? 64 : 48;
  const { navigateTo } = useNavigateTo();

  const handleClick = (a: Actor.Actor): void => {
    if (onClick) {
      onClick(a);
    } else {
      navigateTo(`/actors/${a.id}`);
    }
  };

  return (
    <QueriesRenderer
      queries={(Q) => ({
        actors: Q.Actor.list.useQuery(
          undefined,
          {
            _sort: "updatedAt",
            _order: "DESC",
            _start: "0",
            _end: `${count}`,
          },
          true,
          "home-actor-avatar-grid",
        ),
      })}
      render={({ actors }) => {
        const items = actors?.data ?? [];
        if (items.length === 0) {
          return <HomeEmptyState label="Actors" message="No actors yet." />;
        }

        return (
          <Box
            component="section"
            aria-label="Actors"
            sx={{
              display: "flex",
              flexWrap: "wrap",
              justifyContent: "center",
              gap: `${t.spacing.space5}px`,
              padding: `${t.spacing.space5}px 0`,
            }}
          >
            {items.map((a) => (
              <Box
                key={a.id}
                component="button"
                type="button"
                onClick={() => handleClick(a)}
                sx={{
                  display: "flex",
                  flexDirection: "column",
                  alignItems: "center",
                  gap: `${t.spacing.space2}px`,
                  border: "none",
                  background: "none",
                  padding: 0,
                  cursor: "pointer",
                  maxWidth: 96,
                }}
              >
                <Avatar
                  src={actorAvatarSrc(a.avatar)}
                  sx={{
                    width: avatarSize,
                    height: avatarSize,
                    borderRadius: t.radii.full,
                    bgcolor: t.colors.surface,
                    color: t.colors.onBackground,
                    fontSize: t.fontSizes.body,
                    fontWeight: t.fontWeights.semibold,
                    transition: "box-shadow 120ms ease-in-out",
                    "&:hover": {
                      boxShadow: `0 0 0 2px ${t.colors.header}`,
                    },
                  }}
                >
                  {actorInitials(a)}
                </Avatar>
                <Typography
                  sx={{
                    fontSize: t.fontSizes.caption,
                    color: t.colors.onMuted,
                    textAlign: "center",
                    lineHeight: 1.3,
                    overflow: "hidden",
                    textOverflow: "ellipsis",
                    display: "-webkit-box",
                    WebkitLineClamp: 2,
                    WebkitBoxOrient: "vertical",
                  }}
                >
                  {a.fullName ?? a.username}
                </Typography>
              </Box>
            ))}
          </Box>
        );
      }}
    />
  );
};

export { ActorAvatarGrid };
export default ActorAvatarGrid;
