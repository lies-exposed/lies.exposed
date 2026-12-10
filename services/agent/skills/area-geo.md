---
name: area-geo
description: Create or edit a geographic area (city, region, site, country part) with GeoJSON geometry and connect it to events and media
triggers: [area, place, location, region, city, map, geometry, geojson, coordinates, where, site, territory]
agents: [auto, platform]
---

# Area Geo

## 1. Dedupe

`find_areas({ "query": "<name>" })` — also try the local-language name. Countries are **nations** (`find_nations`), not areas: don't create an area for a whole country unless the user insists.

## 2. Geometry

- A specific site/city → `Point`: `{"type":"Point","coordinates":[<lon>,<lat>]}` — **longitude first**.
- A region → `Polygon` only if you have a reliable boundary; otherwise use a Point at its centre and say so.
- Coordinates from a reliable source (Wikipedia infobox, OpenStreetMap). Never guess coordinates.

## 3. Create

```
create_area({ "label": "<Name>", "slug": "<name-slug>", "draft": false, "geometry": { "type": "Point", "coordinates": [30.52, 50.45] } })
```

## 4. Connect

```
edit_area({ "id": "<uuid>", "events": ["<uuid>"], "media": ["<uuid>"], "featuredImage": "<media-uuid>" })
```
Lists replace current values — merge with existing ones from `find_areas({ "ids": ["<uuid>"] })`. Point an event at an area with `edit_event({ "id": "<uuid>", "location": "<area-uuid>" })` (Uncategorized and Death events).

## 5. Report

Area UUID, geometry type and coordinates source, connected events.
