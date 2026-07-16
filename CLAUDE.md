# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

---

## 1. Project Vision

Enni Thuniga is a **premium corporate education / career-counselling brand** (flagship offering: the APOP program). Every UI decision should communicate **trust, professionalism, innovation, and academic excellence**.

The bar: the site should feel comparable to top EdTech brands (Great Learning, Coursera, MasterClass) — not a typical local training-institute page. When in doubt between "safe and clean" and "flashy and cluttered," choose safe and clean, then add one deliberate moment of delight (a hero animation, a stat counter, a hover interaction) rather than scattering effects everywhere.

Target audience: undergraduate/postgraduate students (BE/BTech, BCA/MCA, BCom/MCom, BSc/MSc, BA/MA, BBA/MBA, BSW/MSW) and the institutions/colleges that host the program. Copy and visuals should read as credible to both a 20-year-old student and a college placement officer.

---

## 2. Commands

```bash
npm install       # install dependencies
npm run dev       # start Vite dev server (http://localhost:5173)
npm run build     # type-check (tsc) then production build to dist/
npm run preview   # preview the production build locally
```

There is no test suite, linter, or formatter configured in this repo yet. If one is added later, update this section and wire it into the workflow below rather than leaving this note stale.

---

## 3. Current Architecture

This is a Vite + React 18 + TypeScript app. There is no router — the whole site is one long scrolling page assembled from section components (a single-page marketing site, not (yet) a multi-page app — see §11 Roadmap).

- **Composition root**: [src/App.tsx](src/App.tsx) stacks section components in order (`Navbar`, `Hero`, `MarqueeBand`, `About`, `Benefits`, `MarqueeBand`, `Services`, `WhyUs`, `Schedule`, `Pricing`, `Testimonials`, `CTA`, `Footer`). Each section is self-contained in `src/components/` with its own copy, styling, and animation wiring — no shared layout wrapper or inter-section props. Reorder/add/remove sections here.
- **Anchor navigation**: `Navbar` scrolls to sections via `id` attributes (`#home`, `#about`, `#services`, `#pricing`, `#contact`) rather than routing. New nav-target sections need a matching root `id` plus an entry in `NAV_LINKS` in [src/components/Navbar.tsx](src/components/Navbar.tsx).
- **Shared animation library**: [src/animations.tsx](src/animations.tsx) is the single source of scroll/motion primitives used across every section — `FadeIn`, `SplitText`, `StaggerContainer`/`StaggerItem`, `Counter`, `TiltCard`, `Marquee`, `ScrollProgress`, `ParallaxText`, `LineReveal`. Compose these rather than hand-rolling Framer Motion variants (see §6 Animation Standards).
- **Styling approach**: a mix of Tailwind utility classes (layout, responsive breakpoints, focus rings) and inline `style={{...}}` objects (colors, gradients, precise spacing/typography). Follow the existing component's pattern rather than converting wholesale to one approach.
- **Assets**: static assets (e.g. `logo.png`) live in `public/`, referenced with root-relative paths (`/logo.png`).

---

## 4. Design Principles

- **Typography-led, whitespace-generous.** Large, confident headings; let sections breathe. Never cram content edge-to-edge to save vertical space.
- **Glassmorphism as an accent, never the primary language.** `glass-nav` (see [src/index.css](src/index.css)) is the model: a translucent, blurred nav bar over content — used sparingly, not as the default card/background treatment.
- **8px spacing system.** All margins, padding, and gaps should resolve to multiples of 8px (0.5rem) — `0.5rem, 1rem, 1.5rem, 2rem, 3rem, 4rem, 6rem...`. Odd values (`0.85rem`, `1.15rem`) creep in from copy-pasted inline styles; prefer the nearest 8px-aligned value when writing new code.
- **Rounded corners: 16–28px range.** Tailwind's `2xl` (1rem/16px) and `3xl` (1.5rem/24px) are already extended in [tailwind.config.ts](tailwind.config.ts). Use `rounded-2xl`/`rounded-3xl` (or `999px`/`rounded-full` for pills/buttons) — avoid arbitrary one-off radius values.
- **One visual focal point per section.** Every section should have a single clear "hero" element (a headline, a card grid, an illustration, a stat block) that draws the eye first. Supporting content (badges, labels, fine print) should visually defer to it.
- **Alternate light/dark rhythm.** Sections currently alternate between light (`#FAFAFA`/white) backgrounds and dark (`#0A0C14`-family) backgrounds (e.g. `Pricing` is dark). Check neighboring sections before choosing a background for a new one — avoid two dark or two light sections back-to-back unless there's a deliberate reason.

---

## 5. Design Tokens

Brand colors and fonts are defined in **two places that must stay in sync**:

| Token | Value | Defined in |
|---|---|---|
| `primary` | `#C21818` (light `#D92020`, dark `#A01212`) | `tailwind.config.ts` → `theme.extend.colors.primary`, and `--primary`/`--primary-light` in `index.css` |
| `brand.dark` | `#0A0C14` | `tailwind.config.ts` → `theme.extend.colors.brand`, and `--brand-dark` in `index.css` |
| `brand.card` | `#0F1220` | `tailwind.config.ts` only — dark-section card backgrounds |
| `brand.cream` / `brand.offwhite` | `#F8F8F8` / `#FAFAFA` | `tailwind.config.ts` only — light-section backgrounds |
| Font sans/heading | Plus Jakarta Sans | `fontFamily.sans`/`.heading` + `--font-sans` |
| Font display | Newsreader | `fontFamily.display` + `--font-display` (currently unused in components — reserved for editorial/quote moments) |
| Font mono | JetBrains Mono | `fontFamily.mono` + `--font-mono` — used for uppercase eyebrow/label text (`section-label-text`, nav links) |

Fonts are loaded via Google Fonts `<link>` tags in [index.html](index.html). When adding a new token, add it to **both** `tailwind.config.ts` and the `:root` CSS vars in `index.css`, since components draw from both depending on whether they use Tailwind classes or inline styles.

**Radius scale**: `1rem` (`2xl`) / `1.5rem` (`3xl`) / `999px` (pill). **Utility classes worth knowing** (defined in `index.css` `@layer utilities`): `.animated-underline`, `.hover-lift`, `.glass-nav`, `.section-label` / `.section-label-line` / `.section-label-text` (the eyebrow-label pattern used at the top of most sections — prefer reusing this class trio over re-implementing the label markup inline).

---

## 6. Animation Standards

- All animation goes through **Framer Motion**, via the primitives in [src/animations.tsx](src/animations.tsx) — don't add a second animation library.
- **Every animated primitive must respect `prefers-reduced-motion`**, falling back to a static, non-animated render. This is already wired into every export in `animations.tsx` via the internal `useReducedMotion` hook — preserve this pattern in any new primitive.
- **Scroll animations trigger once.** Use `useInView(ref, { once: true, ... })` as `FadeIn`/`SplitText`/`StaggerContainer`/`LineReveal` do — content should not re-animate every time it re-enters the viewport.
- **Easing**: the standard ease curve across the codebase is `[0.16, 1, 0.3, 1]` (a soft ease-out). Reuse this constant for consistency rather than picking a new curve per component.
- **Timing budget**: entrance/load animations should resolve in **under 600ms** (typical durations in this codebase: 0.4–0.7s for fades, ~0.6s for stagger items). Avoid multi-second entrance sequences — reserve longer durations (`marquee`, `float`, `pulse-glow` keyframes in `tailwind.config.ts`) for continuous ambient loops, not one-shot content reveals.
- **Restraint**: motion should support content, not compete with it. Avoid stacking more than 2-3 simultaneous animated properties on a single element, and avoid animating large blocks of body text (fine for headlines/labels via `SplitText`, not for paragraphs).

---

## 7. Component Standards

- **Components must be reusable and self-contained.** A section component owns its copy, layout, and styling; it shouldn't reach into another section's internals.
- **Avoid duplicate UI patterns.** Before hand-rolling a card, badge, button, or stat block, check whether an equivalent already exists (e.g. `Pricing.tsx`'s `PricingCard`, `Navbar.tsx`'s `BookButton`, the `.section-label*` classes, `animations.tsx`'s `Counter`/`TiltCard`). If a pattern is about to be duplicated a third time across sections, that's the signal to extract it into a shared component (target home: `src/components/ui/` — see §9 Folder Plan) rather than copy-pasting again.
- **Sections should compose existing primitives** (`FadeIn`, `StaggerContainer`, etc.) rather than reimplementing scroll-reveal logic locally.
- **Keep components under ~250 lines where practical.** When a section file grows past this because of repeated card/item markup (as in `Navbar.tsx`'s `DesktopLink`/`MobileLink`/`BookButton`), extract sub-components within the same file first; move to separate files once a sub-component is reused across sections.

---

## 8. Accessibility

- **Heading hierarchy**: one `h1` per page (in `Hero`), sections use `h2`, sub-content uses `h3`+ in order — don't skip levels for visual sizing (use CSS/Tailwind for size, not heading level).
- **Keyboard navigation**: all interactive elements must be reachable and operable via keyboard. Existing patterns to follow: `Navbar` uses real `<button>`s for nav links (not `<div onClick>`), traps focus appropriately in the mobile overlay (`role="dialog"`, `aria-modal="true"`), and restores body scroll on close.
- **Focus states**: every interactive element needs a visible focus ring — the codebase convention is `focus:outline-none focus-visible:ring-2 focus-visible:ring-red-500 focus-visible:ring-offset-2`. Use this exact class combination for new buttons/links rather than suppressing outlines without a replacement.
- **Color contrast**: maintain WCAG AA (4.5:1 for body text, 3:1 for large text/UI components) — be especially careful with the low-opacity grays used on dark backgrounds (e.g. `rgba(156,163,175,0.55)`), which are meant for decorative/label text, not primary reading content.
- **Alt text**: all `<img>` tags need descriptive `alt` (see `Navbar`'s `alt="Enni Thuniga logo"`); purely decorative SVG/graphics use `aria-hidden="true"` (see the checkmark SVGs in `Pricing.tsx`).
- **ARIA labels**: icon-only buttons need `aria-label` (see `Navbar`'s hamburger/close buttons) — don't ship an icon button without one.

---

## 9. SEO

- **Every section should contribute semantic, crawlable content** — avoid burying meaningful copy inside JS-only interactions or behind required hover/click states.
- **Metadata** (currently in [index.html](index.html)): keep `<title>` and `meta description` accurate and specific as pages/sections are added; this is a single-page site today, so metadata lives once in `index.html` — if the site becomes multi-page (§11), each route needs its own title/description.
- **Structured data**: add JSON-LD for `Organization`/`EducationalOrganization` and `FAQPage` (once an FAQ section exists) — not yet present, add when building out those sections.
- **Open Graph / Twitter Card metadata**: not yet present in `index.html` — add `og:title`, `og:description`, `og:image`, `twitter:card` when a shareable preview image exists.
- **Canonical URL**: add a `<link rel="canonical">` once the production domain is finalized.

---

## 10. Performance Budget

Target Lighthouse scores: **Performance, Accessibility, Best Practices, SEO all >95.**

Practical implications for this codebase:
- **Lazy-load images** below the fold (`loading="lazy"` on `<img>` tags outside `Hero`/`Navbar`).
- **Avoid unnecessary client-side JS** — this is a marketing site; prefer CSS-driven effects (as `index.css`'s `.hover-lift`/`.animated-underline` already do) over JS-driven ones when the effect doesn't need scroll/viewport awareness.
- **Watch bundle weight from Framer Motion usage** — it's already the animation backbone, so this isn't about avoiding it, but about not importing it into components that don't animate.
- **`public/logo.png` is currently ~2MB** — this is a real, existing performance issue worth fixing opportunistically (compress/convert to WebP with appropriate `<img>` sizing) rather than something to replicate for future image assets.

---

## 11. Folder Growth Plan

**Current structure** (flat, appropriate for the current single-page scope):

```
src/
  components/       # all section components + Navbar/Footer, flat
  animations.tsx     # shared motion primitives
  index.css
  main.tsx
  App.tsx
```

**Target structure** as the site grows past a single flat component list (introduce incrementally, driven by actual need — don't restructure preemptively for a folder that would hold one file):

```
src/
  components/
    ui/          # shared primitives: Button, Badge, Card, StatBlock, Timeline — extracted per §7
    layout/       # Navbar, Footer, and any future page-level chrome
    sections/     # current section components (Hero, About, Pricing, etc.)
  hooks/          # custom hooks extracted from components (e.g. useReducedMotion, scroll-position hooks)
  lib/            # non-React utilities (formatting, validation, API clients)
  data/           # centralized content (see §12)
  constants/      # nav links, brand tokens re-exported for JS/TS consumption, etc.
  animations/      # animations.tsx split into multiple files if it outgrows one file
  styles/         # index.css and any additional stylesheets
  assets/         # co-located assets that aren't purely static (vs. public/)
```

Migrate a section of this structure only when the current flat layout actually becomes hard to navigate (e.g. move `Navbar`/`Footer` into `layout/` once there's a second page that reuses them) — don't create empty scaffolding folders in advance.

---

## 12. Content Management

Section copy (headlines, feature lists, pricing plans, testimonials, nav links) is currently **hardcoded inline** in each component (e.g. `Pricing.tsx`'s `plans` array, `Navbar.tsx`'s `NAV_LINKS`).

As the site grows, move content that's likely to change independently of layout (pricing, testimonials, program details, stats) into `src/data/*.ts` files exporting typed constants, and have components import from there. This is preparation for an eventual CMS integration (§13) — the goal is that swapping a hardcoded array for a CMS fetch later touches one `data/` file, not every section component. Don't do this migration wholesale in one pass; move a section's content to `data/` when you're already touching that section for another reason, or when a second consumer needs the same data.

---

## 13. Future Roadmap

Not yet started — noted here so architectural decisions today don't foreclose these:

- **Multi-page architecture** (About, Programs, Institutions, Contact as real routes) — will require introducing a router (React Router or similar) and revisiting the anchor-nav pattern in `Navbar`.
- **Blog**, **events**, **success stories**, **careers** pages.
- **Admin CMS** for non-engineers to edit content (motivates §12's content extraction).
- **Student registration** and **payment integration** flows — will introduce real form state, validation, and likely a backend/API layer (none exists today; this is a fully static frontend).

---

## 14. Coding Standards

- **Strict TypeScript.** `tsconfig.json` already has `strict: true`, `noUnusedLocals`, `noUnusedParameters` — don't weaken these. No `any`; if a type is genuinely unknown, model it explicitly or narrow it.
- **Functional components only** — no class components. This is already consistent across the codebase.
- **Prefer composition over inheritance/prop-drilling gymnastics** — small components composed together (as `Pricing.tsx` composes `PricingCard` + `TiltCard` + `StaggerItem`) rather than one large configurable component with many boolean props.
- **Extract repeated logic into custom hooks** rather than duplicating `useEffect`/`useState` patterns across components (e.g. if a second component needs scroll-position tracking like `Navbar`'s `onScroll`, extract a `useScrolled` hook instead of copying the effect).
- **Match existing formatting conventions** in the file you're editing (e.g. `animations.tsx` uses compact single-line object/prop formatting; `Navbar.tsx`/`Pricing.tsx` use verbose multi-line `style` objects) rather than imposing a different style within the same file.
