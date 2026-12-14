/**
 * Display names of backend API operations; see zh-CN/operations.ts
 */
export default {
  'operation.AgentInsightService_GetToolStats': 'Query tool call statistics',
  'operation.AgentInsightService_GetTurnStats':
    'Query assistant turn statistics',
  'operation.AgentMcpService_CreateMcpServer': 'Register MCP server',
  'operation.AgentMcpService_DeleteMcpServer': 'Delete MCP server',
  'operation.AgentMcpService_GetMcpServer': 'Get MCP server',
  'operation.AgentMcpService_ListMcpServers': 'List MCP servers',
  'operation.AgentMcpService_SetMcpServerEnabled':
    'Enable or disable MCP server',
  'operation.AgentMcpService_SyncMcpServerTools': 'Sync MCP tools',
  'operation.AgentMcpService_UpdateMcpServer': 'Update MCP server',
  'operation.AgentMcpService_UpdateMcpServerTools': 'Review MCP tools',
  'operation.AgentMemoryService_DeleteMemory': 'Delete assistant memory',
  'operation.AgentMemoryService_ListMemories': 'List assistant memories',
  'operation.AgentMemoryService_ReviewMemory': 'Review assistant memory',
  'operation.AgentService_CancelFollowup': 'Cancel agent follow-up',
  'operation.AgentService_CancelRun': 'Cancel agent run',
  'operation.AgentService_CreateAgent': 'Create agent',
  'operation.AgentService_CreateTrigger': 'Create agent trigger',
  'operation.AgentService_DecideRun': 'Decide agent write action',
  'operation.AgentService_DeleteAgent': 'Delete agent',
  'operation.AgentService_DeleteTrigger': 'Delete agent trigger',
  'operation.AgentService_GetAgent': 'Get agent',
  'operation.AgentService_GetRun': 'Get agent run',
  'operation.AgentService_GetRunMessages': 'Get agent run messages',
  'operation.AgentService_ListAgents': 'List agents',
  'operation.AgentService_ListFollowups': 'List agent follow-ups',
  'operation.AgentService_ListRuns': 'List agent runs',
  'operation.AgentService_SetAgentEnabled': 'Enable or disable agent',
  'operation.AgentService_StartRun': 'Start agent run',
  'operation.AgentService_UpdateAgent': 'Update agent',
  'operation.AgentService_UpdateTrigger': 'Update agent trigger',
  'operation.AgentSkillService_CreateSkill': 'Create skill',
  'operation.AgentSkillService_DeleteSkill': 'Delete skill',
  'operation.AgentSkillService_DistillSkill': 'Distill skill from a run',
  'operation.AgentSkillService_GetSkill': 'Get skill',
  'operation.AgentSkillService_ListSkills': 'List skills',
  'operation.AgentSkillService_SetSkillEnabled': 'Enable or disable skill',
  'operation.AgentSkillService_UpdateSkill': 'Update skill',
  'operation.AssistantChatService_Chat': 'Chat with the assistant',
  'operation.AssistantChatService_Confirm': 'Confirm assistant action',
  'operation.AssistantService_DeleteConversation':
    'Delete assistant conversation',
  'operation.AssistantService_Feedback': 'Rate assistant reply',
  'operation.AssistantService_ListConversations':
    'List assistant conversations',
  'operation.AssistantService_ListMessages':
    'List assistant conversation messages',
  'operation.CicdApplicationService_CheckCicdExternalGitopsRepo':
    'Bind external config repository',
  'operation.CicdApplicationService_CreateCicdApplication':
    'Onboard application',
  'operation.CicdApplicationService_DeleteCicdAppEnv':
    'Unbind application environment',
  'operation.CicdApplicationService_DeleteCicdApplication':
    'Delete application',
  'operation.CicdApplicationService_DetectCicdRepo': 'Detect repository',
  'operation.CicdApplicationService_GetCicdApplication':
    'Get application details',
  'operation.CicdApplicationService_ListCicdApplications': 'List applications',
  'operation.CicdApplicationService_ListCicdVersions': 'List versions',
  'operation.CicdApplicationService_PutCicdAppEnv':
    'Set application environment binding',
  'operation.CicdApplicationService_UpdateCicdApplication': 'Edit application',
  'operation.CicdAssistService_ExplainCicdRunFailure':
    'Explain run failure with AI',
  'operation.CicdAssistService_GenerateCicdPipeline':
    'Generate pipeline with AI',
  'operation.CicdCredentialService_CreateCicdCredential':
    'Create delivery credential',
  'operation.CicdCredentialService_DeleteCicdCredential':
    'Delete delivery credential',
  'operation.CicdCredentialService_ListCicdCredentials':
    'List delivery credentials',
  'operation.CicdCredentialService_UpdateCicdCredential':
    'Edit delivery credential',
  'operation.CicdDebugService_ListCicdDebugSessions': 'List debug sessions',
  'operation.CicdDebugService_OpenCicdDebugSession': 'Open debug terminal',
  'operation.CicdDoraService_GetCicdDora': 'Query delivery DORA metrics',
  'operation.CicdDriftService_CheckCicdAppDrift': 'Check application drift',
  'operation.CicdForkService_DecideCicdForkRequest':
    'Handle fork merge request',
  'operation.CicdForkService_ListCicdForkRequests': 'List fork merge requests',
  'operation.CicdPipelineService_CreateCicdPipeline': 'Create pipeline',
  'operation.CicdPipelineService_DeleteCicdPipeline': 'Delete pipeline',
  'operation.CicdPipelineService_FavoriteCicdPipeline': 'Favorite pipeline',
  'operation.CicdPipelineService_GetCicdPipeline': 'Get pipeline details',
  'operation.CicdPipelineService_GetCicdPipelineRevision':
    'Get pipeline revision',
  'operation.CicdPipelineService_LintCicdPipeline':
    'Validate pipeline definition',
  'operation.CicdPipelineService_ListCicdPipelineRevisions':
    'List pipeline definition history',
  'operation.CicdPipelineService_ListCicdPipelines': 'List pipelines',
  'operation.CicdPipelineService_ListCicdTemplates': 'List pipeline templates',
  'operation.CicdPipelineService_RenderCicdTemplate':
    'Render pipeline template',
  'operation.CicdPipelineService_ResetCicdPipelineToken':
    'Reset pipeline trigger token',
  'operation.CicdPipelineService_RunCicdPipeline': 'Run pipeline',
  'operation.CicdPipelineService_UpdateCicdPipeline': 'Edit pipeline',
  'operation.CicdPipelineService_UpgradeCicdPipelineTemplate':
    'Upgrade pipeline template',
  'operation.CicdPolicyService_CreateCicdPolicy': 'Create delivery policy',
  'operation.CicdPolicyService_CreateCicdPolicyExemption':
    'Create delivery policy exemption',
  'operation.CicdPolicyService_DeleteCicdPolicy': 'Delete delivery policy',
  'operation.CicdPolicyService_GetCicdPolicy': 'Get delivery policy details',
  'operation.CicdPolicyService_GetCicdPolicyStats':
    'Query delivery policy statistics',
  'operation.CicdPolicyService_ListCicdPolicies': 'List delivery policies',
  'operation.CicdPolicyService_ListCicdPolicyExemptions':
    'List delivery policy exemptions',
  'operation.CicdPolicyService_ListCicdPolicyHits': 'List delivery policy hits',
  'operation.CicdPolicyService_RevokeCicdPolicyExemption':
    'Revoke delivery policy exemption',
  'operation.CicdPolicyService_UpdateCicdPolicy': 'Edit delivery policy',
  'operation.CicdProjectService_CreateCicdEnvironment': 'Create environment',
  'operation.CicdProjectService_CreateCicdProject': 'Create delivery project',
  'operation.CicdProjectService_DeleteCicdEnvironment': 'Delete environment',
  'operation.CicdProjectService_DeleteCicdProject': 'Delete delivery project',
  'operation.CicdProjectService_DeleteCicdProjectRoleScope':
    'Remove delivery data scope of a project',
  'operation.CicdProjectService_GetCicdProject': 'Get delivery project details',
  'operation.CicdProjectService_GetCicdRoleScope': 'Get delivery data scope',
  'operation.CicdProjectService_ListCicdEnvironments': 'List environments',
  'operation.CicdProjectService_ListCicdProjectOptions':
    'List delivery project options',
  'operation.CicdProjectService_ListCicdProjects': 'List delivery projects',
  'operation.CicdProjectService_LockCicdEnvironment':
    'Lock or unlock environment',
  'operation.CicdProjectService_ReplaceCicdRoleScope':
    'Set delivery data scope',
  'operation.CicdProjectService_SetCicdProjectRoleScope':
    'Set delivery data scope of a project',
  'operation.CicdProjectService_UpdateCicdEnvironment': 'Edit environment',
  'operation.CicdProjectService_UpdateCicdProject': 'Edit delivery project',
  'operation.CicdProvenanceService_GetCicdVersionProvenance':
    'Get version provenance',
  'operation.CicdRegistryService_CreateCicdRegistry': 'Create image registry',
  'operation.CicdRegistryService_DeleteCicdRegistry': 'Delete image registry',
  'operation.CicdRegistryService_ListCicdRegistries': 'List image registries',
  'operation.CicdRegistryService_UpdateCicdRegistry': 'Edit image registry',
  'operation.CicdReleaseService_AbortCicdRollout': 'Abort canary rollout',
  'operation.CicdReleaseService_CancelCicdRelease': 'Cancel release',
  'operation.CicdReleaseService_CreateCicdRelease': 'Start release',
  'operation.CicdReleaseService_GetCicdRelease': 'Get release details',
  'operation.CicdReleaseService_ListCicdReleases': 'List releases',
  'operation.CicdReleaseService_PreviewCicdRelease': 'Preview release',
  'operation.CicdReleaseService_PromoteCicdRelease': 'Promote canary rollout',
  'operation.CicdReleaseService_ResumeCicdRelease': 'Resume batched release',
  'operation.CicdReleaseTrainService_CancelCicdReleaseTrain':
    'Cancel release train',
  'operation.CicdReleaseTrainService_CreateCicdReleaseTrain':
    'Create release train',
  'operation.CicdReleaseTrainService_GetCicdReleaseTrain':
    'Get release train details',
  'operation.CicdReleaseTrainService_ListCicdReleaseTrains':
    'List release trains',
  'operation.CicdReleaseTrainService_PreviewCicdReleaseTrain':
    'Preview release train',
  'operation.CicdReleaseTrainService_ResumeCicdReleaseTrain':
    'Resume release train',
  'operation.CicdReleaseTrainService_RollbackCicdReleaseTrain':
    'Roll back release train',
  'operation.CicdReleaseTrainService_SubmitCicdReleaseTrain':
    'Submit release train',
  'operation.CicdReleaseTrainService_UpdateCicdReleaseTrain':
    'Edit release train',
  'operation.CicdRunService_CancelCicdRun': 'Cancel run',
  'operation.CicdRunService_GetCicdJobLog': 'Get job log',
  'operation.CicdRunService_GetCicdRun': 'Get run details',
  'operation.CicdRunService_ListCicdMrCommands': 'List comment commands',
  'operation.CicdRunService_ListCicdRunArtifacts': 'List run artifacts',
  'operation.CicdRunService_ListCicdRuns': 'List runs',
  'operation.CicdRunService_ListCicdWebhookDeliveries':
    'List webhook deliveries',
  'operation.CicdRunService_ReplayCicdWebhookDelivery':
    'Replay webhook delivery',
  'operation.CicdRunService_RerunCicdRun': 'Rerun',
  'operation.CicdRunnerService_CreateCicdRunner': 'Register delivery runner',
  'operation.CicdRunnerService_DeleteCicdRunner': 'Delete delivery runner',
  'operation.CicdRunnerService_ListCicdRunnerZones':
    'List delivery runner zones',
  'operation.CicdRunnerService_ListCicdRunners': 'List delivery runners',
  'operation.CicdRunnerService_ResetCicdRunnerToken':
    'Reset delivery runner token',
  'operation.CicdRunnerService_UpdateCicdRunner': 'Edit delivery runner',
  'operation.CicdScmSourceService_CreateCicdScmSource': 'Create code source',
  'operation.CicdScmSourceService_DeleteCicdScmSource': 'Delete code source',
  'operation.CicdScmSourceService_ListCicdRepoBranches':
    'List repository branches',
  'operation.CicdScmSourceService_ListCicdScmSources': 'List code sources',
  'operation.CicdScmSourceService_SearchCicdRepos': 'Search repositories',
  'operation.CicdScmSourceService_TestCicdScmSource':
    'Test code source connection',
  'operation.CicdScmSourceService_UpdateCicdScmSource': 'Edit code source',
  'operation.CicdStatsService_BindMyCicdIdentity':
    'Link my code platform account',
  'operation.CicdStatsService_CompleteMyCicdIdentityBind':
    'Complete code platform account authorization',
  'operation.CicdStatsService_GetCicdFeatures': 'Get delivery feature flags',
  'operation.CicdStatsService_GetCicdOverview': 'Get delivery overview',
  'operation.CicdStatsService_GetCicdProbe': 'Get delivery probe',
  'operation.CicdStatsService_GetCicdStats': 'Query delivery statistics',
  'operation.CicdStatsService_GetCicdWorkbench': 'Get delivery workbench',
  'operation.CicdStatsService_ListCicdIdentities':
    'List code platform account links',
  'operation.CicdStatsService_ListMyCicdIdentities':
    'List my code platform accounts',
  'operation.CicdStatsService_ReleaseCicdIdentity':
    'Unlink code platform account',
  'operation.CicdStatsService_SetCicdFeatures': 'Set delivery feature flags',
  'operation.CicdStatsService_SetCicdMaintenance':
    'Set delivery maintenance mode',
  'operation.CicdStatsService_SetCicdProbe': 'Set delivery probe',
  'operation.CicdStatsService_StartMyCicdIdentityBind':
    'Start code platform account authorization',
  'operation.CicdStreamService_StreamCicdJobLog': 'Follow job log',
  'operation.CicdTemplateService_CreateCicdTemplateVersion':
    'Create template version',
  'operation.CicdTemplateService_DiffCicdTemplateVersion':
    'Compare template versions',
  'operation.CicdTemplateService_GetCicdTemplateVersion':
    'Get template version details',
  'operation.CicdTemplateService_ListCicdTemplateVersions':
    'List template versions',
  'operation.CicdTemplateService_PublishCicdTemplateVersion':
    'Publish template version',
  'operation.CicdTemplateService_SelfTestCicdTemplateVersion':
    'Self-test template version',
  'operation.CicdTemplateService_UpdateCicdTemplateVersion':
    'Edit template version',
  'operation.CicdTemplateService_WithdrawCicdTemplateVersion':
    'Withdraw template version',
  'operation.CmdbCIService_BatchDeleteCIs': 'Batch delete resources',
  'operation.CmdbCIService_BatchTransitionCIs': 'Batch change resource status',
  'operation.CmdbCIService_BatchUpdateCIs': 'Batch edit resources',
  'operation.CmdbCIService_CreateCI': 'Create resource',
  'operation.CmdbCIService_DeleteCI': 'Delete resource',
  'operation.CmdbCIService_ExportCIs': 'Export resources',
  'operation.CmdbCIService_GetCI': 'Get resource details',
  'operation.CmdbCIService_GetCIAt': 'Get resource state at a point in time',
  'operation.CmdbCIService_ImportCIs': 'Import resources',
  'operation.CmdbCIService_ListCIHistory': 'List resource change history',
  'operation.CmdbCIService_ListCIs': 'List resources',
  'operation.CmdbCIService_ListHistory': 'List change audit',
  'operation.CmdbCIService_ListOwnerCandidates': 'List owner candidates',
  'operation.CmdbCIService_PurgeCIs': 'Permanently delete resources',
  'operation.CmdbCIService_RestoreCI': 'Restore resource',
  'operation.CmdbCIService_SearchCIs': 'Search resources globally',
  'operation.CmdbCIService_TransitionCI': 'Change resource status',
  'operation.CmdbCIService_UnclaimCI': 'Release from sync management',
  'operation.CmdbCIService_UpdateCI': 'Update resource',
  'operation.CmdbInsightService_CreateModelGroup': 'Create model group',
  'operation.CmdbInsightService_DeleteCIView': 'Delete view',
  'operation.CmdbInsightService_DeleteModelGroup': 'Delete model group',
  'operation.CmdbInsightService_GetOverview': 'Get operations overview',
  'operation.CmdbInsightService_GetQuality': 'Get data quality',
  'operation.CmdbInsightService_ListCIViews': 'List saved views',
  'operation.CmdbInsightService_ListFavorites': 'List favorite models',
  'operation.CmdbInsightService_ListModelGroups': 'List model groups',
  'operation.CmdbInsightService_ListSchemaAudit': 'List model change audit',
  'operation.CmdbInsightService_SaveCIView': 'Save view',
  'operation.CmdbInsightService_SetFavorite': 'Favorite model',
  'operation.CmdbInsightService_UpdateModelGroup': 'Update model group',
  'operation.CmdbInsightService_ListEnvs': 'List environments',
  'operation.CmdbInsightService_CreateEnv': 'Create environment',
  'operation.CmdbInsightService_UpdateEnv': 'Update environment',
  'operation.CmdbInsightService_DeleteEnv': 'Delete environment',
  'operation.CmdbInsightService_ListTagSuggestions': 'List tag suggestions',
  'operation.CmdbModelService_CheckUniqueRule': 'Check unique rule',
  'operation.CmdbModelService_CreateField': 'Add type field',
  'operation.CmdbModelService_CreateModel': 'Create resource type',
  'operation.CmdbModelService_CreateRelationType': 'Create relation type',
  'operation.CmdbModelService_CreateUniqueRule': 'Add unique rule',
  'operation.CmdbModelService_DeleteField': 'Deprecate type field',
  'operation.CmdbModelService_DeleteModel': 'Delete resource type',
  'operation.CmdbModelService_DeleteRelationType': 'Delete relation type',
  'operation.CmdbModelService_DeleteUniqueRule': 'Delete unique rule',
  'operation.CmdbModelService_GetModel': 'Get resource type details',
  'operation.CmdbModelService_GetModelView': 'Get detail layout',
  'operation.CmdbModelService_ListModels': 'List resource types',
  'operation.CmdbModelService_ListRelationTypes': 'List relation types',
  'operation.CmdbModelService_UpdateField': 'Update type field',
  'operation.CmdbModelService_UpdateModel': 'Update resource type',
  'operation.CmdbModelService_UpdateModelView': 'Update detail layout',
  'operation.CmdbModelService_UpdateRelationType': 'Update relation type',
  'operation.CmdbModelService_UpdateUniqueRule': 'Update unique rule',
  'operation.CmdbRelationService_LinkCIs': 'Link resources',
  'operation.CmdbRelationService_ListRelated': 'List related resources',
  'operation.CmdbRelationService_MoveCI': 'Move resource relation',
  'operation.CmdbRelationService_Neighbors': 'Query resource topology',
  'operation.CmdbRelationService_UnlinkCI': 'Unlink resources',
  'operation.CmdbScopeService_GetMyScope': 'Get my data scope',
  'operation.CmdbScopeService_ListRoleScopes': 'List role data scopes',
  'operation.CmdbScopeService_SetRoleScope': 'Set role data scope',
  'operation.CmdbSyncService_ClaimConflict': 'Claim sync conflict',
  'operation.CmdbSyncService_CreateSource': 'Create sync source',
  'operation.CmdbSyncService_DeleteSource': 'Delete sync source',
  'operation.CmdbSyncService_DisableWebhook': 'Disable callback',
  'operation.CmdbSyncService_GetSource': 'Get sync source details',
  'operation.CmdbSyncService_ListConflicts': 'List sync conflicts',
  'operation.CmdbSyncService_ListRuns': 'List sync runs',
  'operation.CmdbSyncService_ListSources': 'List sync sources',
  'operation.CmdbSyncService_ListSyncProviders':
    'List providers available to sync sources',
  'operation.CmdbSyncService_RotateWebhook': 'Rotate callback token',
  'operation.CmdbSyncService_TriggerSync': 'Trigger sync',
  'operation.CmdbSyncService_UpdateSource': 'Update sync source',
  'operation.DeptService_AddDeptMembers': 'Add department members',
  'operation.DeptService_CreateDept': 'Create department',
  'operation.DeptService_DeleteDept': 'Delete department',
  'operation.DeptService_GetDept': 'Get department details',
  'operation.DeptService_ListDeptMembers': 'List department members',
  'operation.DeptService_ListDepts': 'List departments',
  'operation.DeptService_ListUserCandidates':
    'List users available to a department',
  'operation.DeptService_MoveDept': 'Move department',
  'operation.DeptService_RemoveDeptMember': 'Remove department member',
  'operation.DeptService_UpdateDept': 'Update department',
  'operation.FileService_DownloadFile': 'Download file',
  'operation.FileService_GetFile': 'Get file info',
  'operation.FileService_UploadFile': 'Upload file',
  'operation.IdentityProviderService_CreateIdentityProvider':
    'Create identity provider',
  'operation.IdentityProviderService_DeleteIdentityProvider':
    'Delete identity provider',
  'operation.IdentityProviderService_ListIdentityProviders':
    'List identity providers',
  'operation.IdentityProviderService_SetIdentityProviderEnabled':
    'Enable or disable identity provider',
  'operation.IdentityProviderService_UpdateIdentityProvider':
    'Update identity provider',
  'operation.IncidentConfigService_CreateBusiness': 'Create incident business',
  'operation.IncidentConfigService_CreatePlaybook': 'Create incident playbook',
  'operation.IncidentConfigService_CreateRule': 'Create incident trigger rule',
  'operation.IncidentConfigService_CreateSource': 'Create incident source',
  'operation.IncidentConfigService_CreateWebhook':
    'Create incident webhook subscription',
  'operation.IncidentConfigService_DeleteBusiness': 'Delete incident business',
  'operation.IncidentConfigService_DeletePlaybook': 'Delete incident playbook',
  'operation.IncidentConfigService_DeleteRule': 'Delete incident trigger rule',
  'operation.IncidentConfigService_DeleteSource': 'Delete incident source',
  'operation.IncidentConfigService_DeleteWebhook':
    'Delete incident webhook subscription',
  'operation.IncidentConfigService_GetPlaybook':
    'Get incident playbook details',
  'operation.IncidentConfigService_GetRule':
    'Get incident trigger rule details',
  'operation.IncidentConfigService_GetSettings': 'Get incident settings',
  'operation.IncidentConfigService_ListBusinesses': 'List incident businesses',
  'operation.IncidentConfigService_ListPlaybookTargets':
    'List objects a playbook can reference',
  'operation.IncidentConfigService_ListPlaybooks': 'List incident playbooks',
  'operation.IncidentConfigService_ListRules': 'List incident trigger rules',
  'operation.IncidentConfigService_ListSources': 'List incident sources',
  'operation.IncidentConfigService_ListWebhooks':
    'List incident webhook subscriptions',
  'operation.IncidentConfigService_ResetSourceToken':
    'Reset incident source token',
  'operation.IncidentConfigService_TestRule': 'Test incident trigger rule',
  'operation.IncidentConfigService_UpdateBusiness': 'Edit incident business',
  'operation.IncidentConfigService_UpdatePlaybook': 'Edit incident playbook',
  'operation.IncidentConfigService_UpdateRule': 'Edit incident trigger rule',
  'operation.IncidentConfigService_UpdateSettings': 'Update incident settings',
  'operation.IncidentConfigService_UpdateSource': 'Edit incident source',
  'operation.IncidentConfigService_UpdateWebhook':
    'Edit incident webhook subscription',
  'operation.IncidentOpenService_OpenAppendNote': 'Open API: add incident note',
  'operation.IncidentOpenService_OpenCreateIncident': 'Open API: open incident',
  'operation.IncidentOpenService_OpenGetIncident': 'Open API: get incident',
  'operation.IncidentOpenService_OpenResolveIncident':
    'Open API: resolve incident',
  'operation.IncidentPostmortemService_CompletePostmortem':
    'Complete incident postmortem',
  'operation.IncidentPostmortemService_CreateActionItemTicket':
    'Create ticket for incident action item',
  'operation.IncidentPostmortemService_DeleteActionItem':
    'Delete incident action item',
  'operation.IncidentPostmortemService_DraftPostmortem':
    'Draft incident postmortem with AI',
  'operation.IncidentPostmortemService_GenerateTimeline':
    'Generate postmortem timeline',
  'operation.IncidentPostmortemService_GetPostmortem':
    'Get incident postmortem',
  'operation.IncidentPostmortemService_ListActionItems':
    'List incident action items',
  'operation.IncidentPostmortemService_ListPostmortemVersions':
    'List incident postmortem versions',
  'operation.IncidentPostmortemService_RevisePostmortem':
    'Revise incident postmortem',
  'operation.IncidentPostmortemService_SaveActionItem':
    'Save incident action item',
  'operation.IncidentPostmortemService_SavePostmortem':
    'Save incident postmortem',
  'operation.IncidentProposalService_CancelProposal':
    'Withdraw incident action proposal',
  'operation.IncidentProposalService_CreateProposal': 'Propose incident action',
  'operation.IncidentProposalService_DecideProposal':
    'Decide incident action proposal',
  'operation.IncidentProposalService_ListProposals':
    'List incident action proposals',
  'operation.IncidentProposalService_ResetAutoApprove':
    'Restore incident auto-approval',
  'operation.IncidentService_AddComment': 'Add incident note',
  'operation.IncidentService_AssignCommander': 'Assign incident commander',
  'operation.IncidentService_AttachAlerts': 'Attach alerts to incident',
  'operation.IncidentService_ChangeSeverity': 'Change incident severity',
  'operation.IncidentService_CreateIncident': 'Create incident',
  'operation.IncidentService_CreateIncidentTicket':
    'Create ticket from incident',
  'operation.IncidentService_DetachAlert': 'Detach alert from incident',
  'operation.IncidentService_DismissCandidate': 'Dismiss candidate incident',
  'operation.IncidentService_GetImpact': 'Get incident impact',
  'operation.IncidentService_GetIncident': 'Get incident details',
  'operation.IncidentService_GetIncidentContext': 'Get incident context',
  'operation.IncidentService_ListCandidates': 'List candidate incidents',
  'operation.IncidentService_ListChanges': 'List changes related to incident',
  'operation.IncidentService_ListIncidentAlerts':
    'List alerts related to incident',
  'operation.IncidentService_ListIncidentOptions': 'List incident form options',
  'operation.IncidentService_ListIncidents': 'List incidents',
  'operation.IncidentService_ListIncidentsByAlert':
    'List incidents of an alert',
  'operation.IncidentService_ListTimeline': 'List incident timeline',
  'operation.IncidentService_MarkChange': 'Mark change related to incident',
  'operation.IncidentService_MergeIncident': 'Merge incidents',
  'operation.IncidentService_PinEvent': 'Pin incident timeline event',
  'operation.IncidentService_PromoteCandidate': 'Promote candidate incident',
  'operation.IncidentService_RegenerateSummary':
    'Regenerate incident AI summary',
  'operation.IncidentService_SearchIncidents': 'Search incidents',
  'operation.IncidentService_TransitionIncident': 'Transition incident status',
  'operation.IncidentService_UpdateIncident': 'Edit incident',
  'operation.IncidentService_UpdateMembers': 'Manage incident members',
  'operation.IncidentStatsService_GetDistribution':
    'Query incident distribution',
  'operation.IncidentStatsService_GetEfficiency':
    'Query incident efficiency metrics',
  'operation.IncidentStatsService_GetOverview':
    'Get incident statistics overview',
  'operation.IncidentStatsService_GetTrend': 'Query incident trend',
  'operation.IncidentUpdateService_CreateShareLink':
    'Create incident share link',
  'operation.IncidentUpdateService_CreateUpdate': 'Publish incident update',
  'operation.IncidentUpdateService_DeleteShareLink':
    'Revoke incident share link',
  'operation.IncidentUpdateService_DraftUpdate':
    'Draft incident update with AI',
  'operation.IncidentUpdateService_GetPublicIncident':
    'View public incident updates',
  'operation.IncidentUpdateService_GetShareLinkToken':
    'View incident share link token',
  'operation.IncidentUpdateService_ListShareLinks': 'List incident share links',
  'operation.IncidentUpdateService_ListUpdates': 'List incident updates',
  'operation.IncidentUpdateService_ResetShareLink': 'Reset incident share link',
  'operation.JobCredentialService_CreateJobCredential': 'Create job credential',
  'operation.JobCredentialService_DeleteJobCredential': 'Delete job credential',
  'operation.JobCredentialService_GetJobCredential':
    'Get job credential details',
  'operation.JobCredentialService_ListJobCredentialOptions':
    'List job credential options',
  'operation.JobCredentialService_ListJobCredentials': 'List job credentials',
  'operation.JobCredentialService_UpdateJobCredential': 'Edit job credential',
  'operation.JobExecutionService_CancelJobExecution': 'Cancel execution',
  'operation.JobExecutionService_CheckJobAdhoc': 'Check quick execution',
  'operation.JobExecutionService_GetJobExecution': 'Get execution details',
  'operation.JobExecutionService_GetJobExecutionLog': 'Get execution log',
  'operation.JobExecutionService_GetJobStats': 'Query execution statistics',
  'operation.JobExecutionService_ListJobExecutionHosts': 'List execution hosts',
  'operation.JobExecutionService_ListJobExecutions': 'List executions',
  'operation.JobExecutionService_SubmitJobAdhoc': 'Quick execution',
  'operation.JobExecutionService_SubmitJobExecution': 'Run job',
  'operation.JobPolicyService_CreateJobRiskRule':
    'Create high-risk command rule',
  'operation.JobPolicyService_DeleteJobRiskRule':
    'Delete high-risk command rule',
  'operation.JobPolicyService_GetJobPolicy': 'Get job global policy',
  'operation.JobPolicyService_ListJobRiskRules': 'List high-risk command rules',
  'operation.JobPolicyService_TestJobRiskRules': 'Test high-risk command rules',
  'operation.JobPolicyService_UpdateJobPolicy': 'Update job global policy',
  'operation.JobPolicyService_UpdateJobRiskRule': 'Edit high-risk command rule',
  'operation.JobProjectService_CreateJobProject': 'Create job project',
  'operation.JobProjectService_DeleteJobProject': 'Delete job project',
  'operation.JobProjectService_GetJobProject': 'Get job project details',
  'operation.JobProjectService_ListJobProjectOptions':
    'List job project options',
  'operation.JobProjectService_ListJobProjects': 'List job projects',
  'operation.JobProjectService_UpdateJobProject': 'Edit job project',
  'operation.JobRunnerService_CreateJobRunner': 'Register runner',
  'operation.JobRunnerService_DeleteJobRunner': 'Delete runner',
  'operation.JobRunnerService_ListJobRunnerZones': 'List runner zones',
  'operation.JobRunnerService_ListJobRunners': 'List runners',
  'operation.JobRunnerService_ResetJobRunnerToken': 'Reset runner token',
  'operation.JobRunnerService_UpdateJobRunner': 'Edit runner',
  'operation.JobScheduleService_CreateJobSchedule': 'Create scheduled job',
  'operation.JobScheduleService_DeleteJobSchedule': 'Delete scheduled job',
  'operation.JobScheduleService_ListJobSchedules': 'List scheduled jobs',
  'operation.JobScheduleService_PreviewJobSchedule':
    'Preview scheduled job fire times',
  'operation.JobScheduleService_UpdateJobSchedule': 'Edit scheduled job',
  'operation.JobScriptService_CreateJobScript': 'Create script',
  'operation.JobScriptService_DeleteJobScript': 'Delete script',
  'operation.JobScriptService_GetJobScript': 'Get script details',
  'operation.JobScriptService_ListJobScripts': 'List scripts',
  'operation.JobScriptService_UpdateJobScript': 'Edit script',
  'operation.JobTemplateService_CreateJobTemplate': 'Create job template',
  'operation.JobTemplateService_DeleteJobTemplate': 'Delete job template',
  'operation.JobTemplateService_GetJobTemplate': 'Get job template details',
  'operation.JobTemplateService_ListJobTemplateHosts':
    'List target hosts of a job template',
  'operation.JobTemplateService_ListJobTemplates': 'List job templates',
  'operation.JobTemplateService_PreviewJobTarget': 'Preview target hosts',
  'operation.JobTemplateService_UpdateJobTemplate': 'Edit job template',
  'operation.JobTriggerService_CreateJobTrigger': 'Create trigger',
  'operation.JobTriggerService_DeleteJobTrigger': 'Delete trigger',
  'operation.JobTriggerService_ListJobTriggerFires': 'List trigger fires',
  'operation.JobTriggerService_ListJobTriggers': 'List triggers',
  'operation.JobTriggerService_ResetJobTriggerToken': 'Reset trigger token',
  'operation.JobTriggerService_UpdateJobTrigger': 'Edit trigger',
  'operation.K8sAuditService_GetAudit': 'View container platform audit record',
  'operation.K8sAuditService_ListAudits':
    'List container platform audit records',
  'operation.K8sAuditService_ListExecSessions': 'List terminal sessions',
  'operation.K8sChangeService_CancelChange': 'Withdraw change',
  'operation.K8sChangeService_CheckChangeBypass':
    'Bypass approval (emergency change)',
  'operation.K8sChangeService_GetChange': 'View change',
  'operation.K8sChangeService_GetChangeSettings':
    'View change approval settings',
  'operation.K8sChangeService_ListChanges': 'List changes',
  'operation.K8sChangeService_ListRequestClusters':
    'List clusters open to permission requests',
  'operation.K8sChangeService_RequestNamespace': 'Request namespace',
  'operation.K8sChangeService_RequestPermission': 'Request cluster permission',
  'operation.K8sChangeService_UpdateChangeSettings':
    'Configure change approval settings',
  'operation.K8sClusterService_CreateCluster': 'Add cluster',
  'operation.K8sClusterService_DeleteCluster': 'Remove cluster',
  'operation.K8sClusterService_GetCluster': 'View cluster',
  'operation.K8sClusterService_InstallAgent': 'Generate agent install command',
  'operation.K8sClusterService_ListClusterOptions': 'List available clusters',
  'operation.K8sClusterService_ListClusters': 'List clusters',
  'operation.K8sClusterService_OpenClusterTerminal': 'Open cluster terminal',
  'operation.K8sClusterService_ParseKubeconfig': 'Parse kubeconfig',
  'operation.K8sClusterService_RevokeAgent': 'Revoke agent tokens',
  'operation.K8sClusterService_TestCluster': 'Test cluster connection',
  'operation.K8sClusterService_UpdateCluster': 'Edit cluster',
  'operation.K8sFileService_DownloadPodFile': 'Download file from container',
  'operation.K8sFileService_UploadPodFile': 'Upload file to container',
  'operation.K8sGovernanceService_CheckDebugContainer': 'Use debug container',
  'operation.K8sGovernanceService_GetExecRecord': 'Replay terminal recording',
  'operation.K8sGovernanceService_GetInspectionRun': 'View inspection',
  'operation.K8sGovernanceService_IssueKubeconfig':
    'Issue temporary kubeconfig',
  'operation.K8sGovernanceService_ListInspectionRuns': 'List inspections',
  'operation.K8sGovernanceService_ListKubeTokens': 'List temporary kubeconfigs',
  'operation.K8sGovernanceService_RevokeKubeToken':
    'Revoke temporary kubeconfig',
  'operation.K8sGovernanceService_RevokeUserKubeTokens':
    'Revoke all temporary kubeconfigs of a user',
  'operation.K8sGovernanceService_RunInspection': 'Run inspection',
  'operation.K8sHelmReleaseService_GetHelmRelease': 'View Helm release',
  'operation.K8sHelmReleaseService_InstallHelmRelease': 'Install Helm release',
  'operation.K8sHelmReleaseService_ListHelmReleases': 'List Helm releases',
  'operation.K8sHelmReleaseService_ListNamespaceQuotas':
    'Query namespace quota usage',
  'operation.K8sHelmReleaseService_PreviewHelmRelease':
    'Preview Helm install or upgrade',
  'operation.K8sHelmReleaseService_RollbackHelmRelease':
    'Roll back Helm release',
  'operation.K8sHelmReleaseService_UninstallHelmRelease':
    'Uninstall Helm release',
  'operation.K8sHelmReleaseService_UpgradeHelmRelease': 'Upgrade Helm release',
  'operation.K8sHelmRepoService_CreateHelmRepo': 'Create Helm repository',
  'operation.K8sHelmRepoService_DeleteHelmRepo': 'Delete Helm repository',
  'operation.K8sHelmRepoService_GetHelmChart': 'View Helm chart',
  'operation.K8sHelmRepoService_ListHelmCharts': 'List Helm charts',
  'operation.K8sHelmRepoService_ListHelmRepoOptions':
    'List available Helm repositories',
  'operation.K8sHelmRepoService_ListHelmRepos': 'List Helm repositories',
  'operation.K8sHelmRepoService_TestHelmRepo': 'Test Helm repository',
  'operation.K8sHelmRepoService_UpdateHelmRepo': 'Edit Helm repository',
  'operation.K8sInsightService_DiagnosePod': 'Diagnose Pod',
  'operation.K8sInsightService_DiagnoseWorkload': 'Diagnose workload',
  'operation.K8sInsightService_GetNodeHost': 'View host resource of a node',
  'operation.K8sInsightService_GetOverview': 'View container platform overview',
  'operation.K8sInsightService_GetPodSelector': 'View Pod selector',
  'operation.K8sInsightService_GetRelations': 'View resource relations',
  'operation.K8sInsightService_ListEvents': 'List cluster events',
  'operation.K8sInsightService_LocateHost': 'Locate the cluster of a host',
  'operation.K8sInsightService_QueryMetrics':
    'Query container platform metrics',
  'operation.K8sResourceService_ApplyManifest': 'Apply YAML manifest',
  'operation.K8sResourceService_ApplyObject': 'Apply resource change',
  'operation.K8sResourceService_DeleteObject': 'Delete object',
  'operation.K8sResourceService_GetObject': 'View object',
  'operation.K8sResourceService_ListAPIResources': 'List resource types',
  'operation.K8sResourceService_ListNamespaceOptions':
    'List available namespaces',
  'operation.K8sResourceService_ListObjectEvents': 'View object events',
  'operation.K8sResourceService_ListResources': 'List resources',
  'operation.K8sResourceService_PreviewManifest': 'Preview YAML manifest',
  'operation.K8sResourceService_PreviewObject': 'Preview resource change',
  'operation.K8sResourceService_RevealSecret': 'Reveal Secret',
  'operation.K8sScopeService_GetRoleScope':
    'View container platform data scope',
  'operation.K8sScopeService_ReplaceRoleScope':
    'Configure container platform data scope',
  'operation.K8sStreamService_DrainNode': 'Drain node',
  'operation.K8sStreamService_StreamPodLog': 'View Pod logs',
  'operation.K8sStreamService_StreamWorkloadLog': 'View workload logs',
  'operation.K8sStreamService_WatchResources': 'Watch resource changes',
  'operation.K8sWorkloadService_CordonNode': 'Cordon or uncordon node',
  'operation.K8sWorkloadService_EvictPod': 'Evict Pod',
  'operation.K8sWorkloadService_ListWorkloadRevisions':
    'View workload revisions',
  'operation.K8sWorkloadService_OpenExecTicket': 'Open web terminal',
  'operation.K8sWorkloadService_PauseWorkload': 'Pause or resume rollout',
  'operation.K8sWorkloadService_PreviewDrainNode': 'Preview node drain',
  'operation.K8sWorkloadService_ResizePod': 'Resize Pod resources',
  'operation.K8sWorkloadService_RestartWorkload': 'Restart workload',
  'operation.K8sWorkloadService_RollbackWorkload': 'Roll back workload',
  'operation.K8sWorkloadService_ScaleWorkload': 'Scale workload',
  'operation.K8sWorkloadService_SetWorkloadImage': 'Update workload image',
  'operation.K8sWorkloadService_SuspendCronJob': 'Suspend or resume CronJob',
  'operation.K8sWorkloadService_TriggerCronJob': 'Trigger CronJob manually',
  'operation.KnowledgeAdminService_GetIndexStatus':
    'Get knowledge index status',
  'operation.KnowledgeAdminService_GetStats': 'Query knowledge base statistics',
  'operation.KnowledgeAdminService_ListSearchLogs':
    'List knowledge search logs',
  'operation.KnowledgeAdminService_RebuildIndex': 'Rebuild knowledge index',
  'operation.KnowledgeIngestService_CreateIngestJob':
    'Create knowledge import task',
  'operation.KnowledgeIngestService_ListIngestJobs':
    'List knowledge import tasks',
  'operation.KnowledgeIngestService_RetryIngestJob':
    'Retry knowledge import task',
  'operation.KnowledgeService_AddLink': 'Add knowledge document link',
  'operation.KnowledgeService_ArchiveDocument': 'Archive knowledge document',
  'operation.KnowledgeService_ConfirmDocumentReview':
    'Confirm knowledge document is still valid',
  'operation.KnowledgeService_CreateDocument': 'Create knowledge document',
  'operation.KnowledgeService_DeleteDocument': 'Delete knowledge document',
  'operation.KnowledgeService_GetDocument': 'Get knowledge document details',
  'operation.KnowledgeService_GetOverview': 'Get knowledge base overview',
  'operation.KnowledgeService_GetVersion':
    'Get knowledge document version content',
  'operation.KnowledgeService_ListDocuments': 'List knowledge documents',
  'operation.KnowledgeService_ListRelated':
    'List knowledge related to an object',
  'operation.KnowledgeService_ListVersions': 'List knowledge document versions',
  'operation.KnowledgeService_PublishDocument': 'Publish knowledge document',
  'operation.KnowledgeService_RemoveLink': 'Remove knowledge document link',
  'operation.KnowledgeService_RestoreDocument': 'Restore knowledge document',
  'operation.KnowledgeService_ReviewDocument': 'Review knowledge document',
  'operation.KnowledgeService_RollbackDocument':
    'Roll back knowledge document version',
  'operation.KnowledgeService_Search': 'Search knowledge base',
  'operation.KnowledgeService_SubmitSearchFeedback':
    'Give feedback on knowledge search results',
  'operation.KnowledgeService_UpdateDocument': 'Edit knowledge document',
  'operation.KnowledgeSpaceService_CreateSpace': 'Create knowledge space',
  'operation.KnowledgeSpaceService_DeleteSpace': 'Delete knowledge space',
  'operation.KnowledgeSpaceService_GetSpace': 'Get knowledge space details',
  'operation.KnowledgeSpaceService_GetSpaceAcl':
    'Get knowledge space permissions',
  'operation.KnowledgeSpaceService_ListSpaces': 'List knowledge spaces',
  'operation.KnowledgeSpaceService_SetSpaceAcl':
    'Set knowledge space permissions',
  'operation.KnowledgeSpaceService_UpdateSpace': 'Edit knowledge space',
  'operation.LoginLogService_ListLoginLogs': 'List sign-in logs',
  'operation.MonitorAlertService_AckAlert': 'Acknowledge alert',
  'operation.MonitorAlertService_AggregateAlerts':
    'Query active alert aggregation',
  'operation.MonitorAlertService_BatchAckAlerts': 'Batch acknowledge alerts',
  'operation.MonitorAlertService_BatchCloseAlerts': 'Batch close alerts',
  'operation.MonitorAlertService_CloseAlert': 'Close alert',
  'operation.MonitorAlertService_CommentAlert': 'Comment on alert',
  'operation.MonitorAlertService_CreateAlertTicket': 'Create ticket from alert',
  'operation.MonitorAlertService_GetAlert': 'Get alert details',
  'operation.MonitorAlertService_ListAlerts': 'List alerts',
  'operation.MonitorAlertService_ListShiftAlertCounts':
    'Query alert counts per on-call shift',
  'operation.MonitorAlertService_TransferAlert': 'Transfer alert',
  'operation.MonitorAlertService_UnackAlert': 'Unacknowledge alert',
  'operation.MonitorAlertViewService_CreateAlertView':
    'Save alert aggregation view',
  'operation.MonitorAlertViewService_DeleteAlertView':
    'Delete alert aggregation view',
  'operation.MonitorAlertViewService_ListAlertViews':
    'List alert aggregation views',
  'operation.MonitorAlertViewService_ListMonitorChangeMarks':
    'List change marks',
  'operation.MonitorAlertViewService_UpdateAlertView':
    'Update alert aggregation view',
  'operation.MonitorDatasourceService_CreateDatasource':
    'Create monitoring datasource',
  'operation.MonitorDatasourceService_DeleteDatasource':
    'Delete monitoring datasource',
  'operation.MonitorDatasourceService_GetDatasource':
    'Get monitoring datasource details',
  'operation.MonitorDatasourceService_ListDatasourceOptions':
    'List datasource options',
  'operation.MonitorDatasourceService_ListDatasources':
    'List monitoring datasources',
  'operation.MonitorDatasourceService_ListLabelNames': 'Complete label names',
  'operation.MonitorDatasourceService_ListLabelValues': 'Complete label values',
  'operation.MonitorDatasourceService_ListMetricNames': 'Complete metric names',
  'operation.MonitorDatasourceService_QueryDatasource': 'Instant query',
  'operation.MonitorDatasourceService_QueryDatasourceRange': 'Range query',
  'operation.MonitorDatasourceService_TestDatasource':
    'Test datasource connection',
  'operation.MonitorDatasourceService_TestDatasourceConfig':
    'Test datasource connection settings',
  'operation.MonitorDatasourceService_UpdateDatasource':
    'Edit monitoring datasource',
  'operation.MonitorEngineService_GetEngineStatus':
    'Get evaluation engine status',
  'operation.MonitorEscalationService_CreateEscalation':
    'Create escalation policy',
  'operation.MonitorEscalationService_DeleteEscalation':
    'Delete escalation policy',
  'operation.MonitorEscalationService_EstimateEscalation':
    'Estimate escalation policy notification volume',
  'operation.MonitorEscalationService_GetEscalation':
    'Get escalation policy details',
  'operation.MonitorEscalationService_ListEscalationOptions':
    'List escalation policy options',
  'operation.MonitorEscalationService_ListEscalations':
    'List escalation policies',
  'operation.MonitorEscalationService_ListOncallGroupOptions':
    'List on-call group options',
  'operation.MonitorEscalationService_UpdateEscalation':
    'Edit escalation policy',
  'operation.MonitorInhibitService_CreateInhibit': 'Create inhibition rule',
  'operation.MonitorInhibitService_DeleteInhibit': 'Delete inhibition rule',
  'operation.MonitorInhibitService_GetInhibit': 'Get inhibition rule details',
  'operation.MonitorInhibitService_ListInhibits': 'List inhibition rules',
  'operation.MonitorInhibitService_PreviewInhibit': 'Preview inhibition rule',
  'operation.MonitorInhibitService_UpdateInhibit': 'Edit inhibition rule',
  'operation.MonitorMuteService_CreateMute': 'Create mute rule',
  'operation.MonitorMuteService_DeleteMute': 'Delete mute rule',
  'operation.MonitorMuteService_GetMute': 'Get mute rule details',
  'operation.MonitorMuteService_ListMutes': 'List mute rules',
  'operation.MonitorMuteService_PreviewMute': 'Preview mute rule matches',
  'operation.MonitorMuteService_UpdateMute': 'Edit mute rule',
  'operation.MonitorRecordRuleService_CreateRecordRule':
    'Create recording rule',
  'operation.MonitorRecordRuleService_DeleteRecordRule':
    'Delete recording rule',
  'operation.MonitorRecordRuleService_GetRecordRule':
    'Get recording rule details',
  'operation.MonitorRecordRuleService_ListRecordRules': 'List recording rules',
  'operation.MonitorRecordRuleService_ToggleRecordRule':
    'Enable or disable recording rule',
  'operation.MonitorRecordRuleService_UpdateRecordRule': 'Edit recording rule',
  'operation.MonitorRecordRuleService_ValidateRecordRule':
    'Validate recording rule',
  'operation.MonitorRuleGroupService_CreateRuleGroup': 'Create rule group',
  'operation.MonitorRuleGroupService_DeleteRuleGroup': 'Delete rule group',
  'operation.MonitorRuleGroupService_ListGroupRoleScopes':
    'List role grants of a group',
  'operation.MonitorRuleGroupService_ListRuleGroups': 'List rule groups',
  'operation.MonitorRuleGroupService_SetGroupRoleScopes':
    'Set role grants of a group',
  'operation.MonitorRuleGroupService_UpdateRuleGroup': 'Edit rule group',
  'operation.MonitorRuleService_BatchRules': 'Batch operate alert rules',
  'operation.MonitorRuleService_CloneRule': 'Clone alert rule',
  'operation.MonitorRuleService_CreateRule': 'Create alert rule',
  'operation.MonitorRuleService_DeleteRule': 'Delete alert rule',
  'operation.MonitorRuleService_ExportRules': 'Export alert rules',
  'operation.MonitorRuleService_GetRule': 'Get alert rule details',
  'operation.MonitorRuleService_GetRuleTemplatePack':
    'Get built-in rule template details',
  'operation.MonitorRuleService_GetRuleVersion': 'Get rule version',
  'operation.MonitorRuleService_ImportRules': 'Import alert rules',
  'operation.MonitorRuleService_ListMonitorRuleOptions':
    'List rule configuration options',
  'operation.MonitorRuleService_ListMonitorTargetOptions':
    'List notification target options',
  'operation.MonitorRuleService_ListRuleEvalRecords':
    'List rule evaluation records',
  'operation.MonitorRuleService_ListRuleTemplatePacks':
    'List built-in rule templates',
  'operation.MonitorRuleService_ListRuleVersions': 'List rule change history',
  'operation.MonitorRuleService_ListRules': 'List alert rules',
  'operation.MonitorRuleService_PreviewImportRules':
    'Preview alert rule import',
  'operation.MonitorRuleService_RollbackRule': 'Roll back alert rule',
  'operation.MonitorRuleService_SimulateRule': 'Simulate alert rule',
  'operation.MonitorRuleService_ToggleRule': 'Enable or disable alert rule',
  'operation.MonitorRuleService_UpdateRule': 'Edit alert rule',
  'operation.MonitorRuleService_ValidateRuleExprs': 'Validate rule expressions',
  'operation.MonitorStatsService_GetAlertEfficiency':
    'Query alert handling efficiency',
  'operation.MonitorStatsService_GetAlertNoise': 'Query alert noise reduction',
  'operation.MonitorStatsService_GetAlertOverview': 'Get alert overview',
  'operation.MonitorStatsService_GetAlertTop': 'Query alert ranking',
  'operation.MonitorStatsService_GetAlertTrend': 'Query alert trend',
  'operation.MonitorSubscriptionService_CreateAlertSubscription':
    'Create alert subscription',
  'operation.MonitorSubscriptionService_DeleteAlertSubscription':
    'Delete alert subscription',
  'operation.MonitorSubscriptionService_GetAlertSubscription':
    'Get alert subscription details',
  'operation.MonitorSubscriptionService_ListAlertSubscriptions':
    'List alert subscriptions',
  'operation.MonitorSubscriptionService_PreviewAlertSubscription':
    'Preview alert subscription matches',
  'operation.MonitorSubscriptionService_UpdateAlertSubscription':
    'Edit alert subscription',
  'operation.NotifyChannelService_CreateChannel': 'Create notification channel',
  'operation.NotifyChannelService_DeleteChannel': 'Delete notification channel',
  'operation.NotifyChannelService_GetChannel': 'Get notification channel',
  'operation.NotifyChannelService_ListChannelHealth': 'Query channel health',
  'operation.NotifyChannelService_ListChannelPlugins':
    'List available channel plugins',
  'operation.NotifyChannelService_ListChannels': 'List notification channels',
  'operation.NotifyChannelService_SendTestEvent': 'Send channel test event',
  'operation.NotifyChannelService_UpdateChannel': 'Update notification channel',
  'operation.NotifyDeadLetterService_GetDeadLetter': 'Get dead letter details',
  'operation.NotifyDeadLetterService_ListDeadLetters': 'List dead letters',
  'operation.NotifyDeadLetterService_ReplayDeadLetter':
    'Mark dead letter for replay',
  'operation.NotifyDeliveryLogService_ListDeliveryLogs': 'List delivery logs',
  'operation.NotifyDispatchService_GetDispatch': 'Get delivery task details',
  'operation.NotifyDispatchService_ListDispatches': 'List delivery tasks',
  'operation.NotifyEventService_GetEvent': 'Get notification event details',
  'operation.NotifyEventService_ListEvents': 'List notification events',
  'operation.NotifyEventService_ReplayEvent': 'Resend notification event',
  'operation.NotifyProducerService_CreateProducer':
    'Create notification producer',
  'operation.NotifyProducerService_DeleteProducer':
    'Delete notification producer',
  'operation.NotifyProducerService_GetProducer': 'Get notification producer',
  'operation.NotifyProducerService_ListProducers':
    'List notification producers',
  'operation.NotifyProducerService_RotateProducerToken':
    'Rotate producer token',
  'operation.NotifyProducerService_UpdateProducer':
    'Update notification producer',
  'operation.NotifyRouteService_CreateRoute': 'Create notification route',
  'operation.NotifyRouteService_DeleteRoute': 'Delete notification route',
  'operation.NotifyRouteService_GetRoute': 'Get notification route',
  'operation.NotifyRouteService_ListRoutes': 'List notification routes',
  'operation.NotifyRouteService_PreviewRouting': 'Preview routing',
  'operation.NotifyRouteService_UpdateRoute': 'Update notification route',
  'operation.NotifySilenceService_CreateSilence': 'Create silence rule',
  'operation.NotifySilenceService_DeleteSilence': 'Delete silence rule',
  'operation.NotifySilenceService_GetSilence': 'Get silence rule',
  'operation.NotifySilenceService_ListSilences': 'List silence rules',
  'operation.NotifySilenceService_UpdateSilence': 'Update silence rule',
  'operation.NotifySubscriptionService_DeleteSubscription':
    'Delete subscription',
  'operation.NotifySubscriptionService_ListSubscriptions': 'List subscriptions',
  'operation.NotifySubscriptionService_UpsertSubscription': 'Save subscription',
  'operation.NotifyTemplateService_CreateTemplate':
    'Create notification template',
  'operation.NotifyTemplateService_DeleteTemplate':
    'Delete notification template',
  'operation.NotifyTemplateService_GetTemplate': 'Get notification template',
  'operation.NotifyTemplateService_ListTemplates':
    'List notification templates',
  'operation.NotifyTemplateService_RenderTemplate': 'Preview template',
  'operation.NotifyTemplateService_UpdateTemplate':
    'Update notification template',
  'operation.OncallGroupService_AddGroupMembers': 'Add group members',
  'operation.OncallGroupService_CreateGroup': 'Create on-call group',
  'operation.OncallGroupService_DeleteGroup': 'Delete on-call group',
  'operation.OncallGroupService_GetGroup': 'Get on-call group details',
  'operation.OncallGroupService_ListChangeLogs': 'List on-call change logs',
  'operation.OncallGroupService_ListGroupMembers': 'List group members',
  'operation.OncallGroupService_ListGroups': 'List on-call groups',
  'operation.OncallGroupService_ListUserCandidates':
    'List on-call member candidates',
  'operation.OncallGroupService_RemoveGroupMember': 'Remove group member',
  'operation.OncallGroupService_UpdateGroup': 'Edit on-call group',
  'operation.OncallGroupService_UpdateGroupMember': 'Change group member role',
  'operation.OncallScheduleService_CreateOverride': 'Create override',
  'operation.OncallScheduleService_CreateSchedule': 'Create on-call schedule',
  'operation.OncallScheduleService_DeleteSchedule': 'Delete on-call schedule',
  'operation.OncallScheduleService_GetCurrentDuty': 'Get current on-call',
  'operation.OncallScheduleService_GetNotificationStatus':
    'Get on-call notification settings status',
  'operation.OncallScheduleService_GetSchedule': 'Get on-call schedule details',
  'operation.OncallScheduleService_ListScheduleNotificationResults':
    'List on-call notification delivery results',
  'operation.OncallScheduleService_ListSchedules': 'List on-call schedules',
  'operation.OncallScheduleService_ListShifts': 'List shifts',
  'operation.OncallScheduleService_PreviewSchedule': 'Preview schedule',
  'operation.OncallScheduleService_RevokeOverride': 'Revoke override',
  'operation.OncallScheduleService_SendScheduleNotification':
    'Send on-call notification manually',
  'operation.OncallScheduleService_UpdateSchedule': 'Edit on-call schedule',
  'operation.OncallScheduleService_UpdateScheduleStatus':
    'Enable or disable on-call schedule',
  'operation.OncallShareService_CreateShareLink': 'Create public on-call link',
  'operation.OncallShareService_DeleteShareLink': 'Revoke public on-call link',
  'operation.OncallShareService_GetShareLinkToken': 'View public on-call link',
  'operation.OncallShareService_ListShareLinks': 'List public on-call links',
  'operation.OncallShareService_ResetShareLink': 'Reset public on-call link',
  'operation.OperationLogService_ListOperationLogs': 'List operation logs',
  'operation.PluginBundleService_DeleteBundle': 'Delete plugin bundle',
  'operation.PluginBundleService_GetBundle': 'Get plugin bundle',
  'operation.PluginBundleService_ListAudits': 'List plugin operation records',
  'operation.PluginBundleService_ListBundles': 'List plugin bundles',
  'operation.PluginBundleService_ListDiscoveries':
    'List discovered plugin files',
  'operation.PluginBundleService_ListHosts': 'List plugin host instances',
  'operation.PluginBundleService_RegisterDiscovery':
    'Register discovered plugin file',
  'operation.PluginBundleService_RestartBundle': 'Restart plugin bundle',
  'operation.PluginBundleService_SetBundleEnabled':
    'Enable or disable plugin bundle',
  'operation.PluginBundleService_UpdateBundle': 'Update plugin bundle',
  'operation.RoleService_CreateRole': 'Create role',
  'operation.RoleService_DeleteRole': 'Delete role',
  'operation.RoleService_GetRole': 'Get role details',
  'operation.RoleService_GetRolePermissions': 'Get role permissions',
  'operation.RoleService_ListOperations': 'List grantable operations',
  'operation.RoleService_ListPermissionCatalog': 'List permission catalog',
  'operation.RoleService_ListRoles': 'List roles',
  'operation.RoleService_SetRolePermissions': 'Set role permissions',
  'operation.RoleService_UpdateRole': 'Update role',
  'operation.SystemConfigService_GetSystemConfig': 'Get system settings',
  'operation.SystemConfigService_GetSystemLogo': 'View system logo',
  'operation.SystemConfigService_UpdateSystemConfig': 'Update system settings',
  'operation.SystemConfigService_UploadSystemLogo': 'Upload system logo',
  'operation.SystemStatusService_GetSystemStatusOverview': 'View system status',
  'operation.TelemetryAuditService_ListQueryAudits':
    'List logs and traces query audit',
  'operation.TelemetryCollectService_ListCollectCoverage':
    'List instrumentation coverage',
  'operation.TelemetryCollectService_RenderCollectManifest':
    'Generate instrumentation manifests',
  'operation.TelemetryDatasourceService_CreateTelemetryDatasource':
    'Create logs and traces datasource',
  'operation.TelemetryDatasourceService_DeleteTelemetryDatasource':
    'Delete logs and traces datasource',
  'operation.TelemetryDatasourceService_GetTelemetryDatasource':
    'Get logs and traces datasource details',
  'operation.TelemetryDatasourceService_ListTelemetryDatasourceOptions':
    'List logs and traces datasource options',
  'operation.TelemetryDatasourceService_ListTelemetryDatasources':
    'List logs and traces datasources',
  'operation.TelemetryDatasourceService_TestTelemetryDatasource':
    'Test logs and traces datasource connection',
  'operation.TelemetryDatasourceService_TestTelemetryDatasourceConfig':
    'Test logs and traces datasource settings',
  'operation.TelemetryDatasourceService_UpdateTelemetryDatasource':
    'Edit logs and traces datasource',
  'operation.TelemetryLinkService_CreateLinkRule':
    'Create logs and traces link rule',
  'operation.TelemetryLinkService_DeleteLinkRule':
    'Delete logs and traces link rule',
  'operation.TelemetryLinkService_ListLinkRules':
    'List logs and traces link rules',
  'operation.TelemetryLinkService_ResolveTelemetryLink':
    'Resolve logs and traces link',
  'operation.TelemetryLinkService_UpdateLinkRule':
    'Edit logs and traces link rule',
  'operation.TelemetryLogService_CheckLogExport': 'Export logs',
  'operation.TelemetryLogService_CheckLogNative': 'Use native query',
  'operation.TelemetryLogService_GetLogContext': 'Get log context',
  'operation.TelemetryLogService_GetLogHistogram': 'Get log volume histogram',
  'operation.TelemetryLogService_ListLogFieldValues': 'List log field values',
  'operation.TelemetryLogService_ListLogFields': 'List log fields',
  'operation.TelemetryLogService_SearchLogs': 'Search logs',
  'operation.TelemetryMaskService_CheckUnmask': 'View unmasked content',
  'operation.TelemetryMaskService_CreateMaskRule': 'Create masking rule',
  'operation.TelemetryMaskService_DeleteMaskRule': 'Delete masking rule',
  'operation.TelemetryMaskService_ListMaskRules': 'List masking rules',
  'operation.TelemetryMaskService_TestMaskRule': 'Test masking rule',
  'operation.TelemetryMaskService_UpdateMaskRule': 'Edit masking rule',
  'operation.TelemetrySavedQueryService_CreateSavedQuery':
    'Save logs and traces query',
  'operation.TelemetrySavedQueryService_DeleteSavedQuery':
    'Delete saved logs and traces query',
  'operation.TelemetrySavedQueryService_ListSavedQueries':
    'List saved logs and traces queries',
  'operation.TelemetrySavedQueryService_UpdateSavedQuery':
    'Update saved logs and traces query',
  'operation.TelemetryScopeService_CreateScopeRule':
    'Create logs and traces scope rule',
  'operation.TelemetryScopeService_DeleteScopeRule':
    'Delete logs and traces scope rule',
  'operation.TelemetryScopeService_ListScopeRules':
    'List logs and traces scope rules',
  'operation.TelemetryScopeService_UpdateScopeRule':
    'Edit logs and traces scope rule',
  'operation.TelemetrySettingService_GetTelemetrySettings':
    'Get logs and traces settings',
  'operation.TelemetrySettingService_GetTelemetryStatus':
    'Get logs and traces availability',
  'operation.TelemetrySettingService_UpdateTelemetrySettings':
    'Update logs and traces settings',
  'operation.TelemetryTraceService_GetTrace': 'Get trace details',
  'operation.TelemetryTraceService_ListTraceOperations':
    'List trace operations',
  'operation.TelemetryTraceService_ListTraceServices': 'List trace services',
  'operation.TelemetryTraceService_SearchTraces': 'Search traces',
  'operation.TicketCatalogService_CreateCategory': 'Create ticket category',
  'operation.TicketCatalogService_CreateTemplate': 'Create ticket template',
  'operation.TicketCatalogService_DeleteCategory': 'Delete ticket category',
  'operation.TicketCatalogService_DeleteTemplate': 'Delete ticket template',
  'operation.TicketCatalogService_GetTemplate': 'Get ticket template details',
  'operation.TicketCatalogService_ListCatalog': 'List service catalog',
  'operation.TicketCatalogService_ListFieldSources':
    'List data sources of form fields',
  'operation.TicketCatalogService_ListManagedCatalog':
    'List full service catalog',
  'operation.TicketCatalogService_UpdateCategory': 'Update ticket category',
  'operation.TicketCatalogService_UpdateTemplate': 'Update ticket template',
  'operation.TicketService_AddTicketComment': 'Comment on ticket',
  'operation.TicketService_CreateTicket': 'Submit ticket',
  'operation.TicketService_GetTicket': 'Get ticket details',
  'operation.TicketService_GetTicketStats': 'Query ticket statistics',
  'operation.TicketService_ListFieldOptions': 'List options of a form field',
  'operation.TicketService_ListMyTickets': 'List my tickets',
  'operation.TicketService_ListTicketComments': 'List ticket comments',
  'operation.TicketService_ListTickets': 'List all tickets',
  'operation.TicketService_RateTicket': 'Rate ticket',
  'operation.TicketService_UpdateTicketForm': 'Edit ticket form',
  'operation.UserService_BindUserRoles': 'Set user roles',
  'operation.UserService_CreateUser': 'Create user',
  'operation.UserService_DeleteUser': 'Delete user',
  'operation.UserService_GetUser': 'Get user details',
  'operation.UserService_ListUserRoles': 'List user roles',
  'operation.UserService_ListUsers': 'List users',
  'operation.UserService_ResetUserPassword': 'Reset user password',
  'operation.UserService_UpdateUser': 'Update user profile',
  'operation.UserService_UpdateUserStatus': 'Change user status',
  'operation.WorkflowConfigService_CreateClient': 'Create client credential',
  'operation.WorkflowConfigService_CreateDelegation': 'Add delegation',
  'operation.WorkflowConfigService_CreateWebhook': 'Create webhook endpoint',
  'operation.WorkflowConfigService_DeleteClient': 'Delete client credential',
  'operation.WorkflowConfigService_DeleteDelegation': 'Delete delegation',
  'operation.WorkflowConfigService_DeleteWebhook': 'Delete webhook endpoint',
  'operation.WorkflowConfigService_GetCalendar': 'Get work calendar',
  'operation.WorkflowConfigService_ListClients': 'List client credentials',
  'operation.WorkflowConfigService_ListMyDelegations': 'List my delegations',
  'operation.WorkflowConfigService_ListWebhooks': 'List webhook endpoints',
  'operation.WorkflowConfigService_RotateClientToken': 'Reset client token',
  'operation.WorkflowConfigService_UpdateCalendar': 'Update work calendar',
  'operation.WorkflowConfigService_UpdateClient': 'Update client credential',
  'operation.WorkflowConfigService_UpdateWebhook': 'Update webhook endpoint',
  'operation.WorkflowDefinitionService_CreateDefinition':
    'Create workflow definition',
  'operation.WorkflowDefinitionService_DeleteDefinition':
    'Delete workflow definition',
  'operation.WorkflowDefinitionService_GetDefinition':
    'Get workflow definition details',
  'operation.WorkflowDefinitionService_GetDefinitionVersion':
    'Get workflow version details',
  'operation.WorkflowDefinitionService_ListDefinitionVersions':
    'List workflow versions',
  'operation.WorkflowDefinitionService_ListDefinitions':
    'List workflow definitions',
  'operation.WorkflowDefinitionService_PublishDefinition':
    'Publish workflow definition',
  'operation.WorkflowDefinitionService_SaveDefinitionDraft':
    'Save workflow draft',
  'operation.WorkflowDefinitionService_SimulateDefinition': 'Simulate workflow',
  'operation.WorkflowDefinitionService_UpdateDefinition':
    'Update workflow definition',
  'operation.WorkflowInstanceService_CancelInstance': 'Withdraw workflow',
  'operation.WorkflowInstanceService_GetInstance':
    'Get workflow instance details',
  'operation.WorkflowInstanceService_HandoverTasks': 'Hand over tasks',
  'operation.WorkflowInstanceService_ListInstances':
    'List all workflow instances',
  'operation.WorkflowInstanceService_ListMyInstances':
    'List workflows I started',
  'operation.WorkflowInstanceService_RetryInstanceJob': 'Retry automatic task',
  'operation.WorkflowInstanceService_SignalInstance': 'Send workflow signal',
  'operation.WorkflowInstanceService_SkipInstanceJob': 'Skip waiting node',
  'operation.WorkflowInstanceService_StartInstance': 'Start workflow',
  'operation.WorkflowInstanceService_TerminateInstance': 'Terminate workflow',
  'operation.WorkflowOpenService_OpenCancelInstance':
    'Open API: withdraw workflow',
  'operation.WorkflowOpenService_OpenGetInstance': 'Open API: get workflow',
  'operation.WorkflowOpenService_OpenSignalInstance': 'Open API: send signal',
  'operation.WorkflowOpenService_OpenStartInstance': 'Open API: start workflow',
  'operation.WorkflowTaskService_AddSignTask': 'Add approver',
  'operation.WorkflowTaskService_ApproveTask': 'Approve task',
  'operation.WorkflowTaskService_DelegateTask': 'Delegate task',
  'operation.WorkflowTaskService_ListCcTasks': 'List tasks copied to me',
  'operation.WorkflowTaskService_ListDoneTasks': 'List my completed tasks',
  'operation.WorkflowTaskService_ListReturnTargets':
    'List nodes a task can be returned to',
  'operation.WorkflowTaskService_ListTodoTasks': 'List my pending tasks',
  'operation.WorkflowTaskService_ListUserCandidates':
    'List users available to workflows',
  'operation.WorkflowTaskService_ReassignTask': 'Reassign task',
  'operation.WorkflowTaskService_RejectTask': 'Reject task',
  'operation.WorkflowTaskService_ReturnTask': 'Return task',
  'operation.WorkflowTaskService_TransferTask': 'Transfer task',
  'operation.UserService_ResetUserMfa': 'Reset user two-step verification',
};
