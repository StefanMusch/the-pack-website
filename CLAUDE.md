# The Pack — Marketing Website

## What Is This?
Marketing website for The Pack, a social travel app for backpackers (18-35). Built with Next.js, deployed to Vercel. Drives users to download the app.

**Tagline**: "Don't be a lone wolf. Join the Pack!"
**Messaging rule**: Don't mention dating at all — not even to say we're *not* a dating app. Frame everything positively around travel, adventure, and community.

## Tech Stack
| Layer | Choice |
|-------|--------|
| Framework | Next.js 16 (App Router, SSG) |
| Language | TypeScript (strict) |
| Styling | Tailwind CSS v4 |
| Animations | Framer Motion |
| Icons | Lucide React |
| Fonts | Playfair Display (headings), DM Sans (body), Source Sans 3 (labels) — via next/font |
| Theme | Auto light/dark via `prefers-color-scheme` (no manual toggle) |

## Theme System
Defined in `src/styles/globals.css`:
- `@theme` block sets light-mode (Desert Trail) values as Tailwind tokens
- `@media (prefers-color-scheme: dark)` overrides CSS variables for Midnight Campfire
- Custom utilities: `.gradient-text`, `.gradient-bg`, `.shadow-card`, `.shadow-card-hover`
- **Do NOT put `@theme` inside a media query** — Tailwind v4 processes it globally at build time

## Code Conventions
- **File naming**: kebab-case
- **Exports**: Named exports (no default except page components)
- **Components**: Functional, TypeScript interfaces for props
- **Max content width**: `max-w-6xl` (1152px) for main content, `max-w-3xl` for narrow pages
- **Section spacing**: `py-20 lg:py-28` via `<Section>` component
- **Cards**: Use `<Card>` component with `shadow-card` / `rounded-xl` / `border-border`
- **Scroll animations**: Wrap in `<ScrollReveal>` (Framer Motion, fade-up on viewport entry)

## Project Structure
```
website/
├── src/
│   ├── app/                    # 15 pages + blog/[slug]
│   │   ├── page.tsx            # Homepage
│   │   ├── about/
│   │   ├── pricing/
│   │   ├── careers/
│   │   ├── contact/
│   │   ├── download/
│   │   ├── faq/
│   │   ├── safety/
│   │   ├── privacy/
│   │   ├── terms/
│   │   ├── blog/
│   │   │   └── [slug]/
│   │   └── features/
│   │       ├── activities/
│   │       ├── chat/
│   │       ├── ai-buddy/
│   │       └── ride-sharing/
│   ├── components/
│   │   ├── layout/             # header, footer, section
│   │   ├── ui/                 # button, card, badge, accordion, etc.
│   │   ├── sections/           # hero, stats-bar, feature-highlights, etc.
│   │   └── blog/               # blog-card
│   ├── lib/
│   │   ├── fonts.ts            # next/font config
│   │   ├── metadata.ts         # SEO helpers
│   │   ├── blog-data.ts        # 5 placeholder blog posts
│   │   └── faq-data.ts         # FAQ content
│   ├── styles/globals.css      # Tailwind + theme system
│   └── types/index.ts
├── public/images/              # (empty — needs real assets)
├── next.config.ts
├── postcss.config.mjs
└── tsconfig.json
```

## Running
```bash
cd website
npm run dev     # http://localhost:3000
npm run build   # Production build (SSG)
```

## What's Done
- 24 routes (15 pages + 5 blog posts + sitemap + robots.txt + 404)
- Full homepage: hero, stats bar, feature highlights, activity types, testimonials, CTA
- 4 feature deep-dive pages (Activities, Chat, AI Buddy, Ride-sharing)
- Content pages: About, Pricing, Careers, Contact, Download, FAQ, Safety
- Legal pages: Privacy Policy, Terms of Service
- Blog with 5 placeholder posts and individual post pages
- SEO: per-page metadata, OpenGraph, sitemap.xml, robots.txt
- Responsive at all breakpoints
- Zero TypeScript errors

## What Needs To Be Done

### High Priority
- [ ] **Real images**: Replace gradient placeholders with actual photos (hero, blog cards, team photos, app screenshots in phone mockups)
- [ ] **App store links**: Replace `href="#"` in `AppStoreButtons` with real App Store / Google Play URLs once published
- [ ] **Contact form backend**: Currently client-side only — connect to Formspree, Resend, or a Vercel serverless function
- [ ] **Deploy to Vercel**: Connect repo, configure domain (thepackapp.com)
- [ ] **OG image**: Create `public/images/og-image.png` (1200x630) for social sharing

### Medium Priority
- [ ] **Analytics**: Add Vercel Analytics or Plausible for privacy-respecting page tracking
- [ ] **Real team data**: Update team members on the About page with real names/photos/bios
- [ ] **Real job postings**: Update or remove placeholder positions on Careers page
- [ ] **Blog CMS**: Migrate from `blog-data.ts` to MDX files or a headless CMS (Sanity, Contentful) for easier authoring
- [ ] **Cookie consent banner**: Required for EU compliance if analytics are added
- [ ] **Favicon & app icons**: Add `favicon.ico`, `apple-touch-icon.png` to `public/`

### Low Priority
- [ ] **Structured data (JSON-LD)**: Add Organization, WebSite, FAQ schema to relevant pages
- [ ] **Performance audit**: Run Lighthouse, optimize any flagged issues
- [ ] **404 page polish**: Add suggested links or search on the not-found page
- [ ] **Blog categories/tags**: Filter blog posts by category
- [ ] **Newsletter signup**: Email capture in footer or blog pages
- [ ] **Testimonial rotation**: Add more testimonials, consider a carousel
- [ ] **Animated phone mockup**: Replace static placeholder with real app screenshot or animated demo
- [ ] **Social links**: Update Instagram/Twitter URLs to real accounts
- [ ] **Legal review**: Have privacy policy and terms reviewed by actual legal counsel
