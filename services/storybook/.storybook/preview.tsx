import createCache from "@emotion/cache";
import { CacheProvider } from "@emotion/react";
import { config, dom } from "@fortawesome/fontawesome-svg-core";
import { getAuthFromLocalStorage } from "@liexp/ui/lib/client/api.js";
import { HelmetProvider } from "@liexp/ui/lib/components/SEO.js";
import {
  ConfigurationContext,
  defaultConfiguration,
} from "@liexp/ui/lib/context/ConfigurationContext.js";
import { DataProviderContext } from "@liexp/ui/lib/context/DataProviderContext.js";
import { ThemeContextProvider } from "@liexp/ui/lib/context/ThemeContext.js";
import {
  ECOTheme,
  ECOThemeDark,
  ThemeProvider,
} from "@liexp/ui/lib/theme/index.js";
import { CssBaseline } from "@mui/material";
import {
  type Decorator,
  type Parameters,
  type Preview,
} from "@storybook/react-vite";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { APIRESTClient } from "@ts-endpoint/react-admin";
import * as React from "react";

// styles
import "@liexp/ui/lib/components/Common/Icons/library.js";
import "@liexp/ui/assets/main.css";
import "@liexp/ui/assets/blocknote.css";

config.autoAddCss = false;

// watch for font awesome icons
dom.watch();

const apiUrl = import.meta.env.VITE_API_URL ?? "http://api.liexp.dev/v1";

const apiProvider = APIRESTClient({
  url: apiUrl,
  getAuth: getAuthFromLocalStorage,
});

// Fast retries so the "error" QA stories settle into isError quickly
// (default retry is 3x exponential backoff, ~7s — too slow for screenshots).
const qc = new QueryClient({
  defaultOptions: {
    queries: {
      retry: 1,
      retryDelay: 200,
    },
  },
});

const cache = createCache({ key: "css", prepend: true });

const withThemeProvider: Decorator = (Story, context) => {
  // Theme global (light/dark) drives the MUI theme so both palettes can be
  // checked visually (HOM-2099). Falls back to dark to match initialGlobals.
  const theme = context.globals.theme === "light" ? ECOTheme : ECOThemeDark;
  const mode = context.globals.theme === "light" ? "light" : "dark";
  return (
    <ConfigurationContext.Provider
      value={{
        ...defaultConfiguration,
        platforms: {
          ...defaultConfiguration.platforms,
          api: {
            ...defaultConfiguration.platforms.api,
            url: apiUrl,
          },
        },
      }}
    >
      <DataProviderContext.Provider value={apiProvider}>
        <HelmetProvider>
          <CacheProvider value={cache}>
            <QueryClientProvider client={qc}>
              <ThemeContextProvider defaultMode={mode}>
                <ThemeProvider theme={theme}>
                  {/* Inside ThemeProvider so the baseline picks up the
                      active ECO palette (body bg/text/font). */}
                  <CssBaseline />
                  <Story {...context} />
                </ThemeProvider>
              </ThemeContextProvider>
            </QueryClientProvider>
          </CacheProvider>
        </HelmetProvider>
      </DataProviderContext.Provider>
    </ConfigurationContext.Provider>
  );
};

const parameters: Parameters = {
  actions: { argTypesRegex: "^on[A-Z].*" },
  controlPanel: true,
};

const decorators: Decorator[] = [withThemeProvider];

const preview: Preview = {
  initialGlobals: {
    theme: "dark",
  },
  globalTypes: {
    theme: {
      description: "Colour palette used by the stories (light/dark).",
      defaultValue: "dark",
      toolbar: {
        title: "Theme",
        icon: "circlehollow",
        items: [
          { value: "light", title: "Light", icon: "sun" },
          { value: "dark", title: "Dark", icon: "moon" },
        ],
        showName: true,
      },
    },
  },
  tags: ["autodocs"],
  parameters,
  decorators,
};

export default preview;
