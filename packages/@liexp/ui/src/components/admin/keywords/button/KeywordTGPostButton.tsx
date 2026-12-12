import { type Keyword, type Media } from "@liexp/io/lib/http/index.js";
import { formatDate, parseISO } from "@liexp/shared/lib/utils/date.utils.js";
import type * as React from "react";
import { useRecordContext } from "react-admin";
import { useConfiguration } from "../../../../context/ConfigurationContext.js";
import { useDataProvider } from "../../../../hooks/useDataProvider.js";
import { CircularProgress } from "../../../mui/index.js";
import { SocialPostButton } from "../../common/SocialPostButton.js";

export const KeywordTGPostButton: React.FC = () => {
  const record = useRecordContext<Keyword.Keyword>();
  const apiProvider = useDataProvider();
  const conf = useConfiguration();
  if (!record) {
    return <CircularProgress />;
  }

  return (
    <SocialPostButton
      type="keywords"
      onLoadSharePayloadClick={async () => {
        const url = `${conf.platforms.web.url}/media/${record.id}`;

        const media = await apiProvider
          .getList<Media.Media>("media", {
            filter: { keywords: [record.id] },
            pagination: { perPage: 1, page: 1 },
            sort: { order: "ASC", field: "createdAt" },
          })
          .then((data) => data.data);

        const date = formatDate(
          typeof record.createdAt === "string"
            ? parseISO(record.createdAt)
            : record.createdAt,
        );

        return {
          title: record.tag,
          content: "",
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
