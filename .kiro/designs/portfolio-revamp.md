# Portfolio UI Revamp — "The Editorial Engineer"

## Overview
Revamp Dipesh Gupta's portfolio from a dark/cyan "AI-generated" aesthetic to a warm, editorial, typography-driven design. Primary audience: recruiters for AI/ML and backend roles. Secondary: tech peers.

## Design Tokens

### Colors
| Token | Value | Usage |
|---|---|---|
| `--bg-page` | `#FAFAF8` | Page background |
| `--bg-surface` | `#FFFFFF` | Cards, elevated surfaces |
| `--text-primary` | `#1A1A1A` | Headings |
| `--text-body` | `#4A4A4A` | Body copy |
| `--text-muted` | `#8A8A8A` | Secondary text, labels |
| `--accent` | `#D97706` | Links, highlights, active states |
| `--accent-hover` | `#B45309` | Hover states |
| `--border` | `#E8E5E0` | Subtle borders |
| `--tag-bg` | `#F0EDE8` | Tag/pill backgrounds |
| `--blob-amber` | `rgba(217,119,6,0.04)` | Floating ambient blobs |
| `--blob-warm` | `rgba(180,170,155,0.05)` | Floating ambient blobs |

### Typography
| Element | Font | Weight | Size |
|---|---|---|---|
| Section headings | Instrument Serif | 400 | clamp(40px, 6vw, 70px) |
| Card headings | Inter | 600 | 20-28px |
| Body | Inter | 400 | 16-18px, line-height 1.7 |
| Labels/small | Inter | 500 | 12-14px |
| Nav links | Inter | 500 | 14px |

### Motion Rules
- Scroll: `opacity 0→1, y 20→0`, duration 0.5s, `once: true`
- No scale, rotate, bounce, or stagger > 0.1s
- Hover: color transitions, max `translateY(-2px)` on cards
- Typing effect: keep, restyle to amber

## Components to REMOVE
- `EasterEggs.tsx` — no value for recruiters
- `MouseFollower.tsx` — gimmicky
- `ScrollProgress.tsx` — unnecessary
- `SocialSidebar.tsx` — clutter
- `FixedResumeButton.tsx` — redundant (CTA in hero + contact)
- All `glass-card`, `dashed-card`, `corner-brackets` CSS classes
- Space Grotesk font import

## Components to ADD/CHANGE
- Add Instrument Serif font import
- Replace Inter as sole sans-serif (remove Space Grotesk)

## Section-by-Section Design

### Navigation
- Fixed top, white bg, subtle bottom border (#E8E5E0)
- No blur/glass/backdrop-filter
- Logo left, nav links right
- Active: amber 2px underline
- Scroll: slightly stronger shadow, no height change
- Remove center email display
- Mobile: simple hamburger → slide-down, no rotate animations

### Hero
- Two-column: text left, avatar right
- Left:
  - Amber pill badge: "Published IEEE Researcher"
  - "Hello, I'm" in muted text
  - "Dipesh Gupta" in Instrument Serif, #1A1A1A
  - Typing effect in amber, cycling roles
  - Bio paragraph in #4A4A4A
  - Buttons: "Download Resume" (solid amber) + "See My Work" (outlined amber)
- Right:
  - Avatar in rounded rectangle, subtle warm shadow
  - No glowing rings, no rotating borders
- Remove: hero ambient orbs, arrow-down indicator

### About
- Two-column: text left, metric cards right
- Text: left-aligned (not justified), warm readable style
- Metric flip cards: 2×2 grid, white cards
  - Front: large number #1A1A1A, muted label, amber icon (no glow circle)
  - Back: description in #4A4A4A
- Section title: "About me" in Instrument Serif, left-aligned

### Skills
- Two-column: sticky heading left, accordion right
- Heading: "What I do" in Instrument Serif, all #1A1A1A
- Accordion: white bg, #E8E5E0 border
  - Icon: amber in light amber-tinted circle
  - Tags: #F0EDE8 bg, #4A4A4A text
- Certifications: 3-column, white cards, amber left-border (3px)

### Experience
- Left-aligned vertical timeline (not center-alternating)
- Thin #E8E5E0 line, amber dots
- All cards on right side
- White bg, subtle shadow
- Company in amber, role in #1A1A1A, period in muted
- Clean bullet list, no staggered animations
- Tags: warm gray pills

### Projects & Publications
- Carousel: image left, info right
- Image: rounded-lg, subtle shadow
- Number: light #E8E5E0
- Title: Instrument Serif, subtitle in amber
- Full description visible (no truncation)
- Nav: outlined circles, amber on hover
- Publication: white card, amber left-border, subtle hover shadow

### Hackathons, Recommendations, Training, Education
- Same design language: white cards, subtle shadows, amber accents
- Section titles: Instrument Serif
- No special visual treatment per section — consistency

### Contact
- Centered layout (not 3-column)
- Large Instrument Serif heading
- Contact items stacked vertically, amber icons
- Social links: horizontal row, text links, amber hover
- Two CTA buttons centered
- Credit line in muted small text

### Footer
- Minimal one-line muted text, centered

### AI Chat Assistant
- Button: amber circle, no pulse/bounce
- Window: white bg, warm borders
  - Header: solid amber, white text, no gradient
  - User messages: amber bubbles
  - Bot messages: light gray bubbles
  - Remove Sparkles icon, "Powered by" text
  - Label: "Ask me anything"

### Floating Shapes (Global)
- 2-3 large warm blobs (amber 4%, warm gray 5%)
- Heavily blurred, very slow movement
- Barely perceptible — just adds depth

## Decision Log

| # | Decision | Alternatives | Rationale |
|---|---|---|---|
| 1 | Light warm theme (#FAFAF8) | Dark theme, pure white | Dark = "AI portfolio", pure white = cold. Warm is distinctive and human |
| 2 | Instrument Serif headings | All Inter, Playfair Display | Modern-editorial without being decorative. Playfair too "blog" |
| 3 | Amber accent (#D97706) | Deep blue, indigo, teal | Warm breaks from generic tech portfolios |
| 4 | Left-aligned timeline | Center-alternating | Easier to scan, better mobile, less complexity |
| 5 | Remove easter eggs | Keep simplified | Zero recruiter value, signals time on gimmicks |
| 6 | Keep typing effect | Remove | Communicates versatility quickly |
| 7 | Keep flip cards | Static cards | Interaction is genuinely useful |
| 8 | Remove social sidebar | Keep | Clutter, social links belong in Contact |
| 9 | Centered contact layout | 3-column | Simpler, more impactful for a CTA section |
| 10 | Full project descriptions | Truncated with "read more" | Recruiters shouldn't have to click to read 2 sentences |
