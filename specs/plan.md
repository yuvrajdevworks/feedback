# Plan: MCP Bootstrap (Azure DevOps + Figma)

## Step 6 Outcome
Execution plan prepared with dependencies, ownership, and gates.

## Objectives
- Keep Azure and Figma MCP connectivity stable.
- Reduce setup friction for future contributors.
- Preserve secret-safety constraints from constitution.

## Dependency Map
1. Environment values must exist before MCP server startup.
2. MCP server command must resolve before health checks.
3. Health checks must pass before downstream story automation.

## Execution Strategy
### Wave 1 (Sequential, required)
1. Confirm server commands in [.vscode/mcp.json](.vscode/mcp.json).
2. Confirm required env keys in [.env.example](.env.example).
3. Ensure [.env](.env) remains excluded by [.gitignore](.gitignore).

### Wave 2 (Parallel-safe)
1. Azure validation probe.
2. Figma validation probe.

### Wave 3 (Consolidation)
1. Record validation summary in workflow artifacts.
2. Continue to implementation tasks only if both probes pass.

## Task Ownership
- Configuration Task: Orchestrator
- Validation Task: Orchestrator
- Documentation Task: Orchestrator

## Branch and Traceability
- Active branch: feature/bootstrap-azure-figma-mcp
- Work item linkage: pending, due to zero active assigned items returned.

## Approval Gates
- Gate A: Plan approval before task execution.
- Gate B: Final validation approval before moving to implementation-heavy steps.

## Exit Criteria
- Both MCPs healthy.
- Config artifacts complete.
- No secrets committed.
- Workflow can proceed without manual reconfiguration.
