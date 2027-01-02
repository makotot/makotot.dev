# AGENTS.md

This file provides guidance to AI coding agents when working with code in this repository.

## Commands

```bash
pnpm dev              # Start dev server (runs parallel Velite watch + Next.js Turbopack)
pnpm build            # Production build (Velite + Next.js)
pnpm lint             # oxlint + ESLint
pnpm format:check     # oxfmt check
pnpm format:write     # oxfmt write
pnpm test:unit        # Vitest unit tests
pnpm test:storybook   # Storybook component tests (requires Playwright)
pnpm storybook        # Component development UI (port 6006)
```

## Architecture

### Tech Stack

- **Next.js 16** with App Router and Turbopack
- **Velite** for MDX content management (compiles posts from `/content/posts` to `.velite`)
- **CSS Modules** for styling (`index.module.css` co-located with each component)
- **React 19** with react-aria-components for accessible UI

### Project Structure

```
/src
  /app                    # Next.js App Router pages
  /features               # Feature-organized business logic (e.g., Posts)
  /components             # Shared UI components
  /types                  # Global type definitions

/content/posts            # MDX blog posts with frontmatter
/.velite                  # Generated content (posts.json, types) - gitignored
```

### Content Pipeline

1. MDX files in `/content/posts` with frontmatter (title, date, draft, tags)
2. Velite compiles at dev/build time with Shiki syntax highlighting
3. Import posts via `import { posts } from '#site/content'`
4. External Zenn posts fetched server-side and merged with local posts

### Styling Patterns

- Component styles live in `index.module.css` next to `index.tsx`
- `src/app/globals.css` holds the CSS reset, color tokens (`--color-*`) and base styles, each in a cascade layer
- `src/components/Prose/index.module.css` holds the article typography. Its nested `base` and `size` layers are order-dependent, so keep rules in their layer
- `pnpm run tsc` checks class names against the CSS through the `css-modules-content-mapper` content mapper, configured in `tsconfig.typecheck.json`. Editors, `next build` and oxlint read `tsconfig.json` and do not check them
- The `md` breakpoint is `48rem` (`@media (width >= 48rem)`)

MDX posts support custom components: `<Callout>` and `<Tweet>`

### Key Configuration

- `velite.config.mts` - Post schema and MDX processing with Shiki
- `next.config.mjs` - Auto-triggers Velite build, enables typedRoutes

### TypeScript 7

TypeScript 6 and 7 are installed side by side, because `typescript-eslint` (used by `eslint-config-next`) still needs the TypeScript 6 compiler API:

- `@typescript/native` - Alias of `typescript@7`. Provides the `tsc` command (`pnpm run tsc`)
- `typescript` - Alias of `@typescript/typescript6`. Provides the compiler API for linting, and `next build` also type-checks with it

Once `typescript-eslint` supports TypeScript 7, replace both with a plain `typescript` dependency.

### Testing

**Framework**: Vitest + @storybook/addon-vitest + Playwright

**Test Types**:

- **Unit tests** (`*.test.ts`): Pure logic tests using Vitest
- **Component tests** (`*.stories.tsx`): Storybook stories run as browser tests via addon-vitest

**Commands**:

- `pnpm test:unit` - Run unit tests (no browser required)
- `pnpm test:storybook` - Run Storybook component tests (requires Playwright browsers)

**Configuration**:

- `vitest.config.ts` - Main config with storybook project using Playwright browser
- `.storybook/vitest.setup.ts` - Setup file for Storybook tests (a11y annotations)

**Test Location**:

- Co-locate tests with source: `src/features/Posts/formatter/dateShort/index.test.ts`
- Co-locate stories with components: `src/components/Header/index.stories.tsx`

### Conventions

- Feature-first architecture: features contain related components, types, formatters
- Components exported from `index.tsx` files
- Tests (`*.test.ts`) and stories (`*.stories.tsx`) co-located with components
- ESLint flat config with func-style rule requiring function declarations

<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->
