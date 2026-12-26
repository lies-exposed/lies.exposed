import { type http } from "@liexp/io/lib/index.js";
import { formatDate, parseISO } from "@liexp/shared/lib/utils/date.utils.js";
import * as React from "react";
import { getHomeTokens } from "../../theme/home.js";
import { useTheme } from "../../theme/index.js";
import EllipsesContent from "../Common/EllipsedContent.js";
import {
  Card,
  CardActions,
  CardContent,
  CardHeader,
  CardMedia,
  IconButton,
  Link,
  Typography,
  Icons,
  Stack,
} from "../mui/index.js";
import * as styles from "./LinkCard.styles.js";

export interface Link extends http.Link.Link {
  selected: boolean;
}

export interface LinkCardProps {
  link: Link;
  variant?: "horizontal" | "vertical";
  style?: React.CSSProperties;
  onClick: (l: Link) => void;
}

const LinkCard: React.FC<LinkCardProps> = ({
  link,
  variant = "vertical",
  style: _style,
  onClick,
}) => {
  const theme = useTheme();
  const t = getHomeTokens(theme);

  const title = link.title ?? "untitled";
  const publishDate = link.publishDate
    ? typeof link.publishDate === "string"
      ? parseISO(link.publishDate)
      : link.publishDate
    : undefined;

  // Phase 5 design spec §6: subtitle = publish date, falling back to the
  // link hostname (phase 4 card look: title, subtitle, image when present).
  const hostname = React.useMemo(() => {
    try {
      return new URL(String(link.url)).hostname;
    } catch {
      return String(link.url);
    }
  }, [link.url]);

  return (
    <Card
      sx={styles.getCardContainerSx(variant)}
      onClick={() => {
        onClick(link);
      }}
    >
      <Stack
        flexDirection={variant === "vertical" ? "column" : "row"}
        spacing={2}
      >
        {link.image ? (
          <CardMedia
            component="img"
            image={link.image?.thumbnail}
            alt={title}
            loading="lazy"
            sx={styles.getMediaImageSx(variant)}
          />
        ) : null}

        <Stack sx={styles.contentStackSx}>
          <CardHeader
            title={
              // Phase 5 design spec §6/§9: the card title is a semantic
              // anchor to /links/:id; the stretched-link ::after overlay
              // (see LinkCard.styles.ts) makes the whole card clickable
              // while keeping a single anchor per card.
              <Link
                component="a"
                href={`/links/${link.id}`}
                underline="hover"
                sx={{
                  fontFamily: t.fontFamily,
                  color: t.colors.onBackground,
                  "&:hover": {
                    color: t.colors.header,
                  },
                  "&:focus-visible": {
                    // Phase 5 design spec §9: focus ring in primary.
                    outline: `2px solid ${t.colors.header}`,
                    outlineOffset: "2px",
                    borderRadius: `${t.radii.md}px`,
                  },
                  "&::after": {
                    content: '""',
                    position: "absolute",
                    inset: 0,
                    zIndex: 1,
                  },
                }}
              >
                {title}
              </Link>
            }
            subheader={
              <Typography variant="caption">
                {publishDate ? formatDate(publishDate) : hostname}
              </Typography>
            }
          />
          <CardContent>
            {link.description ? (
              <EllipsesContent
                text={link.description}
                variant="body2"
                maxLine={4}
              />
            ) : null}
          </CardContent>
          <CardActions sx={styles.cardActionsSx} disableSpacing>
            <IconButton
              sx={styles.openButtonSx}
              color="inherit"
              aria-label="Open link in a new tab"
              onClick={(e) => {
                // Keep the new-tab action above the stretched-link
                // overlay: stop the card-level click navigation.
                e.stopPropagation();
                window.open(link.url, "_blank");
              }}
              size="small"
            >
              <Icons.LinkIcon />
            </IconButton>
          </CardActions>
        </Stack>
      </Stack>
    </Card>
  );
};

export default LinkCard;
