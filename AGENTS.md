# Command Center repo instructions

Start team work at [START HERE FIRST](docs/agent-team/README.md#start-here-first). Use the root guidance and any applicable nested `AGENTS.md` instructions. The earlier [project rules](.agents/AGENTS.md) are retained.

## Architecture

- Build clean, modular code with clear separation of concerns. Before implementing, trace the normal entry point and check where the behavior belongs. Integrate it into the existing design.
- If you recommend a refactor to make a feature fit cleanly, stop before editing. Explain why the current boundaries do not fit, describe the proposed refactor and its scope, and wait for the user’s approval of that refactor.
- Keep request and UI logic in `app/` and `components/`, data access in the relevant `lib/repositories/` module, and shared business rules in the appropriate `lib/` domain. Check both Prisma schemas when changing a shared persistence contract. Local development uses SQLite and production uses Postgres.
- Document every implemented or deployed feature under **Recent Updates** in the root `README.md`, newest first, and in the relevant documentation section.

## Team boundaries

- The coordinator owns intake, the map, task assignments, integration, shared files, and communication with the user. The user approves the map and assignments before repo edits, and separately approves implementation after an audit.
- An assignment lists **OWNS** with exact editable paths, **MUST NOT TOUCH** with protected paths and shared contracts, **DONE MEANS** with observable behavior and exact commands, and **REPORT** with changed paths, tests, failures, and unresolved risks. Workers stop and report if they need a path outside their assignment.
- Default to one worker and one separate verifier. Use two to four workers only for independent tracks and warn before substantially increasing usage. For parallel edits, use separate worktrees where appropriate. Serialize conflicting work and preserve earlier changes and staging. The coordinator owns shared contracts, including changes to package scripts, lockfiles, project instructions, schemas, and cross-module interfaces unless explicitly assigned.
- Protect local sign-in and production auth, backup integrity and restore behavior, deployment configuration, real databases, snapshots, user media, and secrets. Work against fixtures or explicitly isolated local data. Ask before installing dependencies, deleting repo files, pushing, deploying, or spending money. Use existing authorized secret configuration and keep values out of output, patches, and handoffs.
- The verifier is separate from the worker, reads the actual integrated changes, and makes no edits. Use a different model when supported. If the session cannot enforce a required read-only sandbox, use the separate-session handoff in the team guide.

## Local commands

Run from the repo root. Use `npm.cmd` on Windows if PowerShell blocks `npm`.

| Command | Use |
| --- | --- |
| `git status --short --branch` and `git rev-parse HEAD` | Capture the baseline and identify earlier changes. |
| `git diff --check` | Find whitespace errors in the unstaged tracked diff. Review staged changes with `git diff --cached --check` when present, and open new files separately. |
| `npm run typecheck -- --incremental false` | Typecheck without writing the incremental cache. |
| `npm run lint` | Run the project ESLint command when relevant, or agree on a narrower lint command. |
| `npm run test:public-projects` or `npm run test:retention-calculations` | Focused checks for public project behavior or retention calculations. |
| `npm run test:sync-from-drive-backup` and `npm run test:google-drive-backup-retrieval` | Mocked local Drive sync and retrieval checks. |
| `npm run test:schema-parity` | Compare the two Prisma schemas on relevant changes. |
| `npm run dev` or `npm run build` | Start or build the local app when the task calls for it. Follow the root README for environment setup. These commands can write local build artifacts. |

Choose the smallest acceptance suite that proves the task. Treat `db:sync:drive`, database import and migration commands, production verification, cloud workflows, and deployment builds as operational commands. A runbook example alone does not authorize them.

## Definition of done

The agreed behavior works through its normal entry points, unrelated changes are preserved, and the combined diff stays within scope. Record the exact command, exit code, result, and up to 20 relevant redacted output lines for each check. Label anything unrun and distinguish new regressions from baseline failures. The verifier checks the integrated diff and cited source, reruns the agreed checks, and returns **PASS** or **REVISE** with concrete blockers. Allow at most two revision rounds. **PASS** means locally verified. Publishing needs separate authorization.
