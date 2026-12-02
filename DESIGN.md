# UNFOLD → SHIVA — Design System

## World

Broadcast Motion Kit — SHIVA as a live creator broadcast package. Real content is the signal; the connect line is always one cut away. Personal portfolio converted from the UNFOLD agency site; all existing agency data (work items, videos/posters, services, contacts, WhatsApp flow, UNFOLD logo asset) preserved alongside new Shiva personal content.

## Physical scene

A creator's control room under bright paper-light. Visitors browse a live multiview of real work, scroll Shiva's digital journey, content pillars, featured reels, performance metrics, collaboration offer, and connect via Instagram/WhatsApp/contact form.

## Palette

- Paper (ground): `#f4efe4`
- Ink (control bars/text): `#12100d`
- Muted: `#5f5a50` (paper) / `#b9b2a4` (ink)
- Signal red: `#ff3d2e` (primary actions, live dot, list markers)
- Signal yellow: `#ffd400` (color bars, accents)
- Signal cyan: `#00c8ff` (color bars, highlights)
- Signal blue: `#1533ff` (focus rings, performance field)
- Success: `#0a7a3e` (form status)

Color strategy: Committed — saturated signal colors own whole regions (color bars, signal chips, card top bars, stat cards), never scattered accents on neutral ground.

## Type

- Display: Bricolage Grotesque (self-hosted), uppercase, tight tracking (-0.03em to -0.04em), up to 6rem.
- Body: Archivo (self-hosted).
- Mono: system ui-monospace stack, reserved for timecode, channel data, cues, labels, stats.

## Component language

- Monitor frames: ink surfaces with 2px ink border, 14–16px radius, soft offset shadows with blur (never zero-blur hard shadows).
- Color bars: horizontal segmented strips (red/yellow/cyan/blue/ink).
- Signal chips: top bar on work/pillar/stat cards, per-card signal color cycled across four roles.
- Work cards: framed screens as buttons, poster on hover dims + scales, play icon scales in, overlay reveals category/title.
- Pillar cards: content-category cards with colored top signal bar.
- Reel cards: ink frames with view-count readout.
- Stat cards: colored backgrounds with big numbers and muted labels.
- Buttons: signal-red primary on paper, ink ghost, uppercase mono labels, 6px radius.
- Navbar: paper control bar with top color-bar rail, SHIVA!!! wordmark logo, desktop links, "Connect" CTA.
- Footer: ink end card with color-bar rail, SHIVA branding, copyright.

## Sections (in order)

1. Home (hero monitor + ticker) — SHIVA headline, bio, follower/reel-view stats, two CTAs, live multiview of preserved work posters
2. Work (program guide) — preserved 10 agency work items with videos/posters
3. Services (channel lineup) — preserved 3 agency services
4. About Me — Shiva's personal about copy + **Shiva profile photo** (`public/shiva-profile.jpg`) in a framed about-profile card
5. Digital Journey — growth story + 5 headline stats (20Cr+, 18.6K+, 796K+, 1.58M+, 10.7M+)
6. Content Creation — 4 pillars (Relatable Comedy, Entertainment & Trends, Lifestyle & Personal Moments, Gaming & Reactions)
7. Featured Content — 5 reel highlights + **featured moment image** (`public/unprofessional.jpg`) as a full-width featured reel card + Watch on Instagram CTA
8. Performance & Reach — 90-day Instagram metrics + content distribution
9. Brand Collaborations — collaboration opportunities + Let's Collaborate CTA
10. Connect With Me — Instagram @zhivahhhh + email placeholder + Follow on Instagram CTA
11. Contact (preserved) — contact form + WhatsApp flow

## User-added images

Two images were added by the user (root `shiva_profile.jpeg`, `unproffestional.jpeg`), optimized and copied to `public/`:
- `public/shiva-profile.jpg` (1200×1600) — Shiva's creator profile photo, placed in the About Me section.
- `public/unprofessional.jpg` (1200×1600) — featured moment visual, placed as a full-width featured reel card in Featured Content.

Both are referenced basePath-aware via `SHIVA_IMAGES.profile` and `SHIVA_IMAGES.featured` in `data/content.js`.

## Motion

- Hero entrance: meta line, chars (clip/rotate), desc, bio, stats, actions, color bars, monitor, monitor tiles stagger in with expo.out.
- Scroll: section headings wipe in (`data-wipe`); work cells cut in; stats count up.
- Live multiview: a source tile is marked live every 2.4s with colored border; timecode ticks each second.
- Hover (fine pointer only): work/reel cards lift with soft shadow; poster scales; play icon scales; magnetic buttons.
- Reduced motion: all animations/transitions reduced to 0.01ms, ticker static, cursor hidden, 3D carousel reverted to static grid.

## Responsive

- Base mobile-first (320px+), gutters clamp(1.05rem, 4vw, 1.5rem).
- Hero: one column mobile, two columns at 900px.
- Work: 2 columns mobile (first featured full-width), 6-column program grid at 768px (featured spans 4 cols × 2 rows).
- Services: static stacked cards mobile, 3D ring carousel at 900px.
- Shiva sections: single-column stacks on mobile; two-column grids at 640px/900px where applicable.
- Nav height: 64px mobile / 76px at 768px+.
- All interactive targets ≥44px; skip link; focus-visible rings; `scroll-margin-top` for anchors.

## Accessibility

- Skip to content, `main#main`, `aria-labelledby` on sections, `aria-modal` lightbox with focus trap/Escape, `aria-expanded` nav menu, Escape/resize close, work cards as `<button type="button">`, live status for carousel, reduced-motion safe, color contrast ≥4.5:1 body, ≥3:1 large.

## Constraints preserved

- UNFOLD logo asset kept in `public/`; existing 10 work videos/posters unchanged.
- Existing 3 agency services and about copy/stats preserved.
- Contacts: WhatsApp `https://wa.me/917667769909` preserved; company email display removed per prior request.
- Contact form + WhatsApp flow preserved.
- Videos load lazily (`loading="lazy"` images, `preload="none"` videos, play on hover or in lightbox only).
- Deployed as static Next.js export to GitHub Pages at `https://prasanna591.github.io/shiva/`.

## Finish

Unreviewed and undocumented is unfinished; this build ends with the finish review, the verdict, DESIGN.md, and every shipping raster carrying its provenance.
