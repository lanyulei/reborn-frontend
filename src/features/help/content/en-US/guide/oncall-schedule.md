# Schedules and overrides

This page follows the order of real use: create a group, add members, create a schedule, read the calendar, override, send notifications, share the calendar. Concepts and permissions are in [On-call overview](oncall-overview.md).

Besides the matching permission, the editing actions below also require you to be an "Admin" of the group (super administrators excepted); otherwise the button is greyed out with "Group admin required".

## Create a group and add members {#group}

1. Open [Groups](/oncall/group), click "New group", and fill in the "Group name" (required, up to 64 characters, unique) and the "Description" (up to 255 characters). Requires the "Create group" permission.
2. After creation you land in the group detail and become its admin automatically. Switch to the "Members" tab and click "Add members"; requires the "Manage members" permission.
3. Search by username or nickname under "Users" and pick people, at most 50 at a time. Users already in the group cannot be picked, and disabled users cannot be added. Then choose the "Role", "Member" or "Admin"; the default is "Member".

In the member list, "Make admin" and "Make member" change the role, and "Remove" takes a person out of the group. Note that:

- A group keeps at least one admin.
- A member still on a schedule's rotation cannot be removed directly; take them off the schedule's list first. Someone with unfinished overrides cannot be removed either; revoke those overrides first. These are the members shown as "In rotation" in the "Rotation" column of the member list.
- "Unavailable" next to a name means that user is disabled or has left and can no longer be on call; update the rotations of their schedules.

The group name and description can be changed with "Edit" on the group's row in the list or at the top right of the group detail, requiring the "Edit group" permission; "Delete" requires the "Delete group" permission and fails while the group still has schedules. A group holds at most 200 members.

The group list searches by "Group name", and setting "Scope" to "Only my groups" shows only your own groups. The list shows "Members", "Schedules" and "My role" (admin or member in each group; empty when you are not in it).

## Create a schedule {#schedule}

Click "New schedule" on the "Schedules" tab of the group detail; requires the "Manage schedules" permission.

| Field           | Description                                                                                                                                                      | Default and limits                                                              |
| --------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------- |
| Name            | For example "Production on-call"                                                                                                                                 | Required, up to 64 characters, unique within the group                          |
| Time zone       | Handover and daily digest times are computed in this zone's local time, so they do not drift across daylight-saving changes                                      | Required, defaults to your browser's zone                                       |
| Rotation period | How often the person changes, in days or weeks                                                                                                                   | Required, defaults to every 1 week; 1-30 days, 1-4 weeks                        |
| First handover  | In the schedule's time zone. The starting person goes on call at this moment, handovers repeat at this time every period; it is also the daily handover time     | Required, defaults to next Monday 10:00                                         |
| Rotation        | Click "Add a member to the end" to pick from group members. List order is rotation order; reorder with "Move up" and "Move down", remove with "Remove from list" | 1 to 50 people, each person at most once                                        |
| Starting person | Who goes on call at the first handover; the list order follows from there                                                                                        | Defaults to the first in the list                                               |
| Backup          | With it on, every shift also has a backup: the person after the primary in the list                                                                              | On by default; primary and backup must differ, so at least 2 members are needed |
| Generate ahead  | How many days of future shifts are generated, topped up automatically every day                                                                                  | Required, defaults to 60, 7-180 days                                            |
| Shift reminders | Notify the person before their shift starts. "At handover", 15 or 30 minutes, 1, 2 or 12 hours, 1, 2 or 7 days ahead are available                               | Off by default, at most 2                                                       |
| Daily digest    | The today's-on-call digest goes out at this time every day (schedule time zone); a notification route must deliver it to a group                                 | Off by default                                                                  |
| Description     | Free-form note                                                                                                                                                   | Up to 255 characters                                                            |

After filling it in, click "Create" and the shifts are generated at once.

The schedule list shows each schedule's "Rotation", "People", "Backup", status and "Generated until". With the calendar permission, "Calendar" on a row opens that schedule's calendar, and "View calendar" at the top right of the group detail opens the group's calendar. A group holds at most 50 schedules.

> [!TIP]
> Not sure what the rules will produce? After saving, click "Preview" on the row. The preview computes the shifts and issues for the next 30, 60 or 90 days from the current settings, excluding existing overrides.

## Edit, disable and delete a schedule {#schedule-edit}

- "Edit": saving regenerates every automatic shift that has not started; the current shift, past shifts and overrides are untouched.
- When the rotation list or period changes, the rotation restarts. The form prefills the "First handover" with the end of the current shift and the "Starting person" with whoever follows the current primary in the new list; adjust as needed before saving.
- "Disable" under "More": the current shift ends at once and every upcoming shift is removed; enabling it again regenerates shifts from the settings. While disabled it cannot be overridden and notifications cannot be sent.
- "Delete" under "More": the shifts are removed with it and its public links stop working. Deletion cannot be undone.

All of these require the "Manage schedules" permission and group admin, and each one is recorded in the [Change log](#logs).

> [!WARNING]
> A schedule may be referenced by alert rules, escalation policies or incident configuration. While it is disabled or deleted there is no one on call, and related notifications and assignments find nobody. Check before you act.

## The on-call calendar {#calendar}

The [Calendar](/oncall/calendar) shows one schedule at a time. Pick the "Group" and "Schedule" at the top; the selection is kept in the URL, so you can send the link to a colleague.

- "On call now": the current primary, backup and "Next handover" time; "No one" when empty, and "No upcoming shift" when nothing follows.
- Scheduling issues: when the current range has any, the top of the calendar summarises "N scheduling issues in this range" and lists the earliest 5; their meanings are in [Scheduling issues](oncall-overview.md#issues).
- "N alerts while on call": shown with the Monitoring "Alerts" menu permission, listing per shift how many alerts were notified to the person on call.
- People filter: "Anyone" by default, or one specific person; "My shifts" shows only your own.
- "Month": a month grid, paged with "Previous month", "Next month" and "This month". Entries tagged "P" and "B" are the primary and backup, overridden entries have their own colour, dates with issues are marked red, and hovering shows that day's issues.
- "List": shifts over time with "Time", "Role", "On call", "Source", "Originally" and "Reason". The date range can be changed, up to 100 days.

Click a shift in the month view, or "View" in the list, to open the shift detail: schedule, role, person, time and source; an overridden shift also shows "Originally" and the reason. "Unavailable" after the person means that user is disabled or has left. Times on the page always follow your browser's zone.

## Overrides {#override}

Overrides handle temporary changes such as leave or travel. They require the "Override / revoke shifts" permission and admin of the group that owns the schedule. There are three entry points: the "Override" button at the top right of the calendar, "Override" in the shift detail, and "Override" on an unfinished shift in the list.

1. Pick the "Role": primary or backup.
2. Pick who is "Covered by": only available members of the group.
3. Pick the "Dates": overrides are whole days, both selected dates included, handing over at the schedule's handover time every day; not earlier than the current on-call day.
4. Fill in the "Reason" if needed (up to 255 characters) and submit.

Afterwards those days show as overridden on the calendar, the shift detail shows "Originally", and both the covering person and the original receive an override-change notification. Overriding an already-overridden date swaps in the new person, and the person replaced is notified too.

A submission is refused when:

- The covering person already has the other role on those dates (primary and backup of one period must differ), or those days are already entirely theirs.
- The schedule is disabled.
- The dates go past "Generated until"; raise the schedule's "Generate ahead" first.
- A backup was chosen but the schedule does not have "Backup" on.

To cancel an override, open the shift's detail, click "Revoke override" and confirm; the period returns to the generated schedule. Finished shifts can be neither overridden nor un-overridden.

### Assign on-call {#assign}

When a day from today onwards is still missing a primary or a backup in the month view, clicking the date opens "Assign on-call", where you fill in the "Primary", "Backup", "Dates" and a "Note" in one go. Only the roles still missing that day are asked for.

When clicking shows a hint instead of the dialog, follow the hint: no schedule matches the current filters, you are not the group's admin, the schedule is disabled, or the date is beyond the generated range (raise the schedule's "Generate ahead"). The entry point is not offered while filtering by a person or inside "My shifts".

## Send an on-call notification manually {#send-notify}

When an automatic notification did not go out, a group admin can send it again. Click "Send notification" under "More" on the schedule's row:

1. Pick the "Type":
   - "Shift reminder": then pick the "Shift", "Current shift" or "Next shift"; "Recipients" lists its primary and backup.
   - "Daily digest": the recipients are decided by the notification route, usually a group bot; the content is today's primary and backup.
2. Click "Send" and confirm.

This sends a real notification through the same notification routes and channels as the automatic ones. Each type can be sent manually once per minute per schedule, and it does not affect later automatic notifications. After sending, the dialog stays in place showing the delivery results, with the reason when nothing went out, for example suppressed by a silence rule, no matching route, or the recipient having no usable address. For further troubleshooting see [Troubleshooting deliveries](notify-rule.md#trace).

It cannot be sent when:

- The schedule is disabled.
- For a "Shift reminder" the chosen shift has nobody to notify: nobody on call now, no next shift, or the person is disabled.
- The same type was already sent manually within a minute.

Requires the "Manage schedules" permission and group admin. Every manual send is recorded in the [Change log](#logs).

## Public links {#share}

A public link is a read-only on-call calendar web page that needs no sign-in, suited for business partners or outside collaborators.

- Group or schedule scope: on the "Public links" tab of the group detail, choose "Whole group" or a schedule in the dropdown, then click "New public link". Requires the "Manage public links" permission.
- Personal scope: click "My public links" in the calendar; these links contain only your own shifts. Requires the "Manage my public links" permission.

When creating one, fill in:

| Field      | Description                                                          | Default and limits                       |
| ---------- | -------------------------------------------------------------------- | ---------------------------------------- |
| Name       | Say who it is for, e.g. "Calendar for the business team"             | Required, up to 64 characters            |
| Show phone | Anyone holding the link will see the phone numbers of people on call | Off by default                           |
| Expires    | The link stops working at expiry and is listed as "Expired"          | Empty means never; must be in the future |

After creation a dialog shows the web address to copy; "View address" reopens it at any time.

- "Reset": the old link stops working at once; share the new address with its users.
- "Revoke": the link stops working at once and cannot be restored.

The list shows the name, whether phone numbers are shown, expiry, last access, creator and creation time; "Last accessed" helps judge whether a link is still in use. A scope holds at most 20 public links. Group- and schedule-scoped links can be created, viewed, reset and revoked only by group admins; personal links are managed by their owner.

Whoever opens the link sees a read-only month calendar: the title, the scope (group, schedule or personal) and the "Read-only" mark, then each day's primary and backup, in their own browser's time zone. A group-scoped link can switch between the group's schedules on the page. There are no actions such as overriding, and no scheduling issues are shown; one month at a time, paged back and forth. A link that does not exist, has expired or was revoked shows "Link unavailable", and so does one whose group or schedule was deleted. Too many hits from the same address are refused for a while; try again later.

> [!WARNING]
> Anyone holding the link can view the on-call calendar without signing in, and with "Show phone" on they also see the phone numbers. Share it only with those who need it, and reset it at once if it leaks.

## Change log {#logs}

The "Change log" tab of the group detail lists, over time, everything that happened in the group: groups created and edited, members added, re-roled and removed, schedules created, edited, enabled, disabled and deleted, notifications sent manually, overrides made and revoked, and public links created, reset and revoked. Each record has an "Operator" and a "Summary"; when you need to know "who changed the roster", look here.

## FAQ {#faq}

### Dates are marked red on the calendar {#faq-issue}

Red means that day has a scheduling issue; hover to see which one, meanings in [Scheduling issues](oncall-overview.md#issues). Usual fixes:

- "No one on call": no primary was generated that day. Click the date to assign on-call.
- "On-call user unavailable": that account is disabled or has left. Take them off the rotation and override the generated shifts with someone else.
- "Primary and backup are the same person", "Double-booked across schedules": override the conflicting dates with another person.

### The person on call did not get a shift reminder {#faq-no-remind}

1. Confirm the schedule has "Shift reminders" configured and is enabled.
2. Look above the "Schedules" tab of the group detail for "On-call notifications cannot be delivered"; if present, follow it and add the missing route or channel in Notifications.
3. Resend once with "Send notification"; the delivery results in the dialog show which step it stuck on.

### A member cannot be removed {#faq-remove-member}

They are still on some schedule's rotation, they have unfinished overrides, or they are the group's only admin. Take them off the schedule list first, revoke their overrides, or make another member admin first.

### A group cannot be deleted {#faq-delete-group}

A group that still has schedules cannot be deleted; delete the schedules first. Deleting the group removes the memberships with it.

### Assigning says the date is beyond the generated range {#faq-out-of-range}

The system only generates shifts within the "Generate ahead" days. Edit the schedule, raise that number, save, and assign again.
