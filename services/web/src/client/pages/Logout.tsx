import { FullSizeLoader } from "@liexp/ui/lib/components/Common/FullSizeLoader.js";
import { useAuthProvider } from "@liexp/ui/lib/components/admin/react-admin.js";
import { Box, Typography } from "@liexp/ui/lib/components/mui/index.js";
import { getHomeTokens } from "@liexp/ui/lib/theme/home.js";
import { useTheme } from "@liexp/ui/lib/theme/index.js";
import * as React from "react";
import { type RouteProps as RouteComponentProps } from "react-router";
import { useNavigateToResource } from "../utils/location.utils.js";

/**
 * LogoutPage — branded logout interstitial (phase 7 design spec §2.4):
 * "lies.exposed" wordmark (Signika) + FullSizeLoader, then the existing
 * checkAuth → logout → redirect-index behaviour. No logic change.
 */
const LogoutPage: React.FC<RouteComponentProps> = () => {
  const theme = useTheme();
  const t = getHomeTokens(theme);
  const navTo = useNavigateToResource();
  const authProvider = useAuthProvider();
  React.useEffect(() => {
    if (authProvider) {
      void authProvider.checkAuth({}).then(() => {
        void authProvider.logout({}).then(() => {
          navTo.index({});
        });
      });
    }
  }, []);

  return (
    <Box
      sx={{
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        gap: `${t.spacing.space4}px`,
        minHeight: "60vh",
        bgcolor: t.colors.background,
      }}
    >
      <Typography
        component="h1"
        sx={{
          fontFamily: t.fontFamily,
          fontSize: { xs: t.fontSizes.heading, md: t.fontSizes.display },
          fontWeight: t.fontWeights.bold,
          color: t.colors.onBackground,
          lineHeight: 1.2,
        }}
      >
        lies.exposed
      </Typography>
      <FullSizeLoader />
    </Box>
  );
};

export default LogoutPage;
