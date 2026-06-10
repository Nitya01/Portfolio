# Portfolio Design Notes
> Everything decided & built in this design session. Read this to resume exactly where we left off.

---

## 1. Concept

**"Coffeeholic + Movie Buff + Chennai (South Indian)"** personal portfolio.

Three personality pillars that shape the entire aesthetic:
- ☕ **Coffee** — South Indian filter coffee culture, degree coffee shops, Mylapore
- 🎬 **Cinema** — Mani Ratnam, Tamil cinema, narrative-driven design
- 🏛️ **Chennai** — Bharatanatyam, Marina Beach, Tamil culture, kolam, temple art

---

## 2. Page Structure & Navigation

Single-page scroll with a fixed top nav. Nav items smooth-scroll to their section on click (with a sliding underline hover effect).

| # | Section ID | Nav Label | Section Heading Label |
|---|---|---|---|
| — | `#hero` | (logo click = scroll top) | — |
| 1 | `#about` | About | 01 — Origin Story |
| 2 | `#work` | Work | 02 — The Reel |
| 3 | `#skills` | Skills | 03 — The Toolkit |
| 4 | `#education` | Education | 04 — The Academy |
| 5 | `#publications` | Publications | 05 — Published Works |
| 6 | `#contact` | Contact | 06 — Let's Talk |

Nav also has a **Resume** download button (links to `/resume.pdf`).

---

## 3. Color Palette

Three café-inspired accent colors, each assigned to specific sections. Background is deep espresso dark.

| Token | Hex | Meaning | Used In |
|---|---|---|---|
| **Ube** (lavender-purple) | `#9b7fc7` | light: `#c4a8e8` | Hero cursor, Nav logo & links, Skills, Publications |
| **Matcha** (sage green) | `#7fa86b` | light: `#a8d190` | About pillar borders, Education, Certifications |
| **Espresso amber** | `#c47a3a` | light: `#e8a855` | Work timeline, Achievements, Contact, dividers |
| **Background** | `#0c0908` | deep espresso dark | Page base |
| **Card bg** | `#171110` | slightly lighter | All section cards |
| **Cream text** | `#f0eae2` | warm cream | Headings, primary text |
| **Muted text** | `#9c8878` | warm gray | Body copy, secondary text |
| **Soft body text** | `#cdc4ba` | lighter muted | First paragraph in sections |

### CSS Variables (in `src/styles/theme.css`)
```css
--background: #0c0908;
--foreground: #f0eae2;
--card: #171110;
--primary: #9b7fc7;      /* ube */
--secondary: #7fa86b;    /* matcha */
--accent: #c47a3a;       /* espresso */
--muted-foreground: #9c8878;

/* Custom palette tokens */
--ube: #9b7fc7;
--ube-light: #c4a8e8;
--matcha: #7fa86b;
--matcha-light: #a8d190;
--espresso: #c47a3a;
--espresso-light: #e8a855;
--cream: #f0eae2;
--muted-text: #9c8878;
```

---

## 4. Typography

| Role | Font | Weight | Notes |
|---|---|---|---|
| **Display / Headings** | `Cormorant Garamond` | 600–700 | Replaced original Playfair Display (was too sharp at 900) |
| **Body** | `DM Sans` | 300–500 | Soft, readable, modern |
| **Mono / Labels** | `DM Mono` | 400–500 | Section labels, timestamps, tech tags |

**Why Cormorant Garamond?** It has an editorial, specialty-coffee-menu, arthouse-cinema energy. At 600–700 weight it's elegant without the harsh sharpness of heavy-weight serifs.

Google Fonts import is in `src/styles/fonts.css`:
```css
@import url('https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,400;0,600;0,700;1,400;1,600;1,700&family=DM+Sans:ital,opsz,wght@0,9..40,300;0,9..40,400;0,9..40,500;1,9..40,300&family=DM+Mono:wght@400;500&display=swap');
```

---

## 5. Section-by-Section Design

### Hero (`HeroSection.tsx`)
- Full viewport height, dark `#0c0908` bg
- Dual ambient glows: ube (top-left) + matcha (bottom-right)
- `"CHENNAI · 2024"` pre-title in **matcha**, tracked uppercase DM Mono
- Name in **Cormorant Garamond 700**, typewriter effect, ube blinking cursor
- Rotating title in ube-light italic (cycles: Software Engineer / Digital Storyteller / Open Source Contributor)
- Three fun-fact badges, each with own accent color:
  - ☕ cups brewed → **espresso**
  - 🎬 Mani Ratnam → **ube**
  - 📍 Chennai → **matcha**
- Scroll cue with bouncing chevron in ube

### About (`AboutSection.tsx`)
- Section accent: **matcha**
- Left column: 3 paragraphs, body in `#cdc4ba`, italic movie title in ube
- Right column: 3 pillar cards — each with its own left-border accent:
  - ☕ Coffeeholic → espresso left border
  - 🎬 Cinema Buff → ube left border
  - 🌶️ Chennai Native → matcha left border
- Bottom decorative SVG divider: multi-color kolam-inspired dots (espresso/matcha/ube)

### Work (`WorkSection.tsx`)
- Section accent: **espresso amber**
- Vertical timeline line: espresso gradient
- Timeline dots glow in espresso
- Cards: left border in espresso, italic Cormorant Garamond job titles
- Company name in `espresso-light`, type badge in espresso
- Bullet diamond `◆` in espresso
- Tech tags: espresso bg tint + border

### Skills & Recognition (`SkillsSection.tsx`)
Three columns, each with its own accent:
- **Technical Skills** → ube (pill borders, category labels)
- **Certifications** → matcha (card left borders, issuer text)
- **Achievements** → espresso (card left borders, year text)

### Education (`EducationSection.tsx`)
- Section accent: **matcha**
- Cards have matcha top border (instead of left)
- GraduationCap icon in matcha icon box
- Institution in matcha-light
- Grade badge in matcha
- Bullet diamonds in matcha

### Publications & Features (`PublicationsSection.tsx`)
- Section accent: **ube**
- Type color mapping per entry type:
  - `paper` → ube
  - `article` → matcha
  - `feature` → espresso
- Card titles in Cormorant Garamond 600

### Contact (`ContactSection.tsx`)
- Section accent: **espresso**
- Social link icon colors: GitHub/LinkedIn/Twitter → ube, Email → espresso
- Form input focus: ube border glow
- Send button: ube bg → ube-light on hover
- Footer Tamil quote: `"நிறைகுடம் தளும்பாது."` in italic Cormorant Garamond

---

## 6. Shared Components

### `SectionWrapper.tsx`
- Wraps each section in a `motion.section` with `whileInView` stagger animation
- `SectionHeading` accepts an `accent` prop (color string) — controls label color and gradient underline
- Default accent: `#9b7fc7` (ube)

### `Nav.tsx`
- Fixed top nav, transparent → frosted glass on scroll
- Logo `AK` in Cormorant Garamond, ube-light color
- Nav link hover: color → cream + ube underline slide-in
- Resume button: ube bg, dark text, rounded 4px

### `FilmGrain.tsx`
- Fixed overlay with SVG fractalNoise texture at 3.5% opacity, mix-blend-mode overlay
- `FilmReelDivider`: thin horizontal rule with 7 film-frame rectangles in espresso amber

### `SectionWrapper` animation
```js
containerVariants = { staggerChildren: 0.12 }
itemVariants = { hidden: { opacity:0, y:40 }, visible: { duration:0.6, ease:[0.22,1,0.36,1] } }
```

---

## 7. Background Art — Status & Next Steps

### What was tried
We built two approaches for decorative background art:

**Attempt 1 — Line art (`BackgroundArt.tsx` variant="line")**
- Right-side SVG strip with stroke-only shapes
- Feedback: "very mild and odd to one side"

**Attempt 2 — Silhouette (`BackgroundArt.tsx` variant="silhouette")**
- Better visibility, shapes more recognizable
- Coffee shapes improved: South Indian filter coffee (tumbler+davara), iced coffee glass, matcha cup
- Film shapes: film strip with sprocket holes, film reel with spokes, clapperboard
- Chennai: temple gopuram stepped pyramid, jasmine strand

**Chennai banners (`ChennaiBanner.tsx`)**
- Top: gopuram skyline row with arch connectors + dot border
- Bottom: Marina Beach rolling wave layers
- Feedback: "doesn't work, will give more reference"

### Current state
**Both BackgroundArt and ChennaiBanner are removed from App.tsx** (files kept in components folder for reference). App.tsx is clean.

### What to do next (pending reference images from user)
When new reference images arrive for the background art:
- File to edit: `src/app/components/BackgroundArt.tsx`
- File to edit: `src/app/components/ChennaiBanner.tsx`
- Re-import in: `src/app/App.tsx`
- The user will provide visual references for the right aesthetic approach

---

## 8. File Map

```
src/
├── app/
│   ├── App.tsx                    ← main layout, import order matters
│   └── components/
│       ├── Nav.tsx                ← fixed nav, smooth scroll, resume btn
│       ├── HeroSection.tsx        ← typewriter, rotating title, badges
│       ├── AboutSection.tsx       ← pillars with per-color borders
│       ├── WorkSection.tsx        ← timeline with espresso accent
│       ├── SkillsSection.tsx      ← 3-col skills/certs/achievements
│       ├── EducationSection.tsx   ← matcha accent cards
│       ├── PublicationsSection.tsx← type-color mapped cards
│       ├── ContactSection.tsx     ← form + socials + Tamil footer quote
│       ├── SectionWrapper.tsx     ← shared animation wrapper + SectionHeading
│       ├── FilmGrain.tsx          ← noise overlay + film reel divider
│       ├── BackgroundArt.tsx      ← [INACTIVE] right-side art trail (pending redesign)
│       └── ChennaiBanner.tsx      ← [INACTIVE] top/bottom Chennai banners (pending redesign)
├── styles/
│   ├── fonts.css                  ← Google Fonts import
│   ├── theme.css                  ← CSS variables (colors, radius, fonts)
│   ├── tailwind.css               ← Tailwind v4 import
│   └── index.css                  ← imports fonts + tailwind + theme
└── main.tsx                       ← React root
```

---

## 9. Dev Server

Node.js is at `C:\Program Files\nodejs\` (not in system PATH by default).

**To start the dev server:**
```powershell
$env:PATH = "C:\Program Files\nodejs;" + $env:PATH
cd "C:\Users\nitya\Downloads\Personal Portfolio Website"
npm run dev
# → http://localhost:5173
```

**`.claude/launch.json`** is configured to start via Claude's preview tool:
```json
{
  "configurations": [{
    "name": "portfolio",
    "runtimeExecutable": "C:\\Program Files\\nodejs\\node.exe",
    "runtimeArgs": ["...\\node_modules\\vite\\bin\\vite.js"],
    "port": 5173
  }]
}
```

---

## 10. Pending / To Do

- [ ] **Background art redesign** — waiting for user reference images (Chennai + coffee + cinema aesthetic, subtle, artistic)
- [ ] **Replace placeholder content** — swap Arjun Krishnamurthy's data with the real person's name, title, company, experience, skills, publications, contact info
- [ ] **Resume PDF** — add actual resume at `/public/resume.pdf`
- [ ] **Profile image** — optionally add a photo to the hero or about section
- [ ] **Social links** — replace `href="#"` placeholders with real URLs
- [ ] **Contact form** — wire up to a real backend (EmailJS / Formspree / etc.)
- [ ] **Mobile nav** — test and refine the hamburger menu on actual mobile
- [ ] **Favicon** — add a custom favicon
- [ ] **Meta tags / SEO** — update `index.html` title, description, OG tags

---

## 11. Design Decisions Log

| Decision | What | Why |
|---|---|---|
| Font swap | Playfair Display → Cormorant Garamond | Playfair at 900 weight was too sharp/harsh. Cormorant at 600-700 is softer, more editorial |
| Color palette | Mono-brown → Ube + Matcha + Espresso | Original was all one brown tone, felt flat. Three café-inspired colors give each section identity |
| Section accents | Per-section accent color | Ube = creative/tech (skills, nav), Matcha = growth (about, education), Espresso = career (work, contact) |
| Background art | Removed (pending better reference) | Line art too subtle, silhouette didn't land aesthetically with current references |
| Fun-fact badges | Three separate accent colors | Makes the hero's personality trio feel distinct and energetic |
| Tamil footer quote | `"நிறைகுடம் தளும்பாது."` | Authentic Chennai touch, the Tamil script adds cultural specificity |
