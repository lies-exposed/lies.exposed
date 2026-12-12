import { type Events } from "@liexp/io/lib/http/index.js";
import { SearchEventHelper } from "@liexp/shared/lib/helpers/event/searchEvent.helper.js";
import { getTextContentsCapped } from "@liexp/shared/lib/providers/blocknote/getTextContentsCapped.js";
import { isValidValue } from "@liexp/shared/lib/providers/blocknote/isValidValue.js";
import { formatDate } from "@liexp/shared/lib/utils/date.utils.js";
import type * as React from "react";
import { EventIcon } from "../../Common/Icons/index.js";
import KeywordList from "../../lists/KeywordList.js";
import {
  Box,
  Card,
  CardActions,
  CardContent,
  CardHeader,
  CardMedia,
  type CardProps,
} from "../../mui/index.js";
import * as styles from "./CreateEventCard.styles.js";

interface EventCardProps extends Omit<CardProps, "onClick"> {
  event: Events.SearchEvent.SearchEvent;
  showRelations: boolean;
  onClick: (e: Events.SearchEvent.SearchEvent) => void;
}

const CreateEventCard: React.FC<EventCardProps> = ({
  event,
  showRelations: _showRelations,
  onClick,
  ...props
}) => {
  const { keywords } = event;
  const title = SearchEventHelper.getTitle(event);

  const image = "";

  return (
    <Box
      sx={styles.wrapperBoxSx}
      onClick={() => {
        onClick(event);
      }}
    >
      <Card sx={styles.cardSx} {...props}>
        <CardMedia component="img" image={image} />
        <CardHeader
          sx={styles.headerSx}
          avatar={<EventIcon type={event.type} />}
          title={title}
          subheader={formatDate(event.date)}
        />
        <CardContent sx={styles.contentSx}>
          {isValidValue(event.excerpt)
            ? getTextContentsCapped(event.excerpt, 200)
            : null}
        </CardContent>
        <CardActions sx={styles.actionsSx} disableSpacing>
          <KeywordList
            keywords={keywords.map((k) => ({ ...k, selected: true }))}
            onItemClick={() => undefined}
          />
        </CardActions>
      </Card>
    </Box>
  );
};

export default CreateEventCard;
