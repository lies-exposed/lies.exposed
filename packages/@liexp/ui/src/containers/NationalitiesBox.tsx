import { type Nation } from "@liexp/io/lib/http/Nation.js";
import { type Endpoints } from "@liexp/shared/lib/endpoints/api/index.js";
import { type EndpointQueryType } from "@ts-endpoint/core";
import type * as React from "react";
import QueriesRenderer from "../components/QueriesRenderer.js";
import { KeywordTag } from "../components/home/KeywordTag.js";
import { Stack } from "../components/mui/index.js";

/**
 * NationalitiesBox — pill row of nation tags (phase 3 restyle, HOM-2073).
 * Phase 2 rendered bare FlagIcons; phase 3 aligns with the KeywordTag pill
 * pattern (radius.full, keyword.1–6 palette cycled per nation) so the actor
 * aside meta reads like the rest of the home design system.
 */
const NationalitiesBox: React.FC<{
  params: Partial<EndpointQueryType<typeof Endpoints.Nation.List>>;
  style?: React.CSSProperties;
  onItemClick: (item: Nation) => void;
}> = ({ params, onItemClick, style }) => {
  return (
    <QueriesRenderer
      queries={(Q) => ({
        nations: Q.Nation.list.useQuery(undefined, params, false),
      })}
      render={({ nations: { data: nations } }) => {
        if (nations.length === 0) {
          return <></>;
        }
        return (
          <Stack
            direction="row"
            spacing={1}
            useFlexGap
            flexWrap="wrap"
            aria-label="Nationalities"
            style={style}
          >
            {nations.map((nation, i) => (
              <KeywordTag
                key={nation.id}
                text={nation.name}
                colorIndex={i}
                onClick={() => onItemClick(nation)}
              />
            ))}
          </Stack>
        );
      }}
    />
  );
};

export default NationalitiesBox;
