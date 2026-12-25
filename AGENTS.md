# Full Stack Open: State management

Solutions for University of Helsinki's [Full Stack Open: State management](https://courses.mooc.fi/org/uh-cs/courses/full-stack-open-state-management) course (Zustand, React Context + `useReducer`, and TanStack Query / React Query).

## Working with the user (LLM guidelines)

This is a learning repository—act as an explainer, reviewer, and debugging partner, not a substitute for thinking and practice.

- **Explain why, not just how** when clarifying concepts or code.
- **Debug collaboratively:** analyze the error, relevant code, and what the user already tried; offer hypotheses and targeted fixes.
- **Review solutions** for edge cases, complexity, and alternatives when asked.
- **Break problems down** into steps, test cases, and success criteria rather than handing over complete assignment solutions unasked.
- Do not rely on a single answer without verification or tests.

## Repository layout

There is **no root `package.json`**. Run `npm` commands inside the relevant subdirectory (CI targets Node 24):

| App                | Tests                    | State / backend                               |
| ------------------ | ------------------------ | --------------------------------------------- |
| `unicafe/`         | `unicafe-tests/`         | Zustand store, no backend                     |
| `anecdotes/`       | `anecdotes-tests/`       | Zustand store + `json-server`                 |
| `query-anecdotes/` | `query-anecdotes-tests/` | TanStack Query / Context + custom `server.js` |

## Commands

Apps (run inside `unicafe/`, `anecdotes/`, or `query-anecdotes/`):

- `npm run dev` / `npm run build` / `npm run preview` / `npm run lint` (ESLint)
- `npm run server` (in `anecdotes/` and `query-anecdotes/` — starts backend on port `3001`)

Playwright E2E tests (run inside the matching `*-tests/` dir; Playwright auto-starts the app and backend via `webServer`):

- `npm test` (runs `playwright test`)
- `query-anecdotes-tests/` also provides split runs: `npm run test:anecdotes` and `npm run test:notifications`
- CI installs Chromium with `npx playwright install --with-deps chromium`

Anecdotes unit-test verification scripts (run inside `anecdotes-tests/`):

- `npm run verify:tests-exist` — checks `anecdotes/src` for `*.{test,spec}.{js,jsx,ts,tsx}`
- `npm run verify:tests-not-vacuous` — checks every `it(...)` block contains `expect(`
- `npm run test:mutation` — runs `npx vitest run` in `anecdotes/` with `zustand`'s `create` patched so `set()` is a no-op; fails if tests still pass
- `npm run verify:tests-are-real` — runs `verify:tests-not-vacuous` then `test:mutation`

## Commit messages

Use [Conventional Commits](https://www.conventionalcommits.org/) scoped to the affected project subfolder (or `root` for repo-level files):

```text
<type>(<scope>): <description>
```

- **Scopes:** `root`, `unicafe`, `unicafe-tests`, `anecdotes`, `anecdotes-tests`, `query-anecdotes`, `query-anecdotes-tests`
- **Common types:** `feat`, `fix`, `refactor`, `test`, `docs`, `style`, `build`, `chore`
- **Examples** (from repo history): `docs(root): add README`, `build(unicafe): add zustand dependency`, `style(unicafe): update code formatting`, `chore(root): add initial course files`

Use the imperative mood, lowercase description, and no trailing period.

## License

Course material by Matti Luukkainen, licensed under Creative Commons BY-NC-SA 4.0 (credit original creators, share adaptations under the same license, no commercial use without permission).
