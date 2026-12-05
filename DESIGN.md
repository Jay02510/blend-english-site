# Design

Big-brand product-page language, applied to a neighbourhood English kindergarten. The school's own building is the hero; everything else stays quiet so it and the 3D floor stack carry the page.

## Tokens (src/styles/theme.css)

| Token | Value | Use |
|---|---|---|
| `--bg` | #ffffff | Main ground |
| `--bg-alt` | #f8f4ec | Warm cream alternate bands (strands, blog, footer) |
| `--ink` | #1d1d1f | Text, primary pill buttons |
| `--ink-soft` | #6e6e73 | Secondary text |
| `--line` | #ddd5c5 | Hairlines |
| `--night` | #000000 | The one dark band (building section) |
| `--night-soft` | #a1a1a6 | Secondary text on night |
| `--accent` | #7a5518 | Logo brown: links (`.more`), focus ring, caret, hero fact chip text |
| `--brand-deep` | #3b2a10 | Closing consult card ground, chat bubble |
| `--brand-gold` | #d9aa4a | CTA on the brown card, hero chip dot |
| `--brand-cream` | #fbf0d9 | Text on brown, hero fact chip ground |
| `--f1` / `--f2` / `--f3` | #ffb340 / #ff6b8b / #8fd16a | Floor colours 1F / 2F / 3F, night band only |

## Type

Pretendard 400/600/700, self-hosted. Headings 700, tracking -0.035em to -0.045em, display capped at 6rem. Body 1.0625rem, `word-break: keep-all`.

## Components

- `.btn`: ink pill, 46px. `.btn.quiet`: outlined pill. `.btn.light`: light pill on night.
- `.more`: accent text link with a drawn chevron.
- Header: 3.5rem, near-opaque white with blur, hairline bottom.
- Cards: white, 22px radius, soft offset shadow, lift on hover.

## Motion

- Hero photo opens from an inset rounded frame to full bleed on scroll (`animation-timeline: view()`), image settles from 1.12 scale.
- Statement words go from grey to ink as they cross the viewport.
- Building: active floor lifts, floors above fade, age picker whitens matching rooms and outlines other floors.
- All scroll-driven motion is behind `@supports (animation-timeline: view())` and `prefers-reduced-motion: no-preference`; the static state is the finished state.
