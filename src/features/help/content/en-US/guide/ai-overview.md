# AI overview

This page introduces what sits under the "AI" group in the top navigation, which menu each feature lives in, what permissions it needs, and what limits the platform puts on AI modifying data. For how to use it see [Using the assistant](ai-assistant.md), [Agents and runs](ai-agent.md) and [Skills, MCP, memory and insight](ai-capability.md).

## Two ways to use it {#modes}

There are two ways to use AI in the platform, backed by the same assistant:

| Usage          | What it is                                                                                      | Whose identity used                    | When an action modifies data                                            |
| -------------- | ----------------------------------------------------------------------------------------------- | -------------------------------------- | ----------------------------------------------------------------------- |
| Chat           | You ask in "Assistant"; the assistant queries data, runs operations for you and answers         | You, the signed-in user                | A confirmation card pops up in the chat; it runs only after you confirm |
| Autonomous run | An agent defined by an administrator runs on its own by schedule, incident, alert, ticket, etc. | The machine account bound to the agent | Paused by default, waiting for a person to decide in "Runs"             |

Both are bound by permissions: the assistant and agents can only do what the account they use could already do.

## Where the menus are {#menu}

The "AI" group has two modules: "Agents" and "Assistant".

| Menu                                            | What it is for                                                                                   | Documentation                              |
| ----------------------------------------------- | ------------------------------------------------------------------------------------------------ | ------------------------------------------ |
| [Assistant](/assistant)                         | Talk to the assistant. The robot icon in the page header opens the same one                      | [Using the assistant](ai-assistant.md)     |
| Agents › [Agent definitions](/agent/definition) | Define agents: identity, instructions, scope, write policy, triggers; start runs manually        | [Agents and runs](ai-agent.md)             |
| Agents › [Runs](/agent/run)                     | Watch the queue and results of autonomous runs, approve or reject held writes, manage follow-ups | [View runs](ai-agent.md#run)               |
| Agents › [Skills](/agent/skill)                 | Maintain the runbooks written for the assistant                                                  | [Skills](ai-capability.md#skill)           |
| Agents › [MCP servers](/agent/mcp)              | Register remote MCP services outside the platform, review and approve the tools they offer       | [MCP servers](ai-capability.md#mcp)        |
| Agents › [Memory review](/agent/memory)         | Review the facts the assistant keeps across conversations                                        | [Memory review](ai-capability.md#memory)   |
| Agents › [Agent insights](/agent/insight)       | Statistics of turns, model usage and tool calls, and turns worth turning into eval cases         | [Agent insights](ai-capability.md#insight) |

Clicking "Agents" enters the first subpage you have permission for.

## A few concepts {#concepts}

- Tool: a platform capability the assistant can call, for example querying alerts or commenting on a ticket. Tools that only read data are read tools; tools that modify data are write tools.
- Skill: a runbook written for the assistant. The assistant normally sees only a skill's name and a one-line description, and loads the body when needed.
- MCP server: a remote tool service outside the platform. Only after it is registered and its tools are approved one by one can the assistant see them.
- Agent: a configuration for autonomous runs: which machine account it uses, what instructions it follows, which tools and skills it may use, how writes are handled, and when it triggers.
- Run: the record of an agent carrying out one task, including the task, the conversation, the tool calls and the conclusion.
- Memory: a fact the assistant keeps across conversations, stored by scope (a user, an object, an agent), see [Memory review](ai-capability.md#memory).
- Subagent: a read-only child run the assistant delegates a read-heavy task to; it brings back only a summary. It inherits the initiator's identity and scope, has read tools only and cannot modify data. Counted separately under "Turns" in [Agent insights](ai-capability.md#insight).

## Permissions {#permission}

Every menu and button is controlled by a permission, granted by an administrator in [Roles](/system/role); how is in [Grant permissions to a role](system-role.md#grant).

The table below lists them by their place in the permission tree. A menu permission decides whether the page opens; the button permissions under it decide what can be done on the page.

| Place in the permission tree   | Menu permission     | Button permissions under it                                                                                                          |
| ------------------------------ | ------------------- | ------------------------------------------------------------------------------------------------------------------------------------ |
| "Assistant"                    | "Assistant"         | None. Only with this menu permission do the menu and the robot icon in the header appear                                             |
| "Agents" › "Agent definitions" | "Agent definitions" | "Create agent" (creating triggers included), "Edit agent" (enable/disable and editing or deleting triggers included), "Delete agent" |
| "Agents" › "Runs"              | "Runs"              | "Start run", "Decide write operations", "Cancel run" (cancelling follow-ups included)                                                |
| "Agents" › "Skills"            | "Skills"            | "Create skill", "Edit skill" (enable/disable included), "Delete skill", "Distill skill from a run"                                   |
| "Agents" › "MCP servers"       | "MCP servers"       | "Register MCP server", "Edit MCP server" (enable/disable, syncing and reviewing tools included), "Delete MCP server"                 |
| "Agents" › "Memory review"     | "Memory review"     | "Review memory", "Delete memory"                                                                                                     |
| "Agents" › "Agent insights"    | "Agent insights"    | None. Read-only; the menu permission is enough to view                                                                               |

Two button permissions sit somewhere other than the page where the button appears, and are easy to grant in the wrong place:

| Button permission          | Where it sits in the tree | Where the button appears                            | So you also need                                                   |
| -------------------------- | ------------------------- | --------------------------------------------------- | ------------------------------------------------------------------ |
| "Start run"                | Under "Runs"              | "Start run" in the Agent definitions list           | The "Agent definitions" menu permission, or the page will not open |
| "Distill skill from a run" | Under "Skills"            | "Distill into a skill" in a run detail under "Runs" | The "Runs" menu permission                                         |

Without the permission, the button is hidden.

## Prerequisites {#prerequisites}

- The AI model service is configured by an administrator at deployment time; there is no page for it. When it is not configured, sending a message shows "The assistant is not configured yet. Please contact an administrator."; when the AI service is not deployed or unavailable, it shows "The AI service is not deployed or is temporarily unavailable. Please contact an administrator."
- To chat: the "Assistant" menu permission is required. What the assistant can look up and do depends on your own permissions.
- For autonomous runs: first prepare a machine account — a dedicated enabled non-administrator user in [Users](/system/user) granted only the minimal roles the task needs — and have a super administrator select it in "Agent definitions" (everyone else can bind only their own account). The full rules are in [Machine account rules](ai-agent.md#account).

## Limits on modifying data {#safety}

These are all rules written plainly on the pages:

- In chat, an action that modifies data asks for your confirmation first: the assistant shows a confirmation card, it runs only after you click "Confirm", and clicking "Reject" does not run it.
- In autonomous runs the write policy defaults to "Hold writes for a human": the run pauses at a write tool and continues after someone with the "Decide write operations" permission approves. Whoever approves must also be allowed to do the operation themselves; otherwise they can only reject, see [Decide held writes](ai-agent.md#decide). An agent can also be set to "Read only", which hides all write tools.
- An agent's permissions come from the machine account's roles. The tool, skill and MCP allowlists in an agent definition can only narrow that scope, never widen it.
- Job execution always goes through approval.
- "Auto-approved writes" can be registered for an agent, but only the low-risk additive operations named by the platform are eligible (for example acknowledging or commenting on alerts, commenting on an incident, creating tickets and comments); close, approve, delete and batch operations are never eligible, at most 10 writes are auto-approved per run, and the rest wait for a person as usual. Runs triggered by incidents, alerts or tickets, and runs that have read content others can write (ticket details or comments, incident timelines, knowledge document bodies) do not get auto-approval. The eligible list and the full exceptions are in [Write policy and auto-approval](ai-agent.md#write-policy).
- An MCP server's tools must be approved one by one before the assistant sees them; any tool not marked read only is treated as a write; when a tool's description or input schema changes, its approval is revoked automatically. Runs that have read external MCP data get no auto-approval: writes always wait for a person, and no follow-ups can be registered.
- Memories written by autonomous runs start as "Pending review" and are only read by later conversations after approval. Runs that have read external MCP data cannot write memories.

> [!WARNING]
> Answers are AI-generated and may be wrong. The chat page also says so at the bottom: "AI-generated content. Verify before acting on anything critical." Before confirming or approving a write, read the tool name, the explanation and the arguments carefully.

## Next steps {#next}

- Only asking questions and having the assistant act for you: read [Using the assistant](ai-assistant.md).
- Want AI to patrol on a schedule, or analyze automatically when incidents, alerts or tickets appear: read [Agents and runs](ai-agent.md).
- Want the assistant to follow your team's response procedures, or to connect external tools: read [Skills, MCP, memory and insight](ai-capability.md).
