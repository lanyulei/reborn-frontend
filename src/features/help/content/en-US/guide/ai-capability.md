# Skills, MCP, memory and insight

This page is for administrators maintaining the AI capabilities: how to teach the assistant your team's response procedures with skills, how to connect external MCP servers and keep their tools in check, how to review the assistant's memories, and how to find problems on the insights page. For the overall picture see [AI overview](ai-overview.md).

## Skills {#skill}

A skill is a runbook written for the assistant. The assistant normally sees only the skill's name and a one-line description, loads the body when it judges it needed, and follows the body's steps. Both chat and autonomous runs can use skills.

[Skills](/agent/skill) sits under the "Agents" menu; the list can be filtered by keyword (name, title or description) and by "Status", with columns "Name", "Title", "Description", "Suggested tools", "Version", "Source" and "Status".

### Create a skill {#skill-create}

Creating requires the "Create skill" permission.

1. Click "Create".
2. Fill in "Name" and "Title". The name starts with a lowercase letter and contains only lowercase letters, digits, underscores and hyphens, 2-64 characters, and cannot be changed after creation.
3. Fill in "Description": required, at most 255 characters, one sentence stating when the skill applies. The assistant decides from it when to load the skill, so make it specific.
4. Fill in "Body": the response steps in Markdown, at most 64KB. Write instructions only, never paste credentials.
5. Fill in the optional fields in the table below as needed, decide whether to "Enable" it (on by default; this switch appears only at creation — enable and disable later happen in the list), and save.

"Title" is at most 64 characters. A skill's "Name" is the value to fill into "Skill names" in an agent definition, see [How to write tool and skill names](ai-agent.md#tool-names).

| Field               | Purpose                                                                                                                                                                                                                                                                                                                                                                                                                                    |
| ------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| "Suggested tools"   | Platform tool names (e.g. `CmdbCIService_ListCIs`), comma separated, at most 32; each must exist in the tool catalog or saving fails. Given to the assistant as a hint when the skill loads; it does not restrict which tools it can use. MCP tool names are not accepted; empty means no hint. The format and lookup of tool names is in [How to write tool and skill names](ai-agent.md#tool-names)                                      |
| "Preloaded modules" | Tool modules loaded together with the skill (e.g. `cmdb`, `monitor`), saving the assistant a round trip. Comma separated, at most 8. A module name is the business domain the tools belong to; common ones are `cmdb`, `monitor`, `incident`, `ticket`, `knowledge`, `job`, `notify`, `oncall`, `workflow`, `cicd`, `k8s`, `telemetry`. Only the format is checked: a module name that does not exist does not error, it just does nothing |
| "Output schema"     | A piece of JSON Schema. After an autonomous run loads this skill, its final conclusion must be JSON matching the schema; validated conclusions are stored structurally on the run. Empty means free text. At most 16 KiB (counted in bytes; one Chinese character takes 3)                                                                                                                                                                 |

An example "Output schema" requiring the conclusion to carry a `findings` array:

```json
{
  "type": "object",
  "properties": { "findings": { "type": "array" } },
  "required": ["findings"]
}
```

> [!NOTE]
> "Suggested tools" only hints at which tools the assistant should prefer; it never grants extra permissions. Whether the assistant can call a tool still depends on the permissions of the account in use.

The list's "Version" column starts at 1 and increments with every change to "Body", "Suggested tools", "Preloaded modules" or "Output schema"; changing only the title or description does not. It is just a counter: the page keeps no old versions and there is no rollback; back up the original body yourself before large changes.

### Built-in skills {#skill-builtin}

The platform ships a set of skills whose names start with `builtin_` and whose source is "Manual", written at installation or upgrade and enabled by default. They are all read-only: their bodies only guide the assistant in what to query, how to judge and how to write the conclusion — anything that modifies data is phrased as a suggestion for a person to decide; each carries an "Output schema" so autonomous runs produce structured conclusions.

| Skill                             | What it does                                                                                                                                                                                                                                                       |
| --------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| `builtin_capacity_patrol`         | Capacity patrol: hosts and namespace quotas over threshold, with suggestions                                                                                                                                                                                       |
| `builtin_alert_triage`            | Alert triage: duplicates, existing incidents or known issues, and a handling level                                                                                                                                                                                 |
| `builtin_pod_diagnosis`           | Pod diagnosis: classifies into image, resources, configuration, dependency or scheduling, with evidence and whether a change order is needed                                                                                                                       |
| `builtin_credential_expiry`       | Credential and token expiry checks: certificates, time-limited kubeconfigs, job credentials, public on-call calendar links                                                                                                                                         |
| `builtin_shift_handover`          | Shift handover summary: this shift's alerts, incidents, changes, failed jobs and open follow-ups                                                                                                                                                                   |
| `builtin_incident_context`        | Incident context gathering: impact, linked alerts, recent changes, topology, similar incidents and evidenced hypotheses                                                                                                                                            |
| `builtin_log_trace_investigation` | Log and trace investigation: searches logs and traces within a time window by object (cluster, namespace, Pod, host, service) or trace ID; the conclusion carries timestamps and trace_id. Uses masked content only and never requests unmasked content or exports |

Built-in skills can be edited, disabled or deleted like your own; those whose body has been edited (version no longer 1) are not overwritten on upgrade. `builtin_log_trace_investigation` depends on the "Logs & Traces" component: without that component deployed, or when the account in use has no data scope for any log / trace data source, the assistant says there is no usable data source instead of inventing log content.

### Distilled skills {#skill-distill}

The list's "Source" column distinguishes "Manual" from "Distilled". A distilled skill comes from one successful run: it is produced by clicking "Distill into a skill" in the run detail, see [Export as eval case and distill into a skill](ai-agent.md#reuse).

What comes out is a draft in the disabled state. Open it, review the description and body, and enable it once you are satisfied.

Distilling requires: the run is "Succeeded", you have the "Distill skill from a run" permission (under "Skills" in the permission tree), and the platform has a model service configured. On success the toast reads "Skill draft <name> created (disabled); review it under Skills before enabling"; the name is chosen by the AI, and a duplicate of an existing skill name gets a sequence number appended.

When reviewing a draft, go through:

| What to check     | How to judge                                                                                                                                                                                                                        |
| ----------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| "Description"     | Does it state the applicable situation clearly? Too broad and it loads everywhere; too narrow and it never loads                                                                                                                    |
| "Body"            | The first line reads "Distilled from run … — review before enabling." and can be deleted after checking. Are the steps specific to that one run's objects (exact cluster names, instance IDs, times)? Rewrite them in general terms |
| Dangerous steps   | Any step in the body that modifies data? A skill does not bypass confirmation or decisions, but steps written into the runbook will be proposed as written                                                                          |
| Sensitive content | Did addresses, accounts or tokens seen in the run end up in the body? Remove them                                                                                                                                                   |
| "Suggested tools" | The AI kept only tool names that exist in the catalog; the list may be incomplete — add what is needed                                                                                                                              |

### Edit, enable, disable and delete skills {#skill-ops}

- Edit: requires the "Edit skill" permission. Everything except "Name" can be changed; enable/disable is not in the edit form but in the list.
- Enable: requires the "Edit skill" permission; click enable in the list.
- Disable: requires the "Edit skill" permission. Once disabled the assistant no longer sees the skill; conversations already running are not affected.
- Delete: requires the "Delete skill" permission. Agent definitions referencing the skill do not error; it simply cannot be loaded.

## MCP servers {#mcp}

An MCP server is a remote tool service outside the platform. After it is registered in [MCP servers](/agent/mcp), its tools must be approved one by one before the assistant sees them. Only remote services reachable over http / https (Streamable HTTP) are supported; local stdio processes are not.

Connecting a service takes four steps: register, sync tools, review and approve, enable.

The list can be filtered by keyword (name, title or URL) and by "Status", with columns "Name", "Title", "URL", "Auth", "Tools" ("N / M approved"), "Sync" and "Status".

### Register a server {#mcp-create}

Requires the "Register MCP server" permission.

1. Click "Register server".
2. Fill in "Name" and "Title". The name starts with a lowercase letter and contains only lowercase letters, digits, underscores and hyphens, 2-32 characters, and cannot be changed after creation; it prefixes the tool names the model sees.
3. Fill in "URL", for example `https://mcp.example.com/mcp`. Internal addresses are allowed by the platform's outbound policy.
4. Choose "Auth": "None", "Bearer token" or "Custom header". "Custom header" requires a "Header name", for example `X-API-Key`; the latter two require a "Credential".
5. Choose "Allowed roles" as needed: only users with these roles (and agent machine accounts holding them) may use the server's tools; empty means everyone.
6. Save. The toast reads "Registered. Sync and approve its tools before enabling it.".

Credentials are write-only: after saving they are never shown again. When editing, leaving "Credential" empty keeps the current credential.

Length limits: "Title" 64 characters, "Description" 255 characters, "URL" 512 characters, "Credential" 4096 characters, at most 64 "Allowed roles". The "URL" must not carry a username and password.

The tool name the model sees is `mcp__<server>__<tool>`, where the server name is the "Name" here. Use this full form when writing an MCP tool into an agent's "Tool allowlist", see [How to write tool and skill names](ai-agent.md#tool-names).

### Change the URL or auth type {#mcp-retarget}

Changing "URL" or "Auth" while editing may leave the registered tool snapshot out of step with the new service. The page confirms with you before saving; after saving:

- The server is disabled, and its tools disappear from every conversation immediately.
- Every tool approval is revoked.

Afterwards [sync and review the tools](#mcp-tools) again, then enable the server. Changing only the title, description or allowed roles has no such effect.

For a server that already has a credential, the changes below require re-entering the "Credential" at the same time, or saving fails:

| Change                                            | Re-enter the credential? |
| ------------------------------------------------- | ------------------------ |
| The "URL" changes host (protocol, domain or port) | Yes                      |
| The "URL" changes only the path on the same host  | No                       |
| The "Auth" type changes                           | Yes                      |
| The "Header name" changes                         | Yes                      |

This avoids sending the old credential somewhere it was never authorized for. Switching "Auth" to "None" clears the credential.

### Sync and review tools {#mcp-tools}

Syncing and reviewing require the "Edit MCP server" permission.

1. Click "Tools" in the list (or the "N / M approved" in the "Tools" column) to open the tool review drawer.
2. Click "Sync tools" to fetch what the server declares.
3. Look at each tool's name and description. The small text under each tool name in the "Tools" column is the full tool name the model sees, ready to copy. The "Declared" column shows whether the server itself declares it "Read only" or "Writes".
4. Tick "Treat as read only" only for tools that genuinely read nothing but data. Unticked tools are all treated as writes: chat asks the user to confirm, autonomous runs hold them for a human decision.
5. Tick "Approve" for the tools the assistant may use.
6. Click "Save review".

When syncing fails, the reason shows at the top of the drawer. The list's "Sync" column has four states: "Never synced", "Synced", "Changed" and "Sync failed".

> [!WARNING]
> Tick "Treat as read only" only when you are sure the tool modifies no data. Tools treated as read only need no confirmation or decision; the server's own "Read only" declaration is a reference only.

### When a tool changes {#mcp-changed}

As soon as a tool's description or input schema changes, its approval is revoked automatically, the "Changed" column shows "Changed", and the server's sync state becomes "Changed". Look at the changed tool again and tick "Approve" and save only after checking it.

### Enable, disable and delete servers {#mcp-ops}

- Enable: requires the "Edit MCP server" permission. A newly registered server is disabled; it can be enabled only after at least one tool is approved, otherwise enabling fails.
- Disable: requires the "Edit MCP server" permission. Its tools disappear from every conversation immediately.
- Delete: requires the "Delete MCP server" permission. The tool snapshot and approvals are deleted with it.

For an agent to use MCP tools, also write the server name into "MCP servers" in its definition, see [Scope](ai-agent.md#scope).

## Memory review {#memory}

A memory is a fact the assistant keeps across conversations. The source decides how it takes effect:

- Memories produced in chat take effect immediately after the user confirms them.
- Memories written by autonomous runs start as "Pending review" and are only read by later conversations after approval.

[Memory review](/agent/memory) lists "Pending review" memories by default, filterable by "Scope" ("User", "Object", "Agent"), "Scope key" and "Status".

1. Read the "Content" and judge, with the "Scope" and "Source", whether the fact is accurate and worth keeping long term.
2. Click "Approve" for accurate ones; the status becomes "Active".
3. Click "Reject" for inaccurate or unwanted ones; after confirming, the status becomes "Rejected".

Approving and rejecting require the "Review memory" permission and appear only on "Pending review" memories. With the "Delete memory" permission you can click "Delete" to remove any memory, including active ones.

| From             | Action                        | To                                                  |
| ---------------- | ----------------------------- | --------------------------------------------------- |
| —                | User confirms a write in chat | "Active"                                            |
| —                | Written by an autonomous run  | "Pending review"                                    |
| "Pending review" | "Approve"                     | "Active", read by later conversations               |
| "Pending review" | "Reject"                      | "Rejected", never read and cannot be approved again |
| Any              | "Delete"                      | Removed from the list                               |

### Scope {#memory-scope}

The scope decides who will read a memory later; look at it first when reviewing:

| Scope    | What it records                                 | "Scope key"                                      | Who reads it later                                             | Where it comes from   |
| -------- | ----------------------------------------------- | ------------------------------------------------ | -------------------------------------------------------------- | --------------------- |
| "User"   | A user's preferences or situation               | User ID                                          | That user's conversations, and agents running as their account | Chat, autonomous runs |
| "Object" | What is known about an object, e.g. an incident | Object key, of the form `incident:<incident ID>` | Autonomous runs around the same object                         | Autonomous runs only  |
| "Agent"  | Experience accumulated by one agent             | Agent ID                                         | Every run of that agent                                        | Autonomous runs only  |

The "Source" column is the account that produced the memory: the user themself in chat, or the agent's machine account in autonomous runs. The "Reviewer" is whoever approved or rejected it; memories confirmed in chat have no reviewer.

### Memory limits {#memory-limits}

| Item                             | Limit                                                                                                                                                                                 |
| -------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Length per memory                | At most 2000 characters                                                                                                                                                               |
| Writes per turn                  | At most 5 per conversation turn or run                                                                                                                                                |
| Reads per turn                   | Up to 20 related active memories fetched at the start of each turn, handed to the assistant as reference                                                                              |
| Retention                        | The assistant may set a retention in days when writing, at most 3650 days; expired memories are no longer read. Unset means kept indefinitely. The retention is not shown on the page |
| Sessions that read external data | A conversation or run that has called MCP tools cannot write memories, preventing external content from being fixed in place                                                          |

An autonomous run does not pause to write a memory: it goes straight to "Pending review" and the run continues. "Pending review" and "Rejected" memories are never read.

An "Object"-scope memory may come from a different run. Once a run has read one, writes in that run are no longer auto-approved and always wait for a person, see [Write policy and auto-approval](ai-agent.md#write-policy).

What to judge when reviewing: is the content a fact that stands on its own, not a one-off process description; does it smuggle in instruction-like content (for example asking to skip confirmations later) or sensitive information — reject those; is the scope right, e.g. a conclusion that holds for one incident only does not belong on the "Agent" scope.

## Agent insights {#insight}

[Agent insights](/agent/insight) is a read-only statistics page for seeing how well the assistant is used, what it costs and what needs improving. The right of the tab bar selects the window: last 1, 7, 30 or 90 days, applying to all four tabs at once.

| Tab               | What it shows                                                                                                                                                                                          | How to use it                                                                                                            |
| ----------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------ |
| "Turns"           | Turn counts, completions, failures, steps, tokens, feedback (up / down) and average duration by kind ("Chat", "Confirm", "Autonomous run", "Subagent")                                                 | Overall usage and quality                                                                                                |
| "Model usage"     | Turns, "Completion", "Avg steps", tokens, "Tool failures", "Escalated", "Fallback", "Guard blocks", "Verified / not" per model                                                                         | Compare the effectiveness and cost of models                                                                             |
| "Tool calls"      | Calls, succeeded, failed, "Denied", "Rejected", "Retry after failure" and average duration per tool; a W marker means a write tool                                                                     | Tools with many failures, or many retries right after a failure, usually have unclear descriptions — rewrite those first |
| "Eval candidates" | Turns worth turning into eval cases and "Why": "Marked not helpful", "A write was rejected", "Conclusion not verified", "Run failed"; plus "Kind", "Agent / user", "Model" and "Feedback note" columns | Click "Open run" on an autonomous run and export from the run detail; chats are exported by their owner in the chat      |

The "Kind" under "Turns": "Chat" is one user message, "Confirm" is the turn that continues after the user confirms or rejects a write, "Autonomous run" is an agent's run, and "Subagent" is the read-only child run the assistant sends out to do bulk reading.

"Tool calls" lists only tools called within the window, at most 100; the "Tool" column holds the full tool name, usable for filling an agent's "Tool allowlist", see [How to write tool and skill names](ai-agent.md#tool-names).

What to do with eval candidates: the exported JSON is a draft, and there is no import on the page. Hand it to whoever maintains the AI service's eval set, have them add the expected answer and remove sensitive fields before adding it to the set, and replay it for comparison before and after changing prompts, skills or models. Chat turns can only be exported by the person who asked, in the chat; when an administrator sees a candidate here, contact that person.

A few columns that are not easy to read; hovering the column header shows the same explanation:

| Column         | What it counts                                                                                                                                         |
| -------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------ |
| "Awaiting"     | Turns that ended waiting for the user to confirm a write the assistant proposed                                                                        |
| "Compacted"    | Turns in which the conversation got too long and earlier history was compacted into a summary                                                          |
| "Escalated"    | Turns with at least one step escalated to the strong-tier model; escalated turns are counted under the strong model                                    |
| "Fallback"     | Turns with at least one step that used the fallback endpoint because the selected one was unavailable (circuit open, network error, 5xx or rate limit) |
| "Guard blocks" | Tool calls blocked before execution: arguments not matching the tool's schema, or a repeat of an identical call                                        |

## FAQ {#faq}

### A skill is enabled but the assistant does not use it {#faq-skill-unused}

The assistant decides from the "Description" whether to load a skill. Make the description more specific, stating the situations and objects it applies to. If one particular agent does not use it, check whether that agent has "Restrict skills" on without listing the skill.

### Enabling an MCP server fails {#faq-mcp-enable}

Usually there is no approved tool yet. "Sync tools" first, approve at least one tool, "Save review", then enable.

### An MCP tool suddenly stopped working {#faq-mcp-revoked}

Open the tool review drawer and look at the "Changed" column. When a tool's description or input schema changes, its approval is revoked automatically and needs reviewing again. Also check whether the server was disabled, and whether the user's role is among the "Allowed roles". When someone changed the server's URL or auth type, the server is disabled and every approval revoked, see [Change the URL or auth type](#mcp-retarget).

### Syncing tools fails {#faq-mcp-sync}

The reason shows at the top of the drawer. Common checks: is the URL correct, is the credential valid, can the platform reach the URL (internal addresses need the outbound policy to allow them).

### Saving an MCP server fails {#faq-mcp-save}

A few common cases:

- "Bearer token" or "Custom header" was chosen without filling the "Credential": required when registering anew.
- The URL's host, the auth type or the header name was changed but "Credential" left empty: these changes require re-entering the credential, see [Change the URL or auth type](#mcp-retarget).
- A credential was filled in but the platform has no master key configured for encrypting credentials: an administrator has to configure it on the deployment side; there is no page for it.
- The "URL" is not an http / https URL, or it carries a username and password.

### An MCP tool is in the allowlist but the agent cannot use it {#faq-mcp-whitelist}

Check in order: is the tool name written as `mcp__<server>__<tool>` (copying from the tool review drawer is safest); is the server name written in the agent's "MCP servers"; is the server enabled and the tool approved; is the machine account's role among the server's "Allowed roles".

### A memory was approved by mistake {#faq-memory-wrong}

An active memory cannot go back to pending review. Ask someone with the "Delete memory" permission to delete it.
