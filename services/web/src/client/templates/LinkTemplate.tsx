import { type UUID } from "@liexp/io/lib/http/Common/UUID.js";
import { DetailPageSkeleton } from "@liexp/ui/lib/components/Common/DetailPageSkeleton.js";
import QueriesRenderer from "@liexp/ui/lib/components/QueriesRenderer.js";
import SEO from "@liexp/ui/lib/components/SEO.js";
import { HomeEmptyState } from "@liexp/ui/lib/components/home/index.js";
import { Box } from "@liexp/ui/lib/components/mui/index.js";
import { LinkTemplateUI } from "@liexp/ui/lib/templates/links/LinkTemplateUI.js";
import { useRouteQuery } from "@liexp/ui/lib/utils/history.utils.js";
import type * as React from "react";
import { useNavigateToResource } from "../utils/location.utils.js";

const LinkTemplate: React.FC<{ linkId: UUID }> = ({ linkId }) => {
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
        link: Q.Link.get.useQuery({ id: linkId }),
      })}
      loader={<DetailPageSkeleton label="Loading link" />}
      render={({ link: { data: link } }) => {
        // Phase 5 design spec §7: empty/deleted link fallback.
        if (link == null) {
          return (
            <HomeEmptyState
              label="Links"
              message="This link is no longer available."
            />
          );
        }
        return (
          <Box>
            <SEO
              title={link.title ?? link.description ?? link.url}
              image={link.image?.thumbnail ?? ""}
              urlPath={`link/${link.id}`}
            />
            <LinkTemplateUI
              link={link}
              tab={tabParsed}
              onTabChange={(t) => {
                navigateToResource.links({ id: link.id }, { tab: t });
              }}
              onEventClick={(e) => {
                navigateToResource.events({ id: e.id });
              }}
              onKeywordClick={(k) => {
                navigateToResource.keywords({ id: k.id });
              }}
            />
          </Box>
        );
      }}
    />
  );
};

export default LinkTemplate;
