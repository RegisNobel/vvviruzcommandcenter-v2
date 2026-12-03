# Implementation runbook

Fill in the scope, requirements, and known checks before pasting the entire block. Use real commands from this checkout. If the scope is still uncertain, use the audit runbook first.

```text
Implement [APPROVED SCOPE] in Command Center. The observable requirements are [ACCEPTANCE REQUIREMENTS]. Protected behavior is [INVARIANTS]. Proposed acceptance commands are [EXACT COMMANDS OR ASK ME TO APPROVE YOUR PROPOSAL]. I communicate only with you, the coordinator.

Start with intake. State BUILD or CHAT and available team capabilities. Read root and relevant nested AGENTS.md. Capture the checkout path, branch, HEAD, staged/unstaged/untracked changes, and commands. Read the affected code and docs before proposing changes. Ask only about material gaps, in one message of at most five questions with recommended answers. Present a repo map of at most ten lines, three highest-risk files with real path:line evidence, and the assignment plan. Wait for approval of the map, assignments, and implementation scope before editing. If a clean implementation needs an unapproved refactor, explain its scope and wait before making changes.

Record a clean baseline or document the existing failures with exact evidence. Protect unrelated edits and staging. Default to one command_center_worker and one separate command_center_verifier. Use two to four workers only for independent tracks. Warn before a substantially larger run, especially four workers plus verification. For each worker specify:
- OWNS: [EXACT EDITABLE PATHS].
- MUST NOT TOUCH: [PROTECTED PATHS, BASELINE CHANGES, AND SHARED CONTRACTS].
- DONE MEANS: [OBSERVABLE OUTCOMES AND EXACT COMMANDS].
- REPORT: changed paths, exact commands, exit codes, results, relevant redacted output, failures, unrun checks, and unresolved risks.

Use distinct worktrees where supported and useful. Otherwise serialize conflicting edits. Keep shared files and integration with you. Inspect and integrate only the approved worker changes, including new files. Check the actual combined diff against the baseline and the ownership limits.

Send the approved requirements, integrated checkout and base SHA, actual tracked diff and new file paths, ownership boundaries, and acceptance checks to a separate read-only command_center_verifier. Use a different supported model where possible. The verifier opens the material files, judges behavior and likely regressions, checks ownership, reruns the agreed tests and typecheck where applicable, and returns PASS or REVISE with concrete blockers. It makes no edits. Use docs/agent-team/README.md for separate-session handoffs if necessary. If no verifier is available, label the work as awaiting independent review and provide the review packet.

Allow at most two revision rounds. After either round, integrate changes before re-verification. If blockers remain after round two, report the problems, evidence, and recommended next move. A PASS means locally verified. Report exact check commands, exit codes, results, up to 20 relevant redacted output lines per command, and checks not run. Ask before installing dependencies, deleting repo files, pushing, deploying, or spending money. Keep secrets out of all output.
```
