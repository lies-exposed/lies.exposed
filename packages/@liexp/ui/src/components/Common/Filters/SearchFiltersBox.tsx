import { type MediaType } from "@liexp/io/lib/http/Media/MediaType.js";
import {
  type GetListQuery,
  type GetListQueryActors,
  type GetListQueryDateRange,
  type GetListQueryGroups,
  type GetListQueryKeywords,
} from "@liexp/io/lib/http/Query/GetListQuery.js";
import { type serializedType } from "@ts-endpoint/core";
import { parseISO, subYears } from "date-fns";
import * as React from "react";
import ActorsBox from "../../../containers/ActorsBox.js";
import { GroupsBox } from "../../../containers/GroupsBox.js";
import { styled, useTheme } from "../../../theme/index.js";
import {
  DateRangePicker,
  DateRangeSlider,
} from "../../Common/DateRangePicker.js";
import { KeywordsBox } from "../../KeywordsBox.js";
import SearchEventInput from "../../events/inputs/SearchEventInput.js";
import {
  Box,
  Chip,
  Grid,
  IconButton,
  Icons,
  MenuItem,
  Select,
  Stack,
  alpha,
} from "../../mui/index.js";

export type SearchFilters = Omit<
  serializedType<typeof GetListQuery>,
  "_start" | "_end"
> &
  serializedType<typeof GetListQueryActors> &
  serializedType<typeof GetListQueryGroups> &
  serializedType<typeof GetListQueryKeywords> &
  serializedType<typeof GetListQueryDateRange> & {
    /**
     * Media type filter (phase 5 design spec §4): a MediaType literal or
     * a list of them. Only rendered when `showMediaTypeFilter` is set.
     */
    type?: MediaType | MediaType[];
  };

/** Media type filter options (phase 5 design spec §4), grouped from the
 * MediaType union: image/jpg|jpeg|png, video/mp4 + iframe/video,
 * audio/mp3|ogg, application/pdf. */
const MEDIA_TYPE_FILTER_OPTIONS = [
  {
    value: "image",
    label: "Image",
    types: ["image/jpg", "image/jpeg", "image/png"],
  },
  { value: "video", label: "Video", types: ["video/mp4", "iframe/video"] },
  { value: "audio", label: "Audio", types: ["audio/mp3", "audio/ogg"] },
  { value: "document", label: "Document", types: ["application/pdf"] },
] as const;

const PREFIX = "SearchFiltersBar";

const classes = {
  filterBox: `${PREFIX}-filterBox`,
  filterLabel: `${PREFIX}-filterLabel`,
  filterValue: `${PREFIX}-filterValue`,
  offset: `${PREFIX}-offset`,
  search: `${PREFIX}-search`,
  searchIcon: `${PREFIX}-searchIcon`,
  inputRoot: `${PREFIX}-inputRoot`,
  inputInput: `${PREFIX}-inputInput`,
  tabs: `${PREFIX}-tabs`,
  expandedBox: `${PREFIX}-expanded-box`,
};

const StyledBox = styled(Box)(({ theme }) => ({
  [`& .${classes.filterBox}`]: {
    display: "flex",
    alignItems: "center",
  },

  [`& .${classes.filterLabel}`]: {
    marginBottom: 0,
    marginRight: theme.spacing(1),
  },

  [`& .${classes.filterValue}`]: {
    marginRight: theme.spacing(1),
  },

  [`& .${classes.offset}`]: {
    height: 200,
    minHeight: 200,
  },

  [`& .${classes.search}`]: {
    position: "relative",
    borderRadius: theme.shape.borderRadius,
    backgroundColor: alpha(theme.palette.common.white, 0.15),
    "&:hover": {
      backgroundColor: alpha(theme.palette.common.white, 0.25),
    },
    marginRight: theme.spacing(2),
    marginBottom: theme.spacing(1),
    width: "100%",
    [theme.breakpoints.up("sm")]: {
      width: "100%",
    },
  },

  [`& .${classes.searchIcon}`]: {
    padding: theme.spacing(0, 2, 0, 0),
    height: "100%",
    position: "absolute",
    pointerEvents: "none",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
  },

  [`& .${classes.inputRoot}`]: {
    color: "inherit",
    paddingLeft: theme.spacing(3),
  },

  [`& .${classes.inputInput}`]: {
    padding: theme.spacing(1, 1, 1, 0),
    // vertical padding + font size from searchIcon
    paddingLeft: `calc(1em + ${theme.spacing(4)})`,
    transition: theme.transitions.create("width"),
    width: "100%",
    [theme.breakpoints.up("md")]: {
      width: "20ch",
    },
  },
  [`& .${classes.tabs}`]: {
    width: "100%",
    [theme.breakpoints.up("sm")]: {
      paddingTop: 20,
      display: "flex",
      alignItems: "center",
    },
  },
  [`& .${classes.expandedBox}`]: {
    padding: 0,
  },
}));

export interface SearchFiltersBarProps {
  className?: string;
  query: Partial<SearchFilters>;
  current?: number;
  layout?: Partial<{
    searchBox: number;
    dateRangeBox: { columns: number; variant: "slider" | "picker" };
    relations: number;
  }>;
  defaultExpanded?: boolean;
  dateRange?: [Date, Date];
  /** Render the media type filter (phase 5 design spec §4, /media). */
  showMediaTypeFilter?: boolean;
  onQueryChange: (e: SearchFilters) => void;
  onQueryClear: () => void;
}

const SearchFiltersBar: React.FC<SearchFiltersBarProps> = ({
  query,
  dateRange: _dateRange,
  onQueryChange,
  defaultExpanded: _defaultExpanded = false,
  onQueryClear,
  showMediaTypeFilter = false,
  ...props
}) => {
  const theme = useTheme();

  const startDate = query.startDate
    ? parseISO(query.startDate)
    : subYears(new Date(), 1);
  const endDate = query.endDate ? parseISO(query.endDate) : new Date();
  const dateRange = _dateRange ?? [startDate, endDate];

  const currentDateRange = [startDate, endDate];

  const handleQueryChange = (queryUpdate: Partial<SearchFilters>): void => {
    const newQuery = {
      ...query,
      ...queryUpdate,
      q: queryUpdate.q ?? undefined,
      groups: queryUpdate?.groups ?? query.groups,
      actors: queryUpdate?.actors ?? query.actors,
      keywords: queryUpdate?.keywords ?? query.keywords,
      startDate: queryUpdate.startDate ?? query.startDate,
      endDate: queryUpdate.endDate ?? query.endDate,
      _sort: queryUpdate._sort ?? query._sort ?? null,
      _order: queryUpdate._order ?? query._order ?? null,
    };
    onQueryChange(newQuery);
  };

  const hasActiveFilters = React.useMemo(() => {
    const typeActive =
      query.type != null &&
      (Array.isArray(query.type) ? query.type.length > 0 : true);
    return (
      (query.actors?.length ?? 0) > 0 ||
      (query.groups?.length ?? 0) > 0 ||
      (query.keywords?.length ?? 0) > 0 ||
      // Phase 5 design spec §6: the free-text query counts as an active
      // filter so "Clear filters" removes it too.
      (query.q?.length ?? 0) > 0 ||
      typeActive ||
      (query.startDate ?? query.endDate)
    );
  }, [query]);

  const clearButton = hasActiveFilters ? (
    <IconButton
      color="inherit"
      style={{
        padding: 0,
      }}
      onClick={(e) => {
        e.stopPropagation();
        onQueryClear();
      }}
      size="large"
    >
      <Icons.HighlightOff />
    </IconButton>
  ) : null;

  const searchBox = (
    <div className={classes.search}>
      <div className={classes.searchIcon}>
        <Icons.Search />
      </div>
      <SearchEventInput
        classes={{
          root: classes.inputRoot,
          input: classes.inputInput,
        }}
        query={{
          hash: "",
          ...query,
        }}
        onQueryChange={(u) => {
          // console.log("on search event input change", u);
          handleQueryChange({
            actors: u.actors.map((a) => a.id),
            groups: u.groups.map((a) => a.id),
            keywords: u.keywords.map((a) => a.id),
            q: u.q,
          });
        }}
      />
    </div>
  );

  // Phase 5 design spec §9: the active search term is a removable chip
  // (keyboard accessible), not a click-only label.
  const searchTermBox = query.q ? (
    <Chip
      size="small"
      label={query.q}
      onDelete={() => {
        handleQueryChange({ q: undefined });
      }}
      sx={{
        marginRight: theme.spacing(2),
        marginBottom: theme.spacing(1),
      }}
    />
  ) : null;

  // Phase 5 design spec §4: media type filter (/media only).
  const selectedMediaType = React.useMemo(() => {
    const types =
      query.type == null
        ? []
        : Array.isArray(query.type)
          ? query.type
          : [query.type];
    if (types.length === 0) {
      return "";
    }
    return (
      MEDIA_TYPE_FILTER_OPTIONS.find((o) =>
        o.types.some((t) => types.includes(t)),
      )?.value ?? ""
    );
  }, [query.type]);

  const mediaTypeFilter = showMediaTypeFilter ? (
    <Select
      displayEmpty
      size="small"
      value={selectedMediaType}
      inputProps={{ "aria-label": "Media type" }}
      onChange={(e) => {
        const value = e.target.value;
        const option = MEDIA_TYPE_FILTER_OPTIONS.find((o) => o.value === value);
        handleQueryChange({
          type: option != null ? [...option.types] : undefined,
        });
      }}
      sx={{ minWidth: 140 }}
    >
      <MenuItem value="">All types</MenuItem>
      {MEDIA_TYPE_FILTER_OPTIONS.map((o) => (
        <MenuItem key={o.value} value={o.value}>
          {o.label}
        </MenuItem>
      ))}
    </Select>
  ) : null;

  const actorsList = query.actors ? (
    <ActorsBox
      style={{
        display: "flex",
        flexDirection: "row",
      }}
      params={{ ids: query.actors }}
      onActorClick={(a, e) => {
        e.stopPropagation();
        handleQueryChange({
          actors: (query.actors ?? []).filter((actorId) => actorId !== a.id),
        });
      }}
    />
  ) : null;

  const layout: Required<SearchFiltersBarProps["layout"]> = {
    searchBox: 12,
    relations: 3,
    ...props.layout,
    dateRangeBox: {
      columns: 12,
      variant: "slider",
      ...props.layout?.dateRangeBox,
    },
  };

  return (
    <StyledBox
      style={{
        width: "100%",
        display: "flex",
        flexShrink: 0,
        flexDirection: "row",
      }}
    >
      <Grid container spacing={2} style={{ width: "100%" }}>
        <Grid size={{ sm: 10, md: 11 }}>
          <Grid size={{ xs: 12, sm: 12, md: layout.searchBox }}>
            {searchBox}
            {searchTermBox}
          </Grid>
          <Grid
            size={{ sm: 12, md: layout.relations }}
            style={{
              display: "flex",
              flexWrap: "wrap",
              flexDirection: "row",
              flexShrink: 0,
              flexGrow: 1,
            }}
            // onClick={}
          >
            <KeywordsBox
              style={{
                display: "flex",
                flexDirection: "row",
              }}
              ids={query.keywords ?? []}
              onItemClick={(k, e) => {
                e.stopPropagation();
                handleQueryChange({
                  keywords: (query.keywords ?? []).filter((g) => k.id !== g),
                });
              }}
            />
          </Grid>
          <Grid>
            <Stack
              style={{
                display: "flex",
                flexWrap: "wrap",
                flexDirection: "row",
                flexShrink: 0,
              }}
            >
              {mediaTypeFilter}
              {query.groups ? (
                <GroupsBox
                  style={{
                    display: "flex",
                    flexDirection: "row",
                  }}
                  params={{ ids: query.groups }}
                  onItemClick={(k, e) => {
                    e.stopPropagation();
                    const groups = (query.groups ?? []).filter(
                      (g) => k.id !== g,
                    );

                    handleQueryChange({
                      groups,
                    });
                  }}
                />
              ) : null}
              {actorsList}

              {layout.dateRangeBox?.variant === "slider" ? (
                <DateRangeSlider
                  minDate={dateRange[0]}
                  maxDate={dateRange[1]}
                  from={currentDateRange[0]}
                  to={currentDateRange[1]}
                  onDateRangeChange={([from, to]) => {
                    handleQueryChange({
                      startDate: from?.toISOString(),
                      endDate: to?.toISOString(),
                    });
                  }}
                />
              ) : (
                <DateRangePicker
                  minDate={dateRange[0]}
                  maxDate={dateRange[1]}
                  from={currentDateRange[0]}
                  to={currentDateRange[1]}
                  onDateRangeChange={([from, to]) => {
                    handleQueryChange({
                      startDate: from?.toISOString(),
                      endDate: to?.toISOString(),
                    });
                  }}
                />
              )}
            </Stack>
          </Grid>
        </Grid>
        <Grid size={{ sm: 2, md: 1 }}>
          <Box
            style={{
              display: "flex",
              flexDirection: "column",
              flexShrink: 0,
              alignItems: "center",
              paddingRight: 16,
            }}
          >
            <Box
              style={{
                display: "flex",
              }}
            >
              {clearButton}
            </Box>
          </Box>
        </Grid>
      </Grid>
    </StyledBox>
  );
};
export default SearchFiltersBar;
