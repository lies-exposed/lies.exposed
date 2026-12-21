/**
 * Design tokens for the lies.exposed home page.
 *
 * Source of truth: Penpot file "Lies Exposed — Home"
 * (id efd805b8-30ce-8143-8009-1c90072f2a80), token set "Lies Exposed — Home"
 * (33 tokens). Handoff mapping: design-spec document on HOM-1911 and the
 * design-to-code handoff comment on HOM-1914.
 *
 * Tokens are kept 1:1 with the Penpot token names (section 4 of the spec):
 * colour / typography / spacing / radius.
 */

export const homeTokens = {
  colors: {
    /** Header bar background, accents (color.header) */
    header: "#FF6F61",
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
    /** Word-cloud / keyword-tag palette, cycled keyword.1..6 */
    keyword: [
      "#FF6F61", // keyword.1 coral
      "#FFC145", // keyword.2 amber
      "#4ECDC4", // keyword.3 teal
      "#A78BFA", // keyword.4 violet
      "#6EE7B7", // keyword.5 mint
      "#F472B6", // keyword.6 pink
    ] as readonly string[],
  },
  fontSizes: {
    /** Footer meta, captions (font.size.caption) */
    caption: 12,
    /** Body, nav labels (font.size.body) */
    body: 16,
    /** Word-cloud small words, section labels (font.size.subheading) */
    subheading: 20,
    /** Word-cloud medium words, card titles (font.size.heading) */
    heading: 24,
    /** Word-cloud large words, hero word (font.size.display) */
    display: 32,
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
    md: 6,
    lg: 12,
    /** Circular avatars / keyword tag pills */
    full: 999,
  },
  /** font.family — Source Sans Pro with the site's primary font as fallback */
  fontFamily: "'Source Sans Pro', 'Signika', sans-serif",
} as const;

export type HomeTokens = typeof homeTokens;

/**
 * Resolve the home design tokens from a MUI theme. Themes created through
 * `themeOptions` / `createECOTheme` carry the tokens under `theme.home`;
 * bare `createTheme()` themes fall back to the token defaults.
 */
export const getHomeTokens = (theme: { home?: HomeTokens }): HomeTokens =>
  theme.home ?? homeTokens;

/** Cycle through the keyword.1..6 palette by index. */
export const keywordColor = (index: number): string =>
  homeTokens.colors.keyword[index % homeTokens.colors.keyword.length];

/**
 * Tokens 1:1 as CSS variables (design-spec section 4). Applied on the home
 * page root so the spec's `--color-header`, `--keyword-1..6`, `--space-1..7`
 * etc. names are available to home-page styles.
 */
export const homeCssVariables: Record<string, string> = {
  "--color-header": homeTokens.colors.header,
  "--color-on-header": homeTokens.colors.onHeader,
  "--color-background": homeTokens.colors.background,
  "--color-surface": homeTokens.colors.surface,
  "--color-on-background": homeTokens.colors.onBackground,
  "--color-on-muted": homeTokens.colors.onMuted,
  "--color-accent-hover": homeTokens.colors.accentHover,
  "--keyword-1": homeTokens.colors.keyword[0],
  "--keyword-2": homeTokens.colors.keyword[1],
  "--keyword-3": homeTokens.colors.keyword[2],
  "--keyword-4": homeTokens.colors.keyword[3],
  "--keyword-5": homeTokens.colors.keyword[4],
  "--keyword-6": homeTokens.colors.keyword[5],
  "--font-size-caption": `${homeTokens.fontSizes.caption}px`,
  "--font-size-body": `${homeTokens.fontSizes.body}px`,
  "--font-size-subheading": `${homeTokens.fontSizes.subheading}px`,
  "--font-size-heading": `${homeTokens.fontSizes.heading}px`,
  "--font-size-display": `${homeTokens.fontSizes.display}px`,
  "--font-weight-regular": `${homeTokens.fontWeights.regular}`,
  "--font-weight-semibold": `${homeTokens.fontWeights.semibold}`,
  "--font-weight-bold": `${homeTokens.fontWeights.bold}`,
  "--space-1": `${homeTokens.spacing.space1}px`,
  "--space-2": `${homeTokens.spacing.space2}px`,
  "--space-3": `${homeTokens.spacing.space3}px`,
  "--space-4": `${homeTokens.spacing.space4}px`,
  "--space-5": `${homeTokens.spacing.space5}px`,
  "--space-6": `${homeTokens.spacing.space6}px`,
  "--space-7": `${homeTokens.spacing.space7}px`,
  "--radius-sm": `${homeTokens.radii.sm}px`,
  "--radius-md": `${homeTokens.radii.md}px`,
  "--radius-lg": `${homeTokens.radii.lg}px`,
  "--radius-full": `${homeTokens.radii.full}px`,
};
