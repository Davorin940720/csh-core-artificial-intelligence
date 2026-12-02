# API inventory

Routes declared in source; inherited handlers and dynamic registration may require further verification. API = /api/artificial_intelligence; HIK = API + /hikvision.

| Module | Class | Route expression | Declared HTTP methods |
|---|---|---|---|
| access.py | AccessView | `API + '/access'` | GET, PUT |
| access.py | AuditView | `API + '/audit'` | GET |
| access.py | ApprovalView | `API + '/approvals/{aid}'` | POST |
| agents.py | AgentsView | `API + '/agents'` | GET, POST |
| agents.py | LegacyAgentsView | `'/api/davai/agents'` | Inherited |
| chat_api.py | AgentsListView | `API + '/ai_agents'` | GET |
| chat_api.py | AgentEditView | `API + '/ai_agents/{entity_id}'` | PUT |
| chat_api.py | ServicesView | `API + '/services'` | GET |
| chat_api.py | ChatView | `API + '/chat'` | POST |
| chat_api.py | TaskView | `API + '/ai_task'` | POST |
| chat_api.py | WebSearchView | `API + '/tools/web_search'` | POST |
| chat_api.py | WebFetchView | `API + '/tools/web_fetch'` | POST |
| chat_api.py | BossListView | `API + '/boss_agents'` | GET, POST |
| chat_api.py | BossItemView | `API + '/boss_agents/{sid}'` | PUT, DELETE |
| chat_api.py | BossDelegateView | `API + '/boss/{entity_id}/delegate'` | POST |
| hatools.py | HaEntitiesView | `API + '/ha/entities'` | GET |
| hatools.py | HaStateView | `API + '/ha/state'` | GET |
| hatools.py | HaCallServiceView | `API + '/ha/call_service'` | POST |
| hatools.py | PythonRunView | `API + '/python'` | POST |
| hatools.py | PythonHassView | `API + '/python_hass'` | POST |
| hatools.py | AgentRelayView | `API + '/agents/{name}/{op}'` | POST |
| hatools.py | MailSendView | `API + '/mail/send'` | POST |
| hikvision/api.py | OverviewView | `HIK + '/overview'` | GET |
| hikvision/api.py | CamerasView | `HIK + '/cameras'` | GET |
| hikvision/api.py | SnapshotView | `HIK + '/snapshot/{channel}'` | GET |
| hikvision/api.py | AnalyzeView | `HIK + '/analyze'` | POST |
| hikvision/api.py | EventsView | `HIK + '/events'` | GET |
| hikvision/api.py | EventView | `HIK + '/events/{event_id}'` | GET, PUT, DELETE |
| hikvision/api.py | EventImageView | `HIK + '/events/{event_id}/image'` | GET |
| hikvision/api.py | ReplayView | `HIK + '/events/{event_id}/replay'` | POST |
| hikvision/api.py | EntitiesView | `HIK + '/entities'` | GET, POST |
| hikvision/api.py | EntityView | `HIK + '/entities/{entity_id}'` | PUT, DELETE |
| hikvision/api.py | EntityCropsView | `HIK + '/entities/{entity_id}/crops'` | POST |
| hikvision/api.py | EntityCropView | `HIK + '/entities/{entity_id}/crops/{file}'` | GET, DELETE |
| hikvision/api.py | RulesView | `HIK + '/rules'` | GET, POST |
| hikvision/api.py | RuleView | `HIK + '/rules/{rule_id}'` | PUT, DELETE |
| hikvision/api.py | LessonsView | `HIK + '/lessons'` | GET |
| hikvision/api.py | LessonView | `HIK + '/lessons/{lesson_id}'` | DELETE |
| hikvision/api.py | QuestionsView | `HIK + '/questions'` | GET |
| hikvision/api.py | QuestionView | `HIK + '/questions/{question_id}'` | POST, DELETE |
| hikvision/api.py | SettingsView | `HIK + '/settings'` | GET, PUT |
| mcp.py | McpServerEndpoint | `API + '/mcp'` | GET, DELETE, POST |
| mcp.py | McpServerSettingsView | `API + '/mcp_server'` | GET, PUT |
| mcp.py | McpServersView | `API + '/mcp_servers'` | GET, POST |
| mcp.py | McpServerItemView | `API + '/mcp_servers/{entry_id}'` | GET, PUT, DELETE, POST |
| mcp.py | McpServerTestView | `API + '/mcp_servers/{entry_id}/test'` | Inherited |
| mcp.py | McpCallView | `API + '/mcp_call'` | POST |
| projects.py | ProjectsView | `API + '/projects'` | GET, POST |
| projects.py | ProjectView | `API + '/projects/{folder}'` | GET, DELETE |
| projects.py | AuthView | `API + '/projects/{folder}/auth'` | POST |
| projects.py | FlagsView | `API + '/projects/{folder}/flags'` | POST |
| projects.py | SourcesView | `API + '/projects/{folder}/sources'` | POST |
| projects.py | SourceView | `API + '/projects/{folder}/sources/{name}'` | GET, DELETE |
| projects.py | ContextView | `API + '/projects/{folder}/context'` | GET, POST |
| projects.py | ChatView | `API + '/projects/{folder}/chats/{chat_id}'` | PUT, DELETE |
| projects.py | ShareView | `API + '/share'` | POST |
| projects.py | ProjectShareView | `API + '/projects/{folder}/share'` | POST |
| projects.py | UpdateView | `API + '/projects/{folder}/update'` | POST |
| projects.py | AppAllView | `API + '/app/all'` | GET |
| projects.py | AppKindView | `API + '/app/{kind}'` | PUT, DELETE |
| projects.py | AppItemView | `API + '/app/{kind}/{item_id}'` | PUT, DELETE |
| projects.py | FsView | `API + '/fs'` | GET, POST |
| system.py | Fs2View | `API + '/fs2'` | GET, POST |
| system.py | SharesView | `API + '/shares'` | GET, POST |
| system.py | SmbTestView | `API + '/shares/test'` | POST |
| system.py | ToolExecView | `API + '/tool/exec'` | POST |
| system.py | ExposedScriptsView | `API + '/exposed_tools'` | GET |
| system.py | TermView | `API + '/term'` | POST |
| system.py | VerifyView | `API + '/verify'` | GET |
| system.py | LegacyVerifyView | `'/api/davai/verify'` | Inherited |
| tools.py | ToolsView | `API + '/tools'` | GET |
| tools.py | DescribeView | `API + '/tools/describe'` | GET |
| views.py | StatusView | `f'{API}/status'` | GET |
| views.py | AuthView | `f'{API}/auth/{{action}}'` | GET, POST |
| views.py | ConfigView | `f'{API}/config'` | GET, PUT |
| views.py | StoreAllView | `f'{API}/store'` | GET, DELETE |
| views.py | StoreKindView | `f'{API}/store/{{kind}}'` | DELETE |
| views.py | StoreItemView | `f'{API}/store/{{kind}}/{{item_id}}'` | PUT, DELETE |
| views.py | UsersView | `f'{API}/users'` | GET |
| views.py | UserView | `f'{API}/users/{{uid}}'` | POST, DELETE |
| views.py | IntegrationsView | `f'{API}/integrations'` | GET |
| views.py | IntegrationCallView | `f'{API}/integrations/call'` | POST |
| views.py | MailTestView | `f'{API}/mail/test'` | POST |
