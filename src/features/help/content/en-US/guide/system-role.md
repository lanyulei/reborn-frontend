# Roles and permissions

Permissions are not granted to users directly; they are granted to roles, and roles are bound to users. Roles are maintained in [Roles](/system/role), which requires the "Roles" page permission.

The whole process has three steps: [Create a role](#create-role) → [Grant permissions to a role](#grant) → bind it to users in Users, see [Bind roles](system-user.md#bind-role).

## What a permission is made of {#model}

A role's permissions have four parts:

| Type            | What it controls                                    | Where it is set                                                   |
| --------------- | --------------------------------------------------- | ----------------------------------------------------------------- |
| Pages           | Which menus and pages are visible                   | The menu tree on the left of the permission page                  |
| Page elements   | Which actions the page offers: create, edit, delete | The "Page elements" tab of the permission page                    |
| API permissions | Which APIs the server allows                        | The "API permissions" tab of the permission page                  |
| Data scope      | Which part of the data can be managed               | The "Kubernetes scope" tab and the role's "Notify business scope" |

The first three come as a set: ticking a page or a page element automatically ticks the APIs they use, so API permissions usually need no separate attention.

Ticking only the page and none of its page elements is read-only access to that page.

## How permissions take effect {#effective}

- When a user has several roles, the permissions are the union of all roles in the Enabled status. Roles in the "Disabled" status do not count.
- Super administrators are not subject to role limits and have every page and action. They are set in [Users](/system/user), see [Create a user](system-user.md#create-user).
- The top-bar groups and the sidebar show only pages you have permission for. A module none of whose pages you have permission for does not appear.
- Without an action permission the matching button is not shown.

After role permissions change, signed-in users must refresh the page for menus and buttons to follow the new permissions.

## Preset and built-in roles {#preset}

The system ships with two kinds of roles; do not confuse them:

| Kind          | Roles out of the box (role code)                                                                                                                | Traits                                                                                                                                                             |
| ------------- | ----------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| Preset roles  | Read-only viewer (`builtin_viewer`), Operations engineer (`builtin_ops`), Developer (`builtin_developer`), On-call responder (`builtin_oncall`) | Page and action permissions are already arranged; bind them as they are. Not bound automatically; editable and deletable                                           |
| Built-in role | 「默认角色」 (`default`)                                                                                                                        | Carries the "Built-in" tag after the name and is bound to every user automatically; on a fresh installation it only allows submitting and viewing your own tickets |

Preset roles contain only page, page element and API permissions, no data scope: Kubernetes clusters and namespaces, the visible range of the CMDB, monitoring rule groups and so on still have to be granted separately in each module's documentation. How to use the preset roles is in [Initial setup](setup.md#users).

The built-in role suits permissions everyone should have: once a super administrator grants them, every user gains them; signed-in users get them after refreshing the page.

A role whose name carries the "Built-in" tag differs in three points:

- It is bound to users by default and cannot be unbound in role binding.
- Only a super administrator can edit it and change its grants. Others see no "Edit" and "Permissions" for it in the list; opening its permission page by address shows "This is a built-in role; only super admins can change its permissions. The content below is read-only." at the top, with the checkboxes disabled and no "Save".
- It cannot be deleted.

## Role list {#role-list}

The list of [Roles](/system/role) is ordered by creation time, newest first, and shows role name, role code, status, notify business scope, creation time and update time. Built-in roles carry the "Built-in" tag after the name; there is a copy icon next to the role code. Filter by "Search" (role name or code, fuzzy match) and "Status" (Enabled, Disabled).

| Action      | Permission required | Description                                                                                                                    |
| ----------- | ------------------- | ------------------------------------------------------------------------------------------------------------------------------ |
| Create role | "Create Role"       | Top left of the list, see [Create a role](#create-role)                                                                        |
| Edit        | "Edit Role"         | See [Edit, disable and delete roles](#edit-role). Only super administrators see it for built-in roles                          |
| Permissions | "Grant Permissions" | Opens the role permission page, see [Grant permissions to a role](#grant). Only super administrators see it for built-in roles |
| Delete      | "Delete Role"       | Not available for built-in roles                                                                                               |

With none of the three row permissions the action column is hidden.

## Create a role {#create-role}

Requires the "Create Role" permission.

1. Click "Create role" at the top left.
2. Fill in the form as below.
3. Submit.

| Field                 | Required | Description                                                                        |
| --------------------- | -------- | ---------------------------------------------------------------------------------- |
| Role name             | Yes      | At most 64 characters                                                              |
| Role code             | Yes      | 2-64 lowercase letters, digits or underscores; unique and immutable after creation |
| Status                | No       | Enabled or Disabled; defaults to "Enabled"                                         |
| Notify business scope | No       | Usually left empty; the meaning is in [Notify business scope](#biz-scope)          |

A new role has no permissions. Grant them in the next section, then bind the role to users in [Users](/system/user), see [Bind roles](system-user.md#bind-role).

## Grant permissions to a role {#grant}

Requires the "Grant Permissions" permission. Click "Permissions" on the row to open the role permission page. The left side is the menu tree on a card titled with the role name; the right side shows the selected page with three tabs: "Page elements", "API permissions" and "Kubernetes scope". Click "Roles" in the breadcrumb to return to the list.

1. In the menu tree on the left, tick the pages this role may access. Ticking a group selects all pages under it.
2. Click a page's name (not its checkbox) to switch the right side to that page.
3. On the "Page elements" tab, tick the actions to allow. The question mark next to an element lists the APIs it uses.
4. Repeat steps 2 and 3 for the other pages.
5. Click "Save" at the top right of the card on the left and confirm.

Saving is a full overwrite: the current selection replaces all the role's existing permissions. On success it says "Permissions saved". Ticks not followed by "Save" before leaving the page are lost.

Every save of permissions produces a `permission.change` notification event (business `core`). To notify the people concerned about permission changes, create a route and a channel for the `core` business in Notifications, see [Built-in event types](notify-overview.md#event-types).

Someone without the "Grant Permissions" permission who opens the permission page by address can browse it but has no "Save".

When the page opens with "Failed to load permissions", click "Retry" first. Nothing can be saved before the permissions load, to avoid wiping the existing permissions.

### Which permissions you can grant {#grant-ceiling}

When you are not a super administrator, you can only grant permissions you hold yourself:

- Every page, page element and API you tick must be one you hold through a role in the Enabled status. One item beyond that fails the whole save with a no-permission message.
- Permissions the role already has may stay as they are; they do not count as newly granted. So you may untick things on a role someone else configured, even permissions you do not hold yourself.
- The permission page does not disable items you cannot grant; that is only checked on save. When the save fails, untick the ones you do not hold and save again, or ask a super administrator to do it.

Super administrators are not subject to this limit.

> [!NOTE]
> Ticking a page element without ticking the page it belongs to automatically includes that page on save.

### API permissions {#grant-api}

The "API permissions" tab lists the APIs the selected page involves; ticking one grants it. The question mark next to an API name shows its path and method. The tag after each API says where it comes from: "Page default" is an API needed just to open the current page, "Page default · <page name>" means it is also the default of another page, and the rest are page element names.

- APIs ticked automatically with a page or page element are locked and cannot be unticked manually. Untick the page or page element and the API is unticked and unlocked automatically.
- When the same API is used by several pages or elements, it stays ticked as long as one of them is in use.
- You may also tick an API manually, opening the API without showing the matching button. Manually ticked APIs are not affected by changes to pages and elements.

### Concurrent edits {#grant-conflict}

On save, when the role's permissions were changed by someone else while you were editing, "Changed by Someone Else" pops up. Choose "Load latest (discard mine)" to start over, or "Overwrite" to replace their changes with yours.

## Kubernetes data scope {#k8s-scope}

Page permissions only decide whether the Kubernetes pages open; which clusters and namespaces you can work on is decided by the data scope. It is set on the "Kubernetes scope" tab of the role permission page, does not interfere with the page and API grants on the left, and is saved separately.

1. Click "Add row". A new row defaults to "All namespaces" at the "Read-only" level.
2. Select a cluster.
3. Select "All namespaces", or select "A namespace" and enter its name.
4. Pick the "Level": Read-only, Developer, Namespace admin, Cluster admin.
5. Click "Save scope". It takes effect about 10 seconds after saving.

To drop a row, click the delete icon at its end and click "Save scope". A role has at most 500 rows.

The four levels map to these permissions in the cluster, from smallest to largest:

| Level           | What it allows                                                                                                               |
| --------------- | ---------------------------------------------------------------------------------------------------------------------------- |
| Read-only       | View most resources in scope, change nothing. Secret contents are not visible                                                |
| Developer       | Above Read-only: create, change and delete workloads, configs, services and other common resources; debug containers allowed |
| Namespace admin | Above Developer: manage the remaining resources in the namespace; cannot create or change roles and role bindings in it      |
| Cluster admin   | Every permission in the cluster, including cluster-scoped resources such as nodes and namespaces                             |

Every level includes read-only viewing of cluster-scoped resources. Button permissions and the level are two layers; both must be satisfied to act, see [Two layers of permissions](k8s-overview.md#permissions).

A few limits:

- Every row needs a cluster and a valid namespace name, otherwise it cannot be saved.
- "Cluster admin" can only be granted for all namespaces.
- Only one row per cluster and namespace.
- A namespace typed under "A namespace" that does not exist in the cluster makes the row ineffective until the namespace is created.
- The data scope of built-in roles can likewise only be changed by super administrators.

## Notify business scope {#biz-scope}

When creating or editing a role you can fill in a "Notify business scope" that limits which notification businesses the role can manage. Type a business id and press Enter; up to 64 items, no duplicates. Leave it empty for no limit; the list shows "Unrestricted". A business id is 1-64 lowercase letters, digits, underscores or hyphens — the "business" value of each record in Notifications, see [Business scope](notify-overview.md#biz-scope).

With several roles the union applies; any unrestricted role means unrestricted.

When you are not a super administrator and your own notify business scope is limited:

- A role that is currently "Unrestricted" can be narrowed to any scope.
- A role that currently has a limit can only be changed to values within your own scope, and its existing entries may stay; it also cannot be made unrestricted. Going beyond fails the save with a no-permission message.

## Edit, disable and delete roles {#edit-role}

- Edit (requires the "Edit Role" permission): change the role name, status and notify business scope; the code cannot be changed.
- Disable: set "Status" to "Disabled" in the editor. The role, its grants and its bindings are all kept; it just no longer gives users permissions. Suited to temporarily withdrawing a set of permissions.
- Re-enable: set "Status" back to "Enabled". When you are not a super administrator you must hold every page, page element and API permission of the role yourself to enable it; otherwise the save fails with a no-permission message and a super administrator is needed.
- Delete (requires the "Delete Role" permission): click "Delete" on the row and confirm. The role's grants are deleted and every user unbound from it; this cannot be undone.

A role has only the two statuses "Enabled" and "Disabled" and can switch between them. Editing a built-in role is limited to super administrators, and it cannot be deleted, see [Preset and built-in roles](#preset).

## FAQ {#faq}

### Pages ticked but the user still sees no menu {#faq-no-menu}

Confirm in order: "Save" was clicked and confirmed on the permission page; the role's status is "Enabled"; the role is bound to the user; they refreshed the page.

### Some API permissions are grey and cannot be unticked {#faq-locked}

They were ticked automatically with a page or page element. They unlock only after that page or element is unticked.

### The permission page shows "Other grants (not in this frontend catalog, kept as-is on save)" at the top {#faq-extra}

The role carries permission items this page does not know yet. They cannot be edited here and are kept as they are on save; nothing needs to be done.

### The Kubernetes pages open but no resources in the cluster show up {#faq-k8s}

The role has the page permissions but no data scope. Add the clusters and namespaces as in [Kubernetes data scope](#k8s-scope).

### Saving permissions says no permission {#faq-ceiling}

You ticked permissions you do not hold. Non-super administrators can only grant what they hold, see [Which permissions you can grant](#grant-ceiling). The same message when enabling a disabled role has the same cause, see [Edit, disable and delete roles](#edit-role).
