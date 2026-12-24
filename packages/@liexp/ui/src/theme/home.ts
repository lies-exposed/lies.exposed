/**
 * Design tokens for the lies.exposed home page.
 *
 * Source of truth: Design System token sets in the Penpot file "Lies Exposed —
 * Home" (id efd805b8-30ce-8143-8009-1c90072f2a80). Owner decisions (HOM-2000,
 * 2026-12-23/24): Design System tokens win (#FF5E5B primary, Signika UI /
 * Lora prose) and the default theme is system — so the home page carries a
 * complete light token set alongside dark (O1), not a dark-only exception.
 *
 * 39 tokens per variant (phase 1): colour / typography / spacing / radius,
 * kept 1:1 with the Penpot token names (section 4 of the spec). The 33-token
 * original set gained warning, divider, error main/light/dark and the prose
 * font family.
 */

/** Typography, spacing and radius — identical for both variants. */
const homeFoundations = {
  fontSizes: {
    /** Footer meta, captions (font.size.caption) */
    caption: 12,
    /** Body, nav labels (font.size.body) */
    body: 16,
    /** Word-cloud small words, section labels (font.size.subheading) */
    subheading: 20,
    /** Word-cloud medium words, card titles (font.size.heading) */
    heading: 24,
    /** Word-cloud large words, hero word (font.size.display; O2: DS wins → 34) */
    display: 34,
  },
  fontWeights: {
    regular: 400,
    semibold: 600,
    bold: 700,
  },
  spacing: {
    space1: 4,
    space2: 8,
    space3: 12,
    space4: 16,
    space5: 24,
    space6: 32,
    space7: 48,
  },
  radii: {
    sm: 4,
    /** Phase 1: md 6 → 8 (Design System radius scale) */
    md: 8,
    /** Phase 1: lg 12 → 16 (Design System radius scale) */
    lg: 16,
    /** Circular avatars / keyword tag pills */
    full: 999,
  },
  /** font.family.ui — Signika for UI chrome (nav, labels, captions) */
  fontFamily: "'Signika', sans-serif",
  /** font.family.prose — Lora for editorial/prose content (O2/decision 2) */
  fontFamilyProse: "'Lora', serif",
} as const;

/** Word-cloud / keyword-tag palette, cycled keyword.1..6 (shared by variants). */
const keywordPalette = [
  "#FF6F61", // keyword.1 coral
  "#FFC145", // keyword.2 amber
  "#4ECDC4", // keyword.3 teal
  "#A78BFA", // keyword.4 violet
  "#6EE7B7", // keyword.5 mint
  "#F472B6", // keyword.6 pink
] as readonly string[];

/** Dark home variant (the original home look, converged onto DS tokens). */
export const homeDarkTokens = {
  colors: {
    /** Header bar background, accents (color.header; decision 2: DS primary) */
    header: "#FF5E5B",
    /** Logo + nav text on coral (color.on.header) */
    onHeader: "#1A1A1A",
    /** Page body (color.background) */
    background: "#0D0D0F",
    /** Cards, avatar tiles, footer band (color.surface) */
    surface: "#17171A",
    /** Primary text on dark (color.on.background) */
    onBackground: "#F5F5F4",
    /** Secondary text, captions (color.on.muted) */
    onMuted: "#A3A3AD",
    /** Hover state for coral elements (color.accent.hover) */
    accentHover: "#FF8A7A",
    /** Caution / warning states (color.warning; phase 1) */
    warning: "#FFA726",
    /** Hairline separators between sections (color.divider; phase 1) */
    divider: "#2E2E33",
    /** Error states (color.error.*; phase 1) */
    errorMain: "#F44336",
    errorLight: "#EF9A9A",
    errorDark: "#C62828",
    /** Word-cloud / keyword-tag palette, cycled keyword.1..6 */
    keyword: keywordPalette,
  },
  ...homeFoundations,
} as const;

/** Light home variant (O1: complete light set, theme=system applies to home). */
export const homeLightTokens = {
  colors: {
    /** Header bar background, accents (color.header) */
    header: "#FF5E5B",
    /** Logo + nav text on coral (color.on.header) */
    onHeader: "#1A1A1A",
    /** Page body (color.background) */
    background: "#F5F5F4",
    /** Cards, avatar tiles, footer band (color.surface) */
    surface: "#FFFFFF",
    /** Primary text on light (color.on.background) */
    onBackground: "#1A1A1A",
    /** Secondary text, captions (color.on.muted) */
    onMuted: "#5C5C66",
    /** Hover state for coral elements (color.accent.hover) */
    accentHover: "#FF8A7A",
    /** Caution / warning states (color.warning) */
    warning: "#FFA726",
    /** Hairline separators between sections (color.divider) */
    divider: "#E0E0E0",
    /** Error states (color.error.*) */
    errorMain: "#F44336",
    errorLight: "#EF9A9A",
    errorDark: "#C62828",
    /** Word-cloud / keyword-tag palette, cycled keyword.1..6 */
    keyword: keywordPalette,
  },
  ...homeFoundations,
} as const;

/** Structural token shape shared by the light and dark home variants. */
export interface HomeTokens {
  colors: {
    header: string;
    onHeader: string;
    background: string;
    surface: string;
    onBackground: string;
    onMuted: string;
    accentHover: string;
    warning: string;
    divider: string;
    errorMain: string;
    errorLight: string;
    errorDark: string;
    keyword: readonly string[];
  };
  fontSizes: {
    caption: number;
    body: number;
    subheading: number;
    heading: number;
    display: number;
  };
  fontWeights: {
    regular: number;
    semibold: number;
    bold: number;
  };
  spacing: {
    space1: number;
    space2: number;
    space3: number;
    space4: number;
    space5: number;
    space6: number;
    space7: number;
  };
  radii: {
    sm: number;
    md: number;
    lg: number;
    full: number;
  };
  fontFamily: string;
  fontFamilyProse: string;
}

/**
 * Resolve the home design tokens from a MUI theme: the light or dark home
 * variant follows the theme's palette mode (theme=system, decision 3). Themes
 * without a palette mode fall back to `theme.home`, then to the dark default.
 */
export const getHomeTokens = (theme: {
  home?: HomeTokens;
  palette?: { mode?: string };
}): HomeTokens => {
  if (theme.palette?.mode === "dark") {
    return homeDarkTokens;
  }
  if (theme.palette?.mode === "light") {
    return homeLightTokens;
  }
  return theme.home ?? homeDarkTokens;
};

/** Cycle through the keyword.1..6 palette by index. */
export const keywordColor = (index: number): string =>
  homeDarkTokens.colors.keyword[index % homeDarkTokens.colors.keyword.length];

/**
 * Tokens 1:1 as CSS variables (design-spec section 4). Applied on the home
 * page root so the spec's `--color-header`, `--keyword-1..6`, `--space-1..7`
 * etc. names are available to home-page styles.
 */
export const getHomeCssVariables = (
  tokens: HomeTokens,
): Record<string, string> => ({
  "--color-header": tokens.colors.header,
  "--color-on-header": tokens.colors.onHeader,
  "--color-background": tokens.colors.background,
  "--color-surface": tokens.colors.surface,
  "--color-on-background": tokens.colors.onBackground,
  "--color-on-muted": tokens.colors.onMuted,
  "--color-accent-hover": tokens.colors.accentHover,
  "--color-warning": tokens.colors.warning,
  "--color-divider": tokens.colors.divider,
  "--color-error-main": tokens.colors.errorMain,
  "--color-error-light": tokens.colors.errorLight,
  "--color-error-dark": tokens.colors.errorDark,
  "--keyword-1": tokens.colors.keyword[0],
  "--keyword-2": tokens.colors.keyword[1],
  "--keyword-3": tokens.colors.keyword[2],
  "--keyword-4": tokens.colors.keyword[3],
  "--keyword-5": tokens.colors.keyword[4],
  "--keyword-6": tokens.colors.keyword[5],
  "--font-size-caption": `${tokens.fontSizes.caption}px`,
  "--font-size-body": `${tokens.fontSizes.body}px`,
  "--font-size-subheading": `${tokens.fontSizes.subheading}px`,
  "--font-size-heading": `${tokens.fontSizes.heading}px`,
  "--font-size-display": `${tokens.fontSizes.display}px`,
  "--font-weight-regular": `${tokens.fontWeights.regular}`,
  "--font-weight-semibold": `${tokens.fontWeights.semibold}`,
  "--font-weight-bold": `${tokens.fontWeights.bold}`,
  "--space-1": `${tokens.spacing.space1}px`,
  "--space-2": `${tokens.spacing.space2}px`,
  "--space-3": `${tokens.spacing.space3}px`,
  "--space-4": `${tokens.spacing.space4}px`,
  "--space-5": `${tokens.spacing.space5}px`,
  "--space-6": `${tokens.spacing.space6}px`,
  "--space-7": `${tokens.spacing.space7}px`,
  "--radius-sm": `${tokens.radii.sm}px`,
  "--radius-md": `${tokens.radii.md}px`,
  "--radius-lg": `${tokens.radii.lg}px`,
  "--radius-full": `${tokens.radii.full}px`,
});

/** CSS variables for the default (dark) variant; see getHomeCssVariables. */
export const homeCssVariables: Record<string, string> =
  getHomeCssVariables(homeDarkTokens);
