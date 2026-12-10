import { type UUID, uuid } from "@liexp/io/lib/http/Common/UUID.js";
import {
  type TemporalNetworkOutput,
  type EntityEdgeEndpointType,
  type EntityEdgeKind,
} from "@liexp/io/lib/http/Network/TemporalNetwork.js";
import {
  EgoTimelineGraph,
  type EgoTimelineGraphProps,
} from "@liexp/ui/lib/components/Graph/EgoTimelineGraph.js";
import { Box } from "@liexp/ui/lib/components/mui/index.js";
import { type Meta, type StoryObj } from "@storybook/react-vite";
import { subDays, subMonths, subYears } from "date-fns";
import * as React from "react";

const now = new Date("2026-12-01T00:00:00.000Z");

const egoId = uuid();
const actorA = uuid();
const actorB = uuid();
const groupA = uuid();
const groupMemberA = uuid();
const keywordA = uuid();

const node = (
  id: UUID,
  type: EntityEdgeEndpointType,
  label: string,
): TemporalNetworkOutput["nodes"][number] => ({
  id,
  type,
  label,
  lifespan: [null, null],
});

const bucket = (
  t: Date,
  weight: number,
  eventIds: readonly UUID[],
): TemporalNetworkOutput["edges"][number]["buckets"][number] => ({
  t,
  weight,
  eventIds,
});

const edge = (
  source: UUID,
  target: UUID,
  kind: EntityEdgeKind,
  buckets: TemporalNetworkOutput["edges"][number]["buckets"],
): TemporalNetworkOutput["edges"][number] => ({
  source,
  target,
  kind,
  directed: false,
  buckets,
});

const sampleNetwork: TemporalNetworkOutput = {
  nodes: [
    node(egoId, "actor", "Ada Lovelace"),
    node(actorA, "actor", "Charles Babbage"),
    node(actorB, "actor", "Alan Turing"),
    node(groupA, "group", "Analytical Society"),
    node(groupMemberA, "group_member", "Founder"),
    node(keywordA, "keyword", "computation"),
  ],
  edges: [
    edge(egoId, actorA, "co_occurrence", [
      bucket(subMonths(now, 6), 3, [uuid(), uuid(), uuid()]),
      bucket(subMonths(now, 3), 5, [uuid(), uuid(), uuid(), uuid(), uuid()]),
      bucket(subMonths(now, 1), 2, [uuid(), uuid()]),
    ]),
    edge(egoId, actorB, "co_occurrence", [
      bucket(subMonths(now, 8), 1, [uuid()]),
      bucket(subDays(now, 20), 4, [uuid(), uuid(), uuid(), uuid()]),
    ]),
    edge(egoId, groupA, "membership", [
      bucket(subYears(now, 2), 1, [uuid()]),
      bucket(subMonths(now, 10), 1, [uuid()]),
    ]),
    edge(egoId, groupMemberA, "family", [
      bucket(subMonths(now, 14), 2, [uuid(), uuid()]),
    ]),
    edge(egoId, keywordA, "keyword", [
      bucket(subMonths(now, 5), 2, [uuid(), uuid()]),
      bucket(subDays(now, 10), 1, [uuid()]),
    ]),
    edge(actorA, groupA, "membership", [bucket(subYears(now, 1), 1, [uuid()])]),
  ],
  domain: { from: subYears(now, 2), to: now },
};

const meta = {
  title: "Components/Graph/EgoTimelineGraph",
  component: EgoTimelineGraph,
  args: {
    network: sampleNetwork,
    width: 800,
    height: 400,
    egoId,
  },
} satisfies Meta<typeof EgoTimelineGraph>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Default: Story = {};

export const WithEventClick: Story = {
  args: {
    onEventClick: (eventId) => {
      // eslint-disable-next-line no-console
      console.log("event clicked", eventId);
    },
  },
};

export const Empty: Story = {
  args: {
    network: {
      nodes: [],
      edges: [],
      domain: { from: null, to: null },
    },
  },
};

const SizedStory: StoryObj<EgoTimelineGraphProps> = {
  render: (args) => (
    <Box style={{ width: "100%", height: 400 }}>
      <EgoTimelineGraph {...args} />
    </Box>
  ),
  args: {
    network: sampleNetwork,
    width: 600,
    height: 400,
    egoId,
  },
};

export { SizedStory as Responsive };
