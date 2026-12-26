import { formatDate } from "@liexp/shared/lib/utils/date.utils.js";
import * as O from "fp-ts/lib/Option.js";
import { pipe } from "fp-ts/lib/function.js";
import * as React from "react";
import QueriesRenderer from "../components/QueriesRenderer.js";
import { Box, Typography } from "../components/mui/index.js";
import { getHomeTokens } from "../theme/home.js";
import { useTheme } from "../theme/index.js";

/**
 * DeathBox — restyled to a surface card (phase 3, HOM-2073 §2): surface fill,
 * divider border, radius lg 16, caption label + body date from the phase 1
 * token set. Previously a bare div.
 */
const DeathCard: React.FC<{ date: Date }> = ({ date }) => {
  const theme = useTheme();
  const t = getHomeTokens(theme);

  return (
    <Box
      component="section"
      aria-label="Death"
      sx={{
        backgroundColor: t.colors.surface,
        border: `1px solid ${t.colors.divider}`,
        borderRadius: t.radii.lg,
        padding: `${t.spacing.space4}px ${t.spacing.space5}px`,
        fontFamily: t.fontFamily,
        width: "100%",
      }}
    >
      <Typography
        sx={{
          fontSize: t.fontSizes.caption,
          color: t.colors.onMuted,
          textTransform: "uppercase",
          letterSpacing: "0.08em",
          marginBottom: `${t.spacing.space1}px`,
        }}
      >
        Died
      </Typography>
      <Typography
        sx={{
          fontSize: t.fontSizes.body,
          color: t.colors.onBackground,
          fontWeight: t.fontWeights.semibold,
        }}
      >
        {formatDate(date)}
      </Typography>
    </Box>
  );
};

export class DeathBox extends React.PureComponent<{
  id: string;
}> {
  render(): React.ReactElement {
    return pipe(
      O.fromNullable(this.props.id),
      O.fold(
        () => <div>Missing death id</div>,
        (deathId) => (
          <QueriesRenderer
            queries={(Q) => ({ death: Q.Event.get.useQuery({ id: deathId }) })}
            render={({ death: { data: death } }) => {
              return <DeathCard date={death.date} />;
            }}
          />
        ),
      ),
    );
  }
}
