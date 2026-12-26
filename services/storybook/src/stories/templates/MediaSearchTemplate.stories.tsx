import MediaSearchPageUI, {
  type MediaSearchTemplateProps,
} from "@liexp/ui/lib/templates/MediaSearchTemplate.js";
import { type Meta, type StoryFn } from "@storybook/react-vite";
import * as React from "react";

const meta: Meta = {
  title: "Templates/Media/SearchPage",
  component: MediaSearchPageUI,
};

export default meta;

const Template: StoryFn<MediaSearchTemplateProps> = (props) => {
  const [f, setFilter] = React.useState(props.filter);

  return (
    <MediaSearchPageUI
      {...props}
      filter={f}
      onFilterChange={setFilter}
      onMediaClick={(m) => {
        // eslint-disable-next-line no-console
        console.log("media click", m.id);
      }}
    />
  );
};

const MediaTemplateDefault = Template.bind({});

MediaTemplateDefault.args = {
  filter: {
    q: "Covid",
    keywords: [],
    startDate: "2020-01-01",
    endDate: "2020-12-31",
    _end: "10",
  },
};

export { MediaTemplateDefault };

/** Phase 5 spec §4: the media `type` filter (Image / Video / Audio / Document). */
const MediaTemplateWithMediaType = Template.bind({});

MediaTemplateWithMediaType.args = {
  filter: {
    type: ["image/jpg", "video/mp4"],
    keywords: [],
    _end: "10",
  },
};

export { MediaTemplateWithMediaType };
