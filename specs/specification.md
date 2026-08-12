# Specification: MCP Bootstrap (Azure DevOps + Figma)

## Feature
Bootstrap engineering workflow integrations by configuring and validating Azure DevOps MCP and Figma MCP connectivity for the Feedback project.

## Context
This specification is derived from `.speckit/constitution.yaml` and current workflow execution status.

## Intent
Enable workflow automation steps that depend on:
- Azure DevOps work item and project access
- Figma design-context access

## Scope
- Add MCP server definitions in `.vscode/mcp.json` for Azure DevOps and Figma.
- Add environment variable templates in `.env.example`.
- Add local runtime environment file `.env` for machine-local secrets.
- Ensure `.env` is ignored in source control.
- Validate outbound connectivity to Azure DevOps and Figma APIs using configured credentials.

## Out of Scope
- Creating or modifying ADO boards/work items.
- Implementing product/business features.
- Production deployment configuration.

## Functional Requirements
1. The workspace shall include MCP config for Azure DevOps and Figma using stdio servers.
2. MCP config shall source credentials from environment variables, not hardcoded values.
3. The workspace shall provide documented env template keys for both integrations.
4. The system shall validate successful connectivity to Azure and Figma before moving to downstream workflow steps.

## Non-Functional Requirements
- Security: Secrets must remain local and not be committed.
- Reliability: Configuration must be deterministic and reproducible in a fresh dev environment.
- Maintainability: Variable names in env templates must match MCP config exactly.

## Constraints
- Next.js single-application codebase constraints from constitution apply.
- Jest remains baseline test framework.
- Secrets must be environment-managed.

## Acceptance Criteria
1. `.vscode/mcp.json` defines both `azure-devops` and `figma` servers.
2. `.vscode/mcp.json` references these env keys:
   - `AZURE_DEVOPS_ORG_URL`
   - `AZURE_DEVOPS_PROJECT`
   - `AZURE_DEVOPS_PAT`
   - `FIGMA_ACCESS_TOKEN`
   - `FIGMA_TEAM_ID`
3. `.env.example` includes all required keys with placeholder values.
4. `.gitignore` includes `.env`.
5. Connectivity checks return success:
   - Azure projects endpoint returns HTTP 200.
   - Figma `/v1/me` returns HTTP 200.

## Risks
- Invalid or expired PAT/token may cause intermittent failures.
- Team/project mismatch in Azure org URL and project name.
- MCP package name/version drift in npm ecosystem.

## Assumptions
- Credentials supplied by developer are authorized and current.
- Network egress to Azure and Figma APIs is allowed.

## Dependencies
- Node.js and npx installed locally.
- Azure DevOps PAT with read access to project metadata.
- Figma Personal Access Token with account access.

## Open Questions
- Which Azure MCP package/version should be pinned long-term?
- Should FIGMA_TEAM_ID be mandatory in all environments?
- Should workflow proceed when ADO has zero active assigned items?

## Validation Summary
Current checks have validated:
- Azure connectivity: PASS
- Figma connectivity: PASS
- MCP JSON syntax: PASS
- Env key presence: PASS
- Branch readiness for workflow progression: PASS
