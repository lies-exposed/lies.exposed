import { type UUID } from "@liexp/io/lib/http/Common/UUID.js";
import { type NewEventSuggestion } from "@liexp/io/lib/http/EventSuggestion.js";
import { type RaThemeOptions } from "ra-ui-materialui";
import type * as React from "react";
import {
  AdminContext,
  ResourceContextProvider,
  useAuthProvider,
} from "react-admin";
import { useDataProvider } from "../../hooks/useDataProvider.js";
import { i18nProvider } from "../../i18n/i18n.provider.js";
import { styled, themeOptions } from "../../theme/index.js";
import QueriesRenderer from "../QueriesRenderer.js";
import { EventSuggestionCreate } from "../admin/events/suggestions/AdminEventSuggestion.js";
import { Box, Icons, IconButton, Modal } from "../mui/index.js";

// Type-safe theme adapter that handles dependency version conflicts
// This function safely converts our theme while maintaining type safety
const createAdminTheme = (theme: typeof themeOptions): RaThemeOptions =>
  theme as unknown as RaThemeOptions;

// Use the adapter to create a properly typed theme for react-admin
const adminTheme = createAdminTheme(themeOptions);

const EVENT_SLIDER_MODAL_PREFIX = "event-slider-modal";

const classes = {
  modal: `${EVENT_SLIDER_MODAL_PREFIX}-modal`,
  paper: `${EVENT_SLIDER_MODAL_PREFIX}-paper`,
  closeIconBox: `${EVENT_SLIDER_MODAL_PREFIX}-close-icon-box`,
};

const StyledModal = styled(Modal)(({ theme }) => ({
  [`&.${classes.modal}`]: {
    display: "flex",
    flexDirection: "column",
    width: "80%",
    flexGrow: 1,
    margin: "10% auto",
  },
  [`& .${classes.paper}`]: {
    display: "flex",
    flexDirection: "column",
    height: "100%",
    // margin: theme.spacing(2),
    padding: theme.spacing(2),
    backgroundColor: theme.palette.common.white,
  },
  [`& .${classes.closeIconBox}`]: {
    display: "flex",
    alignSelf: "flex-end",
  },
}));

export interface EditEventModalProps {
  id: UUID;
  open?: boolean;
  onClose: () => void;
}

export const EditEventModal: React.FC<EditEventModalProps> = ({
  open,
  id,
  onClose,
  ..._props
}) => {
  const apiProvider = useDataProvider();
  const authProvider = useAuthProvider();

  // console.log(start);
  return (
    <div>
      <QueriesRenderer
        queries={(Q) => ({
          event: Q.Event.get.useQuery({ id }),
        })}
        render={({ event }) => {
          return (
            <StyledModal
              className={classes.modal}
              open={open ?? false}
              onClose={onClose}
            >
              <Box className={classes.paper}>
                <Box className={classes.closeIconBox}>
                  <IconButton
                    aria-label="Close"
                    color="secondary"
                    size="small"
                    style={{ margin: 0 }}
                    onClick={() => {
                      onClose();
                    }}
                  >
                    <Icons.Close fontSize="small" />
                  </IconButton>
                </Box>

                <div style={{ overflow: "scroll" }}>
                  <AdminContext
                    authProvider={authProvider}
                    dataProvider={apiProvider}
                    i18nProvider={i18nProvider}
                    theme={adminTheme}
                  >
                    <ResourceContextProvider value="events/suggestions">
                      <EventSuggestionCreate
                        event={event as unknown as NewEventSuggestion["event"]}
                      />
                    </ResourceContextProvider>
                  </AdminContext>
                </div>
              </Box>
            </StyledModal>
          );
        }}
      />
    </div>
  );
};
