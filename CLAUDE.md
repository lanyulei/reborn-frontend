# CLAUDE.md

## Project

Ant Design Pro — React enterprise boilerplate on Umi Max v4, antd v6, ProComponents v3.

## Commands

`npm start` / `npm run dev` (dev server), `npm run build` (utoopack), `npm run lint` (Biome+tsc), `npm run test` (Vitest, browser mode via Playwright Chromium), `npx antd lint ./src` (antd-specific checks).

Other: `npm run openapi` (regenerate `src/services/`), `npm run simple` (**irreversible** — commit first), `npm run biome` (auto-fix), `npm run tsc` (type-check only).

All `max` scripts carry `DID_YOU_KNOW=none` (official preset-umi switch) to silence the "[你知道吗？]" startup tips — don't remove it; new `max` invocations should carry it too.

## Critical Rules

- **Never edit `src/services/ant-design-pro/`** — auto-generated, regenerate with `npm run openapi`
- **Biome only** — no ESLint, no Prettier. Both `npm run lint` and `npx antd lint ./src` must pass before commit
- **Always `npx antd info <Component>` before writing antd code** — don't guess APIs from memory
- **`npm run simple` is irreversible** — always commit/branch first
- **Destructive actions confirm with a modal, never `Popconfirm`** — delete / remove / revoke / void (作废) / reset or rotate credentials / disable. Table action links: `DeleteConfirmLink` or `ConfirmLink` from `@/components/TableActions`; buttons and menu items: `App.useApp().modal.confirm` with `okButtonProps: { danger: true }`
- **Conventional commits** required (commitlint enforced)
- **TypeScript strict** · **Node ≥ 22** · **`package-lock.json`** (not yarn/pnpm)
- **`.umi` dir is auto-generated** — delete `src/.umi` and restart if dev server acts up

## Architecture Essentials

**Config**: `config/config.ts` (defineConfig), `config/routes.ts` (declarative routes). Route `name` → `menu.xxx` i18n key; `access` field gates visibility.

**Convention files** (`src/`): `app.tsx` (runtime config + `getInitialState`), `access.ts` (permissions), `global.tsx` (side effects), `loading.tsx`, `typings.d.ts`.

**Auth**: real Go Kratos backend (`/api/v1/*`, spec: `../backend/core/api/openapi.swagger.json`). `POST /api/v1/login` → accessToken + refreshToken stored in localStorage (`src/utils/auth.ts`). `getInitialState()` → `GET /api/v1/me`; 401 → single-flight refresh via `POST /api/v1/token/refresh` (`src/services/system/request.ts`) → retry → login redirect. `access.ts`: `canAdmin = currentUser.isAdmin === true` (gates `/system`). Dev proxy `/api/` → `http://127.0.0.1:8010`. System pages: `src/pages/system/{user,role}`.

**State**: `useModel('@@initialState')` for currentUser/settings/permissions — the only model in use today; `src/models/` doesn't exist yet (model plugin is enabled, adding `src/models/*.ts` works out of the box). Three house rules for any new state:
- **Server data → react-query** (`useQuery`/`useMutation` from `@umijs/max`; the umi `reactQuery` plugin wraps the provider). Use it for polling (`refetchInterval`), race-prone loads (put scope like clusterId in the `queryKey`), and data shared across pages; `retry: false` for supplementary/silent data. Reference migrations: `src/pages/k8s/overview/index.tsx` (polling), `src/pages/k8s/cluster/index.tsx` (per-cluster race).
- **Shareable page state → URL searchParams** (pattern: `src/pages/k8s/components/scope.tsx`).
- **Pure UI state → useState/useMemo.** ProTable `request` stays the norm for paginated tables. Do NOT add new hand-written `useEffect` + `useState` data fetching.

**Styling priority**: Tailwind CSS v4 (layout) → antd-style v4 / `createStyles` (theme tokens) → CSS Modules → Less (legacy only).

**Request**: built-in `request` from `@umijs/max`, configured in `src/requestErrorConfig.ts`. Per-page `service.ts` for non-generated APIs.

**i18n**: 3 locales in `src/locales/` (zh-CN, zh-TW, en-US). `useIntl().formatMessage({ id, defaultMessage })`.

**Cloudflare Worker**: `cloudflare-worker/` — separate Hono app, own `package.json`, not an npm workspace.

## AI Skills

This project ships with two built-in Claude Code Skills (`.claude/skills/`). If you already have these skills in your project, no installation is needed — just run them directly. To update to the latest skill definitions, run `npx skills add ant-design/ant-design-pro`.

### `/pro-upgrade` — Project Upgrade

Run `/pro-upgrade` in Claude Code to auto-upgrade the project to the latest Ant Design Pro version. It diffs the latest template against this project and merges framework changes while preserving business code. Works for any version gap (v5→v6, v6.x→latest, etc.).

### `/antd` — Ant Design CLI

Run `/antd` in Claude Code for any antd-related work. It provides access to `@ant-design/cli` with offline metadata for antd v3/v4/v5/v6. Key commands:

- `npx antd info <Component>` — look up props/API before writing code (mandatory)
- `npx antd lint ./src` — check for deprecated or problematic usage (must pass before commit)
- `npx antd demo <Component> <demo>` — get working code examples
- `npx antd migrate <from> <to>` — migration checklist between major versions

## Page Co-location

System pages are single `index.tsx` files — services live in `src/services/system/`, shared enums/options in `src/constants/`. Co-location (`index.tsx` + `service.ts`/`style.ts`/`data.d.ts`) currently only in `src/components/ChatPanel/` and `src/pages/account/settings/`. No `_mock.ts` anywhere — there is no mock layer, dev requires the Go backend on `127.0.0.1:8010`.

# CLAUDE.md

Behavioral guidelines to reduce common LLM coding mistakes. Merge with project-specific instructions as needed.

**Tradeoff:** These guidelines bias toward caution over speed. For trivial tasks, use judgment.

## 1. Think Before Coding

**Don't assume. Don't hide confusion. Surface tradeoffs.**

Before implementing:
- State your assumptions explicitly. If uncertain, ask.
- If multiple interpretations exist, present them - don't pick silently.
- If a simpler approach exists, say so. Push back when warranted.
- If something is unclear, stop. Name what's confusing. Ask.

## 2. Simplicity First

**Minimum code that solves the problem. Nothing speculative.**

- No features beyond what was asked.
- No abstractions for single-use code.
- No "flexibility" or "configurability" that wasn't requested.
- No error handling for impossible scenarios.
- If you write 200 lines and it could be 50, rewrite it.

Ask yourself: "Would a senior engineer say this is overcomplicated?" If yes, simplify.

## 3. Surgical Changes

**Touch only what you must. Clean up only your own mess.**

When editing existing code:
- Don't "improve" adjacent code, comments, or formatting.
- Don't refactor things that aren't broken.
- Match existing style, even if you'd do it differently.
- If you notice unrelated dead code, mention it - don't delete it.

When your changes create orphans:
- Remove imports/variables/functions that YOUR changes made unused.
- Don't remove pre-existing dead code unless asked.

The test: Every changed line should trace directly to the user's request.

## 4. Goal-Driven Execution

**Define success criteria. Loop until verified.**

Transform tasks into verifiable goals:
- "Add validation" → "Write tests for invalid inputs, then make them pass"
- "Fix the bug" → "Write a test that reproduces it, then make it pass"
- "Refactor X" → "Ensure tests pass before and after"

For multi-step tasks, state a brief plan:
```
1. [Step] → verify: [check]
2. [Step] → verify: [check]
3. [Step] → verify: [check]
```

Strong success criteria let you loop independently. Weak criteria ("make it work") require constant clarification.

---

**These guidelines are working if:** fewer unnecessary changes in diffs, fewer rewrites due to overcomplication, and clarifying questions come before implementation rather than after mistakes.

---