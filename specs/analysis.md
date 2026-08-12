# Analysis: MCP Bootstrap (Azure DevOps + Figma)

## Step 5 Outcome
Approved specification is feasible with current repository state and validated external connectivity.

## Current State
- Azure connectivity validated with successful project listing.
- Figma connectivity validated with successful user identity response.
- Local MCP configuration exists for both servers.
- Environment templates exist and secret file is git-ignored.
- Repository has initial files but no linked active ADO work item returned by current WIQL filters.

## Architecture and Integration Analysis
- Integration pattern is configuration-first: runtime behavior depends on MCP host loading environment variables and starting stdio servers.
- Core coupling points:
  - [.vscode/mcp.json](.vscode/mcp.json): server command, args, env key mapping.
  - [.env](.env): local secret values.
  - [.env.example](.env.example): reproducible setup contract.
- Failure domains:
  - Credential invalid/expired.
  - Server package unavailable or changed.
  - Environment variables not exported to MCP host process.

## Impact Analysis
- Code impact: low (configuration and documentation only).
- Runtime impact: medium (developer workflow depends on valid tokens and process environment).
- Team impact: medium (all contributors must follow same setup contract).

## Risk and Security Analysis
- Risk: token leakage through logs or accidental file sharing.
  - Mitigation: keep [.env](.env) ignored; rotate leaked credentials.
- Risk: fragile package resolution through latest npm release.
  - Mitigation: pin package versions after baseline verification.
- Risk: mismatch between Azure org/project and PAT scope.
  - Mitigation: run health checks at onboarding and before Step 3 automation.

## Quality and Testability Analysis
- Deterministic checks available:
  - JSON parse check for [.vscode/mcp.json](.vscode/mcp.json)
  - Environment presence check for required keys
  - Live API probes for Azure and Figma
- Missing automated test harness for config drift detection.
  - Recommendation: add a small script in next iteration for preflight validation.

## Decision
Proceed to planning and task decomposition.

## Open Items Carry-Forward
- Decide whether Azure work item linkage is mandatory when no assigned active item exists.
- Pin Azure and Figma MCP package versions after one stable run window.
