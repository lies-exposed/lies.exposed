import { fp } from "@liexp/core/lib/fp/index.js";
import { UUID } from "@liexp/io/lib/http/Common/UUID.js";
import { type Media, type ResourcesNames } from "@liexp/io/lib/http/index.js";
import { Schema } from "effect/index";
import { pipe } from "fp-ts/lib/function.js";
import * as React from "react";
import { Avatar } from "../components/Common/Avatar.js";
import EditButton from "../components/Common/Button/EditButton.js";
import { ShareButtons } from "../components/Common/Button/ShareButtons.js";
import { a11yProps, TabPanel } from "../components/Common/TabPanel.js";
import {
  Box,
  Grid,
  Stack,
  Tab,
  Tabs,
  Typography,
  useMuiMediaQuery,
} from "../components/mui/index.js";
import NationalitiesBox from "../containers/NationalitiesBox.js";
import { getHomeTokens } from "../theme/home.js";
import { styled, useTheme } from "../theme/index.js";

const PREFIX = `split-page-template`;
const classes = {
  root: `${PREFIX}-root`,
  rootAsideLast: `${PREFIX}-root-aside-last`,
  left: `${PREFIX}-left`,
  sidebar: `${PREFIX}-sidebar`,
  avatar: `${PREFIX}-avatar`,
  name: `${PREFIX}-name`,
  editButtonBox: `${PREFIX}-edit-button-box`,
  tabs: `${PREFIX}-tabs`,
  main: `${PREFIX}-main`,
  tabPanel: `${PREFIX}-tab-panel`,
};

const StyledGrid = styled(Grid)(({ theme }) => ({
  [`&.${classes.root}`]: {
    flexDirection: "row",
    height: "100%",
    width: "100%",
    paddingTop: theme.spacing(3),
    paddingBottom: theme.spacing(8),
    [theme.breakpoints.down("sm")]: {
      paddingLeft: theme.spacing(1),
      paddingRight: theme.spacing(1),
      paddingTop: theme.spacing(2),
    },
    [theme.breakpoints.between("sm", "md")]: {
      paddingLeft: theme.spacing(2),
      paddingRight: theme.spacing(2),
    },
    [theme.breakpoints.down("md")]: {
      flexDirection: "row",
    },
  },

  // Phase 3: mobile stacking with the aside below the main column.
  [`&.${classes.rootAsideLast}`]: {
    [theme.breakpoints.down("md")]: {
      [`& .${classes.left}`]: {
        order: 2,
      },
      [`& .${classes.main}`]: {
        order: 1,
      },
    },
  },

  [`.${classes.left}`]: {
    display: "flex",
    flexDirection: "row",
    alignItems: "flex-end",
    [theme.breakpoints.down("md")]: {
      alignItems: "flex-start",
    },
  },
  [`.${classes.sidebar}`]: {
    width: "100%",
    display: "flex",
    flexDirection: "column",
    alignItems: "flex-end",
    [theme.breakpoints.down("md")]: {
      flexDirection: "column",
      alignItems: "center",
    },
  },
  [`.${classes.avatar}`]: {
    width: "100px",
    height: "100px",
    marginTop: 20,
    marginBottom: 60,
    [theme.breakpoints.down("md")]: {
      // Phase 3 (HOM-2073 §2): 72px avatar on mobile 390.
      width: 72,
      height: 72,
      marginTop: 0,
      marginBottom: 0,
      marginRight: 20,
    },
  },
  [`.${classes.name}`]: {
    textAlign: "right",
    display: "flex",
    [theme.breakpoints.down("md")]: {
      textAlign: "left",
      marginBottom: 0,
      flexGrow: 1,
      minWidth: 0,
      overflow: "hidden",
    },
  },
  [`.${classes.editButtonBox}`]: {
    display: "flex",
    textAlign: "right",
    padding: theme.spacing(1.25),
    [theme.breakpoints.down("md")]: {
      padding: theme.spacing(2.5),
      alignSelf: "center",
    },
  },
  [`.${classes.tabs}`]: {
    [theme.breakpoints.down("md")]: {
      width: "100%",
    },
  },

  [`.${classes.main}`]: {
    height: "100%",
    [theme.breakpoints.down("md")]: {
      width: "100%",
    },
  },
  [`.${classes.tabPanel}`]: {
    height: "100%",
    maxHeight: "100%",
  },
}));

interface AsideSubject {
  id: string;
  name: string;
  avatar?: Media.Media;
  nationalities: readonly UUID[];
}

const isAsideSubject = (a: unknown): a is AsideSubject => {
  return (
    typeof a === "object" &&
    !!a &&
    "id" in a &&
    a.id !== undefined &&
    "name" in a &&
    a.name !== undefined &&
    "nationalities" in a &&
    Array.isArray(a.nationalities)
  );
};

export interface SplitPageTemplateProps {
  tab: number;
  onTabChange: (t: number) => void;
  aside: React.ReactNode | AsideSubject;
  asideBottom?: React.ReactNode;
  tabs: {
    label: string;
  }[];
  /**
   * Optional custom tab-row renderer (phase 2: the pill EventsTabs).
   * Defaults to the MUI Tabs row when not provided.
   */
  renderTabs?: (props: {
    tabs: { label: string }[];
    value: number;
    onChange: (index: number) => void;
    /** Accessible label for the tablist (phase 3; defaults handled by renderer). */
    ariaLabel?: string;
  }) => React.ReactNode;
  /** Accessible label for the tab row (phase 3, e.g. "Actor views"). */
  tabAriaLabel?: string;
  /** Optional breadcrumb above the aside subject name (phase 3). */
  breadcrumb?: React.ReactNode;
  /** Optional meta row below the aside subject name (phase 3, e.g. @username). */
  asideSubtitle?: React.ReactNode;
  /**
   * Mobile stacking order of the aside column (phase 3). "first" (default)
   * keeps the pre-phase-3 behaviour: aside above main. "last" stacks the
   * aside below the main column on small viewports.
   */
  mobileAsideOrder?: "first" | "last";
  share?: {
    title: string;
    message: string;
  };
  resource: {
    name: ResourcesNames;
    item: { id?: string };
  };
  children: React.ReactNode[];
}

export const SplitPageTemplate: React.FC<SplitPageTemplateProps> = ({
  tab,
  onTabChange,
  share,
  aside,
  asideBottom,
  tabs: _tabs,
  renderTabs,
  tabAriaLabel,
  breadcrumb,
  asideSubtitle,
  mobileAsideOrder = "first",
  resource,
  children,
}) => {
  const theme = useTheme();
  const t = getHomeTokens(theme);

  const isSM = useMuiMediaQuery(theme.breakpoints.down("md"));

  const { tabs, tabsContent } = React.useMemo(() => {
    return _tabs.reduce(
      (acc, t, i) => {
        return {
          tabs: acc.tabs.concat(
            <Tab key={t.label} label={t.label} {...a11yProps(i)} />,
          ),
          tabsContent: acc.tabsContent.concat(
            <TabPanel
              className={classes.tabPanel}
              key={t.label}
              index={i}
              value={tab}
            >
              {children[i]}
            </TabPanel>,
          ),
        };
      },
      { tabs: [] as React.ReactNode[], tabsContent: [] as React.ReactNode[] },
    );
  }, [_tabs, tab]);

  const asideNode = React.useMemo((): React.ReactNode => {
    if (isAsideSubject(aside)) {
      return (
        <Stack
          alignItems={"flex-end"}
          justifyContent={"start"}
          sx={{ width: "100%" }}
        >
          {breadcrumb != null ? (
            <Box
              key="aside-breadcrumb"
              sx={{
                fontFamily: t.fontFamily,
                fontSize: t.fontSizes.caption,
                color: t.colors.onMuted,
                marginBottom: `${t.spacing.space2}px`,
                "& a": {
                  color: t.colors.onMuted,
                  textDecoration: "none",
                  "&:hover": { textDecoration: "underline" },
                  "&:focus-visible": {
                    outline: `2px solid ${t.colors.onBackground}`,
                    outlineOffset: "2px",
                  },
                },
              }}
            >
              {breadcrumb}
            </Box>
          ) : null}
          {pipe(
            fp.O.fromNullable(aside.avatar?.thumbnail),
            fp.O.fold(
              () => (
                <Avatar
                  key="aside-avatar"
                  className={classes.avatar}
                  size="xlarge"
                  aria-label={aside.name}
                  sx={{
                    backgroundColor: t.colors.surface,
                    color: t.colors.header,
                    border: `1px solid ${t.colors.divider}`,
                    fontWeight: t.fontWeights.semibold,
                  }}
                >
                  {aside.name
                    .split(/\s+/)
                    .filter(Boolean)
                    .slice(0, 2)
                    .map((w) => w[0]?.toUpperCase())
                    .join("")}
                </Avatar>
              ),
              (src) => (
                <Avatar
                  key="aside-avatar"
                  className={classes.avatar}
                  size="xlarge"
                  src={src}
                  fit="cover"
                  style={{ marginBottom: 50 }}
                />
              ),
            ),
          )}
          <Box key="aside-name" className={classes.name}>
            <Typography
              component="h1"
              variant="h4"
              sx={{
                overflowWrap: "break-word",
                wordBreak: "break-word",
                fontSize: { xs: "1.5rem", md: "2.125rem" },
              }}
            >
              {aside.name}
            </Typography>
          </Box>
          {asideSubtitle != null ? (
            <Box
              key="aside-subtitle"
              sx={{
                display: "flex",
                flexWrap: "wrap",
                alignItems: "center",
                gap: `${t.spacing.space2}px`,
                fontFamily: t.fontFamily,
                fontSize: t.fontSizes.caption,
                color: t.colors.onMuted,
                marginTop: `${t.spacing.space2}px`,
              }}
            >
              {asideSubtitle}
            </Box>
          ) : null}
          {pipe(
            aside.nationalities,
            Schema.decodeUnknownEither(Schema.NonEmptyArray(UUID)),
            fp.E.map((ids) => (
              <Box>
                <NationalitiesBox params={{ ids }} onItemClick={() => {}} />
              </Box>
            )),
            fp.E.getOrElse((): React.ReactNode | null => null),
          )}
        </Stack>
      );
    }

    return aside;
  }, [aside, breadcrumb, asideSubtitle]);

  return (
    <StyledGrid
      className={`${classes.root}${mobileAsideOrder === "last" ? ` ${classes.rootAsideLast}` : ""}`}
      container
      spacing={2}
    >
      <Grid size={{ lg: 3, md: 3, sm: 12, xs: 12 }} className={classes.left}>
        <Stack
          width={"100%"}
          height={"100%"}
          direction="column"
          alignContent={"end"}
          justifyContent={"start"}
        >
          <Box className={classes.sidebar}>
            {asideNode}
            <Box className={classes.editButtonBox}>
              {share ? (
                <ShareButtons
                  urlPath={`/${resource.name}/${resource.item.id}`}
                  title={share.title}
                  message={share.message}
                  keywords={[]}
                  style={{
                    display: "flex",
                    alignItems: "flex-end",
                    marginBottom: theme.spacing(2),
                  }}
                />
              ) : null}

              <EditButton
                resourceName={resource.name}
                resource={resource.item as { id: string }}
              />
            </Box>
          </Box>

          <Box
            style={{
              display: "flex",
              alignSelf: "flex-end",
              // Constrain to the Stack column so tab rows (e.g. EventsTabs)
              // can scroll horizontally on narrow viewports (390px) instead
              // of overflowing both edges.
              maxWidth: "100%",
              minWidth: 0,
            }}
          >
            {renderTabs ? (
              renderTabs({
                tabs: _tabs,
                value: tab,
                onChange: (index) => onTabChange(index),
                ariaLabel: tabAriaLabel,
              })
            ) : (
              <Tabs
                className={classes.tabs}
                value={tab}
                onChange={(e, v) => {
                  onTabChange(v);
                }}
                orientation={isSM ? "horizontal" : "vertical"}
                variant={isSM ? "fullWidth" : "standard"}
              >
                {tabs}
              </Tabs>
            )}
          </Box>

          {asideBottom ?? null}
        </Stack>
      </Grid>
      <Grid size={{ lg: 9, md: 9, sm: 12, xs: 12 }} className={classes.main}>
        {tabsContent}
      </Grid>
    </StyledGrid>
  );
};
