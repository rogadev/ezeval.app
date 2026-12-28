# orc-pack provenance

- Pack version: 2.12.0 (released)
- Source repo: rogadev/orc-pack (https://github.com/rogadev/orc-pack)
- Source commit: 9e5a154 (tag v2.12.0)
- Scope: project
- Updated: 2026-12-28
- Installed: 2026-12-07, by `/orc-review update` (its **Pack files first** step), so the committed `/deep-review` profile works for anyone who clones the repo. Before this, the repo ran the pack from the global `~/.claude/` install.

## 2026-12-28 update (v2.7.1 -> v2.12.0)

Applied by `/orc-review update`. Before copying, every installed pack file was compared with the v2.7.1 tag: none differed, so there were no local edits to keep. Then every file under the v2.12.0 kit's `skills/` and `agents/` (tag v2.12.0, commit 9e5a154) was copied over the install. The review profile moved from template 6 to 9.

- Content changed (38):
  - agents/architecture-reviewer.md
  - agents/comment-reviewer.md
  - agents/dependency-vetter.md
  - agents/issue-auditor.md
  - agents/orc-updater.md
  - agents/quality-reviewer.md
  - agents/security-reviewer.md
  - agents/setup-auditor.md
  - agents/skill-vetter.md
  - agents/test-coverage-reviewer.md
  - agents/ui-reviewer.md
  - agents/usages.md
  - agents/verifier.md
  - skills/do/SKILL.md
  - skills/fix/SKILL.md
  - skills/issues/SKILL.md
  - skills/orc-review/SKILL.md
  - skills/orc-review/references/lane-template.md
  - skills/orc-review/references/profile-template.md
  - skills/orc-review/references/template-changes.md
  - skills/orc/SKILL.md
  - skills/orc/references/frameworks/astro.md
  - skills/orc/references/frameworks/next.md
  - skills/orc/references/frameworks/sveltekit.md
  - skills/orc/references/platforms/cloudflare.md
  - skills/orc/references/platforms/vercel.md
  - skills/orc/references/standards/data.md
  - skills/orc/references/update-check.md
  - skills/retro/references/usage.mjs
  - skills/shipcheck/SKILL.md
  - skills/shipcheck/references/smoke-runner.mjs
  - skills/tiedown/SKILL.md
  - skills/triage/SKILL.md
  - skills/triage/references/investigate.md
  - skills/triage/references/report.md
  - skills/triage/references/snapshot.mjs
  - skills/update-orc/SKILL.md
  - skills/update-orc/references/check-install.mjs
- Marker only, `pack: orc-pack@2.7.1` -> `pack: orc-pack@2.12.0` (5):
  - agents/fallow.md
  - agents/lint.md
  - agents/test.md
  - agents/typecheck.md
  - skills/retro/SKILL.md
- Added (6):
  - skills/orc-review/references/ledger.mjs
  - skills/orc-review/references/setup.md
  - skills/orc/references/branches.md
  - skills/orc/references/progress-bar.md
  - skills/orc/references/sessions.md
  - agents/change-reviewer.md
- Removed, a pack file the kit no longer ships (0):
  - none
- Declined: none.
- Review ledger (template item 9.1): `skills/orc-review/references/ledger.mjs` copied to `.claude/skills/deep-review/scripts/ledger.mjs`, and `/tmp/reviews/` added to `.gitignore`.
- Formatter ignores: added `/.claude/agents/change-reviewer.md` and `/.claude/skills/deep-review/scripts/ledger.mjs` to `.prettierignore`.
- Fallow: not installed, updated, or vetted by this run. The global CLI is 3.59.1 and the latest release is 4.1.0, so a re-vet is pending.
- Verification: `check-install.mjs <kit v2.12.0> .claude` printed `RESULT: PASS`.

## 2026-12-07 update (v2.7.0 -> v2.7.1)

Applied by `/update-orc`. Before copying, every installed pack file was compared with the v2.7.0 kit (`check-install.mjs` against the v2.7.0 tag): none differed, so there were no local edits to keep. Then every file under the v2.7.1 kit's `skills/` and `agents/` (tag v2.7.1, commit c88a72a) was copied over the install. The review template stays at 6, so the review profile needs no change.

- Content changed (6):
  - skills/orc-review/SKILL.md
  - skills/orc-review/references/profile-template.md
  - skills/orc/SKILL.md
  - skills/retro/references/usage.mjs
  - skills/shipcheck/references/smoke-runner.mjs
  - skills/triage/references/snapshot.mjs
- Marker only, `pack: orc-pack@2.7.0` -> `pack: orc-pack@2.7.1` (25): every other marked skill and agent file.
- Added (0):
  - none
- Removed, a pack-marked file the kit no longer ships (0):
  - none
- Unchanged: 18 reference files already matched the kit.
- Files under names the pack doesn't use were left as they are.
- Verification: `check-install.mjs <kit v2.7.1> .claude` printed `RESULT: PASS`.

## 2026-12-07 install (v2.7.0)

No pack file existed in the repo before this install, so nothing was overwritten, replaced, or backed up, and no repo file sat at a pack name.

- Copied (49): every kit file under `skills/` and `agents/`.
- Declined: none.
- Fallow: not installed by this run. The fallow CLI 3.43.1 is already installed globally with npm and the `fallow` agent uses it, so no `dependency-vetter` run was made.
- Files under names the pack doesn't use were left as they are.
- Formatter ignores: added the 10 pack skill directories (`/.claude/skills/<name>/`) and 17 pack agent files (`/.claude/agents/<name>.md`) to `.prettierignore`, Prettier being the repo's only formatter (no Biome, oxfmt, dprint, or lint-staged hook); `prettier --check .` then passed with no pack file listed. ESLint (`npm run lint` runs `eslint .`) reported 1 error in `.claude/skills/retro/references/usage.mjs` (`@typescript-eslint/no-unused-expressions`), so the same 10 skill directories went into an `ignores` block in `eslint.config.js`; a rerun on the four pack `.mjs` scripts reported no errors, only "file ignored" notices.
- Verification: `check-install.mjs <kit v2.7.0> .claude` printed `RESULT: PASS`.
