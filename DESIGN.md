# UNFOLD — Design System

## World

Broadcast Motion Kit — UNFOLD as a live broadcast package for brand content, not a dark agency template. The page behaves like a working program guide: real work is the signal, the contact line is always one cut away.

## Physical scene

A studio control room under bright paper-light. Visitors browse a live multiview of real work, read three service channels, and transmit a brief through WhatsApp or the contact form.

## Palette

- Paper (ground): `#f4efe4`
- Ink (control bars/text): `#12100d`
- Muted: `#5f5a50` (paper) / `#b9b2a4` (ink)
- Signal red: `#ff3d2e` (primary actions, live dot)
- Signal yellow: `#ffd400` (color bars, accents)
- Signal cyan: `#00c8ff` (color bars, highlights)
- Signal blue: `#1533ff` (focus rings, contact field)
- Success: `#0a7a3e` (form status)

Color strategy: Committed — saturated signal colors own whole regions (color bars, signal chips, card top bars), never scattered accents on neutral ground.

## Type

- Display: Bricolage Grotesque (self-hosted), uppercase, tight tracking (-0.03em to -0.04em), up to 6rem.
- Body: Archivo (self-hosted).
- Mono: system ui-monospace stack, reserved for timecode, channel data, cues, labels.

## Component language

- Monitor frames: ink surfaces with 2px ink border, 14–16px radius, soft offset shadows with blur (never zero-blur hard shadows).
- Proposal blocks: service lists, growth points, plan cards (Starter/Growth/Premium), 5-step work process, and additional services, all in the broadcast motif with signal-colored list markers and plan accents.

## Sections

- Home (hero monitor + ticker), Work (program guide), Services (channel lineup), Proposal (resort digital-marketing proposal added per user request), About (station ID + stats), Contact (transmit form + WhatsApp), Footer (end card).
- Color bars: horizontal segmented strips (red/yellow/cyan/blue/ink).
- Signal chips: top bar on work cards, channel label + "Play" chip, per-card signal color cycled across four roles.
- Work cards: framed screens as buttons, poster on hover dims + scales, play icon scales in, overlay reveals category/title.
- Service cards: lower-third style panels on an ink control-room ground, active channel glows.
- Buttons: signal-red primary on paper, ink ghost, uppercase mono labels, 6px radius.
- Navbar: paper control bar with a top color-bar rail, ink logo (CSS invert of the white wordmark), desktop links, "Start a project" CTA.
- Footer: ink end card with color-bar rail, white logo, links.

## Motion

- Hero entrance: meta line, words (clip/rotate), desc, actions, color bars, monitor, monitor tiles stagger in with expo.out.
- Scroll: hero copy/monitor drift on scrub; section headings wipe in (`data-wipe`); work cells cut in with stagger; stats count up.
- Live multiview: a source tile is marked live every 2.4s with a colored border; timecode ticks each second.
- Hover (fine pointer only): work cards lift with soft shadow, poster scales, play icon scales; magnetic buttons.
- Reduced motion: all animations/transitions reduced to 0.01ms, ticker static, cursor hidden, 3D carousel reverted to a static grid.

## Responsive

- Base mobile-first (320px+), gutters clamp(1.05rem, 4vw, 1.5rem).
- Hero: one column mobile, two columns at 900px.
- Work: 2 columns mobile (first featured full-width), 6-column program grid at 768px (featured spans 4 cols × 2 rows).
- Services: static stacked cards mobile, 3D ring carousel at 900px.
- Contact: one column mobile, two columns at 900px on a signal-blue drenched field with a paper form.
- Nav height: 64px mobile / 76px at 768px+.
- All interactive targets ≥44px; skip link; focus-visible rings; `scroll-margin-top` for anchors.

## Accessibility

- Skip to content, `main#main`, `aria-labelledby` on sections, `aria-modal` lightbox with focus trap/Escape, `aria-expanded` nav menu, Escape/resize close, work cards as `<button type="button">`, live status for carousel, reduced-motion safe, color contrast ≥4.5:1 body, ≥3:1 large.

## Constraints preserved (PRODUCT.md)

- Logo, work videos/posters, contacts, contact form, WhatsApp flow, existing copy, about stats unchanged.
- Company email display removed from the contact section per user request; WhatsApp and form remain.
- Videos load lazily (`loading="lazy"` images, `preload="none"` videos, play on hover or in lightbox only).
- Deployed as static Next.js export to GitHub Pages at `https://prasanna591.github.io/shiva/`.

## Finish

Unreviewed and undocumented is unfinished; this build ends with the finish review, the verdict, DESIGN.md, and every shipping raster carrying its provenance.
