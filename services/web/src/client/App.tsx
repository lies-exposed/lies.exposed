import { ErrorBox } from "@liexp/ui/lib/components/Common/ErrorBox.js";
import { FullSizeLoader } from "@liexp/ui/lib/components/Common/FullSizeLoader.js";
import { Footer } from "@liexp/ui/lib/components/Footer.js";
import SEO from "@liexp/ui/lib/components/SEO.js";
import { HomeFooter } from "@liexp/ui/lib/components/home/index.js";
import { Grid, useMuiMediaQuery } from "@liexp/ui/lib/components/mui/index.js";
import { useTheme } from "@liexp/ui/lib/theme/index.js";
import * as Sentry from "@sentry/react";
import * as React from "react";
import { ErrorBoundary } from "react-error-boundary";
import { Route, Routes } from "react-router";
import AppHeader, { logo192 } from "./components/header/AppHeader.js";
import { routes } from "./routes.js";
import { webLogger } from "./utils/logger.utils.js";

// Lazy load 404 page to ensure it's in its own chunk
const NotFoundPage = React.lazy(() => import("./pages/404.js"));

import "@liexp/ui/lib/components/Common/Icons/library.js";
import "@liexp/ui/assets/main.css";
import "@liexp/ui/assets/blocknote.css";

export const App: React.FC<{ pathname: string }> = ({ pathname }) => {
  const theme = useTheme();
  const isDownSM = useMuiMediaQuery("min-width: 899px");
  // Home-style routes ("/" and the phase 7 "/author" dashboard) get the
  // design-spec HomeFooter; every other route keeps the global Footer. All
  // routes share AppHeader.
  const isHome = pathname === "/" || pathname === "" || pathname === "/author";

  webLogger.debug.log(`App rendered ${pathname}`);

  return (
    <div
      style={{
        height: "100%",
        display: "flex",
        overflowX: "hidden",
        width: "100%",
      }}
    >
      {/* This boundary catches render errors before the root Sentry.ErrorBoundary
          can see them, so report them explicitly or they never reach Bugsink. */}
      <ErrorBoundary
        FallbackComponent={ErrorBox}
        onError={(error, info) => {
          Sentry.captureException(error, {
            contexts: { react: { componentStack: info.componentStack } },
          });
        }}
      >
        <SEO title="lies exposed" urlPath={pathname} />
        <AppHeader />
        <Routes>
          {routes.map((r) => (
            <Route
              key={r.path}
              path={r.path}
              element={
                <React.Suspense fallback={<FullSizeLoader />}>
                  <Grid
                    container
                    style={{ minHeight: "100%", height: "100%", width: "100%" }}
                  >
                    <Grid
                      size={12}
                      style={{
                        width: "100%",
                        minHeight: "100%",
                        marginTop: theme.mixins.toolbar.height ?? 64 + 16,
                      }}
                    >
                      <r.route />
                    </Grid>
                    {isHome ? (
                      <Grid size={{ xs: 12 }}>
                        <HomeFooter />
                      </Grid>
                    ) : (
                      <Grid size={{ xs: 12 }}>
                        <Footer
                          logoSrc={logo192}
                          style={{
                            paddingLeft: isDownSM ? 0 : 16,
                            paddingRight: isDownSM ? 0 : 16,
                            paddingTop: theme.spacing(2),
                            paddingBottom: theme.spacing(2),
                          }}
                        />
                      </Grid>
                    )}
                  </Grid>
                </React.Suspense>
              }
            />
          ))}
          <Route
            path="*"
            element={
              <React.Suspense fallback={<FullSizeLoader />}>
                <NotFoundPage />
              </React.Suspense>
            }
          />
        </Routes>
      </ErrorBoundary>
    </div>
  );
};
