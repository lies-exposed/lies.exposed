import { pipe, fp } from "@liexp/core/lib/fp/index.js";
import { Events } from "@liexp/io/lib/http/index.js";
import { ParentSize } from "@visx/responsive";
import { Schema } from "effect";
import type * as O from "fp-ts/lib/Option.js";
import Feature, { type FeatureLike } from "ol/Feature.js";
import type * as React from "react";
import { geoJSONFormat } from "../utils/map.utils.js";
import Map from "./Map.js";
import QueriesRenderer from "./QueriesRenderer.js";

interface EventsMapComponentProps {
  events: readonly Events.Event[];
  center?: [number, number];
  zoom?: number;
  onMapClick: (features: FeatureLike[]) => void;
}

const EventsMapComponent: React.FC<EventsMapComponentProps> = ({
  center,
  zoom,
  onMapClick,
  events,
}) => {
  const data = pipe(
    events,
    fp.A.filter(Schema.is(Events.Uncategorized.Uncategorized)),
    fp.A.filterMap((e) =>
      e.payload.location
        ? fp.O.some({ ...e, geometry: e.payload.location })
        : fp.O.none,
    ),
  );

  const deathsData = pipe(
    events,
    fp.A.filter(Schema.is(Events.Death.Death)),
    fp.A.filterMap((e) =>
      e.payload.location
        ? fp.O.some({ ...e, geometry: e.payload.location })
        : fp.O.none,
    ),
  );

  const features = data.map(({ geometry, ...datum }) => {
    const geom = geoJSONFormat.readGeometry(geometry) ?? undefined;
    const feature = new Feature({ geometry: geom });
    feature.setProperties(datum);
    return feature;
  });

  const deathFeatures = deathsData.map(({ geometry, ...datum }) => {
    const geom = geoJSONFormat.readGeometry(geometry) ?? undefined;
    const feature = new Feature({ geometry: geom });
    feature.setProperties(datum);
    return feature;
  });

  return (
    <ParentSize style={{ height: 600 }}>
      {({ width, height }) => {
        return (
          <div
            style={{
              marginLeft: "auto",
              marginRight: "auto",
              marginTop: 20,
              marginBottom: 20,
              width,
              height,
            }}
          >
            <Map
              id="events"
              width={width}
              height={height}
              features={[...features, ...deathFeatures]}
              center={center}
              zoom={zoom}
              onMapClick={onMapClick}
              interactions={{
                doubleClickZoom: true,
                dragPan: true,
              }}
            />
          </div>
        );
      }}
    </ParentSize>
  );
};

interface EventsMapFilter {
  title?: O.Option<string>;
  startDate?: O.Option<Date>;
  endDate?: O.Option<Date>;
}

interface EventsMapProps extends Omit<EventsMapComponentProps, "events"> {
  filter: EventsMapFilter;
}

const EventsMap: React.FC<EventsMapProps> = (props) => {
  const {
    filter: { title, startDate, endDate, ...filters },
    ...rest
  } = props;
  return (
    <QueriesRenderer
      queries={(Q) => ({
        events: Q.Event.list.useQuery(
          undefined,
          {
            _end: "100",
            _sort: "startDate",
            _order: "DESC",
            q: pipe(title ?? fp.O.none, fp.O.toUndefined),
            startDate:
              startDate?._tag === "Some"
                ? startDate.value.toISOString()
                : undefined,
            endDate:
              endDate?._tag === "Some"
                ? endDate.value.toISOString()
                : undefined,
            ...filters,
          },

          false,
        ),
      })}
      render={({ events }) => {
        return <EventsMapComponent {...rest} events={events.data} />;
      }}
    />
  );
};

export default EventsMap;
