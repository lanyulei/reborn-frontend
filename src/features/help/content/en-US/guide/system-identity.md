# Sign-in methods and account security

Besides username and password, the system can connect to your company's existing account system for sign-in. Administrators configure this in [Sign-in Methods](/system/identity); every user maintains their own profile, password, two-step verification and external account bindings in [Account Settings](/account/settings).

## Supported sign-in methods {#types}

| Type                          | What it looks like on the sign-in page                                                                                                                                          |
| ----------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| LDAP                          | A tab named after it appears above the sign-in box, alongside "Password"; sign in with the LDAP username and password                                                           |
| OIDC, Feishu, DingTalk, WeCom | An icon button under "Other sign-in methods" below the sign-in box; hover shows its name. Clicking it opens the provider's authorization page, and you return after authorizing |

Password sign-in is always available. Only sign-in methods in the enabled state appear on the sign-in page: without LDAP enabled there is no tab above the box, and without any redirect-based type enabled there is no "Other sign-in methods".

The interface language can be switched at the top right of the sign-in page. After a successful sign-in you return to the page you were opening before.

## Two-step verification at sign-in {#mfa-login}

When an account has [two-step verification](#mfa) on, password sign-in, LDAP sign-in and redirect-based sign-in all get an extra "Two-step verification" step after the first one passes; sign-in succeeds only after it passes too. No sign-in method can skip it.

| Method        | How to use it                                                                                                          |
| ------------- | ---------------------------------------------------------------------------------------------------------------------- |
| Code          | Enter the 6-digit code shown in the authenticator app; it submits automatically when full                              |
| Passkey       | Click "Use a passkey" and confirm with fingerprint, face, device PIN or a hardware security key as the browser prompts |
| Recovery code | Click "Use a recovery code" and enter an unused one. Each works once; letter case, hyphens and spaces do not matter    |

Only methods the account has on and the current browser supports appear. Note these points:

- The second step must be completed within 5 minutes, with at most 5 attempts. After a timeout or too many attempts it says "Verification timed out or too many attempts. Please sign in again" and you are back at step one to re-enter the password.
- The code changes every 30 seconds and each code works once. When verification fails, wait for the next code; if it keeps failing, check that the phone's clock is accurate.
- Too many consecutive failures bring a temporary limit with "Too many requests. Please try again later.".
- After signing in with a recovery code, you are reminded to [regenerate](#mfa-recovery) in Security settings when 3 or fewer remain.
- "Back to sign-in" abandons this step and returns to step one.

Failed attempts at the second step are recorded in the [Login Logs](/audit/login-log) with the result "Two-step verification failed".

## The sign-in method list {#list}

[Sign-in Methods](/system/identity) requires the "Sign-in Methods" page permission. The list has no pagination or filters and shows these columns:

| Column                    | Description                                                                                                    |
| ------------------------- | -------------------------------------------------------------------------------------------------------------- |
| Name                      | The name shown on the sign-in page                                                                             |
| Code                      | Cannot be changed after creation; a copy icon sits next to it                                                  |
| Type                      | OIDC, LDAP, Feishu, DingTalk, WeCom                                                                            |
| Enabled                   | A switch. Disabled without the "Enable / Disable Sign-in Method" permission, see [Enable and disable](#enable) |
| Auto create, Match e-mail | Yes / No; the meaning is in [How external accounts map to users](#mapping)                                     |
| Bound accounts            | How many accounts are bound to this sign-in method                                                             |
| Updated at                | Time of the last change                                                                                        |

The action column has "Edit" (requires the "Edit Sign-in Method" permission) and "Delete" (requires the "Delete Sign-in Method" permission).

## Create a sign-in method {#create}

Requires the "Sign-in Methods" page permission and the "Create Sign-in Method" permission.

1. Click "New sign-in method" in [Sign-in Methods](/system/identity).
2. Fill in the basic information (see the table).
3. Choosing a "Type" reveals the "Connection" section; its fields per type are in the sections below.
4. Submit; the message reads "Created".

| Field        | Required | Description                                                                                                                                                                                           |
| ------------ | -------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Type         | Yes      | OIDC, LDAP, Feishu, DingTalk, WeCom. Cannot be changed after creation                                                                                                                                 |
| Code         | Yes      | 2-32 characters, starting with a lowercase letter; lowercase letters, digits, underscores and hyphens only. Must be unique among sign-in methods and cannot be changed after creation                 |
| Name         | Yes      | At most 64 characters; shown as the tab or button on the sign-in page                                                                                                                                 |
| Sort         | No       | Integer 0-9999, default 0. Decides the order on the sign-in page, smaller first                                                                                                                       |
| Auto create  | No       | Off by default; the meaning is in [How external accounts map to users](#mapping)                                                                                                                      |
| Match e-mail | No       | Off by default; the meaning is in [How external accounts map to users](#mapping)                                                                                                                      |
| Enabled      | No       | On by default: the method is enabled on creation and appears on the sign-in page immediately. Turn it off to create it disabled and [enable](#enable) it in the list after checking the configuration |

A newly created sign-in method is enabled by default; walk through [Verify after enabling](#verify) afterwards. One created disabled stays off the sign-in page until [enabled](#enable) after checking the configuration.

The secrets of each type (Client Secret, App Secret, Secret, bind password) are required at creation, at most 1024 characters, and are not echoed after saving.

The Issuer and the LDAP server host must also pass the system's outbound access restrictions; a restricted address is refused on save and an operator has to adjust the deployment's egress policy.

### OIDC {#oidc}

| Field                    | Required | Description                                                                                  |
| ------------------------ | -------- | -------------------------------------------------------------------------------------------- |
| Issuer                   | Yes      | Address of the identity provider, must start with `https://`, e.g. `https://idp.example.com` |
| Client ID, Client Secret | Yes      | Obtained after registering an application with the identity provider                         |
| Scopes                   | No       | Defaults to `openid profile email`. Separate with spaces; must include `openid`              |
| Username claim           | No       | Which claim to use as the username; defaults to `preferred_username`                         |

The "Callback URL" at the bottom of the form must be copied to the identity provider and registered as a redirect URI.

### LDAP {#ldap}

| Field                                                | Required | Description                                                                                                                              |
| ---------------------------------------------------- | -------- | ---------------------------------------------------------------------------------------------------------------------------------------- |
| Server URL                                           | Yes      | Starts with `ldap://` or `ldaps://`, e.g. `ldaps://ldap.example.com:636`                                                                 |
| StartTLS                                             | No       | Upgrades an `ldap://` connection to TLS. Only valid for `ldap://` addresses; cannot be turned on for `ldaps://`                          |
| Skip certificate verification                        | No       | Off by default; see the warning below                                                                                                    |
| Bind DN, Bind password                               | Yes      | Account used to query the directory, e.g. `cn=readonly,dc=example,dc=com`; read-only permission is enough                                |
| Base DN                                              | Yes      | Where to search for users, e.g. `ou=people,dc=example,dc=com`                                                                            |
| User filter                                          | Yes      | Must contain the placeholder `{username}`, replaced at sign-in with the entered username, e.g. `(&(objectClass=person)(uid={username}))` |
| Username attribute, Name attribute, E-mail attribute | No       | Common values are `uid`, `cn`, `mail` respectively                                                                                       |

LDAP does not use redirect-based authorization, so the form has no "Callback URL" and nothing needs to be registered on the LDAP server.

> [!WARNING]
> "Skip certificate verification" is only for internal networks with self-signed certificates. Without verification the server can be impersonated and user passwords may leak.

### Feishu, DingTalk, WeCom {#apps}

| Type     | What to fill in                  | Where the callback URL is registered                                                                              |
| -------- | -------------------------------- | ----------------------------------------------------------------------------------------------------------------- |
| Feishu   | App ID, App Secret               | "Security Settings → Redirect URLs" (安全设置 → 重定向 URL) of the app on the Feishu open platform                |
| DingTalk | Client ID, Client Secret, CorpId | "Login & Sharing → Callback Domain" (登录与分享 → 回调域名) of the app on the DingTalk open platform              |
| WeCom    | CorpID, AgentId, Secret          | "WeCom Authorized Login" (企业微信授权登录) of the WeCom app; set the callback URL's domain as the trusted domain |

DingTalk's CorpId restricts sign-in to members of that organisation. WeCom's AgentId must be digits only. WeCom also requires adding this server's egress IP to the app's trusted IPs (企业可信IP).

## How external accounts map to users {#mapping}

When signing in with an external account, the system finds the matching user in this order:

1. The external account is already bound to a user: you sign in as that user.
2. Not bound and "Match e-mail" is on: linked to an existing user by verified e-mail. This never applies to super administrators.
3. Still not found and "Auto create" is on: a user is created automatically with the default role. Such a user has no usable password and can only sign in with this method.
4. None of the above: sign-in fails with a prompt to sign in with the password first and [bind the account](#binding) in account settings.

With both switches off, only users bound beforehand can sign in with the method.

A few details:

- Match e-mail requires the external account's e-mail to correspond to exactly one user of this system (case-insensitive); none or several means no link. A successful link establishes the binding, and later sign-ins go through rule 1 directly.
- When the user found by e-mail already has a different external account bound under this sign-in method, the existing binding is not replaced and rule 4 applies.
- Auto-created users: the username is the external account's login, or the part before `@` of the e-mail when there is none, with disallowed characters removed or replaced by `-`; a collision with an existing username gets a 4-character random suffix. The nickname is the external account's display name, or the same as the username when absent. The e-mail is carried over only when verified and not already used by another user.
- The user an external account maps to must be in the "Active" status; otherwise sign-in fails, and redirect-based types show "The account is disabled, please contact an administrator".
- When the user a binding points to has been deleted, the binding becomes invalid automatically and counts as unbound.

## Enable and disable {#enable}

Requires the "Enable / Disable Sign-in Method" permission. Flip the switch in the "Enabled" column of the list.

- Enabling with an incomplete configuration or secret fails with a message; complete it and retry.
- Without the credential encryption master key configured at deployment, secrets cannot be saved: creating, changing secrets and enabling all fail. This is deployment configuration an operator has to add, see the "Configuration reference" page under Operations (visible to administrators only).
- Disabling asks for confirmation. Afterwards it no longer appears on the sign-in page and cannot be used; existing bindings are kept and work again once it is re-enabled.
- Without the "Enable / Disable Sign-in Method" permission the switch is disabled.

### Verify after enabling {#verify}

There is no "Test connection" button; the only way to confirm the configuration is to actually sign in once:

1. Keep the current administrator session open so you can come back to fix things.
2. Open an incognito window of another browser, go to the sign-in page and confirm the new method appears: LDAP as a tab, the other types as buttons under "Other sign-in methods".
3. Sign in with an external account.
4. A successful sign-in means the configuration is right. "This external account is not bound to a user of this system" also means the connection works; the account just has no matching user yet, see [How external accounts map to users](#mapping).
5. When the result page says "Sign-in not completed", use the table below; for other errors, return to the administrator session and check the addresses, secrets and callback URL. Successful sign-ins, LDAP wrong passwords, unfinished redirect-based sign-ins (result "External sign-in not completed") and external accounts without a matching user (result "User not found") are all recorded in the [Login Logs](/audit/login-log), see [Login log](system-config.md#login-log).

When a redirect-based sign-in does not complete, you land on the "Sign-in not completed" result page ("Binding not completed" when binding in account settings); click "Back to sign-in" or "Back to account binding" to retry:

| Message on the result page                                                                                                    | Reason                                                                                     |
| ----------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------ |
| This authorization was not started from this page or has expired, please start again                                          | The callback was not brought back by an authorization started from the current browser tab |
| You cancelled the authorization, or the identity provider refused it                                                          | Cancelled on the provider's page, or the provider returned an error                        |
| This external account is not bound to a user of this system…                                                                  | See [FAQ](#faq-unbound)                                                                    |
| This external account is already bound to another user, or you have already bound a different account for this sign-in method | See [FAQ](#faq-bound)                                                                      |
| The account is disabled, please contact an administrator                                                                      | The matching user is not in the "Active" status                                            |
| Too many requests. Please try again later.                                                                                    | Too many failures in a short time; try later                                               |
| The sign-in did not complete, please try again / The binding did not complete, please try again                               | Anything else: expired or already-used authorization, wrong secret or callback URL         |

From clicking the sign-in button to the authorized return, the flow must finish within 10 minutes; after that it has to be started again.

Password sign-in always works; a misconfigured external sign-in method cannot lock administrators out of the system.

## Edit and delete {#edit}

Editing requires the "Edit Sign-in Method" permission. Click "Edit" on the row; every field except type and code can be changed. A saved secret is not echoed; the input says "Already set; leave empty to keep it", and leaving it empty keeps it.

Deleting requires the "Delete Sign-in Method" permission. Click "Delete" on the row; the confirmation states how many accounts are bound to it, and confirming unbinds them all. Users who could only sign in with it (such as auto-created ones) need an administrator to [reset their password](system-user.md#reset-password) before they can sign in.

## Account settings {#account}

Click the avatar at the top right and choose "Account settings". Every signed-in user can use it; no extra permission is needed. The page has three sections on the left.

### Basic settings {#profile}

- Click "Upload avatar" to change the avatar; PNG, JPEG and WebP are supported, up to 1MB.
- Change nickname, gender, email or phone and click "Update information". The username cannot be changed. The nickname is required, at most 64 characters; email and phone are optional — a valid email format and a 5-20 digit phone (may include `+`) when filled in — and both must be unique among users.
- The email receives email notifications; users without one get no email notifications.

### Change password {#change-password}

1. Open [Security settings](/account/settings?tab=security) and click "Change" to the right of "Account password".
2. Enter the current password and the new 8-64 character password.
3. Click "Confirm".

After a successful change you are back on the sign-in page and must sign in again with the new password. Every session from before the change, on all devices, ends immediately.

A wrong current password fails with a message. After 5 wrong entries within one minute, no more checks happen for that minute and it says "Too many requests. Please try again later.".

"Security phone" and "Backup email" show the phone and email from Basic settings (middle parts masked); change them under "Basic settings".

> [!NOTE]
> When the account still uses the initial password preset at installation, this page shows "This account still uses the initial password. Change it before using anything else." and opens the change-password window automatically. Whether it is forced depends on the forced-password-change switch in the deployment configuration: when on, everything except viewing your own information, changing your own password and signing out is unavailable until the change, and normal use returns after signing in again with the new password; when off there is only the prompt and nothing is blocked. The switch cannot be changed on a page and its default differs per deployment method, see the "Configuration reference" page under Operations (visible to administrators only).

### Two-step verification {#mfa}

Two-step verification is in the lower half of [Security settings](/account/settings?tab=security). Once on, sign-in takes one more verification method besides the password (or external account), see [Two-step verification at sign-in](#mfa-login). The tag next to the title shows "On" or "Off": at least one working method counts as on.

There are three things:

| Name              | Description                                                                                                                                                       |
| ----------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Authenticator app | Generates 6-digit codes with an authenticator app (Google Authenticator, Microsoft Authenticator, …). One per account                                             |
| Passkeys          | Verify with the device's fingerprint, face, system password or a hardware security key, no code to type. Up to 10 registered per account                          |
| Recovery codes    | One-time codes for signing in without the authenticator or key; 10 are generated automatically when the first method is turned on. Cannot be enabled on their own |

Turn on the authenticator app:

1. Click "Turn on" to the right of "Authenticator app".
2. Scan the QR code with the authenticator app; when scanning is impossible, type the key below the code into the app manually.
3. Enter the 6-digit code shown in the app; it submits automatically when full. It takes effect only after verification; closing the window midway leaves it off.

Register a passkey:

1. Click "Add" to the right of "Passkeys".
2. Give it a recognisable name (for example "Work laptop") and click "Continue".
3. Follow the browser prompts. Cancelling or timing out leaves nothing behind; add it again.

When "Add" cannot be clicked, the note below gives the reason: passkeys are not configured on the server (set by an administrator in the deployment configuration, see the "Configuration reference" page under Operations), the current browser or connection does not support them (a recent browser and https are required), or all 10 are registered. The same key cannot be registered twice.

#### Save your recovery codes {#mfa-recovery}

Turning on the first method pops up 10 recovery codes shaped like `abcd-efgh-ijkl-mnop`. They are shown only once; copy or download them, tick "I have saved these codes" and the window closes. Keep them somewhere safe (a password manager, for example): when the authenticator or key is lost, they are the only way back into the account by yourself.

The "Recovery codes" row shows how many remain. "Regenerate" voids all existing codes and shows 10 new ones.

#### Change and remove {#mfa-manage}

Once two-step verification is on, adding or removing a method and regenerating recovery codes all pop up "Verify it is you" first: enter the 6-digit code from the authenticator or a recovery code, or click "Use a passkey". One verification holds for 10 minutes. A recovery code used here is spent as well.

- Remove the authenticator app: click "Remove" and confirm. When changing phones or apps, remove it and turn it on again.
- Remove a passkey: click "Remove" to the right of the key and confirm. Each key shows its registration time and last use, which helps tell them apart.
- Removing the last method turns two-step verification off, voids the recovery codes, and sign-in needs the password only afterwards.

> [!NOTE]
> When the deployment configuration requires two-step verification (super administrators only, or everyone), accounts without it are taken here after sign-in with "Two-step verification is required for this account. Turn it on under Security settings before using anything else.". Before turning it on, everything except viewing your own information, changing your own password, signing out and the settings here is unavailable; turning on any method restores use at once without signing in again. Removing the last method in this situation asks for it again. The requirement targets people only: built-in machine accounts (marked "Machine account" in the user list) are neither required nor blocked. The requirement cannot be changed on a page, see the "Configuration reference" page under Operations (visible to administrators only).

### Account binding {#binding}

[Account binding](/account/settings?tab=binding) lists every sign-in method the administrator enabled, your binding status under each, the external account, the bound time and the last sign-in time. Methods that are disabled but still bound to you are listed too; they cannot be used to sign in but can be unbound.

- Bind LDAP: click "Bind" and enter the LDAP username and password. A wrong username or password says "Incorrect LDAP username or password"; the failure limit is shared with sign-in, see [Lockout rules for failed sign-ins](system-config.md#lockout).
- Bind other types: click "Bind", you are taken to the provider's authorization page, and return here with "Account bound" after authorizing.
- Unbind: click "Unbind" and confirm. Afterwards this external account can no longer sign in to this system.

Only one external account can be bound per sign-in method. To switch to another one, unbind first and bind again.

> [!WARNING]
> Accounts created through auto create have no usable password. Before unbinding the only external account, ask an administrator to [reset the password](system-user.md#reset-password); otherwise sign-in is impossible after unbinding.

An empty list ("No sign-in method is enabled yet") means the administrator has not enabled any sign-in method.

"Code platform accounts" below the sign-in methods is another kind of binding: your accounts on each CI/CD code source (GitLab, Gitee, …), used for comment commands on merge requests; unrelated to sign-in. It appears only when a code source is configured. When the code source requires authorized binding, click "Authorize and bind" and you are redirected to the code platform and back automatically; otherwise click "Bind" and type the login by hand. The rules are in [Comment commands](cicd-pipeline.md#mr-command).

### Other entries in the avatar menu {#avatar-menu}

The avatar menu also has "Help" (opens the documentation home in a new tab) and "Sign out" (needs confirmation). The interface language is switched with the globe icon at the right of the top bar.

## FAQ {#faq}

### "This external account is not bound to a user of this system" {#faq-unbound}

Auto create is off for this sign-in method and your external account is not linked to an existing user. Sign in with the password and bind it under [Account binding](#binding); without an account, contact an administrator. The administrator can see the attempt in the [Login Logs](/audit/login-log) with the result "User not found" and the external account's login as the username.

### "This external account is already bound to another user" {#faq-bound}

One external account binds to one user only, and one user binds one external account per sign-in method. Unbind under the original user first, then bind again.

### Lost the authenticator, or changed phones {#faq-mfa-lost}

In the second step of sign-in, click "Use a recovery code" and sign in with one, then remove the old authenticator app and turn it on again under [Two-step verification](#mfa-manage). With a passkey registered you can sign in with it too. With no recovery codes left either, ask an administrator with the "Reset Two-step Verification" permission to [reset two-step verification](system-user.md#reset-mfa) in Users; afterwards the password alone signs in — turn it back on after signing in.

### The code is always rejected {#faq-mfa-code}

Codes are computed from time: first confirm the phone's clock is auto-calibrated. Each code works once; wait for the app to roll the next one. With the time confirmed correct and codes still failing, ask an administrator to check the server clock, or [reset two-step verification](system-user.md#reset-mfa) and bind again.

### Forgot the current password {#faq-forgot}

Changing the password in account settings requires the current one. When it is forgotten, ask an administrator to [reset the password](system-user.md#reset-password) in Users.
