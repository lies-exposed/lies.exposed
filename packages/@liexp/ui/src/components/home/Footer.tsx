import type * as React from "react";
import { homeDarkTokens } from "../../theme/home.js";
import { VersionDisplay } from "../VersionDisplay.js";
import { Box, Button, Link } from "../mui/index.js";

/** A footer link in the spec's link row. */
export interface HomeFooterLink {
  label: string;
  href: string;
  /** Open in a new tab (external links). */
  external?: boolean;
}

export interface HomeFooterProps {
  /** Link row (default: Developers, Storybook, Community, Telegram, Instagram, Github, Docs). */
  links?: HomeFooterLink[];
  /** Donate CTA target (default: the site's PayPal donate page). */
  donateHref?: string;
  /** Donate CTA label (default "Donate"). */
  donateLabel?: string;
  className?: string;
}

const DEFAULT_LINKS: HomeFooterLink[] = [
  { label: "Developers", href: "/events" },
  { label: "Storybook", href: "/stories" },
  { label: "Community", href: "https://t.me/lies_exposed", external: true },
  { label: "Telegram", href: "https://t.me/lies_exposed", external: true },
  {
    label: "Instagram",
    href: "https://www.instagram.com/liexp.official/",
    external: true,
  },
  {
    label: "Github",
    href: "https://github.com/lies-exposed/lies.exposed",
    external: true,
  },
  { label: "Docs", href: "/links" },
];

const DEFAULT_DONATE_HREF =
  "https://www.paypal.com/donate?hosted_button_id=BNAGL4D89LJDE";

/**
 * Footer — the home page shell footer (design-spec §2.5).
 *
 * `color.surface` band with the link row (wraps on mobile), the version
 * line ("v0.10.0 (ce89f13)", caption size) via VersionDisplay, and a coral
 * Donate button at `radius.md`.
 */
const HomeFooter: React.FC<HomeFooterProps> = ({
  links = DEFAULT_LINKS,
  donateHref = DEFAULT_DONATE_HREF,
  donateLabel = "Donate",
  className,
}) => {
  return (
    <Box
      component="footer"
      aria-label="Site footer"
      className={className}
      sx={{
        bgcolor: homeDarkTokens.colors.surface,
        color: homeDarkTokens.colors.onBackground,
        fontFamily: homeDarkTokens.fontFamily,
        padding: `${homeDarkTokens.spacing.space5}px ${homeDarkTokens.spacing.space4}px`,
      }}
    >
      <Box
        sx={{
          maxWidth: 1440,
          margin: "0 auto",
          display: "flex",
          flexWrap: "wrap",
          alignItems: "center",
          justifyContent: "space-between",
          gap: `${homeDarkTokens.spacing.space4}px`,
        }}
      >
        {/* Link row: wraps for mobile (spec §2.5) */}
        <Box
          component="nav"
          aria-label="Footer"
          sx={{
            display: "flex",
            flexWrap: "wrap",
            alignItems: "center",
            gap: `${homeDarkTokens.spacing.space2}px ${homeDarkTokens.spacing.space4}px`,
          }}
        >
          {links.map((link) => (
            <Link
              key={link.label}
              href={link.href}
              target={link.external ? "_blank" : undefined}
              rel={link.external ? "noopener noreferrer" : undefined}
              underline="none"
              sx={{
                color: homeDarkTokens.colors.onMuted,
                fontSize: `${homeDarkTokens.fontSizes.body}px`,
                transition: "color 120ms ease-in-out",
                "&:hover": {
                  color: homeDarkTokens.colors.onBackground,
                },
              }}
            >
              {link.label}
            </Link>
          ))}
        </Box>

        {/* Version line + Donate CTA */}
        <Box
          sx={{
            display: "flex",
            flexWrap: "wrap",
            alignItems: "center",
            gap: `${homeDarkTokens.spacing.space4}px`,
          }}
        >
          <VersionDisplay
            style={{ color: homeDarkTokens.colors.onMuted }}
            showCommit={true}
          />
          <Button
            component="a"
            href={donateHref}
            target="_blank"
            rel="noopener noreferrer"
            sx={{
              bgcolor: homeDarkTokens.colors.header,
              color: homeDarkTokens.colors.onHeader,
              fontFamily: homeDarkTokens.fontFamily,
              fontWeight: homeDarkTokens.fontWeights.semibold,
              fontSize: `${homeDarkTokens.fontSizes.body}px`,
              borderRadius: `${homeDarkTokens.radii.md}px`,
              textTransform: "none",
              px: `${homeDarkTokens.spacing.space4}px`,
              py: `${homeDarkTokens.spacing.space2}px`,
              "&:hover": {
                bgcolor: homeDarkTokens.colors.accentHover,
              },
            }}
          >
            {donateLabel}
          </Button>
        </Box>
      </Box>
    </Box>
  );
};

export { HomeFooter };
export default HomeFooter;
