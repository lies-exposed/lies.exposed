# Penpot alignment spec — "Lies Exposed — Home" (HOM-2171, phase 8)

**Penpot file:** `efd805b8-30ce-8143-8009-1c90072f2a80` (revn 178 at phase 0b audit)
**Code source of truth:** `packages/@liexp/ui/src/theme/home.ts` (phase 1 tokens, shipped)
**Status:** spec ready — the file edits below were NOT applied from the agent pod (no
Penpot API credential available there). Apply via the Penpot REST API with a personal
access token (see HOM-2000 phase 0b audit doc for the mint procedure) or by hand in the
Penpot UI.

Two work items, per the issue scope:

1. Align the **"Lies Exposed - Home"** token set with the shipped phase 1 code values.
2. Replace the **Home footer frame** with the shipped flat footer (owner decision O3 —
   no 3-group restructure).

---

## 1. Token set alignment ("Lies Exposed - Home")

The home set converges onto the Design System tokens (owner decision 2, HOM-2000) and
gains the phase 1 additions. Shipped code values (home.ts, 39 tokens per variant):

### 1.1 Changed tokens (home set → shipped)

| Token | Old (Penpot) | New (shipped code) | Note |
|---|---|---|---|
| color/header | #FF6F61 | **#FF5E5B** | DS primary wins (decision 2 / C1) |
| font/family (UI) | Source Sans Pro | **Signika** | decision 2 / C2 |
| font/family (prose) | — (add) | **Lora** | editorial/prose family |
| radius/md | 6 | **8** | DS radius scale (C9) |
| radius/lg | 12 | **16** | DS radius scale (C9) |
| font/size/display | 32 | **34** | O2: DS wins |

### 1.2 Added tokens (home set)

| Token | Value (light + dark) |
|---|---|
| color/warning | #FFA726 |
| color/divider | light #E0E0E0 · dark #2E2E33 |
| color/error/main | #F44336 |
| color/error/light | #EF9A9A |
| color/error/dark | #C62828 |
| keyword.1 … keyword.6 | #FF6F61, #FFC145, #4ECDC4, #A78BFA, #6EE7B7, #F472B6 (cycled; also add to Light/Dark theme sets per C3) |

### 1.3 Complete light + dark sets (owner decision O1 / decision 3)

Home carries a complete light variant alongside dark (theme=system applies to home):

| Token | Light | Dark |
|---|---|---|
| color/header | #FF5E5B | #FF5E5B |
| color/on-header | #1A1A1A | #1A1A1A |
| color/background | #F5F5F4 | #0D0D0F |
| color/surface | #FFFFFF | #17171A |
| color/on-background | #1A1A1A | #F5F5F4 |
| color/on-muted | #5C5C66 | #A3A3AD |
| color/accent-hover | #FF8A7A | #FF8A7A |
| color/warning | #FFA726 | #FFA726 |
| color/divider | #E0E0E0 | #2E2E33 |
| color/error/main | #F44336 | #F44336 |
| color/error/light | #EF9A9A | #EF9A9A |
| color/error/dark | #C62828 | #C62828 |
| keyword.1–6 | shared palette (identical both modes) | shared palette |

Foundations shared by both variants (home.ts `homeFoundations`):

- font/size: caption 12, body 16, subheading 20, heading 24, display 34
- font/weight: regular 400, semibold 600, bold 700
- spacing: space1 4, space2 8, space3 12, space4 16, space5 24, space6 32, space7 48
- radius: sm 4, md 8, lg 16, full 999

---

## 2. Home footer frame → shipped flat footer (O3)

Replace the current footer frame content with the shipped `HomeFooter`
(`packages/@liexp/ui/src/components/home/Footer.tsx`) layout — a single flat band,
NOT the 3-group restructure:

- **Band:** `color/surface` background, `color/on-background` text, Signika font,
  padding space5 (24px) vertical / space4 (16px) horizontal; inner row max-width 1440,
  centered, flex row wrapping (column on mobile 390), space-between, gap space4.
- **Link row** (nav, label "Footer"): Developers (/events), Storybook (/stories),
  Community (t.me/lies_exposed, external), Telegram (same, external), Instagram
  (external), Github (external), Docs (/links). Links: `color/on-muted`, body size,
  hover → `color/on-background`.
- **Right cluster:** version line ("vX.Y.Z (commit)", caption size, `color/on-muted`)
  + **Donate CTA**: coral (`color/header`) button, label "Donate", `color/on-header`
  text, semibold, radius **md (8px)**, opens the PayPal donate URL in a new tab;
  hover → `color/accent-hover`.

Frame sizes to keep in sync: desktop 1440-wide footer band; mobile 390 (link row wraps).

---

## 3. Out of scope (no action)

- Draft stories labelling (C4 — server-side filter already ships).
- Sensitive-source labelling (C5 — decision 4: none).
- Signed-in screens (C6 — parked; delivered in phase 7, HOM-2103/#4386).