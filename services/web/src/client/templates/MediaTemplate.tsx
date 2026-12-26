import { type UUID } from "@liexp/io/lib/http/Common/UUID.js";
import { DetailPageSkeleton } from "@liexp/ui/lib/components/Common/DetailPageSkeleton.js";
import QueriesRenderer from "@liexp/ui/lib/components/QueriesRenderer.js";
import SEO from "@liexp/ui/lib/components/SEO.js";
import { HomeEmptyState } from "@liexp/ui/lib/components/home/index.js";
import { Box } from "@liexp/ui/lib/components/mui/index.js";
import { MediaTemplateUI } from "@liexp/ui/lib/templates/MediaTemplateUI.js";
import { useRouteQuery } from "@liexp/ui/lib/utils/history.utils.js";
import type * as React from "react";
import { useNavigateToResource } from "../utils/location.utils.js";

const MediaTemplate: React.FC<{ mediaId: UUID }> = ({ mediaId }) => {
  // const params = useParams();
  const navigateToResource = useNavigateToResource();
  const { tab = "0" } = useRouteQuery() as Record<string, string | string[]>;

  const tabParsed =
    typeof tab === "string"
      ? parseInt(tab, 10)
      : tab != null
        ? parseInt(String(tab[0]), 10)
        : 0;

  return (
    <QueriesRenderer
      queries={(Q) => ({
        media: Q.Media.get.useQuery({ id: mediaId }),
      })}
      loader={<DetailPageSkeleton label="Loading media" />}
      render={({ media: { data: m } }) => {
        // Phase 5 design spec §5: empty/deleted media fallback.
        if (m == null) {
          return (
            <HomeEmptyState
              label="Media"
              message="This media item is no longer available."
            />
          );
        }
        return (
          <Box>
            <SEO
              title={m.label ?? m.description ?? m.location}
              image={m.thumbnail ?? ""}
              urlPath={`media/${m.id}`}
            />
            <MediaTemplateUI
              media={m}
              tab={tabParsed}
              onTabChange={(t) => {
                navigateToResource.media({ id: m.id }, { tab: t });
              }}
              onEventClick={(e) => {
                navigateToResource.events({ id: e.id });
              }}
              onKeywordClick={(k) => {
                navigateToResource.keywords({ id: k.id });
              }}
              onMediaClick={(m) => {
                navigateToResource.media({ id: m.id });
              }}
            />
          </Box>
        );
      }}
    />
  );
};

export default MediaTemplate;
