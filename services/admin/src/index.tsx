import { config, dom } from "@fortawesome/fontawesome-svg-core";
import { getAuthFromLocalStorage } from "@liexp/ui/lib/client/api.js";
import { AgentAPIContext } from "@liexp/ui/lib/context/AgentAPIContext.js";
import { ConfigurationContext } from "@liexp/ui/lib/context/ConfigurationContext.js";
import { DataProviderContext } from "@liexp/ui/lib/context/DataProviderContext.js";
import { ThemeContextProvider } from "@liexp/ui/lib/context/ThemeContext.js";
import * as Sentry from "@sentry/react";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { APIRESTClient } from "@ts-endpoint/react-admin";
import debug from "debug";
import * as React from "react";
import * as ReactDOM from "react-dom/client";
import {
  isChunkLoadErrorMessage,
  lazyWithChunkRetry,
  reloadForStaleChunks,
} from "./components/lazyWithChunkRetry.js";
import { configuration } from "./configuration/index.js";
import reportWebVitals from "./reportWebVitals.js";
// import { ReactQueryDevtools } from "@tanstack/react-query-devtools";

config.autoAddCss = false;

debug.enable(import.meta.env.VITE_DEBUG ?? "@liexp:*:error");

if (import.meta.env.VITE_SENTRY_DSN) {
  Sentry.init({
    dsn: import.meta.env.VITE_SENTRY_DSN,
    release: import.meta.env.VITE_VERSION,
    environment: import.meta.env.VITE_NODE_ENV,
    // Passing `integrations: []` replaces the SDK's default integration set
    // instead of adding to it, dropping GlobalHandlers (window.onerror /
    // unhandledrejection) — only React render errors (caught by
    // Sentry.ErrorBoundary below) were ever reaching Bugsink. Omitting the
    // key keeps the defaults.
    tracesSampleRate: 0,
  });
}

// watch for font awesome icons
dom.watch();

import "@liexp/ui/lib/components/Common/Icons/library.js";

// import main css
import "./index.css";

const AdminPage = lazyWithChunkRetry(() => import("./AdminPage.js"));

// Safety net for dynamically imported modules we don't wrap (e.g. chunks
// loaded inside third-party libraries such as the BlockNote editor). A stale
// chunk request reloads the page once so the tab picks up the new build.
window.addEventListener("error", (event: ErrorEvent) => {
  if (isChunkLoadErrorMessage(event.message)) {
    reloadForStaleChunks();
  }
});
window.addEventListener(
  "unhandledrejection",
  (event: PromiseRejectionEvent) => {
    const reason = event.reason;
    const message = reason instanceof Error ? reason.message : String(reason);
    if (isChunkLoadErrorMessage(message)) {
      reloadForStaleChunks();
    }
  },
);

const container =
  document.getElementById("root") ?? document.createElement("div");

const root = ReactDOM.createRoot(container);
root.render(
  <React.StrictMode>
    <Sentry.ErrorBoundary>
      <ConfigurationContext.Provider value={configuration}>
        <DataProviderContext.Provider
          value={(() => {
            const client = APIRESTClient({
              url: import.meta.env.VITE_API_URL,
              getAuth: getAuthFromLocalStorage,
            });
            client.client.interceptors.response.use(
              (response) => response,
              (error) => {
                if (error.response?.status === 401) {
                  localStorage.removeItem("auth");
                  localStorage.removeItem("user");
                  window.location.href = "/#/login";
                }
                return Promise.reject(
                  error instanceof Error ? error : new Error(String(error)),
                );
              },
            );
            client.client.defaults.paramsSerializer = (
              params: Record<string, unknown>,
            ) => {
              const parts: string[] = [];
              for (const [key, value] of Object.entries(params)) {
                if (value === undefined || value === null) continue;
                if (Array.isArray(value)) {
                  for (const v of value) {
                    parts.push(
                      `${encodeURIComponent(key)}[]=${encodeURIComponent(String(v))}`,
                    );
                  }
                } else {
                  parts.push(
                    `${encodeURIComponent(key)}=${encodeURIComponent(value as string)}`,
                  );
                }
              }
              return parts.join("&");
            };
            return client;
          })()}
        >
          <AgentAPIContext.Provider
            value={APIRESTClient({
              url: "/api/proxy/agent",
              getAuth: getAuthFromLocalStorage,
            })}
          >
            <QueryClientProvider client={new QueryClient()}>
              <ThemeContextProvider>
                <AdminPage />
                {/* {import.meta.env.DEV && <ReactQueryDevtools initialIsOpen={true} />} */}
              </ThemeContextProvider>
            </QueryClientProvider>
          </AgentAPIContext.Provider>
        </DataProviderContext.Provider>
      </ConfigurationContext.Provider>
    </Sentry.ErrorBoundary>
  </React.StrictMode>,
);

// If you want to start measuring performance in your app, pass a function
// to log results (for example, reportWebVitals(console.log))
// or send to an analytics endpoint. Learn more: https://bit.ly/CRA-vitals
reportWebVitals();
