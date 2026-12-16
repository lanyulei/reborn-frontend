# Knowledge base overview

The knowledge base collects runbooks, standards, troubleshooting experience and postmortems, and makes them searchable. Documents are written in Markdown and organised by knowledge space, which also carries access and policy. It sits under "Knowledge" in the "Services" group of the top navigation.

## Basic concepts {#concepts}

### Knowledge spaces {#space}

A space is the container of documents and the unit of access and policy. Each space has:

- A type: "General", "Runbook", "Standard", "Incident lessons" or "FAQ", used for grouping.
- Visibility: "Public" spaces are readable by every signed-in user; "Restricted" spaces are controlled by their access list.
- An owner, who always has manage access to the space. When left unset at creation, the creator becomes the owner.
- Policy: whether "Review required" is on, after how many days a review is reminded, and whether embedding is on.

### Documents {#document}

A document belongs to one space and has three statuses:

| Status      | Meaning                                            |
| ----------- | -------------------------------------------------- |
| "Draft"     | Never published; not searchable                    |
| "Published" | Has a published version and can be found in search |
| "Archived"  | No longer searchable; can be restored at any time  |

The "Source" in the document detail tells how it came to be: "Authored", "File import", "From assistant", "Postmortem archive".

A draft that has never been published is visible only to the document owner and to people with "Write" or above in the space; read-only members do not see it in the list, and opening its link shows "Document not found or no permission".

"Pending review", "Unpublished changes" and "Review overdue" are not statuses but tags layered on top of a status, see [Drafts and versions](#version) and [Review and re-review](#review).

### Status transitions {#doc-flow}

| From                  | Action                                                          | To                                                                                                                  |
| --------------------- | --------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------- |
| None                  | New document, file import                                       | "Draft"; publishing right away at creation, or importing with "Publish after parsing" on, continues with publishing |
| "Draft"               | "Publish" (space does not require review, or you can manage it) | "Published", version v1                                                                                             |
| "Draft"               | "Publish" (space requires review, you cannot manage it)         | Still "Draft" with "Pending review"; becomes "Published" once approved                                              |
| "Published"           | "Save draft" after editing                                      | Still "Published", with "Unpublished changes"                                                                       |
| "Published"           | "Publish" again, roll back to an older version                  | Still "Published", version number plus 1 (with "Pending review" first when review is required)                      |
| With "Pending review" | "Reject"                                                        | Leaves pending review; status unchanged, changes kept                                                               |
| "Draft", "Published"  | "Archive"                                                       | "Archived"; search content removed, ongoing review cancelled                                                        |
| "Archived"            | "Restore"                                                       | Previously published returns to "Published" and rebuilds the index; never published returns to "Draft"              |
| Any                   | "Delete"                                                        | Disappears from the pages; purged after 30 days                                                                     |

The steps and preconditions of each action are in [Writing and managing documents](knowledge-doc.md#write).

### Drafts and versions {#version}

Editing a document changes its draft. "Save draft" does not affect what readers see; only "Publish" creates a new version (v1, v2, …) and updates the search content. When a published document gains unpublished changes, it carries the "Unpublished changes" tag and readers still see the published version.

All historical versions are kept; they can be viewed and rolled back to.

### Review and re-review {#review}

- Review: with "Review required" on, publishing by someone without manage access first enters "Pending review" and is truly published only after the space owner or a manager approves it.
- Re-review: with a review period set, publishing automatically fixes the "Review at" time. A document not confirmed by then is tagged "Review overdue", reminding the owner to check whether the content is still valid.

Both send notifications, see [Notifications](#notify). The steps are in [Review](knowledge-doc.md#review) and [Periodic review](knowledge-doc.md#confirm-review).

### Search and indexing {#index}

After a document is published it is split into chunks and indexed. Search uses full-text and vector search together; when vector search is temporarily unavailable, the page notes that the results of this search come from full-text search only.

The "Index" field in the document detail shows the current state: "Not indexed", "Indexing", "Indexed", "Index failed". Failed indexing retries automatically, at most 5 times; only then does it show "Index failed", and an administrator should [rebuild the index](knowledge-doc.md#rebuild). When a space turns "Embedding" off, its content never goes to the embedding service and only full-text search is used — suitable for sensitive content.

Documents overdue for review are still searchable but rank lower and carry the "Review overdue" tag.

### Built-in help docs {#help-docs}

The help docs that ship with the platform (the ones in the help center) are synced into the knowledge base automatically, so product usage can be found through knowledge search. Only docs that every signed-in user can see are included; the administrator-only operations docs are not.

- Each interface language has one system-maintained space named "Help docs". Every signed-in user can read it; nobody, super administrators included, can create, edit, archive or delete documents in it, nor edit or delete the space or change its permissions.
- Search returns only the help docs in the current interface language, and the space list shows only the space for that language. A help doc that has not been translated into that language is stored in its Simplified Chinese original.
- Clicking a help doc's title in the search results opens the matching page in the help center and scrolls to the section that matched.
- Help docs are not counted in "Visible spaces" and "Published documents" on Knowledge Home, do not appear in "Recently published" or in the "Related knowledge" panels of other modules, and get no AI summary.
- The content follows platform upgrades: a background task reconciles about every 10 minutes and only touches documents that were added, changed or removed.
- When the AI assistant searches the knowledge base, it gets the Simplified Chinese help docs by default.

Whether syncing is on is a deployment setting; when it is off this space does not exist. See [Configuration reference](../ops/configuration.md#help-sync).

### Linked objects {#link}

Documents can link to objects in the platform: "CI", "CI model", "Alert rule", "Incident playbook", "Ticket", "Job template", "Workflow definition". Links are maintained only from the document side: add them under "Linked objects" at the bottom of the document detail, see [Linked objects](knowledge-doc.md#links).

The alert detail and the incident detail have a "Related knowledge" panel: it searches the knowledge base with the alert's rule name or the incident's title and lists up to 5 published documents visible to you. These searches appear in the [search logs](knowledge-doc.md#logs) with the source "Related panel".

> [!NOTE]
> "Related knowledge" currently relies on search matching only. Links added on a document are recorded in its detail but do not pin the document to the "Related knowledge" of any alert or incident. To make a runbook easier to match, put keywords common in rule names or incidents into the document's title and body.

### Notifications {#notify}

The knowledge base sends notifications in these cases:

| When                          | Who is notified              | Notes                                                                                                                                                                                                                          |
| ----------------------------- | ---------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| Document submitted for review | Space owner                  | Title "Knowledge document pending review: document title". Not sent when the submitter is the space owner; other "Manage" members of the space do not receive it                                                               |
| Review time near or passed    | Document owner               | Reminded once 7 days before it is due ("Knowledge document review due soon: …") and once more after it is due ("Knowledge document review overdue: …")                                                                         |
| Review rejected               | Submitter and document owner | Title "Knowledge document review rejected: document title"; the review note is in the `note` field of the notification data, whether it appears in the body depends on the notification template. The reviewer is not notified |
| Review approved               | Submitter and document owner | Title "Knowledge document review approved: document title". The reviewer is not notified                                                                                                                                       |

Notifications go out through the platform's notification module; which channels they take depends on the notification rules, see [Notifications overview](notify-overview.md). Review results use two new event types, `knowledge.review_rejected` and `knowledge.review_approved`: existing routes that match only `knowledge.review_pending` and `knowledge.review_due` exactly must add these two (or switch to `knowledge.*`) for them to be delivered.

### Data retention {#retention}

| Data                 | How long it is kept                                                               |
| -------------------- | --------------------------------------------------------------------------------- |
| Historical versions  | Kept with the document                                                            |
| Deleted documents    | Purged 30 days after deletion; cannot be restored from the pages during that time |
| Search logs          | 90 days by default, adjustable at deployment                                      |
| Finished import jobs | Kept 30 days by default after success or failure, adjustable at deployment        |

## Menu {#menu}

| Menu                                | Purpose                                                                                                         |
| ----------------------------------- | --------------------------------------------------------------------------------------------------------------- |
| [Knowledge Home](/knowledge/home)   | Search entry, overview counts, and recently published, owned by me, awaiting my review and review-due documents |
| [Search](/knowledge/search)         | Search results, with a space filter and helpfulness feedback                                                    |
| [Spaces](/knowledge/space)          | Space list; open a space to view, create and import documents                                                   |
| [Import](/knowledge/ingest)         | Upload files to create documents and view import jobs (requires "Write documents")                              |
| [Knowledge Admin](/knowledge/admin) | Index status, index rebuild, search logs                                                                        |
| [Knowledge Stats](/knowledge/stats) | Document and search statistics, knowledge gaps                                                                  |

The reading and editing pages of a document are not in the menu; enter them from a space or the search results. How to use them is in [Writing and managing documents](knowledge-doc.md).

## Permissions {#permissions}

What you can do is decided by two layers together: the function permissions in your role, and your access in the specific space. The button appears only when both are satisfied.

### Function permissions {#perm-function}

Granted in [Roles](/system/role), see [Roles and permissions](system-role.md#grant). In the permission tree they all sit under the "Knowledge" group: the group holds the "Knowledge Home" and "Knowledge Admin" menu permissions, "Rebuild knowledge index" hangs under "Knowledge Admin", and the other button permissions hang under "Knowledge Home".

| Permission                    | What it does                                                                                          |
| ----------------------------- | ----------------------------------------------------------------------------------------------------- |
| "Knowledge Home"              | Enter the knowledge base, search and read documents visible to you                                    |
| "Write documents"             | Create, edit, publish and roll back documents, confirm reviews, import files, maintain linked objects |
| "Review documents"            | "Approve" or "Reject" documents pending review                                                        |
| "Archive / restore documents" | Archive and restore documents                                                                         |
| "Delete documents"            | Delete documents                                                                                      |
| "Manage spaces"               | Create, edit and delete spaces, maintain space access                                                 |
| "Knowledge Admin"             | Enter "Knowledge Admin" and "Knowledge Stats"                                                         |
| "Rebuild knowledge index"     | Rebuild the index in "Knowledge Admin"                                                                |

### Space permissions {#perm-space}

The "My access" column of the space list shows your level in each space:

| Level       | What you can do                                                                                 |
| ----------- | ----------------------------------------------------------------------------------------------- |
| "No access" | Cannot see the documents in the space                                                           |
| "Read"      | Read, search                                                                                    |
| "Write"     | Plus create, edit, publish, import (also needs "Write documents")                               |
| "Manage"    | Plus review, archive, delete, maintain the space (also needs the matching function permissions) |

Public spaces default to read-only for every signed-in user. Space owners and super administrators always have "Manage". Everyone else's level is granted by a space manager in the space's "Access", see [Space permissions](knowledge-doc.md#acl).

## Where to start {#start}

1. Create a space in [Spaces](/knowledge/space) and decide its visibility, whether review is required, and the review period.
2. In the space's "Access", grant "Write" to the people who write.
3. Enter the space and use "New document" or "Import file".
4. After publishing, search in [Knowledge Home](/knowledge/home) and confirm the document can be found.
