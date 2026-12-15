# On-call overview

On-call answers one question: whom to reach right now. You organise people into on-call groups, create schedules in each group, and the system rotates the primary and backup for every day automatically; Monitoring, Incidents and Workflow take whoever is on call from the schedule whenever they need to notify, assign or approve.

The hands-on steps are in [Schedules and overrides](oncall-schedule.md).

## Basic concepts {#concepts}

| Concept          | Description                                                                                                         |
| ---------------- | ------------------------------------------------------------------------------------------------------------------- |
| On-call group    | The people who take part in on-call, usually one team. Members are either "Admin" or "Member"                       |
| Schedule         | One rotation rule under a group: who takes part, how often the person changes, handover time. A group can have many |
| Rotation         | The members who rotate in the schedule; the list order is the rotation order                                        |
| Rotation period  | How often the person changes: in days (1-30) or weeks (1-4)                                                         |
| Shift            | One generated stretch of on-call: one person in one role for one period. Its source is "Scheduled" or "Override"    |
| Primary          | The first person responsible for the shift                                                                          |
| Backup           | Optional. With "Backup" on, every shift also has a backup: the person after the primary in the list                 |
| Override         | Temporarily hands some days to another person without changing the rotation. Revoking restores the generated result |
| Scheduling issue | A problem the system found, marked red on the calendar, see [Scheduling issues](#issues)                            |
| Public link      | A read-only on-call calendar page that needs no sign-in, to share with people outside the system                    |

On-call works in whole days: each on-call day runs from that day's handover time to the next day's.

## How shifts are generated and change {#flow}

1. After a schedule is saved, the system generates shifts from the "First handover" following the rotation list and period, as far ahead as the "Generate ahead" days, and tops them up automatically every day afterwards. How far they reach is shown as "Generated until" in the schedule list.
2. Shifts generated this way have the source "Scheduled". After an override is made for some days, those shifts get the source "Override" and record who was "Originally" on call; revoking the override restores the generated result.
3. Editing a schedule regenerates every automatic shift that has not started; the current shift, past shifts and overrides are untouched.
4. Disabling a schedule ends the current shift at once and removes every upcoming shift; re-enabling generates shifts again from the settings. Deleting a schedule removes its shifts.

A schedule is either enabled or disabled. A disabled schedule generates no shifts, sends no notifications and cannot be overridden, and other modules get no one from it.

## Count and length limits {#limits}

| Item                                                     | Limit                        |
| -------------------------------------------------------- | ---------------------------- |
| Members per group                                        | 200                          |
| Members added at once                                    | 50                           |
| Schedules per group                                      | 50                           |
| People in one rotation                                   | 50                           |
| Rotation period                                          | 1 to 30 days, 1 to 4 weeks   |
| Generated ahead                                          | 7 to 180 days                |
| Shift reminders per schedule                             | 2 lead times, 7 days at most |
| Public links per scope (a group, a schedule or a person) | 20                           |
| Group name, schedule name, public link name              | 64 characters                |
| Description, override reason                             | 255 characters               |
| Date range of the calendar "List" view                   | 100 days                     |

Group names must be unique; schedule names must be unique within their group.

## Menus and pages {#menu}

"On-call" has two menus:

| Page                         | Purpose                                                                                               |
| ---------------------------- | ----------------------------------------------------------------------------------------------------- |
| [Calendar](/oncall/calendar) | See who is on call in a schedule now and what comes next; override and assign shifts                  |
| [Groups](/oncall/group)      | Manage groups; click a group name to open its detail and maintain members, schedules and public links |

The group detail has four tabs: "Schedules", "Members", "Public links" and "Change log". Schedules have no menu of their own; they are created and edited inside the group detail.

## Permissions {#permissions}

A write action in On-call needs both: the matching permission in your role, and being an "Admin" of the group (super administrators are exempt from the group requirement). With only the first, the button is greyed out and hovering shows "Group admin required".

| Permission                 | What it controls                                                                              |
| -------------------------- | --------------------------------------------------------------------------------------------- |
| "Calendar"                 | Opening the on-call calendar                                                                  |
| "Override / revoke shifts" | "Override" and "Revoke override" in the calendar, and ad-hoc shift assignment                 |
| "Manage my public links"   | "My public links" in the calendar                                                             |
| "Groups"                   | Opening the group list and group detail                                                       |
| "Create group"             | "New group" in the group list                                                                 |
| "Edit group"               | Changing the group name and description                                                       |
| "Delete group"             | Deleting a group                                                                              |
| "Manage members"           | Adding members, "Make admin", "Make member", "Remove"                                         |
| "Manage schedules"         | Creating, editing, enabling, disabling and deleting schedules, and "Send notification"        |
| "Manage public links"      | Creating, viewing, resetting and revoking links in the "Public links" tab of the group detail |

Permissions are granted in [Roles](/system/role), see [Roles and permissions](system-role.md#grant). Group admins are set on the "Members" tab of the group detail and are unrelated to system roles. Whoever creates a group automatically becomes its "Admin", so members and schedules can be added right away.

## Scheduling issues {#issues}

The system checks the shifts generated by enabled schedules and marks the affected dates red when it finds any of the problems below. Above the calendar it summarises "N scheduling issues in this range" and lists the earliest 5:

| Issue                                  | Meaning                                                              |
| -------------------------------------- | -------------------------------------------------------------------- |
| No one on call                         | No primary in this period within the generated range                 |
| On-call user unavailable               | That person's account is disabled or they have left                  |
| Primary and backup are the same person | The primary and backup of one period are the same person             |
| Double-booked across schedules         | The same person is primary in another schedule at the same time      |
| On call for too long in a row          | The same person is primary for more than 2 rotation periods in a row |

The usual fix is to adjust the rotation list, or to override the affected dates, see [FAQ](oncall-schedule.md#faq).

The system also inspects the next 7 days of shifts and notifies the group's admins when it finds an issue, at most once a day per group. "On call for too long in a row" is only hinted at on the calendar and is not notified.

## Where schedules are used {#usage}

Once a schedule exists, other modules can reference it and take whoever is on call at that moment:

- Monitoring: alert rule recipients, subscription receivers and every level of an escalation policy can choose a schedule; an escalation policy can also choose an on-call group and notify its admins. See [Notifications, subscriptions and escalation](monitor-notify.md#rule-notify).
- Incidents: the trigger rule's "Commander schedule", the business's "Schedule" and the "Default schedule" in incident settings decide the incident commander; when a response times out and escalates, the schedule's backup is notified. A trigger rule can also choose an on-call group and add its admins as responders. See [Incident configuration](incident-config.md#rule-create).
- Workflow: the "On-call" and "On-call of form schedule" assignee rules take the person currently on call as the handler. See [Approver rules](workflow-design.md#assignee).
- Tickets: the "Platform data" field of a ticket template can take a schedule as its data source and let the requester pick one. See [Platform data fields](ticket-admin.md#field-ref).
- [Home](/home): with the calendar permission, "My shifts" lists your shifts for the next 30 days.

When the schedule is disabled, or nothing is generated for that moment, these places get no one.

With the Monitoring "Alerts" menu permission, the calendar also shows a line of "N alerts while on call", listing per shift how many alerts were notified to the person on call, handy at handover.

## On-call notifications {#notify}

On-call itself sends four notifications:

| Notification     | When                                                                                                            | Who                                                                                                   |
| ---------------- | --------------------------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------- |
| Shift reminder   | Before the shift starts or at handover, by the lead times set in the schedule's "Shift reminders"               | The people on the shift                                                                               |
| Override change  | When an override is made or revoked                                                                             | The covering person and the original; the previous covering person too when an override is reassigned |
| Scheduling issue | When the inspection finds one in the next 7 days, at most once a day per group                                  | The group's admins                                                                                    |
| Daily digest     | Every day at the schedule's "Daily digest" time (schedule time zone); the content is today's primary and backup | Decided by the notification route, usually a group                                                    |

The first three go to individuals; the daily digest does not name anyone. Two things to know about shift reminders: consecutive shifts of the same person count as one stretch of on-call and get a single reminder when it starts; when several reminders of one shift fall due at once (for example an override arranged just before the start), only the one with the smallest lead time is sent.

All of these are delivered through Notifications: there must first be a route that matches on-call events in [Routes](/notify/rule/route), with a usable channel bound. When that is not set up, the "Schedules" tab of the group detail shows "On-call notifications cannot be delivered" with the reason, and with the routes permission you can click "Configure". How to configure is in [Routes, silences and subscriptions](notify-rule.md#route).

> [!NOTE]
> Schedules reference system users. Delivery details such as the email come from the user's profile; when someone on call has no usable address, the notification does not go out even though a route matched.
