# Agents and runs

An agent is a configuration for autonomous runs: under a machine account's identity, following the instructions you write, it runs on its own when a schedule, incident, alert, ticket or other condition is met, and leaves its conclusions in the run history. This page is for whoever configures and watches agents: how to create an agent, configure triggers and start runs, and how to read run results and decide held writes. For the overall picture see [AI overview](ai-overview.md).

## The agent list {#list}

[Agent definitions](/agent/definition) sits under the "Agents" menu; filter by keyword (name or title) and by "Status".

| Column            | Meaning                                             |
| ----------------- | --------------------------------------------------- |
| "Name"            | Unique identifier, cannot be changed after creation |
| "Title"           | The human-facing name                               |
| "Machine account" | The identity the agent runs as                      |
| "Write policy"    | "Hold writes for a human" or "Read only"            |
| "Scope"           | Tags summarizing the scope, see [Scope](#scope)     |
| "Status"          | Enabled or disabled                                 |

Each row's actions appear by permission:

| Action           | Permission required                | See                                |
| ---------------- | ---------------------------------- | ---------------------------------- |
| "Triggers"       | Viewing needs only page access     | [Configure triggers](#trigger)     |
| "Start run"      | "Start run", and the agent enabled | [Start a run manually](#start)     |
| "Edit"           | "Edit agent"                       | [Edit an agent](#edit)             |
| Enable / disable | "Edit agent"                       | [Enable, disable and delete](#ops) |
| "Delete"         | "Delete agent"                     | [Enable, disable and delete](#ops) |

## Create an agent {#create}

Creating requires the "Create agent" permission.

Before starting, prepare a machine account: a dedicated enabled non-administrator user in [Users](/system/user), granted only the minimal roles the task needs. What the agent can do is capped by that account's permissions. The rules are in [Machine account rules](#account).

1. Click "Create".
2. Fill in "Name" and "Title". The name starts with a lowercase letter and contains only lowercase letters, digits, underscores and hyphens, 2-64 characters, and cannot be changed after creation. "Description" is optional.
3. Choose the "Machine account"; search by username or name. The candidates list only enabled non-administrator users. Only a super administrator can bind an agent to someone else's account; everyone else sees only their own account in the list, and the agent will run with their own permissions.
4. Fill in "Instructions": the agent's role and boundaries, up to 16KB.
5. Narrow the scope as needed, see [Scope](#scope).
6. Choose the "Write policy" and configure auto-approval as needed, see [Write policy and auto-approval](#write-policy).
7. Adjust run limits, notifications and follow-ups as needed, see [Run limits](#limits) and [Notifications, follow-ups and posting conclusions back](#notify).
8. Save. The toast says "Created in the disabled state. Review the configuration and enable it, then configure triggers or start a run manually." A new agent is disabled; it must be enabled before runs can start, see [Enable, disable and delete](#ops).

### Edit an agent {#edit}

Requires the "Edit agent" permission. Click "Edit" in the list; everything except "Name" can be changed. The "Machine account" cannot be switched while the agent is enabled — see the rules below.

### Machine account rules {#account}

The "Machine account" is the identity the agent runs as; it is checked both when saving and when enabling:

| Rule                                                       | When it does not hold                                                                                                   |
| ---------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------- |
| The account must exist and be enabled                      | Saving fails; an account disabled later leaves the agent unable to re-enable after being disabled                       |
| The account must not be a super administrator              | Saving fails. A super administrator holds every permission, contrary to the permissions-can-only-narrow rule            |
| Only a super administrator may bind someone else's account | Everyone else sees only themselves among the candidates; choosing another account fails to save                         |
| Disable the agent before switching machine accounts        | Changing "Machine account" while enabled fails to save. Click "Disable" in the list first, then "Enable" after changing |

Things to note:

- When someone who is not a super administrator creates an agent, it runs with their own permissions; if their roles change, the agent's permissions change with them. To use a dedicated machine account, have a super administrator bind it.
- Editing an agent someone else created without touching "Machine account" is not subject to the bind-only-your-own restriction.
- The machine account's roles must include the API permissions the task uses, or the agent cannot call the matching tools. Granting permissions is in [Grant permissions to a role](system-role.md#grant).

### Scope {#scope}

These three can only narrow the machine account's permissions; they never widen them. Separate multiple names with commas; how to write the names is in [How to write tool and skill names](#tool-names).

| Field             | What to fill in                                       | When empty or off               | Limit | Validation on save                                                                       |
| ----------------- | ----------------------------------------------------- | ------------------------------- | ----- | ---------------------------------------------------------------------------------------- |
| "Tool allowlist"  | Platform or MCP tool names                            | Every tool the account may use  | 256   | Platform tool names must exist — a typo fails to save; MCP names are format-checked only |
| "Restrict skills" | When on, list the loadable skills under "Skill names" | Any enabled skill can be loaded | 64    | Format-checked only; unknown names do not error but cannot be loaded at run time         |
| "MCP servers"     | Names of MCP servers allowed                          | No MCP                          | 32    | Must be a registered server name, otherwise saving fails                                 |

The "Scope" column of the list summarizes these settings with tags, for example "Tools 3", "All skills", "MCP 0"; with auto-approval registered there is also "Auto-approved N".

Once "Tool allowlist" has content, the agent sees no tool outside the list, MCP tools included: to use an MCP server's tools, write the server name into "MCP servers" and the specific MCP tool names into the allowlist (or leave the allowlist empty).

### How to write tool and skill names {#tool-names}

There is no tool catalog page; names have to be assembled by rule or copied from the places below.

A platform tool name has the form `<service>_<method>`, case sensitive, mapping one-to-one to the interfaces behind "API permissions" in [Roles](/system/role). A few examples:

| Tool name                        | What it does                          | Read / write |
| -------------------------------- | ------------------------------------- | ------------ |
| `CmdbCIService_ListCIs`          | Query the resource list               | Read         |
| `MonitorAlertService_ListAlerts` | Query alerts                          | Read         |
| `KnowledgeService_Search`        | Search the knowledge base             | Read         |
| `MonitorAlertService_AckAlert`   | Acknowledge an alert                  | Write        |
| `IncidentService_AddComment`     | Add a timeline comment to an incident | Write        |
| `TicketService_CreateTicket`     | Submit a ticket                       | Write        |

An MCP tool name has the form `mcp__<server>__<tool>` (double underscores on both sides): the server name is the "Name" filled in when registering the MCP server, and the tool name is what the server declares, with characters other than letters, digits, underscores and hyphens replaced by underscores. No need to assemble it yourself: in the tool review drawer of [MCP servers](/agent/mcp), the small line under each tool name in the "Tools" column is the full form, ready to copy. For example, tool `search_pages` of server `wiki` is written:

```text
mcp__wiki__search_pages
```

A skill name is the value of the "Name" column of the [Skills](/agent/skill) list (not "Title"); an MCP server name is the value of the "Name" column of the [MCP servers](/agent/mcp) list.

Ways to find the real names:

- The "Tool calls" tab of [Agent insights](/agent/insight): the "Tool" column holds the full tool names (MCP tools included); those with a W marker are write tools. Only tools called within the window are listed.
- Leave "Tool allowlist" empty, walk the task through once in chat or with a manual run, then copy the tool names used into the allowlist from the insights page.
- The name in parentheses after each option of the "Auto-approved writes" dropdown is the tool name.
- In an exported eval-case JSON, `expectTools` holds the tool names used in that turn.

An example allowlist that permits only querying alerts and resources, searching the knowledge base and acknowledging alerts:

```text
MonitorAlertService_ListAlerts, CmdbCIService_ListCIs, KnowledgeService_Search, MonitorAlertService_AckAlert
```

> [!NOTE]
> Not every interface is open as a tool: interfaces that return secrets and upload/download interfaces are not in the catalog. The Kubernetes platform opens queries, diagnosis and most change operations; cluster registration, terminals, Secret plaintext and the like are not open, see [Working on the Kubernetes platform](ai-assistant.md#k8s). A platform tool name in the allowlist that is not in the catalog fails to save; remove it as the message suggests.

### Write policy and auto-approval {#write-policy}

"Write policy" has two options:

- "Hold writes for a human" (default): the run pauses at a write tool and continues after someone approves.
- "Read only": all write tools are hidden entirely.

With "Hold writes for a human" selected, "Auto-approved writes" lets you pick operations that run without waiting for a decision, executing directly and leaving an audit trail:

- Only the low-risk additive operations named by the platform are eligible, for example acknowledging or commenting on alerts, incident comments and response proposals, creating tickets and comments. Close, approve, delete and batch operations are never eligible.
- Each selected tool must also be listed in "Tool allowlist". An empty allowlist cannot carry auto-approval — saving fails: the approved scope must be explicitly drawn.
- At most 10 writes are auto-approved per run; the rest wait for a person as usual.

Selecting none means every write waits for a decision. Job execution always goes through approval and is unaffected by these settings.

Registered auto-approval does not apply to every run. In the runs below, writes still always wait for a person:

| Case                                                   | Explanation                                                                                                                                                                                                                            |
| ------------------------------------------------------ | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Produced by an "Incident", "Alert" or "Ticket" trigger | The task carries content written by others, such as the event title, so nothing is approved from the start                                                                                                                             |
| A "Task" typed manually at start                       | Not approved when the starter is neither the machine account itself nor a super administrator; starting with the manual trigger's prompt is unaffected                                                                                 |
| Read long text others can write during the run         | After reading ticket details or comments, workflow instance details, incident details / timeline / updates / postmortems, knowledge document bodies or search results, or "Object"-scope memories, later writes are no longer approved |
| Read external MCP data during the run                  | Later writes are no longer approved, and no memories can be written and no follow-ups registered                                                                                                                                       |
| Chained or following on from one of the runs above     | When the upstream agent's run or the followed-up run matches a case above, the downstream and follow-up runs are likewise not approved                                                                                                 |

So auto-approval mainly serves scheduled patrols: the task is written by you, and the run only reads data like alerts and resources.

The operations that can be registered today are below; the dropdown shows only those present in the tool catalog, at most 32 selections:

| Scope     | Tool names                                                                                                                                                                                                                                                                                                                                  |
| --------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Alerts    | `MonitorAlertService_AckAlert` (acknowledge), `MonitorAlertService_TransferAlert` (transfer), `MonitorAlertService_CommentAlert` (comment), `MonitorAlertService_CreateAlertTicket` (create ticket)                                                                                                                                         |
| Incidents | `IncidentService_AddComment` (timeline comment), `IncidentService_AttachAlerts` (link alerts), `IncidentService_MarkChange` (mark suspect change), `IncidentService_CreateIncidentTicket` (create ticket), `IncidentProposalService_CreateProposal` (response proposal; the proposal itself still needs a person to approve before it runs) |
| Tickets   | `TicketService_CreateTicket` (create), `TicketService_AddTicketComment` (comment)                                                                                                                                                                                                                                                           |
| Knowledge | `KnowledgeService_CreateDocument` (create document), `KnowledgeService_AddLink` (link objects)                                                                                                                                                                                                                                              |
| Notify    | `NotifyDeadLetterService_ReplayDeadLetter` (replay dead letter)                                                                                                                                                                                                                                                                             |

A configuration example: a scheduled-patrol agent that acknowledges alerts and leaves comments on its own, while other writes wait for a decision:

```text
Tool allowlist: MonitorAlertService_ListAlerts, MonitorAlertService_AckAlert, MonitorAlertService_CommentAlert
Auto-approved writes: MonitorAlertService_AckAlert, MonitorAlertService_CommentAlert
```

### Run limits {#limits}

| Field                | Meaning                                                                                                                             | Range     | When empty    |
| -------------------- | ----------------------------------------------------------------------------------------------------------------------------------- | --------- | ------------- |
| "Max steps"          | How many steps a run may take                                                                                                       | 1-100     | 20            |
| "Timeout (s)"        | The longest a run may last                                                                                                          | 30-3600   | 600           |
| "Daily token budget" | 0 means unlimited; once exceeded, runs for the rest of the day fail outright                                                        | From 0    | 0 (unlimited) |
| "Strong-model steps" | How many steps of a run may use the strong-tier model (runs escalate when they struggle). 0 = platform default, -1 = never escalate | -1 to 100 | 0             |

Length limits of the other fields: "Title" 64 characters, "Description" 255 characters, "Instructions" 16KB.

### Notifications, follow-ups and posting conclusions back {#notify}

- "Notify" and "Notify when": these people are notified when a run reaches a ticked state, at most 20. The states are "A write is waiting for a decision", "The run failed" and "The run succeeded"; the first two are checked by default. Whoever started a manual run is notified as well; with nobody selected, delivery is left to the subscriptions resolved from notification rules. Notifications go out through the platform's notification module, on whichever channels the notification rules configure, see [Notifications overview](notify-overview.md); with no recipients and no matching rule, nobody is notified. Links in a notification open the matching run detail.
- "Max follow-ups": lets the agent schedule a "look again later" before a run ends; when due, it runs again with the previous conclusion as input. This is how many times one matter may be followed up: 0 means not allowed, at most 10; the last follow-up must give a final conclusion. Each follow-up is 10 minutes to 7 days away, and a whole chain lives at most 14 days.
- "Post conclusion back": after a successful run, write the conclusion onto the object it is about. Incidents are supported today: a platform note on the incident timeline with the verification result and a link to the run.

## Configure triggers {#trigger}

Triggers decide when an agent runs and what each run's task is. Click "Triggers" in the list to open the drawer; anyone who can enter the page may view. Creating a trigger requires the "Create agent" permission (only that one, not "Edit agent"); editing or deleting an existing trigger requires "Edit agent".

Triggers can be configured while the agent is disabled, but they produce no runs until the agent is enabled.

1. Click "New trigger".
2. Fill in "Name" and choose "Kind". The kind cannot be changed after creation.
3. Fill in "Prompt", the task description for each run.
4. Fill in the fields specific to the kind (see the table below), decide whether to "Enable" it (on by default), and save.

"Name" is at most 64 characters; "Prompt" is required, at most 65536 characters. "Cooldown (s)" is at most 86400 (one day).

The drawer's list shows each trigger's "Name", "Kind", "Details" (the kind's conditions and prompt) and "Status". While editing, turning "Enable" off stops the trigger from producing runs; when it is no longer needed, click "Delete" and confirm.

| Kind             | When a run is produced                                               | Specific fields                                                                                                                                                |
| ---------------- | -------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| "Manual"         | Clicking "Start run" in the list                                     | None. The prompt is the default task when starting manually                                                                                                    |
| "Schedule"       | When the cron is due                                                 | "Cron": standard five-field, minimum interval 5 minutes; "Time zone": IANA zone name, defaulting to the browser's zone                                         |
| "Incident"       | When an incident opens                                               | "Severities" (empty means all), "Cooldown (s)" (may be 0, meaning unrestricted), "Business scope" (business IDs, comma separated, empty means all, at most 64) |
| "Alert"          | When a new alert fires                                               | "Alert severity" (empty means all), "Cooldown (s)" (at least 60 seconds)                                                                                       |
| "Ticket"         | When a new ticket arrives                                            | "Ticket priority" (empty means all), "Cooldown (s)" (at least 60 seconds)                                                                                      |
| "Upstream agent" | When a run of the upstream agent succeeds and its conclusion matches | "Upstream agent" (unchangeable after creation), "Cooldown (s)" (at least 60 seconds), "Conclusion conditions" (at most 8), "Verified conclusions only"         |

An example schedule trigger, running at 9 on working days:

```text
Cron: 0 9 * * 1-5
Time zone: Asia/Shanghai
```

Things to note:

- The cooldown is the minimum gap between two runs of the same trigger. Events arriving during the cooldown start no run; it keeps incident or alert storms from flooding the queue.
- Alert and ticket triggers fire at most once per cooldown, and only events after enabling count.
- The prompts of incident, alert and ticket triggers may reference event fields such as `{{.Title}}` and `{{.Severity}}`; the available fields are in the hint next to "Prompt".
- When an "Upstream agent" fires, the upstream conclusion comes along as background. Each line of "Conclusion conditions" is a "field=value", compared for equality against top-level fields of the upstream structured conclusion; all must hold. Leave empty to fire on every successful upstream run. Chains are at most two levels deep: after A triggers B and B triggers C, C's runs trigger nothing downstream. Saving a trigger that would form a loop (including self-triggering) fails.
- The default "Cooldown (s)" of alert, ticket and upstream-agent triggers is 300.
- "Business scope" takes business IDs. Businesses are maintained in the [Businesses](/incident/business) page of incident management; this is a hand-typed text field with no picker on the page.

"Conclusion conditions" depend on the upstream structured conclusion: the upstream agent's loaded skill must define an "Output schema" (see [Create a skill](ai-capability.md#skill-create)) so the run detail carries a "Structured result" with fields to compare. Without a structured conclusion upstream, a trigger with conditions never fires. A matched example, the upstream skill's "Output schema":

```json
{
  "type": "object",
  "properties": {
    "suggested_level": { "type": "string" },
    "known_issue": { "type": "boolean" }
  },
  "required": ["suggested_level", "known_issue"]
}
```

The downstream trigger's "Conclusion conditions", chaining only when the upstream suggests escalation and it is not a known issue:

```text
suggested_level=escalate
known_issue=false
```

## Start a run manually {#start}

Requires the "Start run" permission, with the agent enabled.

1. Click "Start run" in the [Agent definitions](/agent/definition) list.
2. Fill in "Task", at most 65536 characters. Empty uses the manual trigger's prompt; it is required when there is no manual trigger, and submitting empty fails.
3. Once confirmed, the toast says "Queued. Check it under "Runs".".

> [!NOTE]
> Typing a "Task" yourself means having the machine account act on your words. When you are neither the machine account itself nor a super administrator, writes in that run are never auto-approved and always wait for a person, see [Write policy and auto-approval](#write-policy).

## View runs {#run}

[Runs](/agent/run) lists every autonomous run, filterable by "Agent" and "Status"; the list refreshes every 15 seconds. Columns: "Agent", "Trigger", "Status", "Task", "Result" and the creation time.

"Trigger" is where the run came from: "Manual", "Schedule", "Incident", "Alert", "Ticket" and "Upstream agent" match the trigger kinds, and "Follow-up" marks a run produced when a re-check the agent scheduled itself came due, see [Follow-ups](#followup).

Runs that have ended ("Succeeded", "Failed", "Cancelled") are cleaned up automatically after 90 days and can no longer be found in the list. Save conclusions you need to keep elsewhere — for example turn on "Post conclusion back", or have the agent write its conclusion into a ticket or the knowledge base.

| Status              | Meaning                                                  |
| ------------------- | -------------------------------------------------------- |
| "Queued"            | Waiting; a "Running" tag beside it means executing       |
| "Awaiting decision" | A write is held, waiting for approval or rejection       |
| "Succeeded"         | The run succeeded and has a conclusion                   |
| "Failed"            | The run errored; "Error" in the detail gives the reason  |
| "Cancelled"         | Cancelled by a person, or because the agent was disabled |

Statuses move like this:

| From                          | Why                                                          | To                   |
| ----------------------------- | ------------------------------------------------------------ | -------------------- |
| —                             | Started manually, fired by a trigger, follow-up due          | "Queued"             |
| "Queued"                      | A write needing a decision is hit while executing            | "Awaiting decision"  |
| "Awaiting decision"           | Someone clicks "Approve" or "Reject"                         | "Queued", continuing |
| "Queued"                      | Finished with a conclusion                                   | "Succeeded"          |
| "Queued"                      | Error with retries exhausted, or daily token budget exceeded | "Failed"             |
| "Queued", "Awaiting decision" | Someone clicks "Cancel", or the agent is disabled            | "Cancelled"          |

Transient errors are retried automatically; "Attempts" is how many times it has executed, at most 5; the count resets after a decision.

Click "View" to open the run detail; a run that has not finished refreshes every 5 seconds. The detail has:

- Basics: "Status", "Trigger", "Usage" (steps and prompt / completion tokens), "Attempts", "Task", "Result".
- "Conclusion check": "Verified", "Unsupported claims" or "Not verified"; unsupported claims are listed one by one.
- "Structured result": appears when the loaded skill defined an output schema.
- "Lineage": which follow-up this run is, which level of the chain, whether the conclusion was posted back, and a link to "Open the previous run".
- Conversation messages: the task and every step of the assistant; tool calls expand to show input and output. The tag before each call is its status: "Awaiting decision", "Approved, running", "Succeeded", "Failed", "No permission", "Rejected", "Cancelled". Calls that modify data carry a "write" tag, auto-approved ones an "Auto-approved" tag.

### Decide held writes {#decide}

Requires the "Decide write operations" permission. Approving also requires that you may do the operation yourself:

- Platform tools: your role must hold the API permission behind the tool.
- MCP tools: the MCP server must be within your reach (enabled, and your role among its "Allowed roles" or it restricts none).
- Super administrators are unrestricted. Rejecting needs none of these.

When a condition does not hold, approving fails with a no-permission message; reject instead, or find someone with the permission to approve.

1. Filter "Awaiting decision" in Runs and click "View".
2. "Held write operation" in the detail gives the tool name, the explanation and the arguments; check them one by one.
3. If needed, type a note or extra instruction in the input box (at most 2000 characters); it enters the conversation as a user message and the model continues from it.
4. Click "Approve" or "Reject". The run continues either way: approve and the operation runs; reject and it does not, with the agent deciding what to do next.

> [!WARNING]
> Once approved, the operation really runs under the machine account's identity. If the object or values in the arguments are wrong, reject and explain why in the note.

### Cancel a run {#cancel}

Requires the "Cancel run" permission. Click "Cancel" on a "Queued" or "Awaiting decision" run: a queued run is voided outright; a running one stops at its next step.

### Follow-ups {#followup}

Click "Follow-ups" above the run list to see the re-checks an agent scheduled before its run ended: "What to check", "No.", "Due" and the status ("Scheduled", "Fired", "Cancelled", "Expired").

- For fired ones, "Open run" opens the matching run.
- Scheduled ones can be cancelled with "Cancel", requiring the "Cancel run" permission.
- Follow-ups do not fire when the agent is disabled, the source run did not succeed, the limit is exceeded, or it is over a day overdue.
- Runs that have read external MCP data cannot schedule follow-ups.

### Export as eval case and distill into a skill {#reuse}

The run detail has two more buttons:

- "Export as eval case": appears when the run has tool calls; downloads the task and tool calls as a JSON file. The file contains the tools' real input and output; check it for sensitive content before handing it over.
- "Distill into a skill": appears when the run "Succeeded" and you have the "Distill skill from a run" permission. It produces a skill draft from the run; the draft is disabled and must be reviewed under [Skills](/agent/skill) before enabling, see [Skills](ai-capability.md#skill).

## Enable, disable and delete {#ops}

- Disable: requires "Edit agent". Disabling drains the agent: queued and held runs are all cancelled and triggers stop producing runs.
- Enable: requires "Edit agent"; clicking "Enable" takes effect immediately. Enabling re-checks the machine account and fails when it was disabled, deleted or became a super administrator, see [Machine account rules](#account).
- Delete: requires "Delete agent". Triggers are deleted with it; run history is kept and still cleaned up on the 90-day clock.

## FAQ {#faq}

### Auto-approval is registered, but writes still wait for a person {#faq-auto-waiting}

Auto-approval has preconditions. First check whether the run was produced by an "Incident", "Alert" or "Ticket" trigger, or read ticket details, incident timelines, knowledge document bodies and the like during the run, or read external MCP data: writes in those runs always wait for a person. Also check that the tool is listed in "Tool allowlist" and that the run has not already used its 10 auto-approvals. The full set of cases is in [Write policy and auto-approval](#write-policy).

### No "Start run" in the list {#faq-no-start}

The agent is disabled, or you lack the "Start run" permission. That permission sits under "Runs" in the permission tree, not under "Agent definitions", see [Permissions](ai-overview.md#permission).

### Saving or enabling reports a machine account problem {#faq-account}

Check against [Machine account rules](#account):

- The account is disabled or deleted: enable it in [Users](/system/user), or switch to another account.
- The account is a super administrator: switch to an ordinary account with role-based permissions.
- You are not a super administrator but chose someone else's account: choose your own, or ask a super administrator to bind it.
- Switching machine accounts fails to save: the agent is still enabled; "Disable" it first. Disabling cancels queued and awaiting-decision runs — remember to "Enable" it again afterwards.

### Saving reports a tool not in the catalog {#faq-tool-name}

"Tool allowlist" contains a mistyped platform tool name. Tool names are case sensitive, of the form `<service>_<method>`, see [How to write tool and skill names](#tool-names). When registering "Auto-approved writes" fails, check that every selected tool is in the allowlist and that the allowlist is not empty.

### Older runs cannot be found {#faq-run-gone}

Runs that ended more than 90 days ago are cleaned up automatically and cannot be recovered.

### A run stays "Awaiting decision" {#faq-waiting}

A write is waiting for a person. Have someone with the "Decide write operations" permission open the detail and approve or reject; whoever approves must also be allowed to do the operation, see [Decide held writes](#decide). To alert the right people in time, tick "A write is waiting for a decision" under "Notify when" and set "Notify".

### An agent cannot use a tool {#faq-no-tool}

Check in order: does the machine account's role have the permission; if "Tool allowlist" is not empty, does it list the tool (MCP tools must be written `mcp__<server>__<tool>`); is the write policy "Read only" (read only hides all write tools); for an MCP tool, is the server written under "MCP servers", is it enabled, is the tool approved, and is the machine account's role among the server's "Allowed roles".

### Every run today fails outright {#faq-budget}

The "Daily token budget" may be exhausted: once this agent's combined prompt and completion tokens for the day reach the budget, new runs fail instead of executing. Open the run detail and check "Error" (it reads `agent daily token budget exhausted`); raise the budget or set 0 for unlimited as needed.

### Many alerts, but only one run fired {#faq-cooldown}

That is the cooldown at work: alert and ticket triggers fire at most once per cooldown, and events arriving within it are not replayed. To fire more often, lower "Cooldown (s)", minimum 60 seconds.
