import * as React from "react";
import { homeDarkTokens } from "../../theme/home.js";
import { useNavigateTo } from "../../utils/history.utils.js";
import { type SearchResult } from "../Common/Search/GlobalSearchModal.js";
import { GlobalSearchModal } from "../Common/Search/GlobalSearchModal.js";
import { SuggestLinkModal } from "../Modal/SuggestLinkModal.js";
import { Box, Link, Typography, useMuiMediaQuery } from "../mui/index.js";

/** A navigation entry in the SiteHeader nav row. */
export interface SiteHeaderNavItem {
  /** Label shown in the nav pill (e.g. "Search", "Project"). */
  label: string;
  /** Route the pill navigates to (ignored when `action` is set). */
  view?: string;
  /** Built-in action item: opens the global search / suggest-link modal. */
  action?: "search" | "suggest-link";
}

export interface SiteHeaderProps {
  /** Wordmark text (default "lies.exposed"). */
  title?: string;
  /** Optional logo image shown left of the wordmark. */
  logoSrc?: string;
  /** Nav items (default: Search, Add, Project, Stories, Data, Login). */
  navItems?: SiteHeaderNavItem[];
  /** Override default navigation for route items. */
  onNavClick?: (item: SiteHeaderNavItem) => void;
  /** Called when the user selects a search result (Search item). */
  onSearchResultClick?: (result: SearchResult) => void;
  className?: string;
}

const DEFAULT_NAV_ITEMS: SiteHeaderNavItem[] = [
  { label: "Search", action: "search" },
  { label: "Add", action: "suggest-link" },
  { label: "Project", view: "/events" },
  { label: "Stories", view: "/stories" },
  { label: "Data", view: "/keywords" },
  { label: "Login", view: "/profile/login" },
];

/** Map a search result kind to its resource route (default Search behaviour). */
const resultRoute = (result: SearchResult): string | undefined => {
  switch (result.kind) {
    case "actor":
      return `/actors/${result.item.id}`;
    case "group":
      return `/groups/${result.item.id}`;
    case "keyword":
      return `/keywords/${result.item.id}`;
    case "area":
      return `/areas/${result.item.id}`;
    case "event":
      return `/events/${result.item.id}`;
    case "link":
      return `/links/${result.item.id}`;
    case "media":
      return `/media/${result.item.id}`;
    default:
      return undefined;
  }
};

/**
 * SiteHeader — the home page shell header (design-spec §2.1).
 *
 * Coral bar (`color.header`) with the "lies.exposed" wordmark left and the
 * nav right (Search, Add, Project, Stories, Data, Login). Desktop height 80 /
 * mobile 56 (Penpot home frames 1440×80 and 390×56; breakpoint ≥1024); nav
 * pills hover with a subtle darker overlay at `radius.md`.
 */
const SiteHeader: React.FC<SiteHeaderProps> = ({
  title = "lies.exposed",
  logoSrc,
  navItems = DEFAULT_NAV_ITEMS,
  onNavClick,
  onSearchResultClick,
  className,
}) => {
  const { navigate } = useNavigateTo();
  const [searchOpen, setSearchOpen] = React.useState(false);
  const [suggestOpen, setSuggestOpen] = React.useState(false);

  // Desktop ≥1024 (spec §4); mobile below.
  const isDesktop = useMuiMediaQuery("(min-width: 1024px)");

  const handleItem = (item: SiteHeaderNavItem): void => {
    if (onNavClick) {
      onNavClick(item);
      return;
    }
    switch (item.action) {
      case "search":
        setSearchOpen(true);
        break;
      case "suggest-link":
        setSuggestOpen(true);
        break;
      default:
        if (item.view !== undefined) {
          void navigate(item.view);
        }
        break;
    }
  };

  const handleSearchResultClick = (result: SearchResult): void => {
    setSearchOpen(false);
    if (onSearchResultClick !== undefined) {
      onSearchResultClick(result);
      return;
    }
    const route = resultRoute(result);
    if (route !== undefined) {
      void navigate(route);
    }
  };

  return (
    <Box
      component="header"
      aria-label="Site header"
      className={className}
      sx={{
        bgcolor: homeDarkTokens.colors.header,
        color: homeDarkTokens.colors.onHeader,
        fontFamily: homeDarkTokens.fontFamily,
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
        gap: `${homeDarkTokens.spacing.space4}px`,
        height: isDesktop ? 80 : 56, // Penpot home frames: desktop 80, mobile 56
        paddingX: `${homeDarkTokens.spacing.space5}px`,
        position: "fixed",
        top: 0,
        left: 0,
        right: 0,
        zIndex: (t) => t.zIndex.drawer + 1,
      }}
    >
      <Box
        component={Link}
        href="/"
        underline="none"
        sx={{
          display: "flex",
          alignItems: "center",
          gap: `${homeDarkTokens.spacing.space2}px`,
          color: homeDarkTokens.colors.onHeader,
          cursor: "pointer",
        }}
      >
        {logoSrc !== undefined ? (
          <Box
            component="img"
            src={logoSrc}
            alt={`${title} logo`}
            sx={{
              height: isDesktop ? 40 : 32,
              width: "auto",
            }}
          />
        ) : null}
        <Typography
          variant="h6"
          sx={{
            fontWeight: homeDarkTokens.fontWeights.bold,
            fontSize: isDesktop
              ? `${homeDarkTokens.fontSizes.heading}px`
              : `${homeDarkTokens.fontSizes.subheading}px`,
            letterSpacing: 0.5,
            lineHeight: 1.1,
          }}
        >
          {title}
        </Typography>
      </Box>

      <Box
        component="nav"
        aria-label="Primary"
        sx={{
          display: "flex",
          alignItems: "center",
          flexWrap: "wrap",
          justifyContent: "flex-end",
          gap: isDesktop
            ? `${homeDarkTokens.spacing.space2}px`
            : `${homeDarkTokens.spacing.space1}px`,
        }}
      >
        {navItems.map((item) => (
          <Box
            key={item.label}
            component="button"
            type="button"
            onClick={(e) => {
              e.preventDefault();
              handleItem(item);
            }}
            sx={{
              color: homeDarkTokens.colors.onHeader,
              fontFamily: homeDarkTokens.fontFamily,
              fontSize: `${homeDarkTokens.fontSizes.body}px`,
              fontWeight: homeDarkTokens.fontWeights.semibold,
              lineHeight: 1.2,
              padding: `${homeDarkTokens.spacing.space1}px ${homeDarkTokens.spacing.space3}px`,
              borderRadius: `${homeDarkTokens.radii.md}px`,
              textDecoration: "none",
              cursor: "pointer",
              transition: "background-color 120ms ease-in-out",
              "&:hover": {
                // Subtle darker pill overlay on coral.
                backgroundColor: "rgba(26, 26, 26, 0.08)",
                textDecoration: "none",
              },
            }}
          >
            {item.label}
          </Box>
        ))}
      </Box>

      <GlobalSearchModal
        open={searchOpen}
        onClose={() => setSearchOpen(false)}
        onResultClick={handleSearchResultClick}
      />
      <SuggestLinkModal
        open={suggestOpen}
        onClose={() => setSuggestOpen(false)}
      />
    </Box>
  );
};

export { SiteHeader };
export default SiteHeader;
