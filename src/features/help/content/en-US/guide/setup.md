# Initial setup

What to do right after installation. Whether each dependency and data plane is ready is shown in [System Status](/system/status).

## Change the administrator initial password {#admin-password}

Change it under "Security settings" in [Account settings](/account/settings?tab=security). The initial password is public, so change it before anything else.

## Create departments and users {#users}

- Create departments in [Departments](/system/dept).
- Create users in [Users](/system/user) and bind roles to them.
- Roles are managed in [Roles](/system/role). Four preset roles are provided (read-only viewer, operations engineer, developer, on-call responder). They are not bound to any user automatically.

To connect your company account system, configure it in [Sign-in Methods](/system/identity).

## Enable a notification channel and test it {#notify}

Create and enable a channel in [Channels](/notify/channel), then use the test action on its row to send one notification and confirm it arrives.

## Add a monitoring data source {#monitor-datasource}

Add it in [Datasource Management](/monitor/datasource) under Monitoring. Alert rules and metric queries depend on a data source.

## Add a Kubernetes cluster {#k8s-cluster}

Add it in [Clusters](/k8s/cluster) under Kubernetes.

## Add resources {#cmdb}

Either add a sync source in [Sync](/cmdb/sync) or enter resources manually in [Instances](/cmdb/ci).

## Create an on-call schedule {#oncall}

In [Groups](/oncall/group), create a group first, then open the group and create a schedule.

## System title and footer {#branding}

The system title, logo and footer text are changed in [System Config](/system/config).
