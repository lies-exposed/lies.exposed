import { type User, UserStatus } from "@liexp/io/lib/http/User.js";
import * as React from "react";
import { getHomeTokens } from "../../../theme/home.js";
import { useTheme } from "../../../theme/index.js";
import { Loader } from "../../Common/Loader.js";
import { Box, Grid, Stack } from "../../mui/index.js";
import {
  Button,
  DateField,
  Edit,
  FormTab,
  SelectInput,
  TabbedForm,
  TextInput,
  useDataProvider,
  useRecordContext,
  useSaveContext,
  type EditProps,
  type TabbedFormProps,
  useRefresh,
} from "../react-admin.js";
import { EditTitle } from "./EditTitle.js";

/**
 * Section card shell for the signed-in account screens (phase 7 design spec,
 * HOM-2103 §2.2): `color.surface` fill, divider border, `radii.lg`, Signika
 * heading. Light + dark resolve through getHomeTokens (theme=system).
 */
const AccountSectionCard: React.FC<{
  title: string;
  children: React.ReactNode;
}> = ({ title, children }) => {
  const theme = useTheme();
  const t = getHomeTokens(theme);

  return (
    <Box
      component="section"
      aria-label={title}
      sx={{
        display: "flex",
        flexDirection: "column",
        gap: `${t.spacing.space4}px`,
        padding: `${t.spacing.space5}px`,
        bgcolor: t.colors.surface,
        border: `1px solid ${t.colors.divider}`,
        borderRadius: `${t.radii.lg}px`,
      }}
    >
      <Box
        component="h2"
        sx={{
          fontFamily: t.fontFamily,
          fontSize: t.fontSizes.subheading,
          fontWeight: t.fontWeights.semibold,
          color: t.colors.onBackground,
          lineHeight: 1.2,
          margin: 0,
        }}
      >
        {title}
      </Box>
      {children}
    </Box>
  );
};

/** Primary home-token button used across the signed-in screens (§2.2/§6). */
const homeButtonSx = (t: ReturnType<typeof getHomeTokens>) =>
  ({
    bgcolor: t.colors.header,
    color: t.colors.onHeader,
    fontFamily: t.fontFamily,
    fontWeight: t.fontWeights.semibold,
    fontSize: t.fontSizes.body,
    borderRadius: `${t.radii.md}px`,
    minHeight: 44, // WCAG 2.1 AA touch target
    "&:hover": {
      bgcolor: t.colors.accentHover,
    },
    "&:focus-visible": {
      outline: `2px solid ${t.colors.header}`,
      outlineOffset: "2px",
    },
  }) as const;

/**
 * Save button for the account forms: primary coral with the saving state
 * surfaced as a Loader inside the button (phase 7 design spec §2.2). Reads
 * `saving` from SaveContext; falls back to the context default when rendered
 * outside a provider (e.g. the admin UserEdit resource view).
 */
const UserFormSaveButton: React.FC = () => {
  const theme = useTheme();
  const t = getHomeTokens(theme);
  const { saving } = useSaveContext();

  return (
    <Button
      type="submit"
      variant="contained"
      disabled={saving === true}
      sx={homeButtonSx(t)}
    >
      {saving === true ? <Loader /> : "Save"}
    </Button>
  );
};

/**
 * UserTGTokenBox — generate + show the user's Telegram token, restyled to the
 * phase 7 account card language (§2.2): surface card, home-typed generate
 * button (primary, radius md, 44px touch target) and a Loader while generating.
 * Exported so the account page can compose it (§6).
 */
export const UserTGTokenBox: React.FC<{ record?: User }> = ({ record }) => {
  const theme = useTheme();
  const t = getHomeTokens(theme);
  const contextRecord = useRecordContext<User>();
  const currentRecord = record ?? contextRecord;
  const refresh = useRefresh();
  const dataProvider = useDataProvider();
  const [generating, setGenerating] = React.useState(false);

  const onTokenGenerate = (): void => {
    setGenerating(true);
    void dataProvider
      .post("users/tg/token", { data: {} })
      .then(() => {
        refresh();
      })
      .finally(() => {
        setGenerating(false);
      });
  };

  return (
    <AccountSectionCard title="Telegram token">
      {currentRecord?.telegramId ? (
        <TextInput
          source="telegramId"
          label="Telegram id"
          contentEditable={false}
        />
      ) : (
        currentRecord?.telegramToken && (
          <Box>
            <TextInput
              source="telegramToken"
              label="Telegram token"
              contentEditable={false}
            />
          </Box>
        )
      )}
      {generating ? (
        <Loader />
      ) : !currentRecord?.telegramToken ? (
        <Box>
          <Button
            label="Generate TG token"
            variant="contained"
            onClick={onTokenGenerate}
            sx={homeButtonSx(t)}
          />
        </Box>
      ) : null}
    </AccountSectionCard>
  );
};

/**
 * UserEditForm — the account edit form (phase 7 design spec §2.2): a
 * TabbedForm whose single tab holds two section cards — Profile (username,
 * first/last name, email, timestamps, status) and Telegram token — with a
 * primary save button showing a Loader while saving.
 */
export const UserEditForm: React.FC<Omit<TabbedFormProps, "children">> = (
  props,
) => {
  const theme = useTheme();
  const t = getHomeTokens(theme);

  return (
    <TabbedForm
      {...props}
      sx={{
        fontFamily: t.fontFamily,
        "& .MuiTab-root": {
          fontFamily: t.fontFamily,
          fontWeight: t.fontWeights.semibold,
        },
      }}
    >
      <FormTab label="general">
        <Stack direction={"column"} spacing={4}>
          <UserFormSaveButton />
          <AccountSectionCard title="Profile">
            <Grid container spacing={2}>
              <Grid size={{ xs: 12, md: 6 }}>
                <Stack direction={"column"} spacing={2}>
                  <TextInput source="username" label="Username" />
                  <TextInput source="firstName" label="First name" />
                  <TextInput source="lastName" label="Last name" />
                  <TextInput source="email" label="Email" />
                </Stack>
              </Grid>
              <Grid size={{ xs: 12, md: 6 }}>
                <Stack direction={"column"} spacing={2}>
                  <SelectInput
                    source="status"
                    label="Status"
                    choices={UserStatus.members.map((s) => ({
                      id: s.literals[0],
                      name: s.literals[0],
                    }))}
                  />
                  <Box>
                    <DateField source="createdAt" label="Created at" />
                  </Box>
                  <Box>
                    <DateField source="updatedAt" label="Updated at" />
                  </Box>
                </Stack>
              </Grid>
            </Grid>
          </AccountSectionCard>
          <UserTGTokenBox />
        </Stack>
      </FormTab>
    </TabbedForm>
  );
};

export const UserEdit: React.FC<EditProps> = (props) => {
  return (
    <Edit title={<EditTitle />} {...props}>
      <UserEditForm />
    </Edit>
  );
};
