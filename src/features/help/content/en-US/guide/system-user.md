# Users and departments

Users are the accounts that sign in to the system; departments are the organisation structure. The two are maintained in [Users](/system/user) and [Departments](/system/dept) respectively. What a user can do is decided by the roles bound to them, see [Roles and permissions](system-role.md).

Opening these two pages requires the matching page permissions "Users" and "Departments". Each button on the pages also has its own action permission (for example "Create User", "Reset Password"); buttons without permission are not shown.

## User list {#user-list}

The list is ordered by creation time, newest first, and shows username, nickname, email, phone, departments, gender, admin, two-step, status and creation time. There is a copy icon next to the username. At the top you can filter by three conditions:

- "Search": fuzzy match on username, nickname, email or phone.
- "Departments": pick a department and all of its sub-departments are included. Disabled departments can be picked too.
- "Status": Active, Disabled, Suspended, Resigned.

The "Admin" column shows whether the account is a "Super admin" or a "Regular user". Super administrators are not subject to role limits and hold every permission.

The "Two-step" column shows whether sign-in two-step verification is on for the account ("On" or "Off"). Two-step verification is turned on by the user in their own account settings; an administrator cannot turn it on for them, see [Two-step verification](system-identity.md#mfa). Accounts marked "Machine account" in the "Administrator" column are built-in machine accounts (such as the built-in agent account): they cannot sign in interactively and are exempt from mandatory two-step verification; the mark comes from built-in data and cannot be set on a page.

The actions on each row and the permissions they need are listed below. Without the permission the entry is not shown; with none of the action permissions the whole action column is hidden.

| Action                                    | Entry                                                        | Permission required           | When it is not available                                                                                                     |
| ----------------------------------------- | ------------------------------------------------------------ | ----------------------------- | ---------------------------------------------------------------------------------------------------------------------------- |
| [Edit](#edit-user)                        | "Edit" in the row                                            | "Edit User"                   | The other person is a super administrator and you are not (hidden)                                                           |
| [Reset password](#reset-password)         | "More → Reset password"                                      | "Reset Password"              | Your own account; a super administrator when you are not one (disabled); they hold roles you do not hold (refused on submit) |
| [Reset two-step verification](#reset-mfa) | "More → Reset two-step verification", only when theirs is on | "Reset Two-step Verification" | Your own account; a super administrator when you are not one (disabled); they hold roles you do not hold (refused on submit) |
| [Role binding](#bind-role)                | "More → Role binding"                                        | "Bind Roles"                  | None, but the roles you can grant are capped                                                                                 |
| [Change status](#user-status)             | "More → Change status"                                       | "Change Status"               | Your own account; a super administrator when you are not one (disabled)                                                      |
| [Delete](#delete-user)                    | "More → Delete"                                              | "Delete User"                 | Your own account; a super administrator when you are not one (disabled)                                                      |

Hovering over a disabled menu item shows the reason: "This action cannot be performed on your own account" or "Super admin accounts can only be managed by a super admin".

## Create a user {#create-user}

Requires the "Create User" permission.

1. Click "Create user" at the top left of the list.
2. Fill in the form as below.
3. Submit.

| Field                      | Required | Description                                                                                                                                       |
| -------------------------- | -------- | ------------------------------------------------------------------------------------------------------------------------------------------------- |
| Username                   | Yes      | 3-64 letters, digits, underscores or hyphens; must be unique and cannot change after creation                                                     |
| Password, Confirm password | Yes      | 8-64 characters; the two entries must match                                                                                                       |
| Nickname                   | Yes      | At most 64 characters                                                                                                                             |
| Gender                     | Yes      | Male, Female, Unknown; defaults to "Unknown"                                                                                                      |
| Email                      | No       | Must be a valid email and unique among users. Used for email notifications                                                                        |
| Phone                      | No       | 5-20 digits, may include `+`; must be unique among users                                                                                          |
| Super admin                | No       | Off by default. Only a super administrator can turn it on; everyone else sees it disabled                                                         |
| Departments                | No       | Several allowed, up to 20. Disabled departments cannot be selected                                                                                |
| Primary Department         | No       | Appears only when several departments are selected; defaults to the first one. Used as the default initiating department when starting a workflow |

A newly created user has the status "Active" and is automatically bound to the role tagged "Built-in" (out of the box this is 「默认角色」 (`default`), which carries no grants itself, see [Preset and built-in roles](system-role.md#preset)); apart from that they have no business permissions yet. Next bind roles with "More → Role binding" on their row.

When the submission fails, follow the message: pick another username, email or phone if it is already taken; reduce the departments if more than 20 were selected.

> [!WARNING]
> A super administrator can access and change everything in the system, including users, roles and sign-in methods. Authorise every day-to-day account through roles and leave this switch off.

## Edit a user {#edit-user}

Requires the "Edit User" permission. Click "Edit" on the row to change nickname, email, phone, gender, the super admin switch, departments and the primary department; the field rules are the same as in [Create a user](#create-user). Username and password are not changed here: the username cannot be changed, and the password goes through [Reset password](#reset-password).

- Clearing email or phone and saving removes it.
- Departments are replaced as a whole: after saving, the user belongs only to the departments selected in the form. If the primary department is removed from the selection it is cleared and the first department is used.

Changing the "Super admin" switch requires you to be a super administrator yourself, and you cannot change your own; otherwise the switch is disabled. Turning it off ends the other person's sessions and they must sign in again.

Super admin accounts can only be managed by super administrators: when you are not one, their rows have no "Edit", and "Reset password", "Change status" and "Delete" under "More" are disabled.

## Bind roles {#bind-role}

Requires the "Bind Roles" permission.

1. Click "More → Role binding" on the row.
2. Tick roles under "Bound roles", up to 100. Options read "role name (role code)"; the ones already ticked when it opens are the user's current roles.
3. Save. Saving replaces the whole set: unticking a role unbinds it.

Roles marked "· built-in" are bound by default and cannot be unbound.

When you are not a super administrator you can only grant roles you hold yourself; the others are disabled in the options. Roles the user already has can be kept or removed.

A role in the "Disabled" status can be bound too, but it brings no permissions until re-enabled. When a user has several roles, the permissions are the union of those roles, see [How permissions take effect](system-role.md#effective). If the other person is already signed in, menus and buttons follow the new roles only after they refresh the page.

## Reset a password {#reset-password}

Requires the "Reset Password" permission. Click "More → Reset password", enter the new 8-64 character password and click "Reset". The reset ends the other person's sessions at once; every device needs the new password to sign in again. You have to tell them the new password yourself; the system does not notify them.

You cannot reset your own password; change it in your account settings. When you are not a super administrator you can only reset accounts whose roles do not exceed your own: when they hold roles you do not hold, the submission fails with "You cannot reset this user's password: they hold roles you do not hold, or they are a super admin".

Users who know their current password can change it themselves in account settings, see [Change password](system-identity.md#change-password).

## Reset two-step verification {#reset-mfa}

When a user loses the authenticator or the key and has used up the recovery codes, an administrator resets it. Requires the "Reset Two-step Verification" permission. Click "More → Reset two-step verification" and confirm. This entry appears only when theirs is already on.

The reset clears their authenticator app, all passkeys and recovery codes, releases the limit from repeated failed verifications, and signs out their sessions: pages already open do not close at once; they are asked to sign in again at the latest when the access token expires (15 minutes by default). If you suspect the account is being used by someone else, [reset the password](#reset-password) at the same time, which takes effect immediately. Afterwards the user signs in with the password alone until they turn two-step verification on again; when the deployment requires it, they will be asked to turn it back on at the next sign-in.

> [!WARNING]
> A reset temporarily removes one layer of protection from the account. Confirm by phone or in person that the request really comes from the user before acting.

The limits are the same as for resetting a password: you cannot reset your own, yours is managed in account settings; a super administrator's can only be reset by a super administrator; and when you are not a super administrator you can only reset accounts whose roles do not exceed your own.

## Change status {#user-status}

Requires the "Change Status" permission. Click "More → Change status", pick the target status in the submenu and confirm. The current status is disabled in the submenu.

| Status    | Can sign in | Suggested use                               |
| --------- | ----------- | ------------------------------------------- |
| Active    | Yes         | Normal use. New users are in this status    |
| Disabled  | No          | Administrator disables the account          |
| Suspended | No          | Temporary pause, for example a long leave   |
| Resigned  | No          | Archive the account after the person leaves |

The four statuses can be switched freely in any direction:

- From "Active" to Disabled, Suspended or Resigned: the account cannot sign in and its current sessions end at once. The three have the same effect and differ only in the marker shown to administrators.
- Back to "Active": the user can sign in again; the roles and departments are still there.
- An account that is not "Active" has two more effects: workflows skip them while they are a department leader, and they cannot be found when adding department members or choosing leaders.

Your own account's status cannot be changed.

When someone leaves, prefer changing the status over deleting: the account is kept and the operator in historical records still matches.

## Delete a user {#delete-user}

Requires the "Delete User" permission.

1. Click "More → Delete" on the row.
2. Confirm in the "Delete user" dialog.

After the deletion:

- The account can no longer sign in and its current sessions end at once.
- All role bindings, departments and department leader positions of the user are removed.
- Historical records (operation log, tickets, workflow records, …) are kept and still name them as the operator.
- The deletion cannot be undone on the page; the account no longer appears in the user list.

You cannot delete your own account. When you are not a super administrator you cannot delete a super administrator's account.

> [!WARNING]
> Deleting does not hand over the workflow items still waiting on this user. Assign them to someone else first, see [Handing over items](workflow-ops.md#handover). To keep someone from signing in only for a while, use [Change status](#user-status) instead of deleting.

## Department list {#dept-list}

[Departments](/system/dept) shows the organisation structure as a tree, without pagination, listing department name, department code, leaders, member count, status, sort order and update time. Everything is expanded on first open. Filter by "Search" (department name or code) and "Status"; filtering keeps and auto-expands the ancestors of the matches.

- Leaders appear as tags, at most 3 directly, the rest collapsed into "+N"; hovering shows the list. A tag in warning colour means that leader's account is no longer active and workflows will skip them.
- "Members" is the number of people directly in the department, excluding sub-departments. Click the number to open the member drawer.

The actions on each row: "Add Sub-department" (requires the "Create Department" permission), "Edit" ("Edit Department"), "Members" ("Manage Department Members"), "Delete" ("Delete Department").

## Create and edit departments {#edit-dept}

Creating requires the "Create Department" permission, editing the "Edit Department" permission.

1. Click "Create Department" at the top left for a root department, or "Add Sub-department" on a row to create a child under it (the "Parent Department" is preselected). To edit, click "Edit" on the row.
2. Fill in the form as below.
3. Submit.

| Field             | Required | Description                                                                                                                                                                                 |
| ----------------- | -------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Department Name   | Yes      | At most 64 characters; unique among siblings under the same parent                                                                                                                          |
| Department Code   | No       | 2-64 letters, digits, underscores or hyphens; globally unique                                                                                                                               |
| Parent Department | No       | Leave empty for a root department. Disabled departments cannot be selected; when editing, neither the department itself nor its children can be                                             |
| Sort              | No       | Integer 0-9999, default 0. Siblings are ordered by the value ascending                                                                                                                      |
| Leaders           | No       | Several allowed, up to 20, kept in the selected order. Search by username or nickname; only users in "Active" status can be picked. A leader does not have to be a member of the department |
| Status            | No       | Only when editing: Enabled, Disabled. New departments are "Enabled"                                                                                                                         |
| Description       | No       | At most 255 characters                                                                                                                                                                      |

A disabled department stays in the tree with its members and leaders; in department selectors everywhere it shows as "department name (Disabled)" and cannot be picked, so users can no longer be added to it and no department can be created under it.

Changing the "Parent Department" in the editor moves the department together with all of its sub-departments. Saving moves first, then saves the other fields: when the move succeeds but the rest fail, the department is already in its new position — correct them and save again.

Departments have these limits; submitting fails when one is violated:

| Limit             | Value                                                     |
| ----------------- | --------------------------------------------------------- |
| Depth             | At most 10 levels; a root department is level 1           |
| Total departments | At most 2000                                              |
| Department name   | Unique among siblings under the same parent               |
| Department code   | Globally unique when filled in                            |
| Moving            | A department cannot be moved under itself or its children |
| Leaders           | At most 20 per department                                 |
| User departments  | At most 20 per user                                       |

When moving a department with children, the deepest level after the move must not exceed 10 either.

## Manage department members {#dept-member}

Click a row's member count to view members; adding and removing members requires the "Manage Department Members" permission. With it, the row gets a "Members" entry and the drawer has "Add Members" and "Remove".

The member drawer shows 10 people per page with username, nickname, departments and status. Tick "Include sub-departments" to also list members of sub-departments. Members not in the current department then have no "Remove"; use the department they belong to.

- Add: click "Add Members", search and select users by username or nickname, up to 100 at a time, only users in "Active" status. Users already in the department are skipped. When a user has no primary department yet, the department they are added to becomes it.
- Remove: click "Remove" on the row and confirm. When the removed one was their primary department and they belong to others, the earliest joined department becomes the new primary.

A user belongs to at most 20 departments. The departments can also be maintained in [Edit a user](#edit-user); both places have the same effect.

## Delete a department {#delete-dept}

Requires the "Delete Department" permission.

1. Empty the department first: move the sub-departments elsewhere or delete them one by one, and remove the members under [Manage department members](#dept-member). It can be deleted only when "Members" is 0 and there are no sub-departments.
2. Click "Delete" in the row's action column.
3. Confirm in the dialog.

With sub-departments or members still under it, the confirmation ends with a message that it cannot be deleted.

## FAQ {#faq}

### No "Create user" button or action column in the list {#faq-no-action}

Your role has only the page permission, not the action permissions. Ask an administrator to tick the actions the role needs in [Roles](/system/role), see [Grant permissions to a role](system-role.md#grant).

### A user forgot the password {#faq-forgot}

The sign-in page has no password recovery; an administrator with the "Reset Password" permission handles it as in [Reset a password](#reset-password).

### A user lost the authenticator and cannot sign in {#faq-mfa-lost}

Have them sign in first with a recovery code or a passkey in the second step. When neither exists, follow [Reset two-step verification](#reset-mfa) and confirm their identity before resetting.

### A new user sees almost nothing after signing in {#faq-empty}

The new user has no role with permissions bound yet. Bind one as in [Bind roles](#bind-role), then have them refresh the page.
