import { GetAuthProvider } from "@liexp/ui/lib/client/api.js";
import BlockNoteInput from "@liexp/ui/lib/components/admin/BlockNoteInput.js";
import ReferenceMediaInput from "@liexp/ui/lib/components/admin/media/input/ReferenceMediaInput.js";
import {
  AdminContext,
  CreateBase,
  ResourceContextProvider,
  SimpleForm,
  TextInput,
} from "@liexp/ui/lib/components/admin/react-admin.js";
import { StoryRelationsBox } from "@liexp/ui/lib/components/admin/stories/StoryRelations.js";
import {
  Box,
  Button,
  Container,
  Typography,
} from "@liexp/ui/lib/components/mui/index.js";
import { useDataProvider } from "@liexp/ui/lib/hooks/useDataProvider.js";
import { i18nProvider } from "@liexp/ui/lib/i18n/i18n.provider.js";
import { getHomeTokens } from "@liexp/ui/lib/theme/home.js";
import { styled, themeOptions } from "@liexp/ui/lib/theme/index.js";
import type * as React from "react";
import { type RouteProps as RouteComponentProps } from "react-router";

const PREFIX = "create-story-page";
const classes = {
  root: `${PREFIX}-root`,
  form: `${PREFIX}-form`,
  input: `${PREFIX}-input`,
  heading: `${PREFIX}-heading`,
  button: `${PREFIX}-button`,
};

// Phase 7 design spec §1 (HOM-2103): home tokens on the story-form chrome
// (heading, buttons, fieldset) — no field redesign. Light + dark via
// getHomeTokens (theme=system).
const StyledContainer = styled(Container)(({ theme }) => {
  const t = getHomeTokens(theme);
  return {
    [`.${classes.root}`]: {
      fontFamily: t.fontFamily,
      color: t.colors.onBackground,
      maxWidth: 800,
      margin: "0 auto",
      padding: `${t.spacing.space5}px ${t.spacing.space4}px`,
    },
    [`& .${classes.form}`]: {
      display: "flex",
      flexDirection: "column",
      gap: `${t.spacing.space4}px`,
    },
    [`& .${classes.input}`]: {
      fieldset: {
        border: "none",
      },
    },
    [`& .${classes.heading}`]: {
      fontFamily: t.fontFamily,
      fontSize: t.fontSizes.heading,
      fontWeight: t.fontWeights.bold,
      color: t.colors.onBackground,
      lineHeight: 1.2,
      marginBottom: `${t.spacing.space4}px`,
    },
    [`& .${classes.button}`]: {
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
    },
  };
});

const CreateStoryPage: React.FC<RouteComponentProps> = () => {
  // const navigateTo = useNavigateToResource();
  const apiProvider = useDataProvider();
  const authProvider = GetAuthProvider(apiProvider);
  return (
    <StyledContainer>
      <AdminContext
        dataProvider={apiProvider}
        authProvider={authProvider}
        i18nProvider={i18nProvider}
        theme={themeOptions}
      >
        <ResourceContextProvider value="stories">
          <CreateBase
            transform={(s) => ({
              ...s,
              // featuredImage: s.featuredImage?.id,
            })}
          >
            <Box className={classes.root}>
              <Typography component="h1" className={classes.heading}>
                Create a story
              </Typography>
              <SimpleForm
                className={classes.form}
                toolbar={
                  <Button
                    className={classes.button}
                    type="submit"
                    variant="contained"
                  >
                    Save
                  </Button>
                }
              >
                <Box
                  style={{
                    display: "flex",
                    flexDirection: "column",
                    marginBottom: 24,
                    width: "100%",
                  }}
                >
                  <TextInput
                    className={classes.input}
                    source="title"
                    fullWidth
                  />
                  <TextInput
                    className={classes.input}
                    source="slug"
                    fullWidth
                  />
                </Box>
                <ReferenceMediaInput
                  source="featuredImage.id"
                  allowedTypes={["image/jpg"]}
                />
                <BlockNoteInput className={classes.input} source="body" />

                <StoryRelationsBox />
              </SimpleForm>
            </Box>
          </CreateBase>
        </ResourceContextProvider>
      </AdminContext>
    </StyledContainer>
  );
};
export default CreateStoryPage;
