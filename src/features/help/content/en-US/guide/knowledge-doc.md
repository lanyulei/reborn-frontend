# Writing and managing documents

This page covers how to search knowledge, maintain spaces, write and publish documents, import files, and how administrators inspect the index and statistics. Concepts and permissions are in [Knowledge base overview](knowledge-overview.md).

## Search {#search}

1. Open [Knowledge Home](/knowledge/home), type keywords or a sentence in the search box (at most 500 characters), then click "Search" or press Enter.
2. On the results page of [Search](/knowledge/search), use the space dropdown to limit the scope to certain spaces; leaving it unset means "All visible spaces".
3. Click a result title to open the document; the page scrolls to the section containing the matched snippet and notes which cited passage it comes from. When the snippet is under no heading, or its section cannot be found in the current content, it scrolls to the start of the body. Jumping to the exact passage is not supported yet.

A search returns at most 20 results; the line above them reads "N results in N ms". Each result shows its space, its section and the matched snippet. Only "Published" documents in spaces visible to you are searched. Documents tagged "Review overdue" may be outdated and also rank lower; take care when relying on them.

In the top right corner of the results page you can click "Helpful" or "Not helpful" to give feedback on the search; administrators use this to improve content. With the assistant permission you can also click "Ask AI" and let the assistant answer using the knowledge base. "Ask AI" also appears next to the home search box and on the document detail page: both open the assistant with the question filled into the input box for you to edit and send; entering from a document detail starts a new conversation and passes that document to the assistant as context. See [Using the assistant](ai-assistant.md#entry).

The platform's built-in help docs also appear in the results (only those in the current interface language); clicking the title opens the matching section in the help center. See [Built-in help docs](knowledge-overview.md#help-docs).

### Knowledge Home {#home}

The buttons at the top right of the search box lead to [Spaces](/knowledge/space), [Import](/knowledge/ingest) (requires "Write documents") and [Knowledge Admin](/knowledge/admin) (requires "Knowledge Admin").

Below the search box are four counts: "Visible spaces" and "Published documents" are the number of spaces you can read and the published documents in them; "Awaiting my review (of the latest 10)" and "Review due (of the latest 10)" are the counts of the lists below, so they max out at 10.

Further down are four lists of up to 10 documents each:

| List                 | What it shows                                                                                      |
| -------------------- | -------------------------------------------------------------------------------------------------- |
| "Recently published" | Recently published documents in spaces visible to you                                              |
| "Owned by me"        | Documents you own, whatever their status                                                           |
| "Awaiting my review" | Documents with "Pending review" in spaces you can manage                                           |
| "Review due"         | Documents you own that are published and whose review time is due within 7 days or already overdue |

## Spaces {#space}

[Spaces](/knowledge/space) lists the spaces you can see and can be filtered by keyword (space name or code) and "Type". Click a space's name or "Open" to view its documents.

| Column      | Description                                                                                 |
| ----------- | ------------------------------------------------------------------------------------------- |
| "Space"     | The name, with the code and description below                                               |
| "Published" | Number of published documents in the space                                                  |
| "Policy"    | Tags for "Review required", "Review every N days" and "No embedding"; empty when none apply |
| "My access" | Your level in this space, see [Space permissions](knowledge-overview.md#perm-space)         |

### The document list of a space {#space-docs}

Inside a space, the top of the page shows the space's name, description, type, visibility, your access, owner, published document count and code, with the document list below.

- Filters: by "Title", "Status" and "Tags"; "All", "Pending review" and "Review overdue" above the list switch quickly. "Pending review" lists documents only for people with "Manage" in the space; for everyone else the view is empty.
- Columns: "Title" (possibly followed by "Unpublished changes", "Pending review" or "Review overdue" tags), "Status", "Tags", "Owner", "Version", "Index", "Review at", "Updated at".
- Buttons: "New document" and "Import file", requiring "Write documents" and "Write" or above in the space.

### Create a space {#space-create}

Requires "Manage spaces".

1. Click "New space".
2. Fill in the fields below and save.

| Field                  | Description                                                                                                                     | Default   |
| ---------------------- | ------------------------------------------------------------------------------------------------------------------------------- | --------- |
| "Code"                 | Required. 2-64 lowercase letters, digits or hyphens, starting with a letter or digit; cannot be changed after creation          | None      |
| "Space"                | Required. The space name, at most 128 characters                                                                                | None      |
| "Type"                 | "General", "Runbook", "Standard", "Incident lessons", "FAQ"; grouping only                                                      | "General" |
| "Visibility"           | "Public": readable by every signed-in user; "Restricted": controlled by the access list                                         | "Public"  |
| "Owner"                | Always has manage access to the space                                                                                           | Creator   |
| "Embedding"            | When off, the space's content never goes to the embedding service; full-text search only. Recommended off for sensitive content | On        |
| "Review period (days)" | Remind the owner to review this many days after publishing, 0 to 3650; 0 means no review                                        | 0         |
| "Review required"      | When on, publishing by someone without manage access first waits for review                                                     | Off       |
| "Description"          | Shown at the top of the space page, at most 1000 characters                                                                     | Empty     |

### Edit and delete a space {#space-edit}

Requires "Manage spaces" and "Manage" in the space; otherwise the row has no "Edit", "Access" or delete.

- Edit: everything except "Code" can be changed. Changing "Review period (days)" does not immediately change the review time of existing documents; it is recalculated with the new period at the document's next publish or "Confirm valid".
- Delete: a space that still has documents cannot be deleted, and deletion cannot be undone.

### Space permissions {#acl}

Requires "Manage spaces" and "Manage" in the space; otherwise the row has no "Access".

1. Click "Access" on the space's row.
2. Click "Add entry", choose "Role" or "User", then the level: "Read", "Write", "Manage". A newly added row defaults to "User" and "Read".
3. Remove rows you no longer need with the delete icon at the end of the row.
4. Click "Save".

Public spaces do not need read access granted separately; what is granted here is edit and manage access, or read access for restricted spaces.

Keep in mind:

- Saving replaces the whole set: the rows currently in the drawer are what counts; closing the drawer without saving discards the changes.
- A space holds at most 200 entries; the same role or user can appear only once, otherwise saving fails.
- When a person matches several entries (one directly, one through a role), the highest level wins. Space owners and super administrators need no entry; they always have "Manage".

## Reading a document {#read}

Open a document's detail by clicking its title in a space's document list, in the search results or in the home lists. Readers always see the published version.

- Tags under the title: the status, the current version (e.g. v3), plus "Unpublished changes", "Pending review", "Review overdue".
- Basics:

| Item           | Description                                                       |
| -------------- | ----------------------------------------------------------------- |
| "Space"        | The space it belongs to; click to return to the space's documents |
| "Owner"        | The person maintaining the document; review reminders go to them  |
| "Tags"         | The document's tags                                               |
| "Source"       | "Authored", "File import", "From assistant", "Postmortem archive" |
| "Published at" | Time of the last publish; empty when never published              |
| "Review at"    | When the document is due for review; shows "No review" when unset |
| "Index"        | "Not indexed", "Indexing", "Indexed", "Index failed"              |
| slug           | The document's URL slug; can be copied                            |

- Summary: shown below the basics when present.
- "Outline": on wide screens the headings of all levels are listed to the left of the body; click to scroll to the matching section.
- "Versions": open to everyone; view the content of historical versions, see [Versions and rollback](#versions).
- "Ask AI": appears with the assistant permission, see [Search](#search).
- "Linked objects": at the bottom of the page, see [Linked objects](#links).

The remaining buttons ("Edit", "Publish", "Approve", "Reject", "Confirm valid", "More") appear by permission and document status, see the sections below.

## Writing a document {#write}

Requires "Write documents" and "Write" or above in the target space.

### Create and edit {#edit}

1. Enter a space and click "New document"; or click "Edit" on the document detail.
2. Fill in the basics; each field is described below.
3. Write the body in "Content" with Markdown; a live preview is on the right.
4. Click "Save draft" to store it, or "Publish" to publish right away.

| Field       | Description                                                                                                                                                                                                                             |
| ----------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| "Space"     | The space the document belongs to; only spaces you can write to can be chosen, and it cannot be changed after creation                                                                                                                  |
| "Title"     | At most 255 characters                                                                                                                                                                                                                  |
| slug        | Settable when creating. URL slug of lowercase letters, digits or hyphens, unique within the space; generated from the title when left empty                                                                                             |
| "Tags"      | Type and press Enter to add; up to 10, each at most 32 characters                                                                                                                                                                       |
| "Owner"     | The person maintaining the document                                                                                                                                                                                                     |
| "Review at" | Settable when editing an existing document. When the space has a review period, every publish recalculates it, so a value set here only lasts until the next publish; without a review period this value is kept; empty means no review |
| "Summary"   | At most 1000 characters. When left empty it is generated by AI after publishing; when "Tags" is also empty, AI generates up to 5 tags as well. Nothing is generated when no model service is configured                                 |

Keep in mind:

- The body can be at most 512 KiB. The size counts UTF-8 bytes — a Chinese character takes 3 bytes, so pure Chinese is roughly 170,000 characters. The current size is shown live in the top right corner of the "Content" card, turns red when over, and saving warns about it.
- Content that looks like a secret or password cannot be saved; the page points to the line — remove it before saving.
- The preview does not render raw HTML in the body.
- Leaving the page with unsaved changes asks for confirmation first.
- If saving reports that the document was modified by someone else, follow the prompt to load the latest content or overwrite it with yours.

### Publish {#publish}

Click "Publish" on the editing page, or click "Publish" on the document detail and confirm. Publishing creates a new version and updates the search content.

When the space requires review and you do not have manage access in it, the document enters "Pending review" and the page notes "Submitted for review; waiting for the space owner". Until it is approved, readers still see the previous published version. The space owner is notified on submission, see [Notifications](knowledge-overview.md#notify).

The "Publish" button appears only when there is something to publish: a draft, or a published document with "Unpublished changes". There is no such button while the document is "Pending review" or "Archived".

### Review {#review}

Requires "Review documents" and "Manage" in the space. Documents pending review appear in "Awaiting my review" on the home page and can be filtered with "Pending review" in the space.

1. Open the document. A notice at the top reads "This document is awaiting review and will be published once approved."
2. To look at the pending content first, click "Edit" and view it on the editing page (the detail still shows the published version); click "Cancel" to go back. This step requires "Write documents".
3. Click "Approve" or "Reject" and fill in the "Review note" in the dialog to confirm. The note is required for a rejection and optional for an approval, at most 255 characters.

The two outcomes:

| Action    | Result                                                                                                                                                                                                                                                |
| --------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| "Approve" | The pending content is published as a new version; the "Review note" is recorded as that version's note and visible under "Versions"                                                                                                                  |
| "Reject"  | The document leaves "Pending review" and is not published. The submitter's changes are kept (a previously published document carries "Unpublished changes", a never-published one stays "Draft") and can be edited and submitted again with "Publish" |

> [!NOTE]
> After a rejection the "Review note" is shown in the notice at the top of the document detail, visible only to people with "Write" or above in the space; it disappears once the document is submitted for review or published again. Both rejection and approval notify the submitter and the document owner (not the reviewer), see [Notifications](knowledge-overview.md#notify).

"Review recorded" confirms the action. Clicking it again when the document is no longer "Pending review" (someone else just handled it) fails; refresh the page.

### Periodic review {#confirm-review}

When a document reaches its review time it is tagged "Review overdue"; from 7 days before it is due it appears in "Review due" on its owner's home page; in the space it can be filtered with "Review overdue".

- Still valid: click "Confirm valid" on the document detail and confirm. The review time moves forward from now by the space's period, without creating a new version; when the space has no review period, the review time is cleared (shows "No review").
- Needs updating: edit and publish again; the review time is recalculated with the publish.

"Confirm valid" requires "Write documents" and "Write" or above in the space; it appears only for "Published" documents and can be clicked before the review time too.

The document owner is notified once 7 days before the due time and once after it, see [Notifications](knowledge-overview.md#notify).

### Versions and rollback {#versions}

Click "Versions" on the document detail to see who published each version and when. Click "View" to read that version's content; "Roll back to this version" publishes that version's content as a new version while the history is kept. When the space requires review and you do not have manage access in it, the rolled-back content is likewise submitted for review first, and the page notes "Submitted that version for review; it is published as a new version once approved". A document with changes pending review cannot be rolled back; finish that review first.

Rollback requires "Write documents" and "Write" or above in the space; archived documents cannot be rolled back, and the current version's row has no "Roll back to this version" either. The new version created by a rollback is noted "Roll back to vN".

### Linked objects {#links}

Requires "Write documents" and "Write" or above in the space.

1. Click "Add link" under "Linked objects" at the bottom of the document detail.
2. Choose the "Object type": "CI", "CI model", "Alert rule", "Incident playbook", "Ticket", "Job template", "Workflow definition".
3. Fill in the "Object ID" (required, at most 128 characters).
4. Optionally fill in the "Object name" (at most 255 characters); when set, the list shows the name with the ID after it, copyable.
5. Confirm. Click "Remove" when no longer needed.

The "Object ID" is text typed by hand: the page offers no picker and does not verify that the object exists. Take the ID from the object's own page, usually the identifier segment in the detail page URL; a wrong ID raises no error. The same object can be linked only once per document, and a document holds at most 50 links.

Links are recorded in the document detail so readers can follow them to the related objects. They do not currently affect "Related knowledge" on the alert and incident details, which matches by search only, see [Linked objects](knowledge-overview.md#link).

### Archive, restore and delete {#archive}

These actions are under "More" on the document detail and all require "Manage" in the space.

- "Archive": requires "Archive / restore documents". An archived document is no longer searchable and cannot be edited, published or rolled back. Archiving a document that is "Pending review" cancels that review.
- "Restore": also requires "Archive / restore documents"; appears only for archived documents. A previously published document returns to "Published" and is re-indexed; a never-published one returns to "Draft".
- "Delete": requires "Delete documents". The document, its versions and links are deleted together and purged after 30 days.

> [!WARNING]
> A deleted document cannot be restored from the pages. If you only do not want it searchable, use "Archive".

## Importing files {#ingest}

Requires "Write documents" and "Write" or above in the target space. Viewing import jobs also requires "Write documents": without it, the home page hides the "Import" entry and opening [Import](/knowledge/ingest) reports no permission.

1. Open [Import](/knowledge/ingest), or enter a space and click "Import file".
2. Choose the "Space" and click "Choose file". Supported: md, txt, html, pdf, docx (the extensions `.markdown`, `.log`, `.htm` also count); a single file is at most 5 MiB, one file per import. Entered from a space, the space is already locked to the current one and needs no choice.
3. Optionally fill in the "Title" (defaults to the file name) and "Tags".
4. Turn on "Publish after parsing" when needed. When the space requires review and you do not have manage access in it, the document is submitted for review instead of being published.
5. Submit.

The import runs in the background. [Import](/knowledge/ingest) lists each job's "Status": "Queued", "Running", "Succeeded", "Failed". On success, "Open document" appears below the file name; when the document is published, the "Result" column shows the chunk count, and when there are no chunks (usually not published yet: left as a draft, or waiting for review) it shows "Document created" — click "Open document" to see its status; a failure shows the reason, and after fixing it click "Retry".

The list refreshes automatically every 5 seconds and can be filtered by "Space" and "Status". Imported documents have the "Source" "File import" and the submitter as owner. Finished ("Succeeded" or "Failed") jobs are kept 30 days by default and then cleaned from the list; the documents they created are unaffected. "Attempts" is how many times the job has been processed: transient failures retry automatically, at most 3 times, after which it stays "Failed" until you "Retry" manually. Problems with the file itself (unsupported type or encoding, content that looks like a secret, content over the limit, parsing timeout) are not retried and go straight to "Failed"; a manual retry will not succeed either — fix the file and import it again.

## Knowledge Admin {#admin}

[Knowledge Admin](/knowledge/admin) requires "Knowledge Admin".

### Index status {#index-status}

| Item                         | Description                                                                |
| ---------------------------- | -------------------------------------------------------------------------- |
| "Vector search"              | "Available" or "Unavailable"; when unavailable, search uses full text only |
| "Embedding model"            | The model in use; "Not configured" when unset                              |
| "Circuit breaker"            | "Open (embedding paused)" means embedding is paused                        |
| "Embedded / chunks"          | Chunks embedded out of the total                                           |
| "Queued jobs", "Failed jobs" | Jobs waiting and jobs that failed                                          |

Click "Refresh" for the latest state.

### Rebuild the index {#rebuild}

Requires "Rebuild knowledge index". Use it when search results are clearly incomplete or a document has been "Index failed" for a long time:

1. Under "Rebuild index", choose a space or enter a single document's ID. With both filled in, only that one document is rebuilt; with neither you are asked to "Select a space or enter a document ID".
2. Click "Rebuild index" and confirm. It reports "Queued N documents".

Published versions within the selected scope are re-chunked and queued for embedding; search results may be briefly incomplete meanwhile.

### Search logs {#logs}

"Search logs" records each search's query, user, source ("Web", "Assistant", "Related panel"), hit count, feedback and duration. Filter with "No result only" to find what people cannot find; filter by "Query" and "Source" as well. A "Duration" followed by "degraded" means vector search was unavailable for that search and only full text was used. Logs are kept 90 days by default.

## Knowledge Stats {#stats}

[Knowledge Stats](/knowledge/stats) requires "Knowledge Admin". Choose the last 7, 30 or 90 days at the top of the page.

- "Spaces", "Published", "Drafts", "Chunks", "Review overdue" and "Pending review" are current total counts and do not change with the selected range.
- "Searches", "No-result searches", "Helpful" and "Not helpful" cover the selected range.
- "Frequent no-result queries (knowledge gaps)" lists terms often searched with no results; schedule new documents accordingly.

## FAQ {#faq}

### A published document cannot be found in search {#faq-not-found}

Check in order: the document's status is "Published" and not "Pending review" or "Archived"; its "Index" in the detail is "Indexed"; the search was not limited to another space. When indexing keeps failing, ask an administrator to [rebuild the index](#rebuild).

### No "Edit" or "Publish" button {#faq-no-button}

Two things must hold together: your role has "Write documents", and your access in the space is "Write" or above. An archived document must be restored before editing. "Publish" additionally appears only when there is something to publish and the document is not "Pending review", see [Publish](#publish).

### My submission was rejected and I cannot see why {#faq-rejected}

After a rejection the document leaves "Pending review" and your changes are kept. Open the document detail; below the notice "The review was rejected. Revise the document according to the review comment and submit it again." is the "Review note" the reviewer wrote. When you do not see the notice, first confirm your access in the space is "Write" or above; it also disappears once the document is submitted or published again. Revise per the note and submit again with "Publish".

### Opening a document says it does not exist or no permission {#faq-no-access}

The document was deleted, or its space is "Restricted" and you are not on its access list — ask the space owner for access. It may also be a never-published draft: such drafts open only for the document owner and people with "Write" or above in the space.

### The search page says vector search is unavailable {#faq-degraded}

This time the results come from full-text search only; keyword matches still appear, but matches by meaning will be missing. When it keeps happening, ask an administrator to check "Index status" in [Knowledge Admin](/knowledge/admin).
