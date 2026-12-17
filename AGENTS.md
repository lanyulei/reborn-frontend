# AGENTS.md

Instructions for AI coding agents working in this frontend (Claude Code, Codex, Cursor, Copilot and others). Every rule lives in this file. `CLAUDE.md` is a one-line import of it (`@AGENTS.md`) so Claude Code loads the same text — add or change rules here, never in `CLAUDE.md`.

Priorities when rules pull in different directions: stability > security > correctness > performance > maintainability > delivery speed. If a rule conflicts with what the code actually does, report the conflict and ask instead of guessing.

The backend lives in `../backend/` with its own contract (`../backend/AGENTS.md` plus `core/`, `notify/`, `kit/` module files). A task that touches backend code follows that contract as well.

## Project

Ant Design Pro — React enterprise boilerplate on Umi Max v4, antd v6, ProComponents v3.

## Commands

Package manager is **pnpm** (`pnpm install`). `pnpm start` / `pnpm dev` (dev server), `pnpm build` (utoopack), `pnpm lint` (Biome+tsc), `pnpm test` (Vitest, browser mode via Playwright Chromium), `npx antd lint ./src` (antd-specific checks).

Other: `pnpm biome` (auto-fix), `pnpm tsc` (type-check only).

Formatting: `pnpm biome` rewrites every file Biome covers, including docs and CI files that are not Biome-clean at HEAD. Format only what you changed — `npx biome check --write <paths>` — and verify with `pnpm lint`. `src/services` is excluded from Biome.

Don't run `pnpm build` / `pnpm preview:build` while a dev server is running: both write to `dist/`, and the dev server then serves production files until it is restarted. Verify with `pnpm lint`, `npx antd lint ./src` and the guard tests instead; if a build is really needed, say so first.

All `max` scripts carry `DID_YOU_KNOW=none` (official preset-umi switch) to silence the "[你知道吗？]" startup tips — don't remove it; new `max` invocations should carry it too.

## Critical Rules

- **Biome only** — no ESLint, no Prettier. Both `pnpm lint` and `npx antd lint ./src` must pass before commit
- **Always `npx antd info <Component>` before writing antd code** — don't guess APIs from memory
- **Destructive actions confirm with a modal, never `Popconfirm`** — delete / remove / revoke / void (作废) / reset or rotate credentials / disable. Table action links: `DeleteConfirmLink` or `ConfirmLink` from `@/components/TableActions`; buttons and menu items: `App.useApp().modal.confirm` with `okButtonProps: { danger: true }`
- **Don't bold text casually** — in UI copy, locale messages, and rendered content (`<strong>`, `<b>`, `Typography.Text strong`, `fontWeight`, Markdown `**…**`), plain weight is the default. Bold only where the design genuinely needs emphasis (e.g. a single key figure or a destructive-action warning), and never several times in one view. The same goes for docs and comments: don't overuse it
- **No loud, obtrusive hint blocks** — don't explain things to the user with oversized or exaggerated elements: full-width coloured `Alert` boxes for static text, banners, stacked tags / badges, large icons, alarm colours for ordinary information. Convey it with a simple, clear structure instead: a `HintIcon` (`@/components/HintIcon`, question mark with the text on hover / focus) beside the card title or after the toolbar buttons, a field `tooltip`, or one line of `hint`-class secondary text. Live data (counts, times) stays visible as plain secondary text, not inside a hover. `Alert` is reserved for what the user must not miss at that moment: errors, validation results, maintenance / in-progress state, show-once secrets, and warnings on destructive or costly actions — one at a time, never stacked for decoration
- **Help docs ship with the change** (hard rule) — whenever a change adds a feature or alters anything a user or operator can observe (pages, fields, options, defaults, limits, permissions, workflows, error behaviour, config keys, install / upgrade steps), update the built-in help docs in the same change, so the docs always describe the product as it is now. This applies to backend-driven changes too: the docs live here. Changed behaviour → edit the affected doc under `src/features/help/content/zh-CN/` (for `ops/`, edit the source in `deploy/docs` and run `pnpm help:sync`); new feature with no doc → add one (file, loader, manifest line, `help.doc.<slug>` in every locale — see **Help docs** below); removed feature → remove or trim its doc; a translated copy of a doc you changed → update it or delete it so it falls back to zh-CN, never leave it stale. Only changes with no observable difference (refactors, styling, tests) are exempt. The task is not done until the docs are updated; say in your summary which docs you changed, or why none needed changing
- **No hard-coded UI text** — every string a user sees goes through `useIntl().formatMessage` / `useT()` with a key present in all locales (`src/locales/locales.test.ts` fails on a missing key or an empty message; five today: zh-CN, zh-TW, en-US, ja-JP, ko-KR)
- **No secrets, real addresses or accounts** in code, locale messages, help docs or tests — everything here ships in the bundle
- **Tests stay minimal** — add a test when the task needs a regression check or the user asks for one; don't build test suites, test infrastructure or refactor for testability on your own initiative. The guard tests listed under **What enforces the rules** must keep passing
- **Ask before** upgrading dependencies, changing the build / lint / CI configuration, restructuring directories or removing shared utilities
- **Conventional commits** required (commitlint enforced); commit or push only when asked
- **TypeScript strict** · **Node ≥ 22** · **pnpm** with `pnpm-lock.yaml` (not npm/yarn — don't create `package-lock.json`)
- **`.umi` dir is auto-generated** — delete `src/.umi` and restart if dev server acts up

## Architecture Essentials

**Config**: `config/config.ts` (defineConfig), `config/routes.ts` (declarative routes). Route `name` → `menu.xxx` i18n key; `access` field gates visibility. Adding a page means touching routes, `src/access.ts` and every locale file (five today: zh-CN, zh-TW, en-US, ja-JP, ko-KR) — `src/access.test.ts` fails if a route references an undefined access key or a menu route lacks a title in any locale.

**Top navigation groups**: the header shows five groups and the sidebar only the modules of the active one (`splitMenus` + `menuDataRender`, see `src/features/layout/menuGroups.ts`). Grouping is presentation only — routes, URLs and `access` are untouched. A new top-level module must be added to `MENU_GROUPS` there (keyed by the first path segment) and, for a new group, `menu.group.<key>` in every locale; a module missing from the list shows up as its own header item.

**Help docs**: built-in docs at `/help` (`src/pages/help`, logic and content in `src/features/help/`). Content is Markdown bundled with the frontend, one lazy chunk per doc: `content/<locale>/<section>/<name>.md`. Adding a doc means the zh-CN file, its loader in `content/zh-CN/index.ts`, a line in `manifest.ts` and `help.doc.<slug>` in every locale's `help.ts` — `help.test.ts` fails if these disagree or a link / anchor is broken. Other locales are optional per doc (missing ones fall back to zh-CN). Headings take explicit anchors (`## 标题 {#id}`), the same ids in every locale. `content/zh-CN/ops/` is generated from `deploy/docs` by `pnpm help:sync` — edit the source there, never the copy (`pnpm lint` runs `help:check`). The header help icon opens the doc whose `routes` in the manifest match the current page. Images go in `public/help-assets/` and are referenced relative to it (`![alt](cmdb/ci-list.png)`); fenced code is highlighted for the languages registered in `highlight.ts`. Callouts are written `> [!NOTE]` / `> [!TIP]` / `> [!WARNING]` on the first line of a blockquote. Each doc has a `group` in the manifest (sidebar group title: `help.group.<group>`). Typography lives in `style.ts` (`markdown`); x-markdown's default styles are turned off. Docs ship in the bundle, so never put real secrets or addresses in them.

**Convention files** (`src/`): `app.tsx` (runtime config + `getInitialState`), `access.ts` (permissions), `global.tsx` (side effects), `loading.tsx`, `typings.d.ts`.

**Auth**: real Go Kratos backend (`/api/v1/*`, spec: `../backend/core/api/openapi.swagger.json`). `POST /api/v1/login` → accessToken + refreshToken stored in localStorage (`src/utils/auth.ts`). `getInitialState()` → `GET /api/v1/me`; 401 → single-flight refresh via `POST /api/v1/token/refresh` (`src/services/system/request.ts`) → retry → login redirect. `access.ts`: `canAdmin = currentUser.isAdmin === true` (gates `/system`). Dev proxy `/api/` → `http://127.0.0.1:8010`. System pages: `src/pages/system/{user,role}`.

**State**: `useModel('@@initialState')` for currentUser/settings/permissions — the only model in use today; `src/models/` doesn't exist yet (model plugin is enabled, adding `src/models/*.ts` works out of the box). Three house rules for any new state:
- **Server data → react-query** (`useQuery` from `@umijs/max`). Page data spreads `PAGE_QUERY_OPTIONS` from `@/utils/query` (fetch on every mount / key change, nothing cached across pages, no retry, fires while offline) so it behaves like a plain load; shared reference data (options, name maps) uses `REFERENCE_QUERY_OPTIONS` in `@/features/monitor/hooks`. Put every input in the `queryKey` (add `useId()` when two mounted instances must each fetch). On failure either keep the last data with `useLastDefined` or catch in the `queryFn` and return the empty value — pick whichever the screen needs, see the comment in `@/utils/query`. Polling → `refetchInterval`. When fetched data seeds an editable draft (form values, editable rows), seed it in an effect on `data` and set `structuralSharing: false` on that query so every load re-seeds even if the content is identical; never write state inside `queryFn`. What stays imperative: streams/log tailing/terminals, adaptive polling, loads that also write, and loads that seed an editable draft shared with a submit flow.
- **Shareable page state → URL searchParams** (pattern: `src/pages/k8s/components/scope.tsx`).
- **Pure UI state → useState/useMemo.** ProTable `request` stays the norm for paginated tables. Do NOT add new hand-written `useEffect` + `useState` data fetching.

**Styling**: antd-style v4 `createStyles` with theme tokens is the norm (co-located `style.ts` or a `useStyles` at the top of the file). Tailwind CSS v4 utilities are fine for one-off layout. Keep inline `style={{}}` to trivial one-offs — no colors or font sizes inline, use tokens. Less is legacy only (`global.less`). **Font weight** has three tiers — `600` only for headings (page / section / card titles, tooltip titles, large statistic numbers); `500` for the name of an item inside a list or option card; everything else is normal weight: data values in label/value pairs, field labels, table cells, action text. Hierarchy between a value and its label comes from colour (`colorText` vs `colorTextTertiary`) and size, not weight.

**Layering** (enforced by `src/architecture.test.ts`): `pages/<module>` never imports another `pages/<module>`. Anything a second module needs — enum meta, shared styles, hooks, embeddable widgets — lives in `src/features/<domain>/` (e.g. `@/features/incident/meta`, `@/features/monitor/hooks`); domain-agnostic UI lives in `src/components/`. `features` and `components` never import from `pages`; `features/<a>` may import `features/<b>`. When a page-internal file becomes needed elsewhere, move it (and what it depends on) to `features` instead of importing across pages.

**Request**: built-in `request` from `@umijs/max`, configured in `src/requestErrorConfig.ts`. Hand-written services per domain in `src/services/<domain>/` (each with its own `request.ts` wrapper); there is no generated API layer.

**i18n**: 5 locales in `src/locales/` (zh-CN, zh-TW, en-US, ja-JP, ko-KR). `useIntl().formatMessage({ id, defaultMessage })`.

## UI Conventions

Every new page follows the house style of the existing monitor / ticket / workflow / job pages. Copy the frame of the nearest existing page before writing a new one.

**List pages**: `<PageContainer title={false}>` (the page title comes from the breadcrumb) + `<ProTable cardBordered headerTitle={…} search={{ labelWidth: 'auto' }} columnEmptyText={t('common.empty')} scroll={{ x: 'max-content' }} />`. Actions and extra controls sit on the left in `headerTitle` (`CreateButton` from `@/components/TableActions`, several wrapped in `Space`); don't use `toolBarRender`, a text `headerTitle` or a custom `pagination` (the ProTable default is 20 per page). Filters are the standard ProTable search card. Tabbed lists use `PageContainer` `tabList` / `tabActiveKey` / `onTabChange` (or `RouteTabsPage`) with the tab in `?tab=`. Tables nested inside a detail page are antd `Table size="small"`. Toolbar and header buttons are normal size; `size="small"` only inside `Alert` actions and table cells.

**Detail pages**: `PageContainer title={false}` + a back `Button type="link" icon={<LeftOutlined />}` + an outlined `Card` as the header: `Typography.Title level={4}`, tags under it, actions in a right-aligned `Space`, then `Descriptions size="small" column={{ xs: 1, md: 2, xl: 4 }}`. Further sections are outlined Cards with `title` / `extra`; don't use the ProLayout header props (`onBack` / `tags` / `extra`).

**Forms**: `DrawerForm width={720} grid rowProps={{ gutter: 16 }}` with `SectionTitle` groups and `colProps={HALF | FULL}` from `@/constants/layout`; custom editors go in `<Col span={12 | 24}><Form.Item>…` (never `style={{ width: '50%' }}`). `ModalForm` widths: 480 (simple), 520–640 (medium); always `modalProps={{ destroyOnHidden: true }}`. Validation rules come from `useFormRules()`, submit text from `useSubmitter()` (both in `@/utils/i18n`).

**Explanatory text**: field help → the field's `tooltip`; page / tab / card explanations → `HintIcon` (see Critical Rules); inline notes → a `hint` class (`colorTextTertiary`, `fontSizeSM`) or `Typography.Text type="secondary"`. Never inline `var(--ant-color-*)` or `fontSize: 12`.

**Stats and dashboards**: reuse `StatTile` (`@/components/Stats/StatTile`) and `useStatsStyles` (`@/components/Stats/styles`); charts come from `@/components/Charts`.

**Table helpers**: `toTableResult` (`@/utils/table`) adapts a paged response for ProTable `request`; row actions use the links in `@/components/TableActions`.

**K8s resource detail**: the full-page detail (`src/pages/k8s/detail/resource`) and the drawer (`src/pages/k8s/components/ResourceDetail.tsx`) coexist by design — don't report it as duplication or merge them. The k8s module is also exempt from two list-page defaults on purpose: its tables page server-side with `showSizeChanger` + `pageSizeOptions` (10–100), and its detail pages use fixed `Descriptions` columns (2–3) instead of the responsive config — both are the module's own consistent system, not drift; don't "fix" them piecemeal.

## What enforces the rules

Machine-checked (a violation fails lint or a test); everything else is on review, so check it yourself before reporting the work as done.

| Rule | Checked by |
| --- | --- |
| Formatting, lint, types | `pnpm lint` (Biome + `tsc` + `help:check`) |
| antd deprecated / problematic usage | `npx antd lint ./src` |
| Layering between `pages`, `features`, `components` | `src/architecture.test.ts` |
| Routes reference defined access keys; menu routes have titles in every locale | `src/access.test.ts` |
| All locales have the same keys, no empty message | `src/locales/locales.test.ts` |
| Help manifest, loaders, locale titles, links and anchors agree | `src/features/help/help.test.ts` |
| `content/zh-CN/ops/` matches `deploy/docs` | `pnpm help:check` (part of `pnpm lint`) |
| Commit message format | commitlint (husky `commit-msg`) |

Not machine-checked: help docs updated with the change, destructive-action confirmation, hint style, bold / font weight, UI conventions, react-query usage.

Before reporting a change as done: `pnpm lint` and `npx antd lint ./src` pass, the guard tests above still pass, UI changes were looked at in the running app where possible, and the summary says which help docs changed (or why none did) and names anything that was not verified.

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

## Working Guidelines

Behavioral guidelines to reduce common LLM coding mistakes. They apply together with the project rules above.

**Tradeoff:** These guidelines bias toward caution over speed. For trivial tasks, use judgment.

### 1. Think Before Coding

**Don't assume. Don't hide confusion. Surface tradeoffs.**

Before implementing:
- State your assumptions explicitly. If uncertain, ask.
- If multiple interpretations exist, present them - don't pick silently.
- If a simpler approach exists, say so. Push back when warranted.
- If something is unclear, stop. Name what's confusing. Ask.

### 2. Simplicity First

**Minimum code that solves the problem. Nothing speculative.**

- No features beyond what was asked.
- No abstractions for single-use code.
- No "flexibility" or "configurability" that wasn't requested.
- No error handling for impossible scenarios.
- If you write 200 lines and it could be 50, rewrite it.

Ask yourself: "Would a senior engineer say this is overcomplicated?" If yes, simplify.

### 3. Surgical Changes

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

### 4. Goal-Driven Execution

**Define success criteria. Loop until verified.**

Transform tasks into verifiable goals:
- "Add validation" → "Write tests for invalid inputs, then make them pass"
- "Fix the bug" → "Write a test that reproduces it, then make it pass"
- "Refactor X" → "Ensure tests pass before and after"

In this project a throwaway check or a look at the running app counts as the test; keep a test file only where **Tests stay minimal** (Critical Rules) allows.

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