import { type SearchEvent } from "@liexp/io/lib/http/Events/SearchEvents/SearchEvent.js";
import {
  type Actor,
  type Group,
  type Keyword,
  type Media,
} from "@liexp/io/lib/http/index.js";
import { type InlineRelations } from "@liexp/shared/lib/providers/blocknote/transform.utils.js";
import type * as React from "react";
import ActorsBox from "../../../../../containers/ActorsBox.js";
import { GroupsBox } from "../../../../../containers/GroupsBox.js";
import { MediaBox } from "../../../../../containers/MediaBox.js";
import { styled } from "../../../../../theme/index.js";
import { KeywordsBox } from "../../../../KeywordsBox.js";
import { Box } from "../../../../mui/index.js";
import { EventTimelinePlugin } from "./EventTimelinePlugin.js";

const PREFIX = `inline-relations-box`;

const classes = {
  root: `${PREFIX}-root`,
};

const StyledBox = styled(Box)(({ theme: _theme }) => ({
  [`&.${classes.root}`]: {
    // position: 'sticky',
    padding: 20,
  },
}));

interface InlineRelationsPluginProps {
  relations: InlineRelations;
  onActorClick: (a: Actor.Actor) => void;
  onGroupClick: (g: Group.Group) => void;
  onKeywordClick: (g: Keyword.Keyword) => void;
  onMediaClick: (m: Media.Media) => void;
  onEventClick: (m: SearchEvent) => void;
}

export type { InlineRelationsPluginProps };

export const InlineRelationsPlugin: React.FC<InlineRelationsPluginProps> = ({
  relations: { actors, groups, keywords, media, events },
  onActorClick,
  onGroupClick,
  onKeywordClick,
  onMediaClick,
  onEventClick,
}) => {
  return (
    <StyledBox className={classes.root}>
      {actors.length > 0 && (
        <ActorsBox
          style={{ display: "flex", flexDirection: "row" }}
          params={{ ids: actors }}
          onActorClick={onActorClick}
        />
      )}
      {groups.length > 0 && (
        <GroupsBox params={{ ids: groups }} onItemClick={onGroupClick} />
      )}
      <KeywordsBox ids={keywords} onItemClick={onKeywordClick} />
      <EventTimelinePlugin events={events} onEventClick={onEventClick} />
      {media.length > 0 && (
        <MediaBox columns={3} filter={{ ids: media }} onClick={onMediaClick} />
      )}
    </StyledBox>
  );
};
