/**
 * Fixture data for the Storybook mock DataProvider (HOM-2099 visual QA).
 *
 * Shapes match the *encoded* (wire) format of the effect Schema codecs in
 * @liexp/io — e.g. colors are 6-hex strings without "#", dates are ISO
 * strings, BlockNote documents are arrays of blocks.
 */

export const ACTOR_ID = "1bde0d49-03a1-411d-9f18-2e70a722532b";
export const GROUP_ID = "2ce1f4a7-8b3c-4d2e-9f60-1a2b3c4d5e6f";
export const MEMBER_ID = "3df2a5b8-9c4d-4e3f-a071-2b3c4d5e6f70";
export const KEYWORD_ID = "4ea3b6c9-ad5e-4f40-b182-3c4d5e6f7081";
export const MEDIA_ID = "5fb4c7da-be6f-4a51-c293-4d5e6f708192";

const blockNote = (id: string, text: string) => [
  {
    type: "paragraph",
    id,
    props: {},
    content: [{ type: "text", text, styles: {} }],
    children: [],
  },
];

export const actorFixture = {
  id: ACTOR_ID,
  createdAt: "2024-01-15T09:30:00.000Z",
  updatedAt: "2024-06-01T12:00:00.000Z",
  deletedAt: null,
  fullName: "Ada Lovelace",
  username: "adalovelace",
  avatar: {
    id: MEDIA_ID,
    location: "https://lies.exposed/media/ada-lovelace.png",
    label: "Ada Lovelace portrait",
    description: "Portrait of Ada Lovelace",
    type: "image/png",
    events: [],
    links: [],
    keywords: [],
    areas: [],
    creator: undefined,
    featuredInStories: undefined,
    socialPosts: undefined,
    createdAt: "2024-01-15T09:30:00.000Z",
    updatedAt: "2024-06-01T12:00:00.000Z",
    deletedAt: undefined,
  },
  color: "FF5E5B",
  nationalities: ["6ac5d8eb-cf70-4052-d3a4-5e6f708192a3"],
  memberIn: [GROUP_ID],
  relationsAsSource: [],
  relationsAsTarget: [],
  excerpt: blockNote(
    "blk-1",
    "Analytical engine pioneer and first programmer.",
  ),
  body: blockNote(
    "blk-2",
    "Augusta Ada King, Countess of Lovelace, was an English mathematician and writer.",
  ),
  bornOn: "1815-12-10T00:00:00.000Z",
  diedOn: "1852-11-27T00:00:00.000Z",
  death: undefined,
};

export const groupFixture = {
  id: GROUP_ID,
  createdAt: "2024-02-01T09:30:00.000Z",
  updatedAt: "2024-06-01T12:00:00.000Z",
  deletedAt: null,
  name: "Analytical Society",
  username: "analyticalsociety",
  kind: "Public",
  color: "5E5BFF",
  startDate: "1812-01-01T00:00:00.000Z",
  endDate: undefined,
  avatar: {
    id: MEDIA_ID,
    location: "https://lies.exposed/media/analytical-society.png",
    label: "Analytical Society logo",
    description: "Logo of the Analytical Society",
    type: "image/png",
    events: [],
    links: [],
    keywords: [],
    areas: [],
    creator: undefined,
    featuredInStories: undefined,
    socialPosts: undefined,
    createdAt: "2024-02-01T09:30:00.000Z",
    updatedAt: "2024-06-01T12:00:00.000Z",
    deletedAt: undefined,
  },
  subGroups: [],
  members: [ACTOR_ID],
  excerpt: blockNote("blk-3", "A group of early compute pioneers."),
  body: blockNote(
    "blk-4",
    "The Analytical Society was formed to promote the calculus of innovations.",
  ),
};

export const groupMemberFixture = {
  id: MEMBER_ID,
  createdAt: "2024-02-15T09:30:00.000Z",
  updatedAt: "2024-06-01T12:00:00.000Z",
  deletedAt: null,
  startDate: "1812-06-01T00:00:00.000Z",
  endDate: undefined,
  excerpt: blockNote("blk-5", "Founding member."),
  body: blockNote(
    "blk-6",
    "Ada contributed note G to the Analytical Society's menu of the economy of machinery.",
  ),
  group: groupFixture,
  actor: actorFixture,
};

export const keywordFixture = {
  id: KEYWORD_ID,
  createdAt: "2024-03-01T09:30:00.000Z",
  updatedAt: "2024-06-01T12:00:00.000Z",
  deletedAt: null,
  tag: "computing-pioneers",
  color: "5BFF8E",
  socialPosts: [],
};

export const mediaFixture = {
  id: MEDIA_ID,
  location: "https://lies.exposed/media/ada-lovelace.png",
  label: "Ada Lovelace portrait",
  description: "Portrait of Ada Lovelace",
  type: "image/png",
  events: [ACTOR_ID],
  links: [],
  keywords: [KEYWORD_ID],
  areas: [],
  creator: undefined,
  featuredInStories: undefined,
  socialPosts: undefined,
  createdAt: "2024-01-15T09:30:00.000Z",
  updatedAt: "2024-06-01T12:00:00.000Z",
  deletedAt: undefined,
};

export const statsFixture = {
  actors: { [ACTOR_ID]: 12 },
  groups: { [GROUP_ID]: 5 },
  keywords: { [KEYWORD_ID]: 8 },
};

export const networkLinkFixture = (
  source: string,
  target: string,
  sourceType: string,
) => ({
  source,
  target,
  fill: "#FF5E5B",
  value: 1,
  stroke: "#5E5BFF",
  sourceType,
});

export const flowGraphFixture = {
  events: [],
  actors: [actorFixture],
  groups: [groupFixture],
  keywords: [keywordFixture],
  media: [mediaFixture],
  eventLinks: [],
  selectedLinks: [],
  actorLinks: [networkLinkFixture(ACTOR_ID, GROUP_ID, "actors")],
  groupLinks: [networkLinkFixture(GROUP_ID, KEYWORD_ID, "groups")],
  keywordLinks: [],
  startDate: "2024-01-01T00:00:00.000Z",
  endDate: "2024-12-31T00:00:00.000Z",
  totals: {
    uncategorized: 1,
    books: 2,
    deaths: 0,
    scientificStudies: 1,
    patents: 0,
    documentaries: 0,
    transactions: 0,
    quotes: 1,
  },
};

/** Minimal fixture used by the "empty" state stories. */
export const emptyActorFixture = {
  ...actorFixture,
  excerpt: [],
  body: [],
  death: undefined,
};

export const emptyGroupFixture = {
  ...groupFixture,
  excerpt: [],
  body: [],
  members: [],
  subGroups: [],
};

export const emptyFlowGraphFixture = {
  ...flowGraphFixture,
  actors: [],
  groups: [],
  keywords: [],
  media: [],
  actorLinks: [],
  groupLinks: [],
  totals: {
    uncategorized: 0,
    books: 0,
    deaths: 0,
    scientificStudies: 0,
    patents: 0,
    documentaries: 0,
    transactions: 0,
    quotes: 0,
  },
};

export const emptyStatsFixture = {
  actors: {},
  groups: {},
  keywords: {},
};
