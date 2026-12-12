import { type Keyword, type Media } from "@liexp/io/lib/http/index.js";
import { formatDate } from "@liexp/shared/lib/utils/date.utils.js";
import type * as React from "react";
import { useDataProvider, useRecordContext } from "react-admin";
import { useConfiguration } from "../../../../context/ConfigurationContext.js";
import { CircularProgress } from "../../../mui/index.js";
import { SocialPostButton } from "../../common/SocialPostButton.js";

interface MediaRecord extends Media.Media {
  schedule?: number;
}

export const MediaTGPostButton: React.FC = () => {
  const record = useRecordContext<MediaRecord>();
  const apiProvider = useDataProvider();
  const conf = useConfiguration();

  if (!record) {
    return <CircularProgress />;
  }

  return (
    <SocialPostButton
      type="media"
      onLoadSharePayloadClick={async () => {
        const url = `${conf.platforms.web.url}/media/${record.id}`;

        const keywords: Keyword.Keyword[] =
          record.keywords.length > 0
            ? await apiProvider
                .getList("keywords", {
                  filter: { ids: record.keywords },
                  pagination: { perPage: record.keywords.length, page: 1 },
                  sort: { order: "ASC", field: "createdAt" },
                })
                .then((data) => data.data)
            : await Promise.resolve([]);

        const date = formatDate(record.createdAt);

        return {
          title: record.label ?? record.description,
          keywords,
          media: [record],
          date,
          content: record.description,
          actors: [],
          groups: [],
          url,
          platforms: { TG: true, IG: false },
          useReply: false,
          schedule: record.schedule ?? undefined,
        };
      }}
    />
  );
};
