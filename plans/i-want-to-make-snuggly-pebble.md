# Personal Portfolio — Coffeeholic × Movie Buff × Chennai

## Context

Building a personal portfolio that expresses three cultural pillars: South Indian (Chennai) identity, coffee obsession, and cinematic film appreciation. The site should feel like a film opening sequence — dark, moody, cinematic — with warm amber/espresso tones that feel like a great filter coffee in a dimly lit theatre lobby.

## Aesthetic Stance

**Kinetic + Editorial** — dark cinematic ground with motion as the primary storytelling tool.

- **Ground**: Deep espresso near-black (`#0d0905`) with warm amber/gold accent (`#c8860a`) and a secondary warm cream (`#f0e6d3`)
- **Display font**: Playfair Display (glyphic serif) — for hero name, section headings
- **Body font**: DM Sans (geometric sans) — clean, readable contrast against the serif
- **Mono**: DM Mono — for skills labels, tech tags
- **Motion**: Framer Motion (`motion/react`) — scroll-triggered reveals, staggered entries, typewriter on hero name

## Token Changes (`src/styles/theme.css`)

Update `:root` to espresso-dark palette:
- `--background`: `#0d0905` (deep espresso)
- `--foreground`: `#f0e6d3` (warm cream)
- `--card`: `#1a1108` (slightly lighter espresso)
- `--card-foreground`: `#f0e6d3`
- `--primary`: `#c8860a` (amber gold)
- `--primary-foreground`: `#0d0905`
- `--secondary`: `#2a1f12` (roasted brown)
- `--secondary-foreground`: `#d4b896`
- `--muted`: `#1f1710`
- `--muted-foreground`: `#9a7f63`
- `--accent`: `#e8a020` (bright amber highlight)
- `--accent-foreground`: `#0d0905`
- `--border`: `rgba(200,134,10,0.2)` (amber hairline)
- `--radius`: `0.25rem` (tighter radius for editorial feel)

## Font Wiring (`src/styles/fonts.css`)

```css
@import url('https://fonts.googleapis.com/css2?family=Playfair+Display:ital,wght@0,400;0,700;0,900;1,400;1,700&family=DM+Sans:ital,opsz,wght@0,9..40,300;0,9..40,400;0,9..40,500;1,9..40,300&family=DM+Mono:wght@400;500&display=swap');
```

Apply in theme.css body: `font-family: 'DM Sans', sans-serif`

## File Structure

```
src/app/
  App.tsx                          ← main shell, nav + section orchestration
  components/
    Nav.tsx                        ← sticky top nav, smooth-scroll links, resume btn
    HeroSection.tsx                ← typewriter name, animated title, film-grain overlay
    AboutSection.tsx               ← paragraph + cultural identity badges (☕ 🎬 🌶️)
    WorkSection.tsx                ← timeline-style cards, company + role
    SkillsSection.tsx              ← skill pills + cert cards + achievement cards
    EducationSection.tsx           ← degree cards
    PublicationsSection.tsx        ← paper/feature cards with links
    ContactSection.tsx             ← social links + email form
    SectionWrapper.tsx             ← shared scroll-triggered reveal wrapper (motion)
    FilmGrain.tsx                  ← CSS/SVG noise overlay for cinematic texture
```

## Key Interactions

### Nav
- Fixed top, blurs background on scroll (`backdrop-blur + bg-opacity transition`)
- Links: smooth scroll to section `id` anchors
- Hover: amber underline slides in from left
- "Download Resume" button: amber-filled, opens/downloads a PDF link

### Hero Section
- Full viewport height
- Background: deep espresso with subtle animated film-strip grain overlay
- Name: Playfair Display, large, typewriter reveal using `motion` + `useState` interval
- Title: fades in after name completes
- Fun fact: slides up with delay — shown as a quirky card (coffee cup icon + clapperboard + map pin Chennai)
- Scroll cue: animated downward chevron

### Scroll Animations (SectionWrapper)
- Uses `motion` `whileInView` + `viewport: { once: true, amount: 0.2 }`
- Variants: `{ hidden: { opacity: 0, y: 40 }, visible: { opacity: 1, y: 0 } }`
- Children stagger via `staggerChildren: 0.1`

### Work Experience
- Vertical timeline with amber connector line
- Each entry: role (Playfair italic), company, dates, bullet points
- Hover: card lifts with subtle amber left-border accent

### Skills Section
- Three columns: Skills (pill grid), Certifications (card list), Achievements (card list)
- Skill pills: DM Mono font, amber border, hover fills amber
- Cert/achievement cards: icon + title + issuer/year

### Cultural Easter Eggs
- Coffee cup counter animation in hero (e.g., "☕ ~1,847 cups and counting")
- Film reel divider between sections
- South Indian motif: subtle kolam-inspired SVG border on about section

## Data

All content uses realistic placeholder data matching the persona:
- Name: "Arjun Krishnamurthy" (or user can replace)
- Title: "Software Engineer & Digital Storyteller"
- Fun fact: "Powered by filter coffee & Mani Ratnam films"
- Work: 2-3 fictional but realistic Chennai-based/remote tech roles
- Skills: Python, React, TypeScript, etc. with realistic certifications
- Education: realistic South Indian university + postgrad

## Critical Files to Modify

1. `src/styles/fonts.css` — add Google Fonts import
2. `src/styles/theme.css` — update `:root` color tokens (preserve `.dark` block + `@theme inline`)
3. `src/app/App.tsx` — main shell
4. `src/app/components/Nav.tsx` — sticky nav
5. `src/app/components/HeroSection.tsx` — animated hero
6. `src/app/components/SectionWrapper.tsx` — shared motion wrapper
7. `src/app/components/AboutSection.tsx`
8. `src/app/components/WorkSection.tsx`
9. `src/app/components/SkillsSection.tsx`
10. `src/app/components/EducationSection.tsx`
11. `src/app/components/PublicationsSection.tsx`
12. `src/app/components/ContactSection.tsx`

## Dependencies Already Installed

- `motion` — scroll animations ✓
- `lucide-react` — icons ✓
- No additional installs needed

## Verification

1. Preview renders with dark espresso background and amber accents
2. Nav links smooth-scroll to each section
3. Typewriter effect fires on hero load
4. All sections reveal on scroll with stagger animation
5. "Download Resume" button is visible and clickable
6. Site is responsive — nav collapses to hamburger on mobile, timeline stacks vertically
