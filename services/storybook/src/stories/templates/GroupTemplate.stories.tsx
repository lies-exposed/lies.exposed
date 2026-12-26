import QueriesRenderer from "@liexp/ui/lib/components/QueriesRenderer.js";
import { type SearchEventsQueryInputNoPagination } from "@liexp/ui/lib/state/queries/SearchEventsQuery.js";
import {
  GroupTemplate,
  type GroupTemplateProps,
} from "@liexp/ui/lib/templates/GroupTemplate.js";
import { type Meta, type StoryFn } from "@storybook/react-vite";
import * as React from "react";
import { MockDataProvider, type MockMode } from "./mocks/MockDataProvider.js";

const meta: Meta = {
  title: "Templates/Group/Page",
  component: GroupTemplate,
};

export default meta;

const Template: StoryFn<GroupTemplateProps> = (props) => {
  const [tab, setTab] = React.useState(0);
  const [q, setQ] = React.useState<SearchEventsQueryInputNoPagination>({
    hash: `query-${(Math.random() * 100).toString()}`,
  });

  return (
    <QueriesRenderer
      queries={(Q) => ({
        groups: Q.Group.list.useQuery(
          undefined,
          {
            name: "food",
            _end: "10",
          },
          false,
        ),
      })}
      render={({ groups: { data } }) => {
        return (
          <GroupTemplate
            {...props}
            group={data[0]}
            tab={tab}
            query={q}
            onQueryChange={(q) => {
              setQ(q);
            }}
            onTabChange={setTab}
          />
        );
      }}
    />
  );
};

const withMock = (mode: MockMode) => {
  const Story = Template.bind({});
  Story.decorators = [
    (Inner: React.FC) =>
      React.createElement(MockDataProvider, {
        mode,
        children: React.createElement(Inner),
      }),
  ];
  return Story;
};

const GroupTemplateDefault = Template.bind({});

GroupTemplateDefault.args = {};

/** Loaded state backed by in-memory fixtures (no live API needed). */
const GroupTemplateLoaded = withMock("loaded");
GroupTemplateLoaded.args = {};

/** Empty fallback state: no content, empty members and graph. */
const GroupTemplateEmpty = withMock("empty");
GroupTemplateEmpty.args = {};

/** Loading state: template-level queries hang, DetailPageSkeleton visible. */
const GroupTemplateLoading = withMock("loading");
GroupTemplateLoading.args = {};

/** Error state: template-level queries reject, ResettableErrorBox visible. */
const GroupTemplateError = withMock("error");
GroupTemplateError.args = {};

export {
  GroupTemplateDefault,
  GroupTemplateLoaded,
  GroupTemplateEmpty,
  GroupTemplateLoading,
  GroupTemplateError,
};
