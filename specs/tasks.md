# Tasks: MCP Bootstrap (Azure DevOps + Figma)

## Step 7 Outcome
Atomic tasks defined with dependencies and current completion status.

## Task List
1. T1 Configure Azure MCP server in [.vscode/mcp.json](.vscode/mcp.json)
- Owner: Orchestrator
- Dependency: None
- Status: Done

2. T2 Configure Figma MCP server in [.vscode/mcp.json](.vscode/mcp.json)
- Owner: Orchestrator
- Dependency: None
- Status: Done

3. T3 Add env keys in [.env.example](.env.example)
- Owner: Orchestrator
- Dependency: T1, T2
- Status: Done

4. T4 Add local env keys in [.env](.env)
- Owner: Developer
- Dependency: T3
- Status: Done

5. T5 Protect secrets via [.gitignore](.gitignore)
- Owner: Orchestrator
- Dependency: None
- Status: Done

6. T6 Validate Azure connectivity
- Owner: Orchestrator
- Dependency: T1, T4
- Status: Done

7. T7 Validate Figma connectivity
- Owner: Orchestrator
- Dependency: T2, T4
- Status: Done

8. T8 Fetch active assigned work items for story linkage
- Owner: Orchestrator
- Dependency: T6
- Status: Blocked (no active assigned items returned)

9. T9 Create feature branch
- Owner: Orchestrator
- Dependency: T8 (or fallback)
- Status: Done (fallback branch created)

## Parallelization
- T1 and T2 can run in parallel.
- T6 and T7 can run in parallel.

## Blockers
- No active assigned Azure work item for strict story-linked branch naming.

## Resolution Applied
- Fallback branch strategy used: feature/bootstrap-azure-figma-mcp

## Exit Conditions
- All non-blocked tasks complete.
- Remaining blocker is procedural only (work-item assignment), not technical.
