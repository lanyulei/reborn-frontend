# Using the assistant

The assistant is a chat window: you ask in natural language, it queries platform data, runs operations for you when needed, and tells you the result. This page covers how to open it, manage conversations, see what it did, and confirm actions that modify data. For the overall picture see [AI overview](ai-overview.md).

## Where to open it {#entry}

The "Assistant" menu permission is required. There are three entry points; all open the same assistant and share conversations:

- Menu "AI" › [Assistant](/assistant): a full page of chat.
- The robot icon in the page header (hovering shows "Assistant"): opens a full-screen chat window on any page. Clicking the mask outside the window does not close it; press Esc or the close button in the top right corner. Reopen it and the previous conversation is still there.
- Buttons on some pages, for example "Ask assistant" on the Kubernetes platform; the knowledge base and incident detail pages have similar entries. Clicking one opens the chat window with the question filled into the input box, for you to confirm or edit before sending — nothing is sent automatically. Entering from an entry that carries page content starts a new conversation.

The assistant works as the identity you are signed in with, and can only look up and act on what you have permission for.

## Starting a conversation {#chat}

1. Open the assistant. The welcome page of a new conversation has six common questions: "Alerts", "My tickets", "Cluster health", "Incidents", "Knowledge", "Inventory"; "Recent questions" below them lists your last three. Click any one and the question is filled into the input box.
2. Type a question or a task in the input box; press Enter to send, Shift + Enter for a new line.
3. The assistant answers as it thinks. While it is answering, the send button becomes a stop button you can click to interrupt; what was already output is kept, and if the body had not started, the answer shows "Stopped".
4. To follow up, just keep sending; the assistant answers with the earlier content of this conversation in mind.

As messages pile up, scroll up through the history; a "Back to bottom" button appears in the bottom right corner to jump back to the newest message.

When the input box is empty, press ↑ to bring back the previous question and keep pressing ↑ / ↓ to move through them. History is kept in the current browser, at most 50 questions per user, and does not follow you to another browser.

> [!TIP]
> The more specific the question, the more reliable the answer. State the object and the scope: which cluster, which business, how far back.

## Managing conversations {#conversation}

The left side of the chat window is the conversation list, grouped by "Today", "Yesterday" and "Earlier".

- New: click "New chat". When switching topics, start a new conversation to avoid earlier content interfering.
- Switch: click a conversation in the list; its history is loaded again.
- Delete: click "Delete" in the conversation's menu and confirm "Delete this conversation?"; it cannot be recovered.

## Reading an answer {#answer}

Besides the body, an answer may show the following above it:

| Area       | Content                                                                                                                   |
| ---------- | ------------------------------------------------------------------------------------------------------------------------- |
| "Plan"     | The steps the assistant lists for a complex task: done steps ticked, the current one arrowed, skipped ones struck through |
| "Thinking" | The assistant's reasoning. Expanded while answering, auto-collapsed when finished, expandable by hand                     |
| "Steps"    | Every tool the assistant called. Open a step to see its "Input" and "Result"; failures show the error                     |

When there are three or more steps they collapse into a one-line summary "N tool calls", with the failure count and total duration; while running it shows "Running: … (step N)". Click the summary to expand the full list.

Each step has a status:

| Status                  | Meaning                                                                              |
| ----------------------- | ------------------------------------------------------------------------------------ |
| "Awaiting confirmation" | This action modifies data and waits for your confirmation                            |
| "Running"               | Executing                                                                            |
| "Done"                  | Finished successfully                                                                |
| "Failed"                | The execution errored; open it to see why                                            |
| "Permission denied"     | Your account lacks permission for this action                                        |
| "Rejected"              | You rejected this action                                                             |
| "Cancelled"             | The action was cancelled, for example because you sent a new message while it waited |

When an answer quotes knowledge base content, citation markers such as "Knowledge #1" appear.

## Having the assistant remember something {#remember}

You can ask the assistant to remember something — to keep a fact about you for later conversations, such as your preferences or what you are responsible for.

1. State in the conversation what should be remembered.
2. The assistant proposes a memory write. Like any other data-modifying action, it first shows a confirmation card.
3. Check the card's content; click "Confirm" and the memory takes effect immediately; click "Reject" and it is not saved.

Things to note:

- In chat, only facts with the "User" scope — about you — can be remembered, and only your conversations read them later. The "Object" and "Agent" scopes exist only in autonomous runs, see [Memory review](ai-capability.md#memory).
- If this conversation has called an MCP server's tools (read external data), no more memories can be written: the step shows "Rejected" with the reason that external data was read. Start a new conversation to have it remembered.
- A memory is at most 2000 characters, and at most 5 are written per answer. Do not have the assistant remember passwords, tokens or other secrets.
- In every later turn the assistant picks a few related memories as reference material, not as instructions.
- There is no page for viewing your own memories. Viewing and deleting happen in [Memory review](ai-capability.md#memory) with the matching permission; if you want a memory removed but lack the permission, contact an administrator.

## Confirming actions that modify data {#confirm}

When the assistant needs to run an action that modifies data, it does not run it directly: it shows a confirmation card in the message, saying "This action modifies data. Review and confirm to run it."

1. Read the card title to identify the action.
2. Read "What this will do" (if present) to understand why the assistant wants it.
3. Check the arguments below and confirm the object and values are right.
4. Click "Confirm" and the assistant runs it, then continues; click "Reject" and the action does not run, and the assistant carries on accordingly.

While an action waits for confirmation, a notice above the input box says "An action is waiting for confirmation; sending a new message cancels it." If you want a different approach, just send a new message.

> [!WARNING]
> Once confirmed, the action really runs under your identity; being started by the assistant does not make it reversible. If the arguments are unclear or the object looks wrong, click "Reject" and ask the assistant to explain.

## Working on the Kubernetes platform {#k8s}

Besides querying and diagnosis, the assistant can act on the Kubernetes platform. It can do whatever you can do there: it calls as your identity, bound by your API permissions and [data scope](k8s-overview.md#data-scope).

| Category                | What the assistant can do                                                                                                                                      |
| ----------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Workloads               | Scale, restart, roll back, change the image, pause or resume a rollout; trigger, suspend or resume a CronJob                                                   |
| Pods and nodes          | Evict Pods, adjust Pod resources; stop or resume node scheduling, preview a node drain                                                                         |
| Resources and manifests | Preview and submit a single resource or a multi-document YAML manifest, delete resources                                                                       |
| Helm apps               | View repositories and charts; preview, install, upgrade, roll back and uninstall releases; delete repositories                                                 |
| Governance              | View and withdraw change orders, request namespaces and permissions, start an inspection, revoke access tokens, view the audit log, view and change data scope |

Every action that changes cluster or platform data first shows a confirmation card and runs only after you click "Confirm". A preview changes nothing and needs no confirmation; previewing before letting the assistant change something shows the before-and-after diff before the confirmation card appears.

The assistant cannot do the following; these stay on the pages:

- Register, edit or remove clusters, install or revoke the cluster agent, register and edit Helm repositories. These require credentials, and credentials never pass through the assistant.
- View Secret plaintext or issue access tokens. Secret contents and sensitive Helm values the assistant reads are masked.
- Open terminals and debug containers, replay terminal recordings, upload and download files, watch live logs, drain nodes. The tail of a log can be seen through Pod diagnosis.
- Emergency changes. On [clusters with approval enabled](k8s-governance.md#approval), the assistant's writes become change orders after you confirm and run only when approved; approval cannot be bypassed.

> [!NOTE]
> The same applies to autonomous agent runs: writes on the Kubernetes platform can only be held for a human decision and cannot be registered for [auto-approval](ai-agent.md#write-policy).

## Actions below a message {#actions}

- Your messages: "Copy"; "Edit and resend" puts the original text back into the input box to edit and send again.
- The assistant's answers: "Copy"; "Helpful" and "Not helpful" rate the answer and feed the statistics in [Agent insights](ai-capability.md#insight); when the answer called tools there is also "Export as eval case", which downloads this turn's question and tool calls as a JSON file for administrators to build evals from.

The exported file contains the real input and output of the tools; check it and remove sensitive content before handing it to anyone.

About these buttons:

- While the answer is still streaming, or a confirmation card below is waiting for you, the buttons do not appear; act after the turn ends.
- A rating can be changed: clicking the other button replaces it.
- The exported file name starts with `real_`; the content is this turn's question (`input`), the platform tools it called with their real results (`tools`) and the call order (`expectTools`), plus `expectConfirm` when there were writes. Built-in actions such as loading a skill or updating the plan are not exported. There is no import on the page: it is a draft — hand it to whoever maintains the AI service's eval set, have them add the expected answer and remove sensitive fields before adding it to the set, and use it for regression comparison before and after changing prompts or models.

## FAQ {#faq}

### The "Assistant" menu and the robot icon in the header are missing {#faq-no-entry}

Your role lacks the "Assistant" menu permission. Ask an administrator to grant it, see [Grant permissions to a role](system-role.md#grant).

### "The assistant is not configured yet. Please contact an administrator." {#faq-disabled}

The AI model service is not configured yet. An administrator has to configure it on the deployment side; there is no page for it.

### "The AI service is not deployed or is temporarily unavailable. Please contact an administrator." {#faq-unavailable}

The AI service is not deployed, or is currently unavailable. Retry later; if it persists, contact an administrator.

### "This conversation is still replying. Please try again later." {#faq-busy}

The previous answer in this conversation has not finished — perhaps one you started in another window or tab. Wait for it to end, or start a new conversation.

### "This action has already been handled." when clicking confirm {#faq-not-pending}

The action was already confirmed, rejected or cancelled — for example handled in another window, or auto-cancelled when you sent a new message. Ask the assistant to propose it again if needed.

### A step shows "Permission denied" {#faq-denied}

The assistant calls tools as your identity; this happens when your account lacks permission for the action. If needed, ask an administrator to grant it to your role — the assistant itself has no extra permissions.

### The assistant's answer disagrees with what the page shows {#faq-wrong}

Answers are AI-generated and may be wrong. Expand "Steps" to check the data it actually queried and trust the page; if the answer was not helpful, click "Not helpful" to help administrators improve it.
