import { type Area } from "@liexp/io/lib/http/index.js";
import type * as React from "react";
import { AutocompleteAreaInput } from "../components/Input/AutocompleteAreaInput.js";
import QueriesRenderer from "../components/QueriesRenderer.js";
import AreasMap from "../components/area/AreasMap.js";
import { AreaList } from "../components/lists/AreaList.js";
import { Box, Container, Grid } from "../components/mui/index.js";
import { AutoSizer } from "../components/utils/AutoSizer.js";
import { PageContentBox } from "../containers/PageContentBox.js";
import { useTheme } from "../theme/index.js";

export interface SearchAreaTemplateProps {
  onAreaClick: (a: Area.Area) => void;
}

const SearchAreaTemplate: React.FC<SearchAreaTemplateProps> = ({
  onAreaClick,
}) => {
  const theme = useTheme();
  return (
    <Container style={{ maxHeight: 1000, width: "100%" }}>
      <PageContentBox path="areas" />
      <AutocompleteAreaInput
        selectedItems={[]}
        onChange={(a) => {
          if (Array.isArray(a) && a[0]) {
            onAreaClick(a[0]);
          }
        }}
        discrete={true}
      />
      <QueriesRenderer
        queries={(Q) => ({
          areas: Q.Area.list.useQuery(undefined, undefined, false),
        })}
        render={({ areas: { data: areas } }) => {
          return (
            <AutoSizer
              defaultHeight={600}
              style={{ width: "100%", height: "100%" }}
            >
              {({ width, height }) => {
                return (
                  <Grid
                    container
                    style={{ height, maxWidth: width, width: "100%" }}
                  >
                    <Grid size={{ xs: 12 }}>
                      <PageContentBox path="areas" />
                    </Grid>

                    <Grid
                      size={{ xs: 12, md: 8 }}
                      style={{
                        paddingLeft: theme.spacing(2),
                        paddingRight: theme.spacing(2),
                      }}
                    >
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
                      size={{ xs: 12, md: 4 }}
                      style={{
                        maxHeight: "100%",
                        padding: theme.spacing(2),
                      }}
                    >
                      <AreaList
                        areas={areas.map((a) => ({ ...a, selected: false }))}
                        onAreaClick={onAreaClick}
                        style={{
                          display: "flex",
                          flexDirection: "column",
                          width: "100%",
                          height: "100%",
                          overflow: "scroll",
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
    </Container>
  );
};
export default SearchAreaTemplate;
