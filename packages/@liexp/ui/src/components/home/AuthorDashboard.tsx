import { type UUID } from "@liexp/io/lib/http/Common/UUID.js";
import { type Story } from "@liexp/io/lib/http/Story.js";
import { formatDate } from "@liexp/shared/lib/utils/date.utils.js";
import { parseISO } from "date-fns";
import type * as React from "react";
import { useGetOne } from "../admin/react-admin.js";
import { ResettableErrorBox } from "../Common/ErrorBox.js";
import { getHomeTokens } from "../../theme/home.js";
import { themeOptions, useTheme } from "../../theme/index.js";
import { useNavigateTo } from "../../utils/history.utils.js";
import { GetAuthProvider } from "../../client/api.js";
import { i18nProvider } from "../../i18n/i18n.provider.js";
import { AdminContext } from "../admin/react-admin.js";
import { useDataProvider } from "../../hooks/useDataProvider.js";
import QueriesRenderer from "../QueriesRenderer.js";
import { Box, Button, Chip, Typography } from "../mui/index.js";
import { BrowseListCard } from "./BrowseListCard.js";
import { BrowseListSkeleton } from "./BrowseListSkeleton.js";
import { HomeEmptyState } from "./HomeEmptyState.js";
import { type SiteHeaderNavItem, SiteHeader } from "./SiteHeader.js";

/** Story date as a Date (string | Date on the wire). */
const storyDate = (s: Story): Date =>
  typeof s.date === "string" ? parseISO(String(s.date)) : s.date;

/** Signed-in nav for the author dashboard (phase 7 design spec §2.3). */
const AUTHOR_NAV_ITEMS: SiteHeaderNavItem[] = [
  { label: "My stories", view: "/author" },
  { label: "Account", view: "/profile/users/me" },
  { label: "Logout", view: "/logout" },
];

/** Status chip: Draft (warning) / Published (accentHover), per spec §2.3. */
const StatusChip: React.FC<{ draft: boolean }> = ({ draft }) => {
  const theme = useTheme();
  const t = getHomeTokens(theme);

  return (
    <Chip
      label={draft ? "Draft" : "Published"}
      size="small"
      sx={{
        fontFamily: t.fontFamily,
        fontWeight: t.fontWeights.semibold,
        fontSize: t.fontSizes.caption,
        borderRadius: `${t.radii.full}px`,
        bgcolor: draft ? t.colors.warning : t.colors.accentHover,
        color: t.colors.onHeader, // #1A1A1A on both fills: AA contrast
      }}
    />
  );
};

/** Primary CTA button (home tokens), reused for the empty-state action. */
const homeButtonSx = (t: ReturnType<typeof getHomeTokens>) =>
  ({
    bgcolor: t.colors.header,
    color: t.colors.onHeader,
    fontFamily: t.fontFamily,
    fontWeight: t.fontWeights.semibold,
    fontSize: t.fontSizes.body,
    borderRadius: `${t.radii.md}px`,
    minHeight: 44, // WCAG 2.1 AA touch target
    textTransform: "none",
    "&:hover": {
      bgcolor: t.colors.accentHover,
    },
    "&:focus-visible": {
      outline: `2px solid ${t.colors.header}`,
      outlineOffset: "2px",
    },
  }) as const;

/**
 * AuthorDashboard — the new `/author` page (phase 7 design spec §2.3):
 * SiteHeader with signed-in nav (My stories / Account / Logout), a "My
 * stories" Signika heading and a grid of BrowseListCard for the current
 * user's stories (published + drafts) with a status chip. Data flow:
 * users/me → creator id → stories list filtered by `creator` (the endpoint
 * already supports it). Empty state: HomeEmptyState + "Create your first
 * story" CTA → /stories/create/. Loading: BrowseListSkeleton. Error:
 * ResettableErrorBox. Light + dark via getHomeTokens (theme=system).
 */
const AuthorDashboard: React.FC = () => {
  const theme = useTheme();
  const t = getHomeTokens(theme);
  const { navigateTo } = useNavigateTo();
  const apiProvider = useDataProvider();
  const authProvider = GetAuthProvider(apiProvider);

  // users/me → creator id (existing pattern from UserEditMe).
  const { isLoading, data, isError, error } = useGetOne("users", {
    id: "me",
  });
  const creatorId = data?.id as UUID | undefined;

  return (
    <AdminContext
      dataProvider={apiProvider}
      authProvider={authProvider}
      i18nProvider={i18nProvider}
      theme={themeOptions}
    >
      <Box component="main" sx={{ width: "100%" }}>
        <SiteHeader navItems={AUTHOR_NAV_ITEMS} />
        <Box sx={{ padding: `${t.spacing.space5}px 0` }}>
          <Box sx={{ marginBottom: `${t.spacing.space5}px` }}>
            <Typography
              component="h1"
              sx={{
                fontFamily: t.fontFamily,
                fontSize: {
                  xs: t.fontSizes.heading,
                  md: t.fontSizes.display,
                },
                fontWeight: t.fontWeights.bold,
                color: t.colors.onBackground,
                lineHeight: 1.2,
              }}
            >
              My stories
            </Typography>
          </Box>

          {isLoading ? (
            <BrowseListSkeleton label="Loading my stories" />
          ) : isError ? (
            <Box role="alert">
              <ResettableErrorBox
                error={error}
                resetErrorBoundary={() => {
                  window.location.reload();
                }}
              />
            </Box>
          ) : (
            <QueriesRenderer
              loader={<BrowseListSkeleton label="Loading my stories" />}
              queries={(Q) => ({
                stories: Q.Story.list.useQuery(
                  undefined,
                  {
                    creator: creatorId,
                    _sort: "updatedAt",
                    _order: "DESC",
                    _start: "0",
                    _end: "20",
                  },
                  true,
                  "author-my-stories",
                ),
              })}
              render={({ stories }) => {
                const items = stories?.data ?? [];
                if (items.length === 0) {
                  return (
                    <HomeEmptyState
                      label="My stories"
                      message="You haven't written any stories yet."
                      action={
                        <Button
                          variant="contained"
                          onClick={() => navigateTo("/stories/create/")}
                          sx={homeButtonSx(t)}
                        >
                          Create your first story
                        </Button>
                      }
                    />
                  );
                }

                return (
                  <Box
                    component="section"
                    aria-label="My stories"
                    sx={{
                      display: "grid",
                      gap: `${t.spacing.space5}px`,
                      gridTemplateColumns: {
                        xs: "1fr",
                        sm: "repeat(2, minmax(0, 1fr))",
                        lg: "repeat(3, minmax(0, 1fr))",
                      },
                    }}
                  >
                    {items.map((s) => (
                      <BrowseListCard
                        key={s.id}
                        name={s.title}
                        subtitle={
                          <Box
                            component="span"
                            sx={{
                              display: "inline-flex",
                              alignItems: "center",
                              gap: `${t.spacing.space2}px`,
                            }}
                          >
                            <StatusChip draft={s.draft} />
                            <Typography
                              component="span"
                              sx={{
                                fontFamily: t.fontFamily,
                                fontSize: t.fontSizes.caption,
                                color: t.colors.onMuted,
                              }}
                            >
                              {formatDate(storyDate(s))}
                            </Typography>
                          </Box>
                        }
                        href={
                          s.draft
                            ? `/stories/${s.id}/edit`
                            : `/stories/${s.path}`
                        }
                        ariaLabel={`View ${s.title}`}
                      />
                    ))}
                  </Box>
                );
              }}
            />
          )}
        </Box>
      </Box>
    </AdminContext>
  );
};

export { AuthorDashboard };
export default AuthorDashboard;
