import { type Area, type Media } from "@liexp/io/lib/http/index.js";
import { getTextContentsCapped } from "@liexp/shared/lib/providers/blocknote/getTextContentsCapped.js";
import { formatDate, parseISO } from "@liexp/shared/lib/utils/date.utils.js";
import type * as React from "react";
import { useDataProvider, useRecordContext } from "react-admin";
import { useConfiguration } from "../../../../context/ConfigurationContext.js";
import { CircularProgress } from "../../../mui/index.js";
import { SocialPostButton } from "../../common/SocialPostButton.js";

export const AreaTGPostButton: React.FC = () => {
  const record = useRecordContext<Area.Area>();
  const apiProvider = useDataProvider();
  const conf = useConfiguration();

  if (!record) {
    return <CircularProgress />;
  }

  return (
    <SocialPostButton
      type="areas"
      onLoadSharePayloadClick={async () => {
        const url = `${conf.platforms.web.url}/media/${record.id}`;

        const media: Media.Media[] =
          record.media.length > 0
            ? await apiProvider
                .getList("media", {
                  filter: { ids: record.media },
                  pagination: { perPage: record.media.length, page: 1 },
                  sort: { order: "ASC", field: "createdAt" },
                })
                .then((data) => data.data)
            : await Promise.resolve([]);

        const date = formatDate(
          typeof record.createdAt === "string"
            ? parseISO(record.createdAt)
            : record.createdAt,
        );

        return {
          title: record.label,
          content: record.body ? getTextContentsCapped(record.body, 300) : "",
          media,
          date,
          keywords: [],
          actors: [],
          groups: [],
          url,
          useReply: false,
          platforms: { TG: true, IG: false },
          schedule: 0,
        };
      }}
    />
  );
};
