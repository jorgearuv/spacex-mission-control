# SpaceX Mission Control Dashboard

Dashboard for exploring SpaceX launch history. Built as a technical assessment
for Finsphera.

**Live Demo**: [Pending deployment URL] **Repository**: [GitHub URL]

---

## 1. Architecture & Tech Stack

### Technical Stack

| Category      | Technology              | Rationale                                              |
| ------------- | ----------------------- | ------------------------------------------------------ |
| Framework     | Next.js 16 (App Router) | SSR/SSG, automatic optimization, React 19              |
| Language      | TypeScript (strict)     | Type safety, better DX, fewer runtime bugs             |
| Styling       | Tailwind CSS 4          | Utility-first, CSS variables for theming, zero runtime |
| Components    | shadcn/ui + Radix       | Accessible, headless, customizable                     |
| Data Fetching | TanStack Query v5       | Cache, background refetch, pagination, auto retry      |
| Animations    | Framer Motion           | Declarative, respects reduced-motion, spring physics   |
| Theming       | next-themes             | SSR compatible, localStorage, system preference        |

### Folder Structure

```text
src/
├── app/                    # Next.js App Router
│   ├── layout.tsx          # Providers (Theme, Query)
│   ├── page.tsx            # Entry point
│   └── globals.css         # Design tokens (OKLCH)
├── components/
│   ├── ui/                 # Primitives (Button, Card, Skeleton)
│   ├── dashboard/          # Main orchestrator
│   ├── launches/           # LaunchList, LaunchDetails, Pagination
│   ├── layout/             # Sidebar, Header, MainPanel
│   ├── command/            # Command Palette (cmdk)
│   ├── theme/              # ThemeToggle
│   ├── shared/             # ErrorState, EmptyState, LoadingSkeleton
│   └── providers/          # ThemeProvider, QueryProvider
├── hooks/                  # useLaunches, useMediaQuery, useDebounce
├── lib/
│   ├── api/                # SpaceX API client
│   └── utils/              # cn(), formatters
└── types/                  # Launch, LaunchFilters, LaunchStats
```

**Rationale**: Separation by feature (launches, command) + responsibility (ui,
layout, shared). Enables easier testing and onboarding.

---

## 2. AI Usage & Transparency

I used **Claude Code (Opus 4.5)** throughout development as a pair programmer.
Here's how it helped:

**Architecture & Scaffolding** — Claude helped me set up the initial folder
structure and component organization. I described what I wanted (feature-based +
responsibility separation) and we iterated until it felt right.

**Debugging** — The trickiest bug was ScrollArea not scrolling inside the Sheet
component. I shared the code and Claude identified the flex/height conflict with
Radix. Saved me time of trial and error.

**Design System** — When adding light theme support, I asked Claude to approach
it "as a Staff Design Engineer." It suggested the OKLCH color space for better
perceptual uniformity and helped maintain WCAG AA contrast ratios.

**UX Decisions** — When I realized I had search in both the sidebar AND command
palette, I asked which pattern made more sense. Claude recommended the
Linear/Notion approach (search only in ⌘K) with clear reasoning, which I agreed
with.

### How I Worked With AI

I didn't just copy-paste outputs. Each suggestion went through my own review:

- Does this add unnecessary complexity?
- Does it match the existing patterns in the codebase?
- Would I be comfortable maintaining this code?

When something felt over-engineered, I pushed back or simplified it.

---

## 3. Design Decisions

### Layout

- **Desktop**: Fixed sidebar (280px) + scrollable content
- **Tablet**: Collapsible sidebar via Sheet (Radix)
- **Mobile**: Header with hamburger menu, details in bottom sheet

### UX Patterns

| Pattern      | Decision                                                                   |
| ------------ | -------------------------------------------------------------------------- |
| Search       | Command Palette (⌘K) - Linear/Notion pattern, centralizes search + actions |
| Filters      | Sidebar with status buttons (All, Successful, Failed, Upcoming)            |
| Details View | Side Sheet/Drawer with ScrollArea, embedded video, external links          |
| Theme Toggle | Segmented control (Dark/Light/System) in Sidebar footer                    |
| Pagination   | Prev/Next buttons with keyboard shortcuts (←/→)                            |

### Launch Details View

```text
┌─────────────────────────────────────┐
│ [X]                          Close  │
├─────────────────────────────────────┤
│ [Patch]  Mission Name               │
│          Rocket • Date • Status     │
├─────────────────────────────────────┤
│ Description...                      │
│                                     │
│ ┌─────────────────────────────────┐ │
│ │     YouTube Embed (iframe)      │ │
│ └─────────────────────────────────┘ │
│                                     │
│ External Links                      │
│ [Article] [Wikipedia] [Webcast]     │
└─────────────────────────────────────┘
```

**Decision**: Side sheet instead of centered modal to maintain list context.
Internal ScrollArea with calculated height (`calc(85vh - 4rem)`) to ensure
scroll on long content.

---

## 4. Challenges & Trade-offs

### Challenges

| Problem                                              | Solution                                                  |
| ---------------------------------------------------- | --------------------------------------------------------- |
| Radix ScrollArea not scrolling inside Sheet          | Explicit height with `calc()` instead of flex-grow        |
| Focus ring visible as blue square when opening modal | `tabIndex={-1}` on close button to prevent auto-focus     |
| Hydration mismatch with next-themes                  | `suppressHydrationWarning` on html + mounted state check  |
| Double search pattern (sidebar + command palette)    | Removed search from sidebar, kept only in Command Palette |

### Trade-offs

| Decision                   | Pro                           | Con                    |
| -------------------------- | ----------------------------- | ---------------------- |
| TanStack Query vs SWR      | Richer API, better pagination | Slightly larger bundle |
| Tailwind v4 vs v3          | Native CSS variables, OKLCH   | Limited documentation  |
| Sheet vs Modal for details | Maintains list context        | Less space on mobile   |
| cmdk for Command Palette   | Familiar UX (Linear/Notion)   | Additional dependency  |

### Future Improvements

1. **Testing**: Add Vitest + Testing Library for unit tests
2. **E2E**: Playwright for critical flows
3. **Infinite scroll**: Replace traditional pagination
4. **Favorites**: Persist favorite launches in localStorage
5. **PWA**: Service worker for offline support

---

## Quick Start

```bash
# Install dependencies
npm install

# Development
npm run dev

# Production build
npm run build

# Lint
npm run lint
```

## Features

- Paginated grid of launches with mission patches
- Status filters (All, Successful, Failed, Upcoming)
- Search via Command Palette (⌘K)
- Details modal with embedded video
- Real-time statistics
- Light/Dark/System theme
- Full keyboard shortcuts
- Responsive (Desktop, Tablet, Mobile)

## API

[SpaceX API v5](https://github.com/r-spacex/SpaceX-API):

- `POST /launches/query` - Paginated launches with filters

---

Built by Jorge Ruvalcaba for Finsphera Frontend Challenge.
