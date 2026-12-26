import { type SearchEvent } from "@liexp/io/lib/http/Events/SearchEvents/SearchEvent.js";
import { EventType } from "@liexp/io/lib/http/Events/index.js";
import { type Area, type Media } from "@liexp/io/lib/http/index.js";
import { formatDate } from "@liexp/shared/lib/utils/date.utils.js";
import { subYears } from "date-fns";
import Feature from "ol/Feature.js";
import * as React from "react";
import Map from "../components/Map.js";
import MediaElement from "../components/Media/MediaElement.js";
import { AreaPageContent } from "../components/area/AreaPageContent.js";
import { EventsTabs } from "../components/events/EventsTabs.js";
import { Box, Typography } from "../components/mui/index.js";
import { AutoSizer } from "../components/utils/AutoSizer.js";
import { EventsPanel } from "../containers/EventsPanel.js";
import { getHomeTokens } from "../theme/home.js";
import { useTheme } from "../theme/index.js";
import { geoJSONFormat } from "../utils/map.utils.js";
import { SplitPageTemplate } from "./SplitPageTemplate.js";

export interface AreaTemplateProps {
  area: Area.Area;
  tab: number;
  onTabChange: (t: number) => void;
  onEventClick: (e: SearchEvent) => void;
  onMediaClick: (m: Media.Media) => void;
}

export const AreaTemplateUI: React.FC<AreaTemplateProps> = ({
  area,
  tab,
  onTabChange,
  onEventClick,
  onMediaClick,
}) => {
  const { features } = React.useMemo(() => {
    if (area) {
      const features = [area].map(({ geometry, ...datum }) => {
        const geom = geoJSONFormat.readGeometry(geometry) ?? undefined;
        const feature = new Feature(geom);
        feature.setProperties(datum);
        return feature;
      });
      // const totalArea = calculateAreaInSQM([area]);
      return { features };
    }
    return { features: [] };
  }, []);

  const theme = useTheme();
  const t = getHomeTokens(theme);

  return (
    <SplitPageTemplate
      tab={tab}
      onTabChange={onTabChange}
      tabAriaLabel="Area views"
      renderTabs={({ tabs, value, onChange, ariaLabel }) => (
        <EventsTabs
          tabs={tabs}
          value={value}
          onChange={onChange}
          ariaLabel={ariaLabel}
        />
      )}
      aside={
        <AutoSizer style={{ width: "100%", height: "100%" }}>
          {({ width }) => {
            return (
              <Box
                style={{
                  display: "flex",
                  flexDirection: "column",
                  alignItems: "flex-end",
                  textAlign: "right",
                  width: "100%",
                }}
              >
                <Typography variant="h3">{area.label}</Typography>
                {area.featuredImage ? (
                  <Box style={{ marginBottom: 20 }}>
                    <MediaElement
                      itemStyle={{
                        height: 200,
                      }}
                      media={area.featuredImage}
                    />
                  </Box>
                ) : null}

                {/* Phase 3 (HOM-2073 §4): map on a surface card, radius lg 16. */}
                <Box
                  sx={{
                    backgroundColor: t.colors.surface,
                    border: `1px solid ${t.colors.divider}`,
                    borderRadius: t.radii.lg,
                    overflow: "hidden",
                    width: "100%",
                  }}
                >
                  <Map
                    id={`area-${area.id}`}
                    width={width - width * 0.1}
                    height={200}
                    features={features}
                    center={[9.18951, 45.46427]}
                    zoom={12}
                    onMapClick={() => {}}
                    controls={{
                      zoom: false,
                    }}
                  />
                </Box>
              </Box>
            );
          }}
        </AutoSizer>
      }
      resource={{ name: "areas", item: area }}
      tabs={[
        {
          label: "General",
        },
        {
          label: "Events",
        },
      ]}
    >
      <AreaPageContent area={area} onMediaClick={onMediaClick} />
      <EventsPanel
        keywords={[]}
        actors={[]}
        groups={[]}
        groupsMembers={[]}
        query={{
          hash: `area-${area.id}`,
          startDate: formatDate(subYears(new Date(), 10)),
          endDate: formatDate(new Date()),
          actors: [],
          groups: [],
          groupsMembers: [],
          media: [],
          keywords: [],
          locations: [area.id],
          eventType: EventType.members.map((t) => t.Type),
          _sort: "createdAt",
          _order: "DESC",
        }}
        tab={0}
        onQueryChange={() => {
          // navigateToResource.area({ id: actor.id }, { tab });
        }}
        onEventClick={onEventClick}
      />
    </SplitPageTemplate>
  );
};
