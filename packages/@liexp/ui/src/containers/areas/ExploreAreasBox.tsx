import { type Area } from "@liexp/io/lib/http/index.js";
import type * as React from "react";
import QueriesRenderer from "../../components/QueriesRenderer.js";
import AreasMap from "../../components/area/AreasMap.js";
import { AreaList } from "../../components/lists/AreaList.js";
import { Box, Grid } from "../../components/mui/index.js";
import { AutoSizer } from "../../components/utils/AutoSizer.js";

interface ExploreAreasBoxProps {
  onAreaClick: (a: Area.Area) => void;
}

export const ExploreAreasBox: React.FC<ExploreAreasBoxProps> = ({
  onAreaClick,
}) => {
  return (
    <QueriesRenderer
      queries={(Q) => ({
        areas: Q.Area.list.useQuery(undefined, {}, false),
      })}
      render={({ areas: { data: areas } }) => {
        return (
          <AutoSizer
            defaultHeight={600}
            style={{ width: "100%", height: "100%" }}
          >
            {({ width: _width, height }) => {
              const innerHeight = height - height * 0.2;
              return (
                <Grid
                  container
                  spacing={2}
                  style={{ height: innerHeight, width: "100%" }}
                >
                  <Grid size={{ sm: 8 }}>
                    <Box style={{ width: "100%", maxHeight: "100%" }}>
                      <AreasMap
                        areas={areas}
                        height={height * (2 / 3)}
                        onMapClick={(features) => {
                          if (features.length > 0) {
                            const area =
                              features[0].getProperties() as Area.Area;
                            onAreaClick(area);
                          }
                        }}
                      />
                    </Box>
                  </Grid>
                  <Grid
                    size={{ md: 4 }}
                    style={{ height: innerHeight, overflow: "auto" }}
                  >
                    <AreaList
                      areas={areas.map((a) => ({ ...a, selected: false }))}
                      onAreaClick={onAreaClick}
                      style={{
                        display: "flex",
                        flexDirection: "column",
                        width: "100%",
                        height: "100%",
                      }}
                    />
                  </Grid>
                </Grid>
              );
            }}
          </AutoSizer>
        );
      }}
    />
  );
};
