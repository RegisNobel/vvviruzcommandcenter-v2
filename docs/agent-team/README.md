# Command Center agent team

## START HERE FIRST

Open a fresh Codex chat at the **Command Center Git root**. Open the [read-only audit runbook](read-only-audit.md), replace the `[AUDIT SCOPE]` line with the behavior you want checked, and paste the entire prompt into the chat. For an already approved implementation, use the [implementation runbook](implementation.md) instead. The first response should tell you the mode and capabilities, then ask only about unresolved intake gaps or present the repo map and assignments for approval.

## Native Codex

Use the parent chat as the coordinator. In the prompt, ask it to spawn the named roles in [.codex/agents](../../.codex/agents) when they are available. The coordinator assigns exact file ownership, receives the results, integrates changes, and presents one recommendation. Start with one auditor or implementation worker, then one independent verifier.

| Role | File | Model |
| --- | --- | --- |
| Auditor | [command_center_auditor](../../.codex/agents/command_center_auditor.toml) | `gpt-6.2-sol` |
| Worker | [command_center_worker](../../.codex/agents/command_center_worker.toml) | `gpt-6.2-sol` |
| Verifier | [command_center_verifier](../../.codex/agents/command_center_verifier.toml) | `gpt-6.1-sol` |

These project files use the supported custom-agent fields `name`, `description`, `developer_instructions`, `model`, and `model_reasoning_effort`. Both model IDs and medium reasoning appear in the installed CLI catalog. Model availability and tool access can differ across clients. If the parent can spawn agents but cannot select a configured role by name, give the spawned agent that role file's instructions and select the model through the runtime if supported. If only one model is available, use a separate verifier on that model and disclose it.

The role files inherit the parent’s tools and permissions. Read-only instructions set the verifier’s assignment. To enforce read-only at the sandbox level, start a separate session in read-only mode as shown below. If an agreed check needs disposable writes and is blocked, report the exact command and reason. The coordinator can run it separately against the same integrated diff and give the verifier the output. Label who ran it.

For independent parallel worker tracks, assign distinct worktrees where the client supports them and they help. Record the actual checkout and base SHA for each worker. Check which local changes the worktree contains instead of assuming it copied the current workspace. Keep secrets and real data out of worktree handoffs. If isolation is unavailable, serialize edits that could conflict.

[Codex subagents and custom-role schema](https://learn.chatgpt.com/docs/agent-configuration/subagents#custom-agents) · [Codex worktrees](https://learn.chatgpt.com/docs/environments/git-worktrees)

## Portable manual fallback

Use separate sessions when the parent cannot delegate, or when sandbox-level read-only verification is required. The coordinator still owns the plan and the only consolidated response. If the client cannot relay between sessions, copy the handoff text between them.

1. **Coordinator to auditor or worker.** Send the checkout path, base SHA, relevant staged/unstaged/untracked baseline, approved task, exact ownership, out-of-scope contracts, and commands. Use the matching role file’s instructions even if the client cannot load TOML. An audit stays read-only. An implementation worker opens the assigned checkout or worktree with workspace write access.
2. **Auditor or worker to coordinator.** Request one report with path:line findings or changed paths, exact commands and exit codes, redacted output, and unresolved risks. For a separate worktree, include its path and base SHA, plus local commit IDs if authorized or the actual tracked diff and a list of new files. Inspect earlier changes before integrating only the approved work.
3. **Coordinator to verifier.** Send the approved requirements, the exact checkout and base SHA, scope and earlier changes, the integrated change paths, and the acceptance commands. For an audit, send the claims and citations. For implementation, open the actual integrated tracked diff and new files in a separate session. The verifier needs the real code and changes in addition to the report.
4. **Verifier to coordinator.** Return PASS or REVISE, path:line evidence, exact check outputs, and anything unrun. If there is no separate session or verifier, label the result as awaiting independent review and provide the same handoff packet. The coordinator handles at most two revision rounds and delivers the final recommendation.

From the integration checkout on Windows PowerShell, a CLI verifier session can be started with:

```powershell
codex -C (Get-Location).Path -s read-only -a never -m gpt-6.1-sol
```

In clients with a session permission control, choose the read-only permission before sending the handoff. Use the same model in a fresh session if model selection is unavailable. Do not route the verifier into a workspace where it cannot open the combined changes.

### Handoff template

```text
PHASE: audit findings | integrated implementation
CHECKOUT AND BASE SHA:
APPROVED REQUIREMENTS:
BASELINE AND UNRELATED PATHS:
OWNERSHIP LIMITS:
MATERIAL CLAIMS AND PATH:LINE REFERENCES (audit):
INTEGRATED TRACKED DIFF COMMAND AND NEW FILES (implementation):
EXACT CHECKS AND FIXTURE LIMITS:
KNOWN FAILURES / NOT RUN:
RETURN: PASS or REVISE, evidence, command/exit/result/redacted output, and remaining risks.
```
