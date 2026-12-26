import QueriesRenderer from "@liexp/ui/lib/components/QueriesRenderer.js";
import { type SearchEventsQueryInputNoPagination } from "@liexp/ui/lib/state/queries/SearchEventsQuery.js";
import {
  ActorTemplate,
  type ActorTemplateProps,
} from "@liexp/ui/lib/templates/ActorTemplate.js";
import { type Meta, type StoryFn } from "@storybook/react-vite";
import * as React from "react";
import { MockDataProvider, type MockMode } from "./mocks/MockDataProvider.js";

const meta: Meta = {
  title: "Templates/Actor/Page",
  component: ActorTemplate,
  args: {},
};

export default meta;

const Template: StoryFn<ActorTemplateProps> = (props) => {
  const [tab, setTab] = React.useState(props.tab);
  const [q, setQ] = React.useState<SearchEventsQueryInputNoPagination>({
    hash: `query-${(Math.random() * 100).toString()}`,
  });
  return (
    <>
      <QueriesRenderer
        queries={(Q) => ({
          actor: Q.Actor.list.useQuery(
            undefined,
            {
              ids: ["1bde0d49-03a1-411d-9f18-2e70a722532b"],
              _end: "10",
            },
            false,
          ),
        })}
        render={({ actor: { data } }) => {
          return (
            <ActorTemplate
              {...props}
              actor={data[0]}
              tab={tab}
              onTabChange={setTab}
              query={q}
              onQueryChange={(q) => {
                setQ(q);
              }}
            />
          );
        }}
      />
    </>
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

const ActorTemplateDefault = Template.bind({});

ActorTemplateDefault.args = {
  tab: 2,
};

/** Loaded state backed by in-memory fixtures (no live API needed). */
const ActorTemplateLoaded = withMock("loaded");
ActorTemplateLoaded.args = { tab: 2 };

/** Empty fallback state: no excerpt/body content, empty stats and graph. */
const ActorTemplateEmpty = withMock("empty");
ActorTemplateEmpty.args = { tab: 2 };

/** Loading state: template-level queries hang, DetailPageSkeleton visible. */
const ActorTemplateLoading = withMock("loading");
ActorTemplateLoading.args = { tab: 2 };

/** Error state: template-level queries reject, ResettableErrorBox visible. */
const ActorTemplateError = withMock("error");
ActorTemplateError.args = { tab: 2 };

export {
  ActorTemplateDefault,
  ActorTemplateLoaded,
  ActorTemplateEmpty,
  ActorTemplateLoading,
  ActorTemplateError,
};
