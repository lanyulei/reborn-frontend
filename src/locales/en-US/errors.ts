/** Generic texts for backend error reasons; see zh-CN/errors.ts */
export default {
  'app.reason.AGENT_SKILL_NOT_FOUND':
    'The skill does not exist or has been deleted',
  'app.reason.AGENT_SKILL_NAME_EXISTS': 'The skill name is already in use',
  'app.reason.AGENT_SKILL_INVALID': 'The skill is invalid',
  'app.reason.AGENT_MCP_SERVER_NOT_FOUND':
    'The MCP server does not exist or has been deleted',
  'app.reason.AGENT_MCP_SERVER_NAME_EXISTS':
    'The MCP server name is already in use',
  'app.reason.AGENT_MCP_SERVER_INVALID':
    'The MCP server configuration is invalid',
  'app.reason.AGENT_MCP_TOOL_NOT_FOUND':
    'The tool is not in the synced tool list; sync the tools first',
  'app.reason.AGENT_MCP_SYNC_FAILED':
    'Sync failed: the MCP server is unreachable or returned an error',
  'app.reason.AGENT_NOT_FOUND': 'The agent does not exist or has been deleted',
  'app.reason.AGENT_NAME_EXISTS': 'The agent name is already in use',
  'app.reason.AGENT_INVALID': 'The agent or trigger configuration is invalid',
  'app.reason.AGENT_TRIGGER_NOT_FOUND': 'The trigger does not exist',
  'app.reason.AGENT_RUN_NOT_FOUND': 'The run does not exist',
  'app.reason.AGENT_RUN_STATE':
    'The run is not in a state that allows this action; refresh and try again',
  'app.reason.AGENT_MEMORY_NOT_FOUND': 'The memory does not exist',
  'app.reason.AGENT_MEMORY_STATE': 'The memory is not pending review',
  'app.reason.ASSISTANT_DISABLED':
    'The assistant has no model service configured; contact your administrator',
  'app.reason.ASSISTANT_CONVERSATION_NOT_FOUND':
    'The conversation does not exist',
  'app.reason.ASSISTANT_RUN_BUSY':
    'This conversation is still replying; try again shortly',
  'app.reason.ASSISTANT_CONFIRMATION_NOT_PENDING':
    'This action has already been handled',
  'app.reason.ASSISTANT_LLM_UNAVAILABLE':
    'The model service is unavailable; try again later',
  'app.reason.AI_PLANE_UNAVAILABLE':
    'The AI service is not deployed or is unavailable; contact your administrator',
  'app.reason.CICD_PROJECT_NOT_FOUND':
    'The project does not exist or is outside your data scope',
  'app.reason.CICD_PROJECT_INVALID': 'The project is invalid',
  'app.reason.CICD_SCOPE_INVALID': 'The data scope is invalid',
  'app.reason.CICD_ENV_NOT_FOUND': 'The environment does not exist',
  'app.reason.CICD_ENV_INVALID': 'The environment configuration is invalid',
  'app.reason.CICD_CREDENTIAL_NOT_FOUND': 'The credential does not exist',
  'app.reason.CICD_CREDENTIAL_INVALID': 'The credential is invalid',
  'app.reason.CICD_SCM_NOT_FOUND': 'The code source does not exist',
  'app.reason.CICD_SCM_INVALID': 'The code source configuration is invalid',
  'app.reason.CICD_REGISTRY_NOT_FOUND': 'The image registry does not exist',
  'app.reason.CICD_REGISTRY_INVALID':
    'The image registry configuration is invalid',
  'app.reason.CICD_RUNNER_NOT_FOUND': 'The runner does not exist',
  'app.reason.CICD_RUNNER_INVALID': 'The runner configuration is invalid',
  'app.reason.CICD_APP_NOT_FOUND': 'The application does not exist',
  'app.reason.CICD_APP_INVALID': 'The application is invalid',
  'app.reason.CICD_APP_ENV_INVALID':
    "The application's environment binding is invalid",
  'app.reason.CICD_PIPELINE_NOT_FOUND': 'The pipeline does not exist',
  'app.reason.CICD_PIPELINE_UNAUTHORIZED':
    'The trigger token or signature is invalid',
  'app.reason.CICD_RUN_NOT_FOUND': 'The run does not exist',
  'app.reason.CICD_JOB_NOT_FOUND': 'The job does not exist',
  'app.reason.CICD_VERSION_NOT_FOUND': 'The version does not exist',
  'app.reason.CICD_RELEASE_NOT_FOUND': 'The release does not exist',
  'app.reason.CICD_WEBHOOK_UNAUTHORIZED': 'The webhook signature is invalid',
  'app.reason.CICD_WEBHOOK_INVALID': 'The webhook payload cannot be parsed',
  'app.reason.CICD_POLICY_NOT_FOUND': 'The policy does not exist',
  'app.reason.CICD_POLICY_INVALID': 'The policy is invalid',
  'app.reason.CICD_POLICY_BLOCKED': 'The request was blocked by a policy',
  'app.reason.CICD_EXEMPTION_NOT_FOUND': 'The exemption does not exist',
  'app.reason.CICD_EXEMPTION_INVALID': 'The exemption is invalid',
  'app.reason.CICD_TRAIN_NOT_FOUND': 'The release train does not exist',
  'app.reason.CICD_TRAIN_INVALID': 'The release train is invalid',
  'app.reason.CICD_TRAIN_STATE':
    'The release train is not in a state that allows this action; refresh and try again',
  'app.reason.CICD_FORK_NOT_FOUND':
    'The fork merge request approval record does not exist',
  'app.reason.CICD_FORK_DECIDED':
    'This fork merge request has already been handled',
  'app.reason.CICD_TEMPLATE_NOT_FOUND': 'The template version does not exist',
  'app.reason.CICD_TEMPLATE_INVALID': 'The template is invalid',
  'app.reason.CICD_TEMPLATE_STATE':
    'The template version is not in a state that allows this action',
  'app.reason.CICD_ARTIFACT_NOT_FOUND': 'The artifact does not exist',
  'app.reason.CICD_DEBUG_TICKET_INVALID':
    'The debug terminal ticket is invalid, used or expired; open the terminal again',
  'app.reason.CICD_GITOPS_INVALID':
    'The GitOps configuration is invalid, or the config file cannot be updated as configured',
  'app.reason.CICD_GITOPS_CONFLICT':
    'The config file is being modified concurrently; try again later',
  'app.reason.CICD_GITOPS_FILE_NOT_FOUND':
    'The config file or target branch does not exist',
  'app.reason.CMDB_MODEL_NOT_FOUND': 'The resource type does not exist',
  'app.reason.CMDB_MODEL_CODE_EXISTS':
    'The resource type code is already in use',
  'app.reason.CMDB_MODEL_IN_USE':
    'The resource type still has resources or relation definitions and cannot be deleted',
  'app.reason.CMDB_FIELD_NOT_FOUND': 'The field does not exist',
  'app.reason.CMDB_FIELD_CODE_EXISTS':
    'The field code is already in use in this type',
  'app.reason.CMDB_FIELD_INVALID': 'The field definition is invalid',
  'app.reason.CMDB_RELATION_TYPE_NOT_FOUND': 'The relation type does not exist',
  'app.reason.CMDB_RELATION_TYPE_CODE_EXISTS':
    'The relation type code is already in use',
  'app.reason.CMDB_RELATION_TYPE_IN_USE':
    'The relation type still has relations and cannot be deleted',
  'app.reason.CMDB_CI_NOT_FOUND': 'The resource does not exist',
  'app.reason.CMDB_CI_INVALID':
    'The resource attributes do not match the field definitions',
  'app.reason.CMDB_CI_DUPLICATE':
    'The resource name or unique key duplicates another resource of the same type',
  'app.reason.CMDB_CI_VERSION_CONFLICT':
    'The resource was modified by someone else; refresh and try again',
  'app.reason.CMDB_CI_TRANSITION_INVALID': 'This status change is not allowed',
  'app.reason.CMDB_CI_IN_USE':
    'The resource still has relations and cannot be deleted',
  'app.reason.CMDB_RELATION_NOT_ALLOWED':
    'This relation type does not allow connecting these two resource types',
  'app.reason.CMDB_RELATION_EXISTS': 'The relation already exists',
  'app.reason.CMDB_RELATION_NOT_FOUND': 'The relation does not exist',
  'app.reason.CMDB_RELATION_CARDINALITY':
    'This exceeds the number of relations the relation type allows',
  'app.reason.CMDB_VIEW_INVALID': 'The detail layout configuration is invalid',
  'app.reason.CMDB_SCOPE_FORBIDDEN':
    'The type or environment of this resource is outside your data scope',
  'app.reason.CMDB_SOURCE_NOT_FOUND': 'The sync source does not exist',
  'app.reason.CMDB_SOURCE_NAME_EXISTS':
    'The sync source name is already in use',
  'app.reason.CMDB_SOURCE_INVALID': 'The sync source configuration is invalid',
  'app.reason.CMDB_SOURCE_VERSION_CONFLICT':
    'The sync source was modified by someone else; refresh and try again',
  'app.reason.CMDB_SYNC_BUSY':
    'This sync source already has a queued or running sync task',
  'app.reason.CMDB_SECRET_UNAVAILABLE':
    'The encryption master key is not configured, so the credential cannot be saved',
  'app.reason.CMDB_GROUP_NOT_FOUND': 'The model group does not exist',
  'app.reason.CMDB_GROUP_CODE_EXISTS': 'The model group code is already in use',
  'app.reason.CMDB_GROUP_IN_USE':
    'Built-in groups and groups that still contain models cannot be deleted',
  'app.reason.CMDB_UNIQUE_RULE_NOT_FOUND': 'The unique rule does not exist',
  'app.reason.CMDB_UNIQUE_RULE_INVALID': 'The unique rule is invalid',
  'app.reason.CMDB_UNIQUE_RULE_EXISTS':
    'The rule name or field combination duplicates an existing rule',
  'app.reason.CMDB_UNIQUE_RULE_CONFLICT':
    'Existing resources already conflict under this rule; clean up the data first',
  'app.reason.CMDB_FIELD_IN_USE':
    'The field is referenced by a unique rule and cannot be deprecated or marked sensitive',
  'app.reason.CMDB_UNIQUE_RULE_BUSY':
    'Resources of this type are being written (for example by a sync); try again later',
  'app.reason.FILE_NOT_FOUND': 'The file does not exist or has been deleted',
  'app.reason.FILE_TYPE_NOT_ALLOWED': 'This file type is not allowed',
  'app.reason.FILE_FORBIDDEN': 'You do not have access to this file',
  'app.reason.FILE_NAME_INVALID': 'The file name is invalid',
  'app.reason.FILE_QUOTA_EXCEEDED':
    'Too many unsubmitted temporary files; submit them or try again later',
  'app.reason.JOB_CREDENTIAL_NOT_FOUND': 'The credential does not exist',
  'app.reason.JOB_CREDENTIAL_NAME_EXISTS':
    'The credential name is already in use',
  'app.reason.JOB_CREDENTIAL_INVALID': 'The credential is invalid',
  'app.reason.JOB_CREDENTIAL_FORBIDDEN':
    'You are not in the roles allowed to use this credential',
  'app.reason.JOB_PROJECT_NOT_FOUND': 'The project does not exist',
  'app.reason.JOB_PROJECT_NAME_EXISTS': 'The project name is already in use',
  'app.reason.JOB_PROJECT_INVALID': 'The project configuration is invalid',
  'app.reason.JOB_TEMPLATE_NOT_FOUND': 'The job template does not exist',
  'app.reason.JOB_TEMPLATE_NAME_EXISTS':
    'The job template name is already in use',
  'app.reason.JOB_TEMPLATE_INVALID':
    'The job template configuration is invalid',
  'app.reason.JOB_TARGET_INVALID': 'The target hosts are invalid',
  'app.reason.JOB_PARAMS_INVALID': 'The execution parameters are invalid',
  'app.reason.JOB_EXECUTION_NOT_FOUND': 'The execution does not exist',
  'app.reason.JOB_ADHOC_INVALID': 'The quick execution content is invalid',
  'app.reason.JOB_RUNNER_NOT_FOUND': 'The runner does not exist',
  'app.reason.JOB_RUNNER_NAME_EXISTS': 'The runner name is already in use',
  'app.reason.JOB_RUNNER_INVALID': 'The runner configuration is invalid',
  'app.reason.JOB_SCRIPT_NOT_FOUND': 'The script does not exist',
  'app.reason.JOB_SCRIPT_NAME_EXISTS': 'The script name is already in use',
  'app.reason.JOB_SCRIPT_INVALID': 'The script is invalid',
  'app.reason.JOB_RISK_RULE_NOT_FOUND':
    'The high-risk command rule does not exist',
  'app.reason.JOB_RISK_RULE_NAME_EXISTS':
    'The high-risk command rule name is already in use',
  'app.reason.JOB_RISK_RULE_INVALID': 'The high-risk command rule is invalid',
  'app.reason.JOB_POLICY_INVALID': 'The global policy is invalid',
  'app.reason.JOB_SCHEDULE_NOT_FOUND': 'The scheduled job does not exist',
  'app.reason.JOB_SCHEDULE_NAME_EXISTS':
    'The scheduled job name is already in use',
  'app.reason.JOB_TRIGGER_NOT_FOUND': 'The trigger does not exist',
  'app.reason.JOB_TRIGGER_NAME_EXISTS': 'The trigger name is already in use',
  'app.reason.JOB_TRIGGER_UNAUTHORIZED':
    'The trigger token or signature is invalid',
  'app.reason.JOB_TRIGGER_DISABLED': 'The trigger is disabled',
  'app.reason.K8S_CLUSTER_INVALID': 'The cluster configuration is invalid',
  'app.reason.K8S_SCOPE_INVALID': 'The data scope is invalid',
  'app.reason.K8S_AUDIT_NOT_FOUND': 'The audit record does not exist',
  'app.reason.K8S_TIME_RANGE_INVALID':
    'Invalid time range: it cannot span more than 90 days and the start must be before the end',
  'app.reason.K8S_TICKET_INVALID':
    'The terminal ticket is invalid or expired; open the terminal again',
  'app.reason.K8S_INVALID_ARGUMENT': 'Invalid request',
  'app.reason.K8S_NOT_FOUND': 'The object does not exist',
  'app.reason.K8S_UNSUPPORTED': 'This resource does not support the operation',
  'app.reason.K8S_UPSTREAM_ERROR': 'The cluster returned an error',
  'app.reason.K8S_HELM_REPO_INVALID':
    'The Helm repository configuration is invalid',
  'app.reason.K8S_CHANGE_NOT_FOUND':
    'The change does not exist or you are not allowed to view it',
  'app.reason.K8S_CHANGE_INVALID': 'The request is invalid',
  'app.reason.K8S_CHANGE_STATE':
    'The change is not in a state that allows this action',
  'app.reason.K8S_CHANGE_BYPASS_FORBIDDEN':
    'Changes on this cluster require approval and you are not allowed to bypass it',
  'app.reason.K8S_CHANGE_TEMPLATE_UNAVAILABLE':
    'The ticket template used for approval is unavailable',
  'app.reason.K8S_CHANGE_REQUEST_DISABLED':
    'Self-service requests are not enabled',
  'app.reason.K8S_KUBE_TOKEN_NOT_FOUND': 'The access token does not exist',
  'app.reason.K8S_KUBE_TOKEN_INVALID':
    'The access token parameters are invalid',
  'app.reason.K8S_INSPECTION_NOT_FOUND': 'The inspection does not exist',
  'app.reason.K8S_EXEC_RECORD_NOT_FOUND':
    'The terminal session does not exist or has no recording',
  'app.reason.K8S_FILE_INVALID': 'The file transfer parameters are invalid',
  'app.reason.K8S_APPROVAL_REQUIRED':
    'Changes on this cluster require approval and cannot be written directly',
  'app.reason.K8S_SHELL_IMAGE_PULL':
    'The cluster terminal failed to start: the cluster cannot pull the tool image',
  'app.reason.K8S_SHELL_START_FAILED':
    'The cluster terminal failed to start: the tool pod could not be created or started',
  'app.reason.K8S_SHELL_PLATFORM_UNREACHABLE':
    'The cluster terminal failed to start: the tool container cannot reach the platform address',
  'app.reason.KNOWLEDGE_SPACE_NOT_FOUND':
    'The knowledge space does not exist or you are not allowed to view it',
  'app.reason.KNOWLEDGE_SPACE_CODE_EXISTS': 'The space code is already in use',
  'app.reason.KNOWLEDGE_SPACE_NOT_EMPTY':
    'The space still contains documents and cannot be deleted',
  'app.reason.KNOWLEDGE_DOCUMENT_NOT_FOUND':
    'The document does not exist or you are not allowed to view it',
  'app.reason.KNOWLEDGE_SLUG_EXISTS':
    'This slug is already in use in the space',
  'app.reason.KNOWLEDGE_FORBIDDEN':
    'You do not have the required permission on this space or document',
  'app.reason.KNOWLEDGE_INVALID_STATE':
    'The document is not in a state that allows this action',
  'app.reason.KNOWLEDGE_SECRET_DETECTED':
    'The content appears to contain a secret or password and was not saved',
  'app.reason.KNOWLEDGE_VERSION_NOT_FOUND': 'The version does not exist',
  'app.reason.KNOWLEDGE_LINK_EXISTS': 'The link already exists',
  'app.reason.KNOWLEDGE_LINK_NOT_FOUND': 'The link does not exist',
  'app.reason.KNOWLEDGE_INGEST_NOT_FOUND': 'The import task does not exist',
  'app.reason.KNOWLEDGE_INGEST_UNSUPPORTED':
    'This file type cannot be imported',
  'app.reason.KNOWLEDGE_SEARCH_LOG_NOT_FOUND':
    'The search record does not exist',
  'app.reason.KNOWLEDGE_CONTENT_TOO_LARGE':
    'The content exceeds the length limit',
  'app.reason.KNOWLEDGE_ACL_INVALID': 'The access settings are invalid',
  'app.reason.KNOWLEDGE_INVALID': 'Invalid input',
  'app.reason.KNOWLEDGE_DOCUMENT_CONFLICT':
    'The document was modified by someone else; refresh and try again',
  'app.reason.NOTIFY_CHANNEL_NOT_FOUND': 'The channel does not exist',
  'app.reason.NOTIFY_CHANNEL_NAME_EXISTS': 'The channel name is already in use',
  'app.reason.NOTIFY_CHANNEL_CONFIG_INVALID':
    'The channel configuration is invalid',
  'app.reason.NOTIFY_SECRET_UNAVAILABLE':
    'The encryption master key is not configured, so the channel credential cannot be saved',
  'app.reason.NOTIFY_TEMPLATE_NOT_FOUND': 'The template does not exist',
  'app.reason.NOTIFY_TEMPLATE_SPEC_EXISTS':
    'A template for this event type and channel type already exists',
  'app.reason.NOTIFY_TEMPLATE_INVALID': 'The template is invalid',
  'app.reason.NOTIFY_ROUTE_NOT_FOUND': 'The route does not exist',
  'app.reason.NOTIFY_ROUTE_INVALID': 'The route configuration is invalid',
  'app.reason.NOTIFY_SILENCE_NOT_FOUND': 'The silence rule does not exist',
  'app.reason.NOTIFY_SILENCE_INVALID': 'The silence rule is invalid',
  'app.reason.NOTIFY_SUBSCRIPTION_NOT_FOUND': 'The subscription does not exist',
  'app.reason.NOTIFY_SUBSCRIPTION_INVALID': 'The subscription is invalid',
  'app.reason.NOTIFY_SUBSCRIPTION_FORBIDDEN':
    'You can only manage your own subscriptions',
  'app.reason.NOTIFY_PRODUCER_NOT_FOUND': 'The producer does not exist',
  'app.reason.NOTIFY_PRODUCER_NAME_EXISTS':
    'The producer name is already in use',
  'app.reason.NOTIFY_PRODUCER_INVALID': 'The producer configuration is invalid',
  'app.reason.NOTIFY_DLQ_NOT_FOUND': 'The dead letter does not exist',
  'app.reason.NOTIFY_DLQ_INVALID_STATE':
    'This dead letter is already queued for replay or has been replayed',
  'app.reason.NOTIFY_CHANNEL_DISABLED': 'The channel is disabled',
  'app.reason.NOTIFY_EVENT_INVALID': 'The event is invalid',
  'app.reason.NOTIFY_CHANNEL_IN_USE':
    'The channel is still used by routes; remove it from the routes first',
  'app.reason.NOTIFY_BIZ_FORBIDDEN':
    'This business line is outside the scope you can manage',
  'app.reason.NOTIFY_BIZ_REQUIRED': 'Select a business line before querying',
  'app.reason.NOTIFY_TIME_RANGE_INVALID':
    'The time range cannot span more than 90 days',
  'app.reason.NOTIFY_EVENT_NOT_FOUND':
    'The event does not exist or has been purged',
  'app.reason.NOTIFY_DISPATCH_NOT_FOUND': 'The delivery task does not exist',
  'app.reason.ONCALL_GROUP_NOT_FOUND': 'The on-call group does not exist',
  'app.reason.ONCALL_GROUP_NAME_EXISTS': 'The group name is already in use',
  'app.reason.ONCALL_GROUP_IN_USE':
    'The group still has schedules and cannot be deleted',
  'app.reason.ONCALL_FORBIDDEN':
    'This requires being an administrator of the group',
  'app.reason.ONCALL_MEMBER_INVALID': 'The member is invalid',
  'app.reason.ONCALL_MEMBER_NOT_FOUND': 'The member is not in the group',
  'app.reason.ONCALL_MEMBER_IN_USE':
    'The member is still in a schedule rotation and cannot be removed',
  'app.reason.ONCALL_LAST_ADMIN':
    'A group must keep at least one administrator',
  'app.reason.ONCALL_SCHEDULE_NOT_FOUND': 'The schedule does not exist',
  'app.reason.ONCALL_SCHEDULE_NAME_EXISTS':
    'The schedule name is already in use in this group',
  'app.reason.ONCALL_SCHEDULE_INVALID': 'The schedule configuration is invalid',
  'app.reason.ONCALL_SHIFT_NOT_FOUND': 'The shift does not exist',
  'app.reason.ONCALL_OVERRIDE_INVALID': 'The override request is invalid',
  'app.reason.ONCALL_SHIFT_CONFLICT':
    'The shift was modified by someone else; refresh and try again',
  'app.reason.ONCALL_SHARE_LINK_NOT_FOUND':
    'The public link does not exist, has expired or was revoked',
  'app.reason.ONCALL_SHARE_LINK_INVALID':
    'The public link parameters are invalid',
  'app.reason.ONCALL_TIME_RANGE_INVALID':
    'The time range is invalid or too long',
  'app.reason.ONCALL_GROUP_INVALID': 'The group is invalid',
  'app.reason.ONCALL_SECRET_UNAVAILABLE':
    'The encryption master key is not configured, so public links cannot be saved or viewed',
  'app.reason.PLUGIN_BUNDLE_NOT_FOUND': 'The plugin bundle does not exist',
  'app.reason.PLUGIN_BUNDLE_NAME_EXISTS':
    'The plugin bundle name is already in use',
  'app.reason.PLUGIN_ITEM_NAME_EXISTS':
    'A plugin name is already used by another bundle',
  'app.reason.PLUGIN_BUNDLE_INVALID': 'The plugin bundle is invalid',
  'app.reason.PLUGIN_BUNDLE_IN_USE':
    'The plugin is still referenced by business data and cannot be deleted or removed',
  'app.reason.PLUGIN_BUNDLE_DISABLED':
    'The plugin bundle is disabled; enable it first',
  'app.reason.PLUGIN_DISCOVERY_NOT_FOUND':
    'No online instance has reported this file',
  'app.reason.PLUGIN_BUNDLE_DIGEST_EXISTS':
    'This executable is already registered under another bundle',
  'app.reason.USER_NOT_FOUND': 'The user does not exist',
  'app.reason.USER_EXISTS': 'The username is already in use',
  'app.reason.USER_EMAIL_EXISTS': 'The email is already in use',
  'app.reason.USER_PHONE_EXISTS': 'The phone number is already in use',
  'app.reason.ROLE_NOT_FOUND': 'The role does not exist',
  'app.reason.ROLE_CODE_EXISTS': 'The role code is already in use',
  'app.reason.INVALID_CREDENTIALS': 'Incorrect username or password',
  'app.reason.ACCOUNT_DISABLED':
    'The account is disabled; contact your administrator',
  'app.reason.PERMISSION_DENIED':
    'You do not have permission to perform this action',
  'app.reason.OPERATION_INVALID': 'The grant contains an unknown API operation',
  'app.reason.GRANT_INVALID':
    'The grant contains an unknown menu or page element',
  'app.reason.USER_SELF_OPERATION':
    'This action cannot be performed on the account you are signed in with',
  'app.reason.ROLE_BUILTIN_PROTECTED': 'Built-in roles cannot be deleted',
  'app.reason.DEPT_NOT_FOUND': 'The department does not exist',
  'app.reason.DEPT_NAME_EXISTS':
    'A department with this name already exists under the same parent',
  'app.reason.DEPT_CODE_EXISTS': 'The department code is already in use',
  'app.reason.DEPT_HAS_CHILDREN':
    'The department still has sub-departments and cannot be deleted',
  'app.reason.DEPT_HAS_MEMBERS':
    'The department still has members and cannot be deleted',
  'app.reason.DEPT_MOVE_INVALID':
    'A department cannot be moved under itself or one of its sub-departments',
  'app.reason.DEPT_DEPTH_EXCEEDED': 'The department hierarchy is too deep',
  'app.reason.DEPT_LIMIT_EXCEEDED': 'The department limit has been reached',
  'app.reason.IMAGE_TYPE_INVALID': 'This image format is not supported',
  'app.reason.PASSWORD_MISMATCH': 'The current password is incorrect',
  'app.reason.ROLE_GRANT_CONFLICT':
    "The role's grants were modified by someone else; refresh and try again",
  'app.reason.IDENTITY_PROVIDER_NOT_FOUND':
    'The sign-in method does not exist or is not enabled',
  'app.reason.IDENTITY_PROVIDER_CODE_EXISTS':
    'The sign-in method code is already in use',
  'app.reason.IDENTITY_PROVIDER_INVALID':
    'The sign-in method configuration is invalid',
  'app.reason.EXTERNAL_AUTH_FAILED':
    'Third-party sign-in did not complete; try again',
  'app.reason.EXTERNAL_ACCOUNT_UNBOUND':
    'This third-party account is not linked to a platform account',
  'app.reason.EXTERNAL_IDENTITY_BOUND':
    'Link conflict: this third-party account is linked to another user, or you have already linked another account of this sign-in method',
  'app.reason.TICKET_CATEGORY_NOT_FOUND': 'The ticket category does not exist',
  'app.reason.TICKET_CATEGORY_NAME_EXISTS':
    'The category name is already in use',
  'app.reason.TICKET_CATEGORY_IN_USE':
    'The category still has templates and cannot be deleted',
  'app.reason.TICKET_TEMPLATE_NOT_FOUND': 'The ticket template does not exist',
  'app.reason.TICKET_TEMPLATE_NAME_EXISTS':
    'The template name is already in use',
  'app.reason.TICKET_TEMPLATE_INVALID':
    "The template's form definition is invalid",
  'app.reason.TICKET_TEMPLATE_UNAVAILABLE':
    'The template is disabled and cannot be used to submit tickets',
  'app.reason.TICKET_NOT_FOUND': 'The ticket does not exist',
  'app.reason.TICKET_FORBIDDEN': 'You are not allowed to view this ticket',
  'app.reason.TICKET_FORM_INVALID': 'The form did not pass validation',
  'app.reason.TICKET_LIMIT_EXCEEDED': 'The limit has been reached',
  'app.reason.TICKET_COMMENT_RATE_LIMITED':
    'You are commenting too frequently; try again later',
  'app.reason.TICKET_RATING_UNAVAILABLE':
    'Rating is unavailable: only the requester can rate once after the ticket is closed',
  'app.reason.TICKET_FORM_LOCKED': 'The form cannot be edited right now',
  'app.reason.TICKET_CATEGORY_BUILTIN':
    'Built-in ticket categories cannot be deleted',
  'app.reason.TICKET_TEMPLATE_BUILTIN':
    'Built-in ticket templates cannot be deleted, but can be disabled',
  'app.reason.WORKFLOW_DEFINITION_NOT_FOUND':
    'The workflow or its version does not exist',
  'app.reason.WORKFLOW_DEFINITION_KEY_EXISTS':
    'The workflow key is already in use',
  'app.reason.WORKFLOW_DEFINITION_INVALID':
    'The workflow definition did not pass validation',
  'app.reason.WORKFLOW_DEFINITION_UNAVAILABLE':
    'The workflow is unpublished or disabled and cannot be started',
  'app.reason.WORKFLOW_DEFINITION_CONFLICT':
    'The workflow definition was modified by someone else; refresh and try again',
  'app.reason.WORKFLOW_DEFINITION_IN_USE':
    'The workflow still has running instances and cannot be deleted',
  'app.reason.WORKFLOW_INSTANCE_NOT_FOUND':
    'The workflow instance does not exist',
  'app.reason.WORKFLOW_INSTANCE_NOT_RUNNING':
    'The workflow instance has ended and can no longer be operated on',
  'app.reason.WORKFLOW_INSTANCE_FORBIDDEN':
    'You are not allowed to view or operate this workflow instance',
  'app.reason.WORKFLOW_INSTANCE_LIMIT':
    'The instance exceeded its task or step limit; check the workflow for loops',
  'app.reason.WORKFLOW_BUSINESS_DUPLICATE':
    'A workflow has already been started for this business object',
  'app.reason.WORKFLOW_VARIABLES_INVALID': 'The workflow variables are invalid',
  'app.reason.WORKFLOW_TASK_NOT_FOUND': 'The task does not exist',
  'app.reason.WORKFLOW_TASK_NOT_PENDING':
    'The task has already been handled, or it is not your turn yet',
  'app.reason.WORKFLOW_TASK_NOT_ASSIGNEE':
    'You are not the assignee of this task',
  'app.reason.WORKFLOW_TASK_TARGET_INVALID':
    'The transfer target or return node is invalid',
  'app.reason.WORKFLOW_SIGNAL_NOT_AWAITED':
    'No node of the instance is waiting for this signal',
  'app.reason.WORKFLOW_JOB_NOT_FOUND':
    'The job does not exist or has been settled',
  'app.reason.WORKFLOW_DELEGATION_NOT_FOUND': 'The delegation does not exist',
  'app.reason.WORKFLOW_DELEGATION_INVALID': 'The delegation is invalid',
  'app.reason.WORKFLOW_CALENDAR_INVALID':
    'The work calendar configuration is invalid',
  'app.reason.WORKFLOW_WEBHOOK_NOT_FOUND':
    'The webhook endpoint does not exist',
  'app.reason.WORKFLOW_WEBHOOK_NAME_EXISTS':
    'The webhook endpoint name is already in use',
  'app.reason.WORKFLOW_WEBHOOK_INVALID':
    'The webhook endpoint configuration is invalid',
  'app.reason.WORKFLOW_WEBHOOK_IN_USE':
    'The webhook endpoint is still used by published workflows',
  'app.reason.WORKFLOW_SECRET_UNAVAILABLE':
    'The encryption master key is not configured, so the signing key cannot be saved',
  'app.reason.WORKFLOW_SUBPROCESS_UNAVAILABLE':
    'The sub-workflow cannot be started: it is unpublished, disabled or nested too deeply',
  'app.reason.WORKFLOW_CLIENT_NOT_FOUND':
    'The client credential does not exist',
  'app.reason.WORKFLOW_CLIENT_NAME_EXISTS':
    'The client credential name is already in use',
  'app.reason.WORKFLOW_CLIENT_INVALID':
    'The client credential configuration is invalid',
  'app.reason.WORKFLOW_CLIENT_UNAUTHORIZED':
    'The token is missing or invalid, or the credential is disabled',
  'app.reason.WORKFLOW_CLIENT_FORBIDDEN':
    'The credential may not start this workflow, or the user it represents is unavailable',
  'app.reason.WORKFLOW_GRAPH_TOO_LARGE':
    'The workflow graph exceeds the size limit',
  'app.reason.WORKFLOW_NO_ASSIGNEE':
    'No assignee could be resolved for a manual task',
  'app.reason.WORKFLOW_DEFINITION_BUILTIN':
    'Built-in workflows cannot be deleted, but can be disabled',
  'app.reason.VALIDATOR': 'Invalid request',
  'app.reason.CODEC': 'The request could not be parsed',
  'app.reason.MFA_CHALLENGE_INVALID':
    'Verification timed out or too many attempts. Please sign in again',
  'app.reason.MFA_CODE_INVALID':
    'Verification failed: the code is wrong, expired or already used',
  'app.reason.MFA_ENROLLMENT_REQUIRED': 'Turn on two-step verification first',
  'app.reason.MFA_VERIFICATION_REQUIRED':
    'Verify with an existing method first',
  'app.reason.MFA_UNAVAILABLE': 'This verification method is not available',
  'app.reason.MFA_STATE_INVALID':
    'This cannot be done in the current state. Refresh and try again',
};
