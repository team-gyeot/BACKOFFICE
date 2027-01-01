# GYEOT Backoffice Agent Instructions

## Getting started

- Read `README.md`, the relevant issue and PR templates, and existing code before working. For screen work, review the corresponding Figma design and development notes.
- Before Git work, inspect the current branch, working tree, and existing issues. Preserve unrelated user changes.
- Use the pnpm version specified in `package.json` as the project package manager.

## Project structure

- Follow the feature-oriented structure. Use `pages` to compose screens, add domain-specific functionality under `features` when needed, place shared UI under `components`, and keep common API handling under `api`.
- Do not make shared components depend on a specific feature. Minimize direct imports between features and unnecessary `index.ts` files; avoid circular dependencies.
- Use TanStack Query for server state and Zustand for client state shared across screens.

## Screens and styles

- Read `.cursor/rules/shared-components.mdc` and `.cursor/rules/page-layout.mdc` before screen work. Compare the Figma design with `src/components/ui` and reuse `Button`, `TextField`, `Checkbox`, and `ErrorState` where applicable. Do not duplicate their behavior.
- Do not restyle colors, heights, or border radii already defined by shared components. Combine existing variants or use `className` for adjustments such as width when needed.
- Keep compositions used by only one screen under `pages`. Add a shared component to `src/components/ui` only when it is reused across screens.
- Keep `/login` outside `AdminLayout`. For admin screens, use the existing 216px `SideNav` and the layout's `23px 28px 24px` content padding. Avoid adding horizontal page padding. Check that the title and cards on `/assignments` align at the same viewport width.
- When changing shared controls, verify keyboard access, accessible names, and error descriptions in the affected screens. Check the login layout at 1280×760 and around the 900px breakpoint.
- Follow `docs/vanilla-extract.md` and existing code for styles. Use `*.css.ts` files and use only the `colors` and `vars` tokens for colors and spacing. Import style files as `./Foo.css.ts`.
- Do not copy design components from other products.

## Git and collaboration

- Follow the collaboration rules in `README.md` and the issue and PR templates in `.github/`. For new work, check for an existing issue, create one if needed, and create a working branch from an up-to-date `develop`.
- Use the `{type}/#{issue-number}` branch naming format. Do not push directly to `develop` or force-push.
- Use a commit title such as `[Feat] #12 작업 내용`, or `[Feat] 작업 내용` when there is no issue. Check `commitlint.config.mjs` and the README for allowed types and title length.
- Do not add Cursor attribution or Cursor-related trailers, such as `Co-authored-by` or `Made-with: Cursor`, to commits, PRs, or code comments. Do not assume this prohibits crediting human contributors; follow the team policy for human attribution.
- Use the PR template and describe the changes and verification results.
- Before opening a PR, incorporate changes from `develop` as described in the README. After opening it, use zero or one reviewer according to the team's agreed practice. Before merging, resolve any assigned reviewer's feedback and follow the team's merge rules.

## Verification and secrets

- For L-01, use `/login?preview=1` on the Vite development server to check navigation to `/assignments` with sample input. Verify that a refresh returns to `/login` and that ordinary submissions and production builds stay on the login screen. The preview uses in-memory state and requires no account or API.
- Run checks relevant to the change and report the results. Before pushing, run `pnpm build`, `pnpm test`, and `pnpm lint`, and attach the verification evidence requested by the README to the PR. If a check cannot be run, record the reason and what remains unverified.
- Husky checks staged files and commit messages; it does not replace a full build, test run, or repository-wide lint.
- Do not commit `.env`, `.env.local`, `.env.*.local`, API keys, tokens, or credentials.
- If Figma behavior, an API contract, or a team decision is unclear, inspect the available materials and identify what remains undecided. Do not present mock data as an actual API integration.
