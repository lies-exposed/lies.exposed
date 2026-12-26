import { DataProviderContext } from "@liexp/ui/lib/context/DataProviderContext.js";
import { type APIRESTClient } from "@ts-endpoint/react-admin";
import * as React from "react";
import {
  actorFixture,
  emptyActorFixture,
  emptyFlowGraphFixture,
  emptyGroupFixture,
  emptyStatsFixture,
  flowGraphFixture,
  groupFixture,
  groupMemberFixture,
  keywordFixture,
  mediaFixture,
  statsFixture,
} from "./fixtures.js";

/**
 * Story modes for the mock DataProvider (HOM-2099 visual QA):
 *
 * - "loaded"  — fixtures resolve normally (full detail pages)
 * - "empty"   — empty fallback states (HomeEmptyState, empty stats/graph)
 * - "loading" — template-level queries hang so DetailPageSkeleton stays visible
 * - "error"   — template-level queries reject so ResettableErrorBox renders
 */
export type MockMode = "loaded" | "empty" | "loading" | "error";

type Fixture = Record<string, unknown>;

const listOutput = (data: Fixture[]) => ({ data, total: data.length });

const singleOutput = (data: Fixture) => ({ data });

const hang = <T,>(): Promise<T> => new Promise<T>(() => undefined);

const fail = (): Promise<never> =>
  Promise.reject(new Error("Mock API failure (storybook QA)"));

interface Route {
  method: string;
  pattern: RegExp;
  /** Resolve fixture data for a mode; `hang`/`fail` sentinel objects included. */
  resolve: (mode: MockMode) => Fixture | "hang" | "fail";
}

const routes: Route[] = [
  {
    method: "GET",
    pattern: /^\/actors$/,
    resolve: (mode) =>
      mode === "empty"
        ? listOutput([emptyActorFixture])
        : listOutput([actorFixture]),
  },
  {
    method: "GET",
    pattern: /^\/actors\/[^/]+$/,
    resolve: (mode) =>
      mode === "empty"
        ? singleOutput(emptyActorFixture)
        : singleOutput(actorFixture),
  },
  {
    method: "GET",
    pattern: /^\/groups$/,
    resolve: (mode) => {
      if (mode === "loading") return "hang";
      if (mode === "error") return "fail";
      return mode === "empty" ? listOutput([]) : listOutput([groupFixture]);
    },
  },
  {
    method: "GET",
    pattern: /^\/groups\/[^/]+$/,
    resolve: (mode) => {
      if (mode === "loading") return "hang";
      if (mode === "error") return "fail";
      return mode === "empty"
        ? singleOutput(emptyGroupFixture)
        : singleOutput(groupFixture);
    },
  },
  {
    method: "GET",
    pattern: /^\/groups-members$/,
    resolve: (mode) => {
      if (mode === "loading") return "hang";
      if (mode === "error") return "fail";
      return mode === "empty"
        ? listOutput([])
        : listOutput([groupMemberFixture]);
    },
  },
  {
    method: "GET",
    pattern: /^\/stats$/,
    resolve: (mode) => {
      if (mode === "loading") return "hang";
      if (mode === "error") return "fail";
      return mode === "empty"
        ? listOutput([emptyStatsFixture])
        : listOutput([statsFixture]);
    },
  },
  {
    method: "GET",
    pattern: /^\/graphs\/flows\/[^/]+\/[^/]+$/,
    resolve: (mode) => {
      if (mode === "loading") return "hang";
      if (mode === "error") return "fail";
      return mode === "empty"
        ? singleOutput(emptyFlowGraphFixture)
        : singleOutput(flowGraphFixture);
    },
  },
  {
    method: "GET",
    pattern: /^\/networks\/[^/]+$/,
    resolve: (mode) => {
      if (mode === "loading") return "hang";
      if (mode === "error") return "fail";
      return mode === "empty"
        ? singleOutput(emptyFlowGraphFixture)
        : singleOutput(flowGraphFixture);
    },
  },
  {
    method: "GET",
    pattern: /^\/keywords$/,
    resolve: (mode) => {
      if (mode === "loading") return "hang";
      if (mode === "error") return "fail";
      return mode === "empty" ? listOutput([]) : listOutput([keywordFixture]);
    },
  },
  {
    method: "GET",
    pattern: /^\/actor-relations\/tree\/[^/]+$/,
    resolve: (mode) => {
      if (mode === "loading") return "hang";
      if (mode === "error") return "fail";
      return singleOutput({ nodes: [], links: [] });
    },
  },
  {
    method: "GET",
    pattern: /^\/events\/search$/,
    resolve: (mode) => {
      if (mode === "loading") return "hang";
      if (mode === "error") return "fail";
      return singleOutput({
        events: [],
        total: 0,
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
        actors: [actorFixture],
        groups: [groupFixture],
        groupsMembers: [groupMemberFixture],
        media: [mediaFixture],
        keywords: [keywordFixture],
        links: [],
        firstDate: undefined,
        lastDate: undefined,
      });
    },
  },
];

const routeRequest = (
  config: { method?: string; url?: string },
  mode: MockMode,
): Promise<Fixture> => {
  const method = (config.method ?? "GET").toUpperCase();
  const url = (config.url ?? "").split("?")[0];

  const route = routes.find((r) => r.method === method && r.pattern.test(url));

  if (!route) {
    // Unknown endpoints get a benign empty list payload.
    return Promise.resolve(listOutput([]));
  }

  const resolved = route.resolve(mode);
  if (resolved === "hang") return hang<Fixture>();
  if (resolved === "fail") return fail();
  return Promise.resolve(resolved);
};

const createMockClient = (mode: MockMode): APIRESTClient => {
  const request = <T,>(config: {
    method?: string;
    url?: string;
    params?: unknown;
    data?: unknown;
  }): Promise<{ data: T }> => {
    // The resource client lifts axios-style responses: it reads `.data`
    // off the response before handing it to the endpoint output codec,
    // so wrap the codec payload in one extra layer.
    return routeRequest(config, mode).then((payload) => ({
      data: payload as T,
    }));
  };

  return {
    client: { request } as APIRESTClient["client"],
    request: request as APIRESTClient["request"],
    get: (<R,>(url: string, _params?: unknown) =>
      Promise.resolve(
        request<{ data: R }>({ method: "GET", url }),
      ) as Promise<R>) as APIRESTClient["get"],
    put: ((url: string, data?: unknown) =>
      Promise.resolve({
        data,
        status: 200,
        statusText: "OK",
        headers: {},
        config: {},
      }) as Promise<
        ReturnType<APIRESTClient["put"]> extends Promise<infer R> ? R : never
      >) as APIRESTClient["put"],
    post: ((url: string, data?: unknown) =>
      Promise.resolve({
        data,
        status: 201,
        statusText: "Created",
        headers: {},
        config: {},
      }) as Promise<
        ReturnType<APIRESTClient["post"]> extends Promise<infer R> ? R : never
      >) as APIRESTClient["post"],
    getList: ((resource: string, params: unknown) =>
      Promise.resolve({
        data: [],
        total: 0,
        page: 1,
        perPage: 10,
        totalPages: 1,
        range: { from: 0, to: 0 },
        ...((params as Record<string, unknown>) ?? {}),
      }) as Promise<
        ReturnType<APIRESTClient["getList"]> extends Promise<infer R>
          ? R
          : never
      >) as APIRESTClient["getList"],
    getOne: ((resource: string, params: unknown) =>
      Promise.resolve({
        data: { id: (params as { id?: string })?.id ?? "1" },
      }) as Promise<
        ReturnType<APIRESTClient["getOne"]> extends Promise<infer R> ? R : never
      >) as APIRESTClient["getOne"],
    getMany: ((resource: string, params: unknown) =>
      Promise.resolve({
        data: ((params as { ids?: string[] })?.ids ?? []).map((id) => ({ id })),
      }) as Promise<
        ReturnType<APIRESTClient["getMany"]> extends Promise<infer R>
          ? R
          : never
      >) as APIRESTClient["getMany"],
    getManyReference: ((resource: string, params: unknown) =>
      Promise.resolve({
        data: [],
        total: 0,
        page: 1,
        perPage: 10,
        totalPages: 1,
        range: { from: 0, to: 0 },
        ...((params as Record<string, unknown>) ?? {}),
      }) as Promise<
        ReturnType<APIRESTClient["getManyReference"]> extends Promise<infer R>
          ? R
          : never
      >) as APIRESTClient["getManyReference"],
    update: ((resource: string, params: unknown) =>
      Promise.resolve({ data: params }) as Promise<
        ReturnType<APIRESTClient["update"]> extends Promise<infer R> ? R : never
      >) as APIRESTClient["update"],
    updateMany: ((resource: string, params: unknown) =>
      Promise.resolve({
        data: (params as { ids?: string[] })?.ids ?? [],
      }) as Promise<
        ReturnType<APIRESTClient["updateMany"]> extends Promise<infer R>
          ? R
          : never
      >) as APIRESTClient["updateMany"],
    create: ((resource: string, params: unknown) =>
      Promise.resolve({ data: { id: "1", ...(params as object) } }) as Promise<
        ReturnType<APIRESTClient["create"]> extends Promise<infer R> ? R : never
      >) as APIRESTClient["create"],
    delete: ((resource: string, params: unknown) =>
      Promise.resolve({ data: params }) as Promise<
        ReturnType<APIRESTClient["delete"]> extends Promise<infer R> ? R : never
      >) as APIRESTClient["delete"],
    deleteMany: ((_resource: string, params: unknown) =>
      Promise.resolve({
        data: (params as { ids?: string[] })?.ids ?? [],
      }) as Promise<
        ReturnType<APIRESTClient["deleteMany"]> extends Promise<infer R>
          ? R
          : never
      >) as APIRESTClient["deleteMany"],
  };
};

interface MockDataProviderProps {
  mode?: MockMode;
  children: React.ReactNode;
}

/**
 * Wraps stories with a DataProviderContext backed by an in-memory mock client
 * so detail-page states can be screenshotted without a live API (HOM-2099).
 */
export const MockDataProvider: React.FC<MockDataProviderProps> = ({
  mode = "loaded",
  children,
}) => {
  const client = React.useMemo(() => createMockClient(mode), [mode]);
  return (
    <DataProviderContext.Provider value={client}>
      {children}
    </DataProviderContext.Provider>
  );
};

export default MockDataProvider;
