import { isNonEmpty } from "@liexp/core/lib/fp/utils/NonEmptyArray.utils.js";
import { type Keyword } from "@liexp/io/lib/http/index.js";
import * as O from "fp-ts/lib/Option.js";
import { pipe } from "fp-ts/lib/function.js";
import type * as React from "react";
import { type GetListParams } from "react-admin";
import QueriesRenderer from "./QueriesRenderer.js";
import KeywordList from "./lists/KeywordList.js";
import { Box, type BoxProps } from "./mui/index.js";

interface KeywordsBoxWrapperProps {
  params: Partial<GetListParams>;
  children: (data: Keyword.ListKeywordOutput) => React.ReactElement;
}

const toKeywordListQuery = (
  params: Partial<GetListParams>,
): {
  ids?: readonly string[];
  events?: readonly string[];
  q?: string;
} => ({
  ...(params.filter?.ids !== undefined ? { ids: params.filter.ids } : {}),
  ...(params.filter?.events !== undefined
    ? { events: params.filter.events }
    : {}),
  ...(typeof params.filter?.q === "string" ? { q: params.filter.q } : {}),
});

export const KeywordsBoxWrapper: React.FC<KeywordsBoxWrapperProps> = ({
  params,
  children,
}) => {
  return (
    <QueriesRenderer
      queries={(Q) => ({
        keywords: Q.Keyword.list.useQuery(
          undefined,
          toKeywordListQuery(params),
          true,
        ),
      })}
      render={({ keywords: { data, total } }) => {
        return children({ data: [...data], total });
      }}
    />
  );
};

interface KeywordsBoxProps extends BoxProps {
  ids: readonly string[];
  onItemClick: (k: Keyword.Keyword, e: React.SyntheticEvent) => void;
  listStyle?: React.CSSProperties;
}

export const KeywordsBox: React.FC<KeywordsBoxProps> = ({
  ids,
  onItemClick,
  listStyle,
  ...props
}) => {
  return (
    <Box {...props}>
      {pipe(
        [...ids],
        O.fromPredicate(isNonEmpty),
        O.fold(
          () => null,
          (ids) => (
            <KeywordsBoxWrapper
              params={{
                pagination: { page: 1, perPage: ids.length },
                filter: {
                  ids,
                },
              }}
            >
              {({ data: keywords }) => {
                return (
                  <KeywordList
                    keywords={keywords.map((a) => ({ ...a, selected: true }))}
                    onItemClick={onItemClick}
                    style={listStyle}
                  />
                );
              }}
            </KeywordsBoxWrapper>
          ),
        ),
      )}
    </Box>
  );
};
