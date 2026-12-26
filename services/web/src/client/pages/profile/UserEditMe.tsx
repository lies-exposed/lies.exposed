import { DetailPageSkeleton } from "@liexp/ui/lib/components/Common/DetailPageSkeleton.js";
import { ResettableErrorBox } from "@liexp/ui/lib/components/Common/ErrorBox.js";
import {
  SaveContextProvider,
  useGetOne,
} from "@liexp/ui/lib/components/admin/react-admin.js";
import { UserEditForm } from "@liexp/ui/lib/components/admin/user/UserEdit.js";
import { Box, Typography } from "@liexp/ui/lib/components/mui/index.js";
import { useDataProvider } from "@liexp/ui/lib/hooks/useDataProvider.js";
import { getHomeTokens } from "@liexp/ui/lib/theme/home.js";
import { useTheme } from "@liexp/ui/lib/theme/index.js";
import * as React from "react";

/**
 * UserEditMe — the account/settings page (phase 7 design spec §2.2):
 * "Account" page header (Signika heading) above the sectioned form cards
 * (Profile + Telegram token, rendered by UserEditForm) with the primary
 * save button (Loader while saving). Loading uses DetailPageSkeleton
 * (phase 3 pattern) instead of the bare FullSizeLoader; errors use
 * ResettableErrorBox. Light + dark via getHomeTokens (theme=system).
 */
export const UserEditMe: React.FC = () => {
  const theme = useTheme();
  const t = getHomeTokens(theme);
  const { isLoading, data, isError, error } = useGetOne("users", { id: "me" });
  const dataProvider = useDataProvider();
  const [saving, setSaving] = React.useState(false);
  const save = (record: Record<string, unknown>): void => {
    setSaving(true);
    void dataProvider
      .update("users", { id: "me", data: record, previousData: data })
      .finally(() => {
        setSaving(false);
      });
  };
  const mutationMode = "pessimistic";

  if (isLoading) {
    return (
      <Box sx={{ padding: `${t.spacing.space5}px 0` }}>
        <DetailPageSkeleton label="Loading account" showAvatar={false} />
      </Box>
    );
  }

  if (isError) {
    return (
      <ResettableErrorBox
        error={error}
        resetErrorBoundary={() => {
          window.location.reload();
        }}
      />
    );
  }

  return (
    <SaveContextProvider value={{ mutationMode, save, saving }}>
      <Box
        component="main"
        aria-label="Account"
        sx={{ padding: `${t.spacing.space5}px 0` }}
      >
        <Box sx={{ marginBottom: `${t.spacing.space5}px` }}>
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
            Account
          </Typography>
        </Box>
        <UserEditForm record={data} />
      </Box>
    </SaveContextProvider>
  );
};
