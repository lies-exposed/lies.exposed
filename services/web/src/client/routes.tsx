import { UUID } from "@liexp/io/lib/http/Common/UUID.js";
import { BOOK, DOCUMENTARY } from "@liexp/io/lib/http/Events/EventType.js";
import { EventType } from "@liexp/io/lib/http/Events/index.js";
import { StatsType } from "@liexp/io/lib/http/Stats.js";
import { type Endpoints } from "@liexp/shared/lib/endpoints/api/index.js";
import { getRelationIds } from "@liexp/shared/lib/helpers/event/getEventRelationIds.js";
import { type QueryProviderCustomQueries } from "@liexp/shared/lib/providers/EndpointQueriesProvider/overrides.js";
import { type Configuration } from "@liexp/ui/lib/context/ConfigurationContext.js";
import {
  type AsyncDataRoute,
  type ServerRoute,
} from "@liexp/ui/lib/react/types.js";
import {
  getSearchEventsInfiniteQueryKey,
  getSearchEventsQueryKey,
} from "@liexp/ui/lib/state/queries/SearchEventsQuery.js";
import { hashToQuery } from "@liexp/ui/lib/utils/history.utils.js";
import { type EndpointsQueryProvider } from "@ts-endpoint/tanstack-query";
import { Schema } from "effect";
import * as React from "react";
import { useNavigate, useParams } from "react-router";
import { pageByPathQuery } from "./utils/page.utils.js";

// lazy route components
const NotFoundPage = React.lazy(() => import("./pages/404.js"));
const IndexPage = React.lazy(() => import("./pages/index.js"));
const ActorsPage = React.lazy(() => import("./pages/ActorsPage.js"));
const AreasPage = React.lazy(() => import("./pages/AreasPage.js"));
const BooksPage = React.lazy(() =>
  import("./pages/events/BooksPage.js").then((m) => ({
    default: m.BooksPage,
  })),
);
const CreateStoryPage = React.lazy(
  () => import("./pages/stories/CreateStoryPage.js"),
);
const BlogPage = React.lazy(() => import("./pages/stories/StorySearchPage.js"));
const EventsPage = React.lazy(() => import("./pages/events/EventsPage.js"));
const GroupsPage = React.lazy(() => import("./pages/GroupsPage.js"));
const LinksPage = React.lazy(() => import("./pages/LinksPage.js"));
const KeywordsPage = React.lazy(() => import("./pages/KeywordsPage.js"));
const MediaPage = React.lazy(() => import("./pages/MediaPage.js"));
const ProfilePage = React.lazy(() => import("./pages/profile/ProfilePage.js"));
const LogoutPage = React.lazy(() => import("./pages/Logout.js"));
const AuthorDashboard = React.lazy(
  () => import("@liexp/ui/lib/components/home/AuthorDashboard.js"),
);
const StoryTemplate = React.lazy(() => import("./templates/StoryTemplate.js"));
const ActorTemplate = React.lazy(() => import("./templates/ActorTemplate.js"));
const AreaTemplate = React.lazy(() => import("./templates/AreaTemplate.js"));
const EventTemplate = React.lazy(() => import("./templates/EventTemplate.js"));
const GroupTemplate = React.lazy(() => import("./templates/GroupTemplate.js"));
const KeywordTemplate = React.lazy(
  () => import("./templates/KeywordTemplate.js"),
);
const MediaTemplate = React.lazy(() => import("./templates/MediaTemplate.js"));
const LinkTemplate = React.lazy(() => import("./templates/LinkTemplate.js"));
const PageTemplate = React.lazy(() => import("./templates/PageTemplate.js"));
const EditStoryPage = React.lazy(
  () => import("./pages/stories/EditStoryPage.js"),
);
const DocumentariesPage = React.lazy(
  () => import("./pages/events/DocumentariesPage.js"),
);

const RedirectToEventsRoute: React.FC = () => {
  const params = useParams();
  const navigate = useNavigate();

  React.useEffect(() => {
    if (params.id) {
      void navigate(`/events/${params.id}`);
    }
  }, [params?.id]);

  return null;
};

const githubQuery = (
  Q: EndpointsQueryProvider<Endpoints, QueryProviderCustomQueries>,
  _conf: Configuration,
): RouteQuery => ({
  queryKey: Q.GithubRepoStats.list.getKey(undefined, {
    owner: "lies-exposed",
    repo: "lies.exposed",
  }),
  queryFn: Q.GithubRepoStats.list.fetch,
});

const commonQueries = [githubQuery];

interface EventsRouteParams {
  readonly _end?: string;
  readonly _start?: number | string;
  readonly [key: string]: unknown;
}

interface EventsRouteQuery {
  hash?: string;
  startDate?: string;
  endDate?: string;
  media?: string | string[];
  locations?: string | string[];
  _sort?: string;
  type?: string | string[];
  keywords?: string | string[];
  actors?: string | string[];
  groups?: string | string[];
  groupsMembers?: string | string[];
}

/**
 * Concrete query resolver shape used by the routes below: params and query are
 * typed per-route instead of `any`.
 */
interface RouteQuery {
  readonly queryKey: readonly unknown[];
  readonly queryFn: (...args: never[]) => Promise<unknown>;
}

type RouteQueries<P, Q> = (
  Q: EndpointsQueryProvider<Endpoints, QueryProviderCustomQueries>,
  conf: Configuration,
) => (params: P, query?: Q) => Promise<RouteQuery[]>;

/**
 * Adapts a typed route resolver to the generic `ServerRoute` contract. The
 * contract is generic over caller-chosen params/query types, so concrete
 * handlers cannot be assigned directly; this single adapter is the only cast
 * (no per-route `any`, no rule suppression).
 */
const toRouteQueries = <P, Q>(
  queries: RouteQueries<P, Q>,
): AsyncDataRoute["queries"] => queries as AsyncDataRoute["queries"];

const linkRoute: ServerRoute = {
  path: "/links/:linkId",
  route: () => {
    const params = useParams<{ linkId: UUID }>();
    if (params.linkId) {
      return <LinkTemplate linkId={params.linkId} />;
    }
    return <NotFoundPage />;
  },
  queries: toRouteQueries(
    (Q, conf) =>
      async ({ linkId }: { linkId: UUID }) =>
        Promise.resolve([
          ...commonQueries.flatMap((c) => c(Q, conf)),
          {
            queryKey: Q.Link.get.getKey({ id: linkId }),
            queryFn: Q.Link.get.fetch,
          },
        ]),
  ),
};

const linksRoute: ServerRoute = {
  path: "/links",
  route: () => <LinksPage />,
  queries: toRouteQueries(
    (Q, conf) => async () =>
      Promise.resolve([
        ...commonQueries.flatMap((c) => c(Q, conf)),
        {
          queryKey: Q.Link.list.getKey(undefined),
          queryFn: Q.Link.list.fetch,
        },
      ]),
  ),
};

export const routes: ServerRoute[] = [
  // stories (most specific - multi-segment paths)
  {
    path: "/stories/create/",
    route: () => {
      return <CreateStoryPage />;
    },
    queries: toRouteQueries(
      (Q, conf) => async () =>
        Promise.resolve([...commonQueries.flatMap((c) => c(Q, conf))]),
    ),
  },
  {
    path: "/stories/:storyId/edit",
    route: () => {
      const params = useParams<{ storyId: string }>();
      if (params.storyId) {
        return <EditStoryPage id={params.storyId} />;
      }
      return <NotFoundPage />;
    },
    queries: toRouteQueries((Q, conf) => async () => {
      return Promise.resolve([...commonQueries.flatMap((c) => c(Q, conf))]);
    }),
  },
  // Routes with single parameters (specific routes with :paramId)
  {
    path: "/scientific-studies/:id",
    route: RedirectToEventsRoute,
    redirect: "/events/:id",
  },
  {
    path: "/deaths/:id",
    route: RedirectToEventsRoute,
    redirect: "/events/:id",
  },
  {
    path: "/quotes/:id",
    route: RedirectToEventsRoute,
    redirect: "/events/:id",
  },
  {
    path: "/patents/:id",
    route: RedirectToEventsRoute,
    redirect: "/events/:id",
  },
  {
    path: "/documentaries/:id",
    route: RedirectToEventsRoute,
    redirect: "/events/:id",
  },
  {
    path: "/books/:id",
    route: RedirectToEventsRoute,
    redirect: "/events/:id",
  },
  {
    path: "/transactions/:id",
    route: RedirectToEventsRoute,
    redirect: "/events/:id",
  },
  // group page
  {
    path: "/groups/:groupId",
    route: () => {
      const params = useParams<{ groupId: UUID }>();
      if (params.groupId) {
        return <GroupTemplate groupId={params.groupId} />;
      }
      return <NotFoundPage />;
    },
    queries: toRouteQueries(
      (Q, conf) =>
        async ({ groupId }: { groupId: UUID }) =>
          Promise.resolve([
            ...commonQueries.flatMap((c) => c(Q, conf)),
            {
              queryKey: Q.Group.get.getKey({ id: groupId }),
              queryFn: Q.Group.get.fetch,
            },
            {
              queryKey: Q.GroupMember.list.getKey(
                undefined,
                {
                  group: groupId,
                },
                // false,
              ),
              queryFn: Q.GroupMember.list.fetch,
            },
            {
              queryKey: Q.Stats.list.getKey(undefined, {
                id: groupId,
                type: StatsType.members[2].literals[0],
              }),
              queryFn: Q.Stats.list.fetch,
            },
          ]),
    ),
  },
  // actors page
  {
    path: "/actors/:actorId",
    route: () => {
      const params = useParams<{ actorId: UUID }>();
      if (params.actorId) {
        return <ActorTemplate actorId={params.actorId} />;
      }
      return <NotFoundPage />;
    },
    queries: toRouteQueries(
      (Q, conf) =>
        ({ actorId }: { actorId: UUID }) =>
          Promise.resolve([
            ...commonQueries.flatMap((c) => c(Q, conf)),
            {
              queryKey: Q.Actor.get.getKey({ id: actorId }),
              queryFn: Q.Actor.get.fetch,
            },
            {
              queryKey: Q.Group.list.getKey(
                undefined,
                {
                  members: [actorId],
                  _sort: "createdAt",
                  _order: "DESC",
                  _end: "20",
                },
                // false,
              ),
              queryFn: Q.Group.list.fetch,
            },
            {
              queryKey: Q.Stats.list.getKey(undefined, {
                id: actorId,
                type: StatsType.members[1].literals[0],
              }),
              queryFn: Q.Stats.list.fetch,
            },
          ]),
    ),
  },
  // event page
  {
    path: "/events/:eventId",
    route: () => {
      const params = useParams<{ eventId: UUID }>();
      if (params.eventId) {
        return <EventTemplate eventId={params.eventId} />;
      }

      return <NotFoundPage />;
    },
    queries: toRouteQueries(
      (Q, conf) =>
        async ({ eventId }: { eventId: UUID }) => {
          const { data: event } = await Q.Event.get.fetch({ id: eventId });

          const { actors, groups, keywords, media } = getRelationIds(event);

          return [
            ...commonQueries.flatMap((c) => c(Q, conf)),
            {
              queryKey: ["event", { id: eventId }, true, true],
              queryFn: () => Promise.resolve(event),
            },
            {
              queryKey: Q.Actor.list.getKey(
                undefined,
                {
                  ids: actors,
                  _end: actors.length.toString(),
                },
                true,
              ),
              queryFn: Q.Actor.list.fetch,
            },
            {
              queryKey: Q.Media.list.getKey(
                undefined,
                {
                  ids: media,
                  _end: media.length.toString(),
                },
                true,
              ),
              queryFn: Q.Media.list.fetch,
            },
            {
              queryKey: Q.Link.list.getKey(
                undefined,
                {
                  ids: event.links,
                  _end: event.links.length.toString(),
                },
                true,
              ),
              queryFn: Q.Link.list.fetch,
            },
            {
              queryKey: Q.Area.list.getKey(
                undefined,
                {
                  ids:
                    "location" in event.payload &&
                    Schema.is(UUID)(event.payload.location)
                      ? [event.payload.location]
                      : [],
                  _end: "1",
                },
                true,
              ),
              queryFn: Q.Area.list.fetch,
            },
            {
              queryKey: Q.Keyword.list.getKey(
                undefined,
                {
                  ids: keywords,
                  _end: keywords.length.toString(),
                },
                // true,
              ),
              queryFn: Q.Keyword.list.fetch,
            },
            {
              queryKey: getSearchEventsQueryKey({
                keywords,
                exclude: [event.id],
                _start: 0,
                _end: 3,
              }),
              queryFn: Q.Event.Custom.SearchEvents.fetch,
            },
            {
              queryKey: getSearchEventsQueryKey({
                actors,
                exclude: [event.id],
                _start: 0,
                _end: 3,
              }),
              queryFn: Q.Event.Custom.SearchEvents.fetch,
            },
            {
              queryKey: getSearchEventsQueryKey({
                groups,
                _start: 0,
                _end: 3,
                exclude: [event.id],
              }),
              queryFn: Q.Event.Custom.SearchEvents.fetch,
            },
          ];
        },
    ),
  },
  // keywords
  {
    path: "/keywords/:keywordId",
    route: () => {
      const params = useParams<{ keywordId: UUID }>();
      if (params.keywordId) {
        return <KeywordTemplate keywordId={params.keywordId} />;
      }
      return <NotFoundPage />;
    },
    queries: toRouteQueries(
      (Q, conf) =>
        async ({ keywordId }: { keywordId: UUID }) => {
          return Promise.resolve([
            ...commonQueries.flatMap((c) => c(Q, conf)),
            {
              queryKey: Q.Keyword.get.getKey({ id: keywordId }),
              queryFn: Q.Keyword.get.fetch,
            },
            {
              queryKey: Q.Stats.list.getKey(
                undefined,
                {
                  id: keywordId,
                  type: StatsType.members[0].literals[0],
                },
                // true,
              ),
              queryFn: Q.Stats.list.fetch,
            },
          ]);
        },
    ),
  },
  // areas
  {
    path: "/areas/:areaId",
    route: () => {
      const params = useParams<{ areaId: UUID }>();
      if (params.areaId) {
        return <AreaTemplate areaId={params.areaId} />;
      }
      return <NotFoundPage />;
    },
    queries: toRouteQueries(
      (Q, conf) =>
        async ({ areaId }: { areaId: UUID }) =>
          Promise.resolve([
            ...commonQueries.flatMap((c) => c(Q, conf)),
            {
              queryKey: Q.Area.get.getKey({ id: areaId }),
              queryFn: Q.Area.get.fetch,
            },
          ]),
    ),
  },
  // media
  {
    path: "/media/:mediaId",
    route: () => {
      const params = useParams<{ mediaId: UUID }>();
      if (params.mediaId) {
        return <MediaTemplate mediaId={params.mediaId} />;
      }
      return <NotFoundPage />;
    },
    queries: toRouteQueries(
      (Q, conf) =>
        async ({ mediaId }: { mediaId: UUID }) =>
          Promise.resolve([
            ...commonQueries.flatMap((c) => c(Q, conf)),
            {
              queryKey: Q.Media.get.getKey({ id: mediaId }),
              queryFn: Q.Media.get.fetch,
            },
          ]),
    ),
  },
  // links
  linkRoute,
  {
    path: "/stories/:storyPath",
    route: () => {
      const params = useParams<{ storyPath: string }>();
      if (params.storyPath) {
        return <StoryTemplate storyPath={params.storyPath} />;
      }
      return <NotFoundPage />;
    },
    queries: toRouteQueries(
      (Q, conf) =>
        async ({ storyPath }: { storyPath: string }) => {
          const storyParams = { path: storyPath };
          const storyKey = Q.Story.list.getKey(undefined, storyParams);
          const story = await Q.Story.list
            .fetch(undefined, storyParams)
            .then((r) => r.data[0]);

          const mostRecentStoriesParams = {
            exclude: [story.id],
            _end: "3",
            _sort: "updatedAt",
            _order: "DESC" as const,
          };
          const mostRecentStoriesKey = Q.Story.list.getKey(
            undefined,
            mostRecentStoriesParams,
          );

          const storyRelatedKeywordsParams = {
            ids: story.keywords,
            _end: story.keywords.length.toString(),
            _sort: "updatedAt",
            _order: "DESC" as const,
          };
          const storyRelatedKeywordsKey = Q.Keyword.list.getKey(
            undefined,
            storyRelatedKeywordsParams,
          );

          return [
            ...commonQueries.flatMap((c) => c(Q, conf)),
            {
              queryKey: storyKey,
              queryFn: () => Promise.resolve(story),
            },
            {
              queryKey: mostRecentStoriesKey,
              queryFn: Q.Story.list.fetch,
            },
            {
              queryKey: storyRelatedKeywordsKey,
              queryFn: Q.Keyword.list.fetch,
            },
          ];
        },
    ),
  },
  // Routes without parameters (less specific)
  // groups
  {
    path: "/groups",
    route: () => <GroupsPage />,
    queries: toRouteQueries(
      (Q, conf) => async () =>
        Promise.resolve([
          ...commonQueries.flatMap((c) => c(Q, conf)),
          {
            queryKey: Q.Page.Custom.GetPageContentByPath.getKey("groups"),
            queryFn: ({ queryKey }: { queryKey: string[] }) =>
              Q.Page.Custom.GetPageContentByPath.fetch(queryKey[1]),
          },
          {
            queryKey: Q.Group.list.getKey(
              undefined,
              {
                _sort: "id",
                _order: "ASC",
              },
              // false,
            ),
            queryFn: Q.Group.list.fetch,
          },
        ]),
    ),
  },
  // actors
  {
    path: "/actors",
    route: () => <ActorsPage />,
    queries: toRouteQueries(
      (Q, conf) => async () =>
        Promise.resolve([
          ...commonQueries.flatMap((c) => c(Q, conf)),
          {
            queryKey: Q.Page.Custom.GetPageContentByPath.getKey("actors"),
            queryFn: ({ queryKey }: { queryKey: string[] }) =>
              Q.Page.Custom.GetPageContentByPath.fetch(queryKey[1]),
          },
          {
            queryKey: Q.Actor.list.getKey(undefined),
            queryFn: Q.Actor.list.fetch,
          },
        ]),
    ),
  },
  // events
  {
    path: "/events",
    route: () => <EventsPage />,
    queries: toRouteQueries(
      (Q, conf) =>
        async (_params: EventsRouteParams, query?: EventsRouteQuery) => {
          const q = hashToQuery(query?.hash) as Record<
            string,
            string | string[]
          >;

          q.hash = query?.hash ?? "";
          q.startDate = query?.startDate ?? "";
          q.endDate = query?.endDate ?? "";
          q.media = query?.media ?? [];
          q.locations = query?.locations ?? [];
          q._sort = q._sort ?? "date";
          q.type = q.type ?? EventType.members.map((t) => t.literals[0]);
          q.keywords = q.keywords ?? [];
          q.actors = q.actors ?? [];
          q.groups = q.groups ?? [];
          q.groupsMembers = q.groupsMembers ?? [];

          const { hash: _droppedHash, ...searchEventsQuery } = q;

          return Promise.resolve([
            ...commonQueries.flatMap((c) => c(Q, conf)),
            {
              queryKey: Q.Event.Custom.SearchEvents.getKey(
                undefined,
                {
                  ...searchEventsQuery,
                  _start: "0",
                  _end: "20",
                } satisfies Parameters<
                  typeof Q.Event.Custom.SearchEvents.getKey
                >[1],
                false,
              ),
              queryFn: Q.Event.Custom.SearchEvents.fetch,
            },
            {
              queryKey: Q.Actor.list.getKey(
                undefined,
                {
                  ids: q.actors,
                  _end:
                    (
                      q as Record<string, unknown[]>
                    ).actors?.length.toString() ?? "0",
                },
                // true,
              ),
              queryFn: Q.Actor.list.fetch,
            },
            {
              queryKey: Q.Group.list.getKey(
                undefined,
                {
                  ids: q.groups,
                  _end:
                    (
                      q as Record<string, unknown[]>
                    ).groups?.length.toString() ?? "0",
                },
                // true,
              ),
              queryFn: Q.Group.list.fetch,
            },
            {
              queryKey: Q.GroupMember.list.getKey(
                undefined,
                {
                  ids: q.groupsMembers,
                  _end:
                    (q as Record<string, unknown[]>)[
                      // eslint-disable-next-line @typescript-eslint/dot-notation -- dynamic Record key
                      "groupsMembers"
                    ]?.length.toString() ?? "0",
                },
                // true,
              ),
              queryFn: Q.GroupMember.list.fetch,
            },
            {
              queryKey: Q.Keyword.list.getKey(
                undefined,
                {
                  ids: q.keywords,
                  _sort: "updatedAt",
                  _order: "DESC",
                  _end:
                    (q as Record<string, unknown[]>)[
                      // eslint-disable-next-line @typescript-eslint/dot-notation -- dynamic Record key
                      "keywords"
                    ]?.length.toString() ?? "0",
                },
                // true,
              ),
              queryFn: Q.Keyword.list.fetch,
            },
            {
              queryKey: getSearchEventsInfiniteQueryKey(q),
              queryFn: Q.Event.Custom.SearchEvents.fetch,
            },
          ]);
        },
    ),
  },
  {
    path: "/books",
    route: () => <BooksPage />,
    queries: toRouteQueries(
      (Q, conf) => async () =>
        Promise.resolve([
          ...commonQueries.flatMap((c) => c(Q, conf)),
          {
            queryKey: Q.Event.Custom.SearchEvents.getKey(
              undefined,
              {
                eventType: [BOOK.literals[0]],
                _start: "0",
                _end: "20",
              },
              false,
            ),
            queryFn: Q.Event.Custom.SearchEvents.fetch,
          },
        ]),
    ),
  },
  {
    path: "/documentaries",
    route: () => <DocumentariesPage />,
    queries: toRouteQueries(
      (Q, conf) => async () =>
        Promise.resolve([
          ...commonQueries.flatMap((c) => c(Q, conf)),
          {
            queryKey: Q.Event.Custom.SearchEvents.getKey(
              undefined,
              {
                eventType: [DOCUMENTARY.literals[0]],
                _start: "0",
                _end: "20",
              },
              false,
            ),
            queryFn: Q.Event.Custom.SearchEvents.fetch,
          },
        ]),
    ),
  },
  // keywords
  {
    path: "/keywords",
    route: () => <KeywordsPage />,
    queries: toRouteQueries(
      (Q, conf) => async () =>
        Promise.resolve([...commonQueries.flatMap((c) => c(Q, conf))]),
    ),
  },
  // areas
  {
    path: "/areas",
    route: () => <AreasPage />,
    queries: toRouteQueries(
      (Q, conf) => async () =>
        Promise.resolve([
          ...commonQueries.flatMap((c) => c(Q, conf)),
          {
            queryKey: Q.Page.Custom.GetPageContentByPath.getKey("areas"),
            queryFn: ({ queryKey }: { queryKey: string[] }) =>
              Q.Page.Custom.GetPageContentByPath.fetch(queryKey[1]),
          },
          {
            queryKey: Q.Area.list.getKey(undefined, undefined),
            queryFn: Q.Area.list.fetch,
          },
        ]),
    ),
  },
  // media
  {
    path: "/media",
    route: () => <MediaPage />,
    queries: toRouteQueries(
      (Q, conf) => async () =>
        Promise.resolve([
          ...commonQueries.flatMap((c) => c(Q, conf)),
          {
            queryKey: Q.Page.Custom.GetPageContentByPath.getKey("media"),
            queryFn: ({ queryKey }: { queryKey: string[] }) =>
              Q.Page.Custom.GetPageContentByPath.fetch(queryKey[1]),
          },
          {
            queryKey: Q.Media.list.getKey(undefined, undefined),
            queryFn: Q.Media.list.fetch,
          },
        ]),
    ),
  },
  // links
  linksRoute,
  // stories
  {
    path: "/stories",
    route: () => <BlogPage />,
    queries: toRouteQueries((Q, conf) => async () => {
      return Promise.resolve([
        ...commonQueries.flatMap((c) => c(Q, conf)),
        {
          queryKey: Q.Page.Custom.GetPageContentByPath.getKey("stories"),
          queryFn: ({ queryKey }: { queryKey: string[] }) =>
            Q.Page.Custom.GetPageContentByPath.fetch(queryKey[1]),
        },
        {
          queryKey: Q.Story.list.getKey(
            undefined,
            {
              draft: "false",
              exclude: [],
              _sort: "id",
              _order: "DESC",
              _end: "20",
            },
            // false,
          ),
          queryFn: Q.Story.list.fetch,
        },
      ]);
    }),
  },
  // profile (wildcard to allow react-admin to handle nested routes like /profile/login)
  // SSR uses path-to-regexp v8 syntax, client uses React Router v7 syntax
  {
    path: import.meta.env?.SSR ? "/profile{/*path}" : "/profile/*",
    route: () => <ProfilePage />,
    queries: () => async () => Promise.resolve([]),
  },
  {
    path: "/logout",
    route: () => <LogoutPage />,
    queries: () => async () => Promise.resolve([]),
  },
  // author dashboard (phase 7, HOM-2103): my stories (published + drafts).
  // Data flow: users/me → creator id → stories filtered by creator.
  {
    path: "/author",
    route: () => <AuthorDashboard />,
    queries: toRouteQueries((Q, conf) => async () => {
      const { data: me } = await Q.User.Custom.GetUserMe.fetch(undefined);
      return Promise.resolve([
        ...commonQueries.flatMap((c) => c(Q, conf)),
        {
          queryKey: Q.User.Custom.GetUserMe.getKey(undefined),
          queryFn: Q.User.Custom.GetUserMe.fetch,
        },
        {
          queryKey: Q.Story.list.getKey(undefined, {
            creator: me.id,
            _sort: "updatedAt",
            _order: "DESC",
            _end: "20",
          }),
          queryFn: Q.Story.list.fetch,
        },
      ]);
    }),
  },
  {
    path: "/healthcheck",
    route: () => <div>OK</div>,
    queries: () => async () => Promise.resolve([]),
  },
  // Catch-all route (least specific - must be second to last)
  {
    path: "/:customPath",
    route: () => {
      const params = useParams<{ customPath: string }>();

      if (params.customPath) {
        return <PageTemplate customPath={params.customPath} />;
      }

      return <NotFoundPage />;
    },
    queries: toRouteQueries(
      (Q, conf) =>
        async ({ customPath }: { customPath: string }) =>
          Promise.resolve([
            ...commonQueries.flatMap((c) => c(Q, conf)),
            {
              queryKey: Q.Page.list.getKey(
                undefined,
                pageByPathQuery(customPath),
              ),
              queryFn: Q.Page.list.fetch,
            },
          ]),
    ),
  },
  // Root route (must be last as fallback)
  {
    path: "/",
    route: () => <IndexPage />,
    queries: toRouteQueries(
      (Q, conf) => async () =>
        Promise.resolve([
          ...commonQueries.map((c) => c(Q, conf)),
          // CMS page content (HomePage PageContentBox, path "index").
          {
            queryKey: Q.Page.Custom.GetPageContentByPath.getKey("index"),
            queryFn: ({ queryKey }: { queryKey: string[] }) =>
              Q.Page.Custom.GetPageContentByPath.fetch(queryKey[1]),
          },
          // KeywordCloudHero: Q.Keyword.Custom.Distribution
          // useQuery(undefined, { _start: "0", _end: "40" }).
          {
            queryKey: Q.Keyword.Custom.Distribution.getKey(undefined, {
              _start: "0",
              _end: "40",
            }),
            queryFn: Q.Keyword.Custom.Distribution.fetch,
          },
          // EventsTimelineList: Q.Event.Custom.SearchEvents
          // useQuery(undefined, { _sort: "updatedAt", _order: "DESC",
          // _start: "0", _end: "10" }) — "last updated" ordering.
          {
            queryKey: Q.Event.Custom.SearchEvents.getKey(undefined, {
              _sort: "updatedAt",
              _order: "DESC",
              _start: "0",
              _end: "10",
            }),
            queryFn: Q.Event.Custom.SearchEvents.fetch,
          },
          // StoryCardGrid: Q.Story.list useQuery(undefined,
          // { _sort: "updatedAt", _order: "DESC", _start: "0", _end: "3" },
          // true, "home-story-card-grid").
          {
            queryKey: Q.Story.list.getKey(
              undefined,
              {
                _sort: "updatedAt",
                _order: "DESC",
                _start: "0",
                _end: "3",
              },
              true,
              "home-story-card-grid",
            ),
            queryFn: Q.Story.list.fetch,
          },
          // ActorAvatarGrid: Q.Actor.list useQuery(undefined,
          // { _sort: "updatedAt", _order: "DESC", _start: "0", _end: "20" },
          // true, "home-actor-avatar-grid").
          {
            queryKey: Q.Actor.list.getKey(
              undefined,
              {
                _sort: "updatedAt",
                _order: "DESC",
                _start: "0",
                _end: "20",
              },
              true,
              "home-actor-avatar-grid",
            ),
            queryFn: Q.Actor.list.fetch,
          },
          // OrganizationLogoRow: Q.Group.list useQuery(undefined,
          // { _sort: "updatedAt", _order: "DESC", _start: "0", _end: "20" },
          // true, "home-organization-logo-row").
          {
            queryKey: Q.Group.list.getKey(
              undefined,
              {
                _sort: "updatedAt",
                _order: "DESC",
                _start: "0",
                _end: "20",
              },
              true,
              "home-organization-logo-row",
            ),
            queryFn: Q.Group.list.fetch,
          },
          // MediaList: Q.Media.list useQuery(undefined, { _sort: "createdAt",
          // _order: "DESC", _start: "0", _end: "9" }, true,
          // "home-media-list").
          {
            queryKey: Q.Media.list.getKey(
              undefined,
              {
                _sort: "createdAt",
                _order: "DESC",
                _start: "0",
                _end: "9",
              },
              true,
              "home-media-list",
            ),
            queryFn: Q.Media.list.fetch,
          },
        ]),
    ),
  },
];
