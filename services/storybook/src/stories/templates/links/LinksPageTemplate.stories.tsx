import {
  LinksPageTemplate,
  type LinksPageTemplateProps,
} from "@liexp/ui/lib/templates/links/LinksPageTemplate.js";
import { type Meta, type StoryFn } from "@storybook/react-vite";
import * as React from "react";

const meta = {
  title: "Templates/Links/Pages",
  component: LinksPageTemplate,
} satisfies Meta<LinksPageTemplateProps>;

export default meta;

const Template: StoryFn<LinksPageTemplateProps> = (props) => {
  const [f, setFilter] = React.useState(props.filter);

  return (
    <LinksPageTemplate
      {...props}
      filter={f}
      onFilterChange={setFilter}
      onItemClick={(l) => {
        // eslint-disable-next-line no-console
        console.log("link click", l.id);
      }}
    />
  );
};

const DefaultTemplate = Template.bind({});

DefaultTemplate.args = {
  filter: {
    q: "food",
  },
};

export { DefaultTemplate };

/** Phase 5 spec §6: empty result set — the empty state offers "Clear filters". */
const EmptyTemplate = Template.bind({});

EmptyTemplate.args = {
  filter: {
    q: "zzz-no-matching-links",
  },
};

export { EmptyTemplate };
