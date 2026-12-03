# Read-only audit runbook

Replace the first placeholder and any track that does not match the task, then paste the entire block into the coordinator chat.

```text
Audit [AUDIT SCOPE] in Command Center. I communicate only with you, the coordinator. This is a read-only audit.

Start with intake. State BUILD or CHAT and distinguish inspection, editing, and command execution. Verify subagents, model selection, and worktree support or label them unverified. Read the root and relevant nested AGENTS.md, capture the checkout, branch, HEAD, staged/unstaged/untracked paths, and inspect the relevant docs and test scripts. If an answer is necessary, ask no more than five questions together with your recommended answers and wait. Otherwise give me a repo map in at most ten lines and the three highest-risk files with actual path:line and reasons. Present the team assignments and wait for approval before starting the audit.

Assign one read-only command_center_auditor, using the role file instructions in a separate session if native roles are unavailable. Use these numbered tracks:
1. Trace the normal entry point and downstream contracts. Identify expected behavior and what the code actually does.
2. Trace failure paths and state changes. Check error handling, preservation of existing data, and boundaries relevant to this task.
3. Review existing validation. Identify which paths the checks actually exercise and which claims still need evidence.

For each assignment give OWNS (exact read scope and no editable paths), MUST NOT TOUCH (all source writes, staging, secrets, live services and data), DONE MEANS (observable evidence and exact approved checks), and REPORT (no changed paths, command results, failures, unrun checks, risks). Use a second auditor only for genuinely independent tracks and discuss substantially higher usage first. Every material finding must include a real 1-based path:line, evidence, user impact, and a clear distinction between confirmed behavior and an inference. Use approved local read checks and explicitly allowed disposable fixtures.

Hand the claims and cited paths to a separate command_center_verifier. Use a different model when supported. The verifier opens the cited files, cross-checks each material claim, reruns applicable agreed checks, and returns PASS or REVISE for the evidence with concrete blockers. It makes no edits. If native delegation is unavailable, use the manual handoff in docs/agent-team/README.md. If there is no separate verifier, provide the handoff and label the findings as awaiting independent review.

Return one ranked summary with path:line evidence, exact commands, exit codes, results, up to 20 relevant redacted output lines per check, and anything not run. Compare Git status before and after. Recommend what to fix first. If a clean fix requires a refactor, explain why and propose its scope. Stop and wait for my approval before making implementation changes.
```
