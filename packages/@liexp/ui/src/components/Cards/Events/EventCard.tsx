import { EVENT_TYPES } from "@liexp/io/lib/http/Events/EventType.js";
import { type SearchEvent } from "@liexp/io/lib/http/Events/index.js";
import { getSearchEventRelations } from "@liexp/shared/lib/helpers/event/getSearchEventRelations.js";
import { SearchEventHelper } from "@liexp/shared/lib/helpers/event/searchEvent.helper.js";
import { getTextContents } from "@liexp/shared/lib/providers/blocknote/getTextContents.js";
import { isValidValue } from "@liexp/shared/lib/providers/blocknote/isValidValue.js";
import { formatDate } from "@liexp/shared/lib/utils/date.utils.js";
import { Stack } from "@mui/system";
import { parseISO } from "date-fns";
import type * as React from "react";
import EllipsesContent from "../../Common/EllipsedContent.js";
import { EventIcon } from "../../Common/Icons/index.js";
import { ActorList } from "../../lists/ActorList.js";
import GroupsList from "../../lists/GroupList.js";
import KeywordList from "../../lists/KeywordList.js";
import {
  Box,
  Card,
  CardActionArea,
  CardContent,
  CardHeader,
  CardMedia,
  type CardProps,
} from "../../mui/index.js";
import * as styles from "./EventCard.styles.js";

export interface EventCardProps<
  E extends SearchEvent.SearchEvent,
> extends CardProps {
  event: E;
  defaultImage?: string;
  showMedia?: boolean;
  showRelations: boolean;
  layout?: "vertical" | "horizontal";
  onEventClick?: (e: E) => void;
}

const EventCard = <E extends SearchEvent.SearchEvent>({
  event,
  showMedia = true,
  showRelations,
  onEventClick,
  defaultImage,
  layout = "vertical",
  ...props
}: EventCardProps<E>): React.JSX.Element => {
  const { actors, groups, media, keywords } = getSearchEventRelations(event);
  const title = SearchEventHelper.getTitle(event);

  const defaultMedia = media[0]?.thumbnail ?? defaultImage;
  const _image =
    event.type === EVENT_TYPES.DEATH
      ? event.payload.victim?.avatar?.thumbnail
      : event.type === EVENT_TYPES.QUOTE
        ? (event.payload.subject.id.avatar?.thumbnail ?? defaultMedia)
        : defaultMedia;

  const image = _image ?? defaultMedia;

  const date =
    typeof event.date === "string" ? parseISO(String(event.date)) : event.date;

  const handleClick = () => {
    onEventClick?.(event);
  };
  const isVertical = layout === "vertical";
  return (
    <Card sx={styles.cardSx} {...props}>
      <CardActionArea sx={styles.cardActionAreaSx} onClick={handleClick}>
        <Stack sx={styles.getCardContainerSx(isVertical)}>
          {showMedia ? (
            <Stack sx={styles.getMediaWrapperSx(isVertical)}>
              <CardMedia
                component="img"
                image={image}
                sx={styles.getMediaImageSx(
                  isVertical,
                  props.style?.maxHeight as number,
                )}
                onError={(e) => {
                  if (defaultImage && e.currentTarget.src !== defaultImage) {
                    e.currentTarget.src = defaultImage;
                  }
                }}
              />
            </Stack>
          ) : null}
          <Stack sx={styles.contentWrapperSx}>
            <CardHeader
              avatar={<EventIcon size="2x" type={event.type} />}
              title={title}
              subheader={formatDate(date)}
            />

            <CardContent>
              {isValidValue(event.excerpt) ? (
                <Box sx={styles.excerptContainerSx}>
                  <EllipsesContent
                    text={getTextContents(event.excerpt)}
                    maxLine={3}
                  />
                </Box>
              ) : null}

              {showRelations ? (
                <Box sx={styles.relationsContainerSx}>
                  <ActorList
                    style={{
                      display: "flex",
                      flexDirection: "row",
                    }}
                    actors={actors.map((a) => ({ ...a, selected: true }))}
                    onActorClick={() => {}}
                  />
                  <GroupsList
                    style={{
                      display: "flex",
                      flexDirection: "row",
                    }}
                    groups={groups.map((g) => ({ ...g, selected: true }))}
                    onItemClick={() => undefined}
                  />
                  <KeywordList
                    style={{
                      display: "flex",
                      flexDirection: "row",
                    }}
                    keywords={keywords.map((k) => ({ ...k, selected: true }))}
                    onItemClick={() => undefined}
                  />
                </Box>
              ) : null}
            </CardContent>
          </Stack>
        </Stack>
      </CardActionArea>
    </Card>
  );
};

export default EventCard;
