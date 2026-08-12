# Automated Engineering Workflow — SpecKit + Graphify + MCP Pipeline

---

# MULTI-AGENT ORCHESTRATION EXTENSION

This workflow remains the authoritative 14-step engineering pipeline defined below. The multi-agent model extends the existing workflow without replacing its steps, MCP integrations, SpecKit commands, approval gates, ADO/JIRA updates, Git strategy, Graphify flow, QA handoff, or final pipeline summary.

## Multi-Agent Operating Model

```text
                         ORCHESTRATOR AGENT
                                  |
              +-------------------+-------------------+
              |                   |                   |
              v                   v                   v
        DISCOVERY AGENT    ARCHITECTURE AGENT   PLANNING AGENT
              |                   |                   |
              +-------------------+-------------------+
                                  |
                                  v
                    IMPLEMENTATION AGENT MANAGER
                                  |
             +--------------------+--------------------+
             |                    |                    |
             v                    v                    v
       BACKEND AGENT       FRONTEND AGENT       DATABASE AGENT
             |                    |                    |
             +--------------------+--------------------+
                                  |
                                  v
                         INTEGRATION AGENT
                                  |
                                  v
                           QUALITY AGENTS
                    +-------------+-------------+
                    |             |             |
                    v             v             v
                TEST AGENT   SECURITY AGENT  A11Y AGENT
                    |             |             |
                    +-------------+-------------+
                                  |
                                  v
                         INDEPENDENT REVIEW
                                  |
                                  v
                         HUMAN APPROVAL GATE
                                  |
                                  v
                    PR / GRAPHIFY / QA DELIVERY
```

## Core Rules

1. The existing numbered workflow remains the primary execution contract.
2. The Orchestrator coordinates agents but does not replace existing workflow steps.
3. Existing SpecKit commands remain the standard way to perform SpecKit activities.
4. Existing MCP tools remain the standard integration mechanism.
5. Existing approval gates remain mandatory.
6. Specialist agents may be used inside a workflow step when their responsibility matches the work.
7. Sequential execution remains the default.
8. Parallel execution is allowed only for independent tasks with no conflicting file, API, database, or dependency changes.
9. Every parallel task must have an explicit dependency relationship or be proven independent.
10. The agent that implements a change should not be the only agent that reviews it.
11. The Constitution remains the single source of truth.
12. ADO/JIRA remains the work-tracking source of truth as defined by the existing workflow.
13. Graphify remains downstream of validated implementation and review.
14. QA handoff occurs only after the existing approval conditions are satisfied.
15. If any agent fails, the workflow records the failure and resumes from the last safe checkpoint rather than restarting the entire pipeline.

## Agent Responsibilities

| Agent | Primary Responsibility | Existing Workflow Area |
|---|---|---|
| Orchestrator Agent | Coordinates workflow state, dependencies, agents, retries, and gates | All steps |
| Discovery / Requirements Agent | Understands story, requirements, acceptance criteria | Steps 3–4 |
| Specification Agent | Produces and validates specification | Step 4 |
| Research Agent | Technical spikes and unknowns | Step 4 / 5 |
| Architecture Agent | Architecture and design decisions | Steps 5–6 |
| Planning Agent | Implementation strategy and dependencies | Step 6 |
| Task Agent | Atomic tasks and execution order | Step 7 |
| Backend Agent | Backend/API/service implementation | Step 8 |
| Frontend Agent | UI/client implementation | Step 8 |
| Database Agent | Schema/migration/data changes | Step 8 |
| Integration Agent | Cross-layer integration | Steps 8–9 |
| Test Agent | Unit/integration/E2E/regression testing | Step 9 |
| Security Agent | Security review and validation | Steps 9–10 |
| Accessibility Agent | Accessibility validation | Steps 8–10 |
| Clean Code Agent | Maintainability and code quality review | Steps 8–10 |
| Independent Review Agent | Final technical review independent of implementer | Step 10 |
| PR Agent | PR creation and updates | Step 10 |
| Graphify Agent | Knowledge graph update | Step 11 / 12 |
| QA Agent | QA handoff and validation | Step 13 |

## Orchestrator State

The Orchestrator should maintain or infer the following state throughout the workflow:

```yaml
workflow:
  feature: "{{feature_name}}"
  workItemId: "{{work_item_id}}"
  currentStep: "{{current_step}}"
  status: "RUNNING"

agents:
  requirements: "PENDING"
  specification: "PENDING"
  architecture: "PENDING"
  planning: "PENDING"
  implementation: "PENDING"
  testing: "PENDING"
  review: "PENDING"
  delivery: "PENDING"

tasks:
  completed: []
  running: []
  blocked: []
  pending: []

approvals:
  specification: "PENDING"
  architecture: "PENDING"
  plan: "PENDING"
  implementation: "PENDING"
  final: "PENDING"
```

The state may be implemented using the repository's existing artifacts and workflow outputs. Do not introduce a new state mechanism if the existing workflow already provides an equivalent source of truth.

---

# MULTI-AGENT EXECUTION RULES BY EXISTING STEP

## Step 1–3: Initialization, MCP Health, Story and Branch

The Orchestrator remains the primary agent.

Do not parallelize:

- MCP health checks that depend on one another.
- Work-item selection.
- Branch creation.
- Git validation.

The existing MCP health-check and branch strategy remain authoritative.

Once the story and branch are established, specialist agents may be initialized with the selected work-item context.

## Step 4: Specification

The Orchestrator delegates to:

```text
Requirements Agent
       |
       v
Specification Agent
       |
       +------> Research Agent (if technical uncertainty exists)
       |
       v
Clarification / Analysis
```

Research may run in parallel with independent specification analysis only when it does not change the approved scope.

The existing specification approval gate remains mandatory.

## Step 5: Analysis

The Orchestrator may run independent analysis activities in parallel:

```text
              Analysis
                 |
      +----------+----------+
      |          |          |
      v          v          v
 Architecture  Impact    Risk/Security
   Analysis    Analysis    Analysis
      |          |          |
      +----------+----------+
                 |
                 v
           Consolidated
          Analysis Report
```

The outputs must be consolidated before proceeding.

## Step 6: Planning

Planning remains centralized.

The Planning Agent must identify:

- Task dependencies.
- File/module ownership.
- API contract dependencies.
- Database dependencies.
- Tasks that can safely run in parallel.
- Tasks that must remain sequential.
- Tasks requiring human approval.

## Step 7: Tasks

The Task Agent creates atomic tasks and assigns each task to the appropriate specialist agent.

Example:

```text
T1 API Contract          → Backend Agent
T2 UI Component          → Frontend Agent
T3 Database Migration    → Database Agent
T4 Integration           → Integration Agent
T5 Unit Tests            → Test Agent
T6 Security Review       → Security Agent
```

The task plan must preserve the original workflow's task artifacts and conventions.

## Step 8: Implementation

This is the primary multi-agent execution stage.

The Orchestrator reads the dependency graph and creates execution waves.

Example:

```text
WAVE 1 — Independent
+----------------+----------------+----------------+
| Backend Agent  | Frontend Agent | Database Agent |
+----------------+----------------+----------------+
         \               |               /
          \              |              /
           +-------------+-------------+
                         |
                         v
WAVE 2 — Dependent
                Integration Agent
                         |
                         v
WAVE 3 — Validation
                Test Agent
```

### Parallel Execution Requirements

Agents may execute in parallel only when:

- They do not edit the same files.
- They do not require each other's unfinished output.
- They do not introduce conflicting database migrations.
- They use compatible API contracts.
- Their work can be independently tested.
- The Constitution does not require sequential execution.

If any condition is uncertain, execute sequentially.

### File Ownership

Before dispatching parallel work, the Orchestrator should assign ownership:

```text
Backend Agent  → backend/**, api/**
Frontend Agent → frontend/**, ui/**
Database Agent → migrations/**, database/**
Test Agent     → tests/**
```

These are examples only. Use the actual repository structure.

An agent must not overwrite another agent's changes.

### Integration

After parallel implementation completes:

1. Verify all expected outputs exist.
2. Verify the working tree.
3. Resolve conflicts.
4. Run integration validation.
5. Update the existing implementation artifacts.
6. Continue to the existing testing step.

## Step 9: Testing and Quality

The existing testing workflow remains authoritative.

Where safe, quality activities may run in parallel:

```text
                  Implementation
                        |
                        v
                 Integration Check
                        |
          +-------------+-------------+
          |             |             |
          v             v             v
      Test Agent   Security Agent  A11Y Agent
          |             |             |
          +-------------+-------------+
                        |
                        v
                Consolidated Results
```

Security and accessibility checks may run concurrently with independent tests, but all results must be collected before final review.

If one quality agent finds a blocking issue:

```text
Quality Failure
      |
      v
Orchestrator
      |
      v
Responsible Specialist Agent
      |
      v
Fix
      |
      v
Targeted Retest
      |
      v
Quality Agent
```

Do not rerun unrelated work unnecessarily.

## Step 10: Review and PR

The agent responsible for implementation should not be the sole final reviewer.

The Independent Review Agent checks:

- Specification compliance.
- Architecture compliance.
- Constitution compliance.
- Test coverage.
- Security findings.
- Accessibility findings.
- Code quality.
- Scope adherence.

The existing human approval gate remains unchanged.

The PR Agent may create or update the PR only after the existing conditions are satisfied.

## Step 11–12: Graphify and Knowledge Updates

Graphify remains downstream.

Recommended sequence:

```text
Implementation
      |
      v
Tests / Quality
      |
      v
Independent Review
      |
      v
Human Approval
      |
      v
Graphify
```

Do not update the knowledge graph with rejected or incomplete implementation unless the existing workflow explicitly requires recording failed or proposed states.

## Step 13: QA Handoff

The QA Agent prepares the existing QA handoff format.

The QA handoff must include the actual workflow outputs:

- Feature Summary.
- What QA Should Test.
- Test Data Required.
- API/UI Areas Involved.
- Regression Areas.
- Known Risks.
- Environment/Config Notes.
- Suggested Priority Test Cases.

The existing `[APPROVE]`, `[EDIT]`, and `[SKIP]` behavior remains unchanged.

## Step 14: Completion

The existing final pipeline summary remains the authoritative completion output.

Add multi-agent information only where useful:

```text
Agents Used:
- Requirements Agent
- Architecture Agent
- Backend Agent
- Frontend Agent
- Database Agent
- Test Agent
- Security Agent
- Independent Review Agent

Parallel Execution:
- {{parallel_task_count}} tasks
- {{parallel_wave_count}} execution waves

Review:
- Independent Review: {{status}}

Pipeline complete. Good work! 🚀
```

---

# MULTI-AGENT FAILURE AND RECOVERY

If a specialist agent fails:

```text
Agent Failure
      |
      v
Record Error
      |
      v
Preserve Completed Work
      |
      v
Retry Failed Agent
      |
      +---- SUCCESS ----> Continue
      |
      +---- FAILURE ----> Human Escalation
```

Default retry behavior:

1. Retry the failed task up to the workflow's configured retry limit.
2. Do not repeat successfully completed independent tasks.
3. Re-run dependent tasks only when their inputs changed.
4. Preserve all existing artifacts.
5. Ask for human intervention when the failure is blocking or ambiguous.

---

# MULTI-AGENT HUMAN APPROVAL RULE

The introduction of multi-agent execution does not remove any existing human approval gate.

Agents may automate execution between gates, but they may not automatically approve:

- Scope changes.
- Major architectural changes.
- Destructive database operations.
- Security exceptions.
- Breaking API changes.
- Failed final reviews.
- QA handoff completion where approval is required.

The workflow must stop and wait for the user exactly where the existing workflow requires approval.

---

# MULTI-AGENT GOVERNANCE

1. Preserve the existing 14-step workflow.
2. Preserve all existing MCP calls and health-check rules.
3. Preserve all existing SpecKit commands.
4. Preserve existing ADO/JIRA state transitions.
5. Preserve existing Git and branch strategy.
6. Preserve existing approval gates.
7. Use the Orchestrator only as a coordination layer.
8. Use specialist agents only for clearly defined responsibilities.
9. Prefer parallel execution only when dependencies prove it is safe.
10. Never parallelize conflicting file or database changes.
11. Never allow two agents to silently overwrite each other's work.
12. Keep implementation and independent review separate.
13. Record failures and support resumable execution.
14. Keep the Constitution as the highest engineering authority.
15. Keep existing artifacts as the primary workflow evidence.
16. Do not create duplicate artifacts merely because multiple agents participate.
17. Do not replace the original workflow with a generic autonomous agent loop.
18. If a specialist agent is unavailable, the Orchestrator may execute the task using the existing workflow instructions, provided all governance rules remain satisfied.



> **Purpose**: This file is a reusable AI prompt/instruction that automates the entire engineering delivery lifecycle from story pickup to implementation, testing, and board updates. Paste this into your AI chat or attach it as a prompt file to drive the workflow with minimal manual prompting.

---

## WORKFLOW OVERVIEW

```
[START] → Constitution → MCP Validation → Story Selection & Branch →
Technical Spike (if needed) → Specify & Clarify → Analyse →
Plan → Impact Analysis → Tasks →
Implementation (per task) → Accessibility Audit (UI) → Clean Code Pass →
Test Validation & Readiness Report →
PR Self-Review + Creation → PR Merge & Summary →
Graphify Update → QA Handoff → Complete
```

Each step pauses for **human approval** before proceeding to the next.

### Source of Truth

Once the **constitution** is created (Step 1), it becomes the **single source of truth** for all subsequent steps. Every prompt in Steps 4–12 references the constitution file for project standards, constraints, tech stack, coding rules, and security policies — NOT this instruction file. This instruction file only defines the *workflow sequence and gates*; the constitution defines *what and how* to build.

### Auto-Skip Rules

- **Step 1 (Constitution)**: If a constitution file already exists (check `specs/constitution.md`, `.speckit/constitution.yaml`, or project root), **skip this step** — display the existing constitution path and proceed directly to Step 2.
- **Step 2 (MCP Validation)**: If MCP servers in `.vscode/mcp.json` respond successfully to health checks (e.g., `mcp_azure_devops__core_list_projects` returns data, `mcp_figma_mcp_ser_whoami` returns user), **skip this step** — display confirmed status and proceed directly to Step 3.
- When steps are skipped, inform the user: "Skipping Step N — [reason]. Moving to Step N+1."

---

## STEP 1: CREATE PROJECT CONSTITUTION

### Pre-Check (Auto-Skip)
```
Check for existing constitution file:
- specs/constitution.md
- .speckit/constitution.yaml  
- .speckit/constitution.spec.yaml
- Any file matching *constitution* in specs/ or .speckit/

IF FOUND:
  → Display: "✅ Constitution already exists at {{path}}. Skipping Step 1."
  → Read the constitution to confirm it's valid (has tech stack, constraints, standards)
  → Proceed to Step 2 automatically

IF NOT FOUND:
  → Continue with Step 1 below
```

### Action
You are a Technical Lead. Interview the developer to gather project fundamentals, then run `speckit.constitution` to create a SpecKit constitution for the project.

### Prompt to User
```
I'll help you set up your project constitution. Please provide the following:

1. **Project Name**: What is this project called?
2. **Tech Stack**: (e.g., Next.js 14, React 18, TypeScript 5, MUI v5, Tailwind CSS 3)
3. **Architecture Style**: (e.g., App Router, monorepo, microservices)
4. **Coding Standards**: (e.g., no `any`, strict TypeScript, no inline styles)
5. **Testing Framework**: (e.g., Jest + React Testing Library, Vitest, Cypress)
6. **State Management**: (e.g., useState only, Redux, Zustand, Context API)
7. **API Pattern**: (e.g., REST with Axios interceptor, GraphQL, tRPC)
8. **Security Rules**: (e.g., no dangerouslySetInnerHTML, no secrets in source, RBAC via middleware)
9. **Deployment Target**: (e.g., Azure App Service, Vercel, Docker)
10. **Key Constraints**: Any non-negotiable rules for this codebase?
11. **FRD/BRD Summary** (if available): Paste or describe the requirements document
12. **Architecture Context**: Any diagrams, ADRs, or architecture notes?
```

### Execution
After receiving inputs:
1. Run `speckit.constitution` agent with the gathered inputs
2. Generate constitution with the following YAML fields:
   - `feature`, `adoWorkItemId`, `intent`, `scope`, `outOfScope`, `actors`
   - `constraints`, `nonFunctionalRequirements`, `acceptanceCriteria`
   - `risks`, `assumptions`, `dependencies`, `openQuestions`
3. Store at `.speckit/constitution.yaml` or `specs/constitution.md`

### Rules
- Do not invent scope.
- Mark unclear items as openQuestions.
- Keep the constitution implementation-neutral.
- Ensure every acceptance criterion is preserved.

### Validation (02-validate-speckit-constitution)
After generation, auto-validate the constitution:
1. Scope clarity
2. Out-of-scope clarity
3. NFR coverage
4. Constraints
5. Risks and assumptions
6. Missing dependencies
7. Testability
8. Open questions

Output: Score out of 100 | Approved / Needs Changes / Blocked

### Approval Gate
```
✅ Constitution generated. Please review the output above.

→ [APPROVE] to proceed to MCP validation
→ [EDIT] if you want to modify any section (tell me what to change)
→ [REJECT] to start over
```

**Wait for user response before proceeding.**

---

## STEP 2: VALIDATE MCP INTEGRATIONS

### Pre-Check (Auto-Skip)
```
Check MCP connectivity by running lightweight health checks:
1. Read .vscode/mcp.json to detect configured servers
2. For ADO: call mcp_azure_devops__core_list_projects — if returns data → HEALTHY
3. For Figma: call mcp_figma_mcp_ser_whoami — if returns user info → HEALTHY
   - If `whoami` is unavailable in the current MCP client, use a read-only probe:
     `mcp_figma_mcp_ser_get_metadata` with a known accessible `fileKey`.
   - Do NOT use `mcp_figma_mcp_ser_create_new_file` for health checks.
     That API requires a valid `planKey` and is not a connectivity probe.
4. For JIRA: call equivalent health endpoint → HEALTHY

IF ALL configured servers respond successfully:
  → Display: "✅ All MCP servers verified and running. Skipping Step 2."
  → Show: ADO ✅ | Figma ✅ | (others)
  → Proceed to Step 3 automatically

IF ANY server fails:
  → Show which passed and which failed
  → Continue with Step 2 below for user to fix
```

### Action
Confirm which MCP servers the developer has configured and verify connectivity.

### Prompt to User
```
I need to confirm your MCP integrations are active. Based on your project, I can see:

📋 **Configured MCPs** (from .vscode/mcp.json):
- [ ] Azure DevOps (ADO) — for work items, boards, PRs
- [ ] Figma — for design context and screenshots
- [ ] JIRA — for issue tracking (if applicable)

Please confirm:
1. Which of these are currently running and authenticated?
2. Are there any additional MCPs I should use? (e.g., GitHub, Slack)
3. Which is your PRIMARY work tracking tool? (ADO / JIRA / GitHub Issues)
```

### Execution
1. Check `.vscode/mcp.json` for configured servers
2. List detected MCPs and their status
3. Attempt a lightweight call to each (e.g., `mcp_azure_devops__core_list_projects`, `mcp_figma_mcp_ser_whoami`, or `mcp_figma_mcp_ser_get_metadata` fallback)
4. Report connectivity status

### MCP Failure & Retry Protocol
```
IF a health check call fails:
  → Retry once after a 5-second wait
  → IF still failing:
      - Mark that server as ❌ UNHEALTHY
      - Display the error message received
      - Determine if it is BLOCKING or NON-BLOCKING:
          BLOCKING (pipeline cannot proceed without it):
            - ADO/JIRA — required for work item fetch, board updates, PR creation
            → STOP pipeline. Prompt user: "[Server] is required but unreachable.
               Please check authentication and restart the MCP server, then type RETRY."
          NON-BLOCKING (pipeline can proceed with degraded functionality):
            - Figma — design context will be skipped for UI tasks
            → WARN user and continue: "⚠️ Figma unavailable — UI tasks will proceed
               without design context. Type CONTINUE to accept or FIX to resolve."
  → On user typing RETRY: re-run health checks from the top
```

### Approval Gate
```
MCP Status:
✅ Azure DevOps — Connected (Project: {{project_name}})
✅ Figma — Connected (User: {{figma_user}})
❌ JIRA — Not configured

→ [APPROVE] to proceed to story selection
→ [FIX] if any MCP needs reconfiguration
→ [RETRY] to re-run health checks
```

**Wait for user response before proceeding.**

---

## STEP 3: SELECT STORY & CREATE FEATURE BRANCH

### Action
Fetch active work items assigned to the current user, select the story to work on, then immediately create a dedicated feature branch.

### Execution
1. Call `mcp_azure_devops__wit_my_work_items` to fetch items assigned to current user
2. Filter for active/in-progress User Stories and Tasks
3. Present as a numbered list
4. After user selects a story:
   - If user wants to work from a Figma design, ask for the Figma Node ID and call `mcp_figma_mcp_ser_get_metadata` to validate
   - Run `speckit.git.remote` to detect the Git remote URL
   - Run `speckit.git.validate` to confirm the working tree is clean
   - If working tree is dirty, do NOT fail immediately. Present branch strategy options:
     1) `STASH + NEW BRANCH` (recommended)
     2) `COMMIT WIP + NEW BRANCH`
     3) `SKIP BRANCH` and continue on current branch
     4) `PAUSE` to let user clean state manually
   - Only run `speckit.git.feature` when the user approves one strategy
   - If user chooses `SKIP BRANCH`, continue pipeline on current branch and mark risk in analysis

### Dirty Working Tree Handling (Mandatory)
```
IF git validation reports modified/untracked files:
  → Display: "⚠️ Working tree is dirty; branch creation is optional at this point."
  → Show impacted branch and file counts
  → Ask user to choose one action:
     - [STASH + NEW BRANCH]
     - [COMMIT WIP + NEW BRANCH]
     - [SKIP BRANCH]
     - [PAUSE]

IF user chooses STASH + NEW BRANCH:
  - stash with untracked files
  - checkout latest base branch
  - create feature branch
  - optionally pop stash only if user requests

IF user chooses COMMIT WIP + NEW BRANCH:
  - create a WIP commit on current branch
  - checkout latest base branch
  - create feature branch

IF user chooses SKIP BRANCH:
  - continue on current branch
  - annotate plan/tasks with "branch hygiene deferred"

IF user chooses PAUSE:
  - stop pipeline until user resumes
```

### Prompt to User
```
Here are your active work items:

| # | ID | Title | Type | State | Priority |
|---|-----|-------|------|-------|----------|
| 1 | ADO-1234 | Invoice List View | User Story | Active | High |
| 2 | ADO-1235 | Fix pagination bug | Task | Active | Medium |
| 3 | ADO-1236 | Add export button | User Story | New | Low |

Which item do you want to work on? (Enter number or ID)

Optional inputs:
- Figma Node ID (if this has a design reference): 
- Any additional context or requirements:
```

### Approval Gate
```
Selected: ADO-{{id}} — "{{title}}"

Proposed branch: feature/{{story-id}}-{{short-name}}
Base branch: {{main / develop}}

→ [APPROVE] to create branch and start the pipeline
→ [RENAME] to use a different branch name
→ [CHANGE] to select a different story
→ [SKIP BRANCH] if branch already exists
```

### Board State Transition
```
📋 Moving ADO-{{id}} → "Active / In Progress"

→ [APPROVE STATE CHANGE] to update board status
→ [SKIP] to keep current state
```

**Wait for user response before proceeding.**

---

## STEP 3C: TECHNICAL SPIKE (Optional)

### Pre-Check (Auto-Skip)
```
IF the selected story has a clear, well-understood technical approach:
  → Display: "✅ No spike needed. Skipping Step 3C — moving to Specification."
  → Proceed to Step 4 automatically

IF the story involves an unfamiliar technology, uncertain architecture decision,
or multiple viable implementation approaches:
  → Continue with technical spike below
```

### Action
Run a time-boxed technical spike using the `technical-spike` skill to research the problem space and produce a decision record before any specification or code is written.

### When to Trigger
Ask the user:
```
❓ Does this story involve any of the following?

  - A technology or library your team hasn't used before
  - A significant architectural decision (e.g. caching strategy, data model design)
  - Two or more viable implementation approaches that need comparing
  - A third-party integration with unknown constraints

→ [YES — run spike] to proceed with research
→ [NO — skip] to go straight to specification
```

### Execution
1. Load the `technical-spike` skill
2. Define the spike question clearly from the story context
3. Research the problem space — compare approaches, surface constraints, estimate complexity
4. Output a time-boxed comparison document:

```
🔬 **Technical Spike Result**

Spike Question: {{question}}
Time-boxed to: 30 minutes

Options Evaluated:
| Option | Pros | Cons | Risk |
|--------|------|------|------|
| A: {{approach_a}} | {{pros}} | {{cons}} | {{risk}} |
| B: {{approach_b}} | {{pros}} | {{cons}} | {{risk}} |

Recommended Approach: {{recommended}}
Rationale: {{rationale}}
Constraints discovered: {{constraints}}
Impact on spec: {{impact_notes}}
```

### Rules
- Spike output is fed directly into Step 4 as additional context for the specification
- No code is written during the spike — research only
- If no clear winner emerges, document the open question and proceed with the best-fit assumption

### Approval Gate
```
→ [APPROVE + USE AS SPEC INPUT] to carry spike findings into Step 4
→ [REDO] to run a different angle of research
→ [SKIP] if the recommendation is obvious and no further input is needed
```

**Wait for user response before proceeding.**

---

## STEP 4: SPECKIT SPECIFY & CLARIFY — Generate and Refine Feature Specification

### Pre-Step: Load Constitution
```
IF Step 1 was auto-skipped (constitution already existed):
  → Read the constitution file now from its detected path
  → Confirm it contains: tech stack, constraints, coding standards, NFRs
  → Store as {{constitution}} for use in all subsequent steps
  → Display: "✅ Constitution loaded from {{path}} — ready for pipeline."

IF constitution cannot be read or is missing required fields:
  → STOP and prompt user: "Constitution file is incomplete. Please run Step 1 to regenerate it."
```

### Action
Run `speckit.specify` to generate the feature specification, then immediately run `speckit.clarify` to resolve any open questions — all in one step.

### Inputs (gathered automatically)
- ADO Story: {{story}} (fetched from MCP)
- Acceptance Criteria: {{acceptance_criteria}}
- FRD/BRD Summary: {{requirements_summary}} (from work item attachments)
- Architecture Context: {{architecture_context}} (from constitution)
- Figma Design Context: {{figma_context}} (if node ID provided in Step 3)
- Technical Spike findings: {{spike_output}} (if Step 3C was run)

### Execution
1. Fetch full work item details from ADO/JIRA (description, acceptance criteria, attachments)
2. If Figma node provided, call `mcp_figma_mcp_ser_get_design_context` for design reference
3. Run `speckit.specify` agent — generate `specs/{{feature-id}}/spec.md`
4. **If open questions exist in the spec** — immediately run `speckit.clarify`:
   - Present up to 5 targeted questions to the user
   - Encode answers back into `specs/{{feature-id}}/spec.md`
   - Unresolved items marked as assumptions/risks
5. **If no open questions** — skip clarification automatically and show spec summary

### Output YAML fields
```yaml
feature: <Feature Name>
adoWorkItemId: ADO-<id>
intent: <What this feature achieves>
scope:
  - <Item 1>
outOfScope:
  - <Excluded item 1>
actors:
  - <User role 1>
constraints:
  - <Constraint 1>
nonFunctionalRequirements:
  - <NFR 1>
acceptanceCriteria:
  - AC1: <criterion>
risks:
  - <Risk 1>
assumptions:
  - <Assumption 1>
dependencies:
  - <Dependency 1>
openQuestions:
  - <Question 1>
```

### Rules
- Do not invent scope.
- Mark unclear items as openQuestions.
- Keep the specification implementation-neutral.
- Ensure every acceptance criterion from the ADO story is preserved.

### Report to User
```
📄 **Specification Generated**: specs/{{feature-id}}/spec.md

Summary:
- Feature: {{feature_name}}
- Scope: {{scope_items_count}} items in scope
- Acceptance Criteria: {{ac_count}} criteria mapped
- Risks: {{risks_count}} identified

{{If open questions existed}}
❓ Clarification was needed — please answer:
1. {{question_1}}
2. {{question_2}}

Type answers inline, or:
- "skip all" — mark all as assumptions/risks
- "skip N"   — skip specific question
{{End if}}

{{If no open questions}}
✅ No clarification needed — spec is complete.
{{End if}}
```

### Approval Gate
```
→ [APPROVE] to proceed to Analysis
→ [EDIT] to modify the specification
→ [ADD CONTEXT] to provide additional requirements
```

**Wait for user response before proceeding.**

---

## STEP 5: SPECKIT ANALYSE — Cross-Artifact Consistency Check

### Action
Review the SpecKit specification before engineering starts.

### Inputs
- Constitution: {{constitution_yaml}}
- Specification: {{spec_yaml}}
- ADO Story: {{story}}
- Acceptance Criteria: {{acceptance_criteria}}

### Execution
1. Run `speckit.analyze` agent on the generated spec
2. Check:
   1. Scope clarity
   2. Out-of-scope clarity
   3. NFR coverage
   4. Constraints
   5. Risks and assumptions
   6. Missing dependencies
   7. Testability
   8. Open questions

### Analysis Report to User
```
🔍 **Analysis Report**

| Check | Status | Notes |
|-------|--------|-------|
| Scope Clarity | ✅ PASS | All items clearly bounded |
| Out-of-Scope Clarity | ✅ PASS | Exclusions well defined |
| AC Testability | ✅ PASS | All criteria have measurable outcomes |
| NFR Coverage | ⚠️ WARN | No performance target specified |
| Constraints | ✅ PASS | All constraints actionable |
| Risks & Assumptions | ✅ PASS | Risks documented with mitigations |
| Dependencies | ✅ PASS | No external blockers |
| Security | ✅ PASS | Auth requirements clear |

Overall Score: {{score}}/100
Recommendation: {{Approved / Needs Changes / Blocked}}

{{If Needs Changes or Blocked}}
Required changes before planning:
1. {{change_1}}
2. {{change_2}}
{{End if}}
```

### Approval Gate
```
→ [APPROVE] to proceed to Planning
→ [FIX] to address the flagged issues
→ [OVERRIDE] to proceed despite warnings (not recommended)
```

**Wait for user response before proceeding.**

---

## STEP 6: SPECKIT PLAN — Generate Implementation Plan

### Action
Create a SpecKit implementation plan from the approved constitution and repository context.

### Inputs
- Constitution YAML: {{constitution}}
- Approved Specification: {{spec}}
- Repository Structure: {{repo_tree}}
- Architecture Guidelines: {{architecture_guidelines}}
- Latest Graphify Audit Summary: {{graphify_audit}} (if available)

### Execution
1. Run `speckit.plan` agent with all inputs above
2. Generate `specs/{{feature-id}}/plan.md`
3. Do not generate code — plan only.

### Output YAML fields
```yaml
feature: <Feature Name>
adoWorkItemId: ADO-<id>
milestones:
  - id: M1
    title: <Milestone title>
    objective: <What this achieves>
    tasks: [T1, T2, T3]
  - id: M2
    title: <Milestone title>
    objective: <What this achieves>
    tasks: [T4, T5]
impactedLayers:
  backend: []
  frontend: []
  database: []
  integrations: []
apiChanges: []
databaseChanges: []
frontendChanges: []
backendChanges: []
testingStrategy:
  unit: []
  api: []
  ui: []
  regression: []
securityConsiderations: []
dependencies: []
sequencing: []
rollbackNotes: []
```

### Plan Output to User
```
📋 **Implementation Plan Generated**: specs/{{feature-id}}/plan.md

Milestones:
- M1: {{milestone_1}} ({{task_count}} tasks)
- M2: {{milestone_2}} ({{task_count}} tasks)

Impacted Layers:
- Backend: {{files_list}}
- Frontend: {{files_list}}
- Database: {{changes_if_any}}

Testing Strategy:
- Unit Tests: {{count}} scenarios planned
- API Tests: {{count}} scenarios planned
- UI Tests: {{count}} scenarios planned
- Regression: {{count}} areas identified

Security Considerations:
- {{security_notes}}

Rollback Notes:
- {{rollback_notes}}

Estimated Complexity: {{LOW / MEDIUM / HIGH}}
```

### Board Update Preview (ADO/JIRA)
```
📝 **Board Update Preview** — I will update ADO-{{id}}:

1. ADD COMMENT:
---
**SpecKit Plan Generated**
- Spec: specs/{{feature-id}}/spec.md
- Plan: specs/{{feature-id}}/plan.md
- Milestones: {{count}}
- Estimated Tasks: {{count}}
- Status: Planning Complete — Moving to Task Breakdown
---

2. STATE TRANSITION: "Active" → "In Progress" (if not already)
```

### Approval Gate
```
→ [APPROVE PLAN + UPDATE BOARD + TRANSITION STATE] to proceed
→ [APPROVE PLAN + COMMENT ONLY] to skip state change
→ [APPROVE PLAN ONLY] to skip all board updates
→ [EDIT] to modify the plan
```

**Wait for user response before proceeding.**

---

## STEP 6B: GRAPHIFY IMPACT ANALYSIS

### Action
Use Graphify-style reasoning to perform impact analysis before coding (06-graphify-impact-analysis).

### Inputs
- ADO Story: {{story}}
- SpecKit Constitution: {{constitution}}
- SpecKit Plan: {{plan}}
- Repository Tree: {{repo_tree}}
- Existing Graph Summary: {{graph_summary}} (from graphify-out/ if available)

### Execution
1. Analyze the plan against the repository structure and existing knowledge graph
2. Identify all areas of impact before any code is written

### Output to User
```
🎯 **Graphify Impact Analysis** (06-graphify-impact-analysis)

1. **Impacted Modules**: {{module_list}}
2. **Impacted APIs**: {{api_list}}
3. **Impacted Database Objects**: {{db_list}}
4. **Impacted UI/Components**: {{component_list}}
5. **Impacted Tests**: {{test_list}}
6. **Regression Areas**: {{regression_list}}
7. **Files to Inspect Before Coding**: {{file_list}}
8. **Reviewer Focus Areas**: {{focus_areas}}
```

### Approval Gate
```
→ [APPROVE] to proceed to Task Breakdown with this impact context
→ [ADD FILES] if you know of additional impacted areas
→ [SKIP] to proceed without impact analysis
```

**Wait for user response before proceeding.**

---

## STEP 7: SPECKIT TASKS — Generate Atomic Task Breakdown

### Action
Break the approved SpecKit plan into atomic engineering tasks.

### Inputs
- Plan YAML: {{plan_yaml}}
- ADO Story ID: {{ado_id}}
- Constitution standards: {{constitution}}
- Repository structure: {{repo_tree}}

### Execution
1. Run `speckit.tasks` agent with all inputs above
2. Generate `specs/{{feature-id}}/tasks.md`
3. Include dedicated tasks for:
   - Unit test creation (per component/service)
   - Integration/API test creation
   - Documentation updates

### Output YAML task list format
```yaml
tasks:
  - id: T1
    title: <Task title>
    type: implementation | testing | documentation
    layer: backend | frontend | shared | database | e2e
    description: <What this task achieves>
    filesLikelyImpacted: []
    dependencies: []
    ownerRole: developer
    estimate: <time estimate>
    doneCriteria:
      - <Criterion 1>
      - <Criterion 2>
    testRequirement:
      - <What tests are needed>
    adoParent: ADO-<id>
```

### Rules
- Each task must be independently reviewable.
- Include testing and documentation tasks.
- Avoid broad tasks like "implement feature".
- Every task must have clear doneCriteria.
- Test tasks must reference the implementation task they validate.

### Tasks Output to User
```
📋 **Tasks Generated**: specs/{{feature-id}}/tasks.md

| ID | Title | Type | Layer | Dependencies | Done Criteria | Status |
|----|-------|------|-------|--------------|---------------|--------|
| T1 | Create request/response DTOs | implementation | backend | — | DTOs follow naming standards | not-started |
| T2 | Build FilterPanel component | implementation | frontend | T1 | Component renders all filter options | not-started |
| T3 | Unit tests for FilterPanel | testing | frontend | T2 | Success and failure scenarios covered | not-started |
| T4 | Create API service function | implementation | backend | T1 | API returns expected response shape | not-started |
| T5 | Unit tests for API service | testing | backend | T4 | Success and failure scenarios covered | not-started |
| T6 | Integrate page layout | implementation | frontend | T2, T4 | Page renders with all components | not-started |
| T7 | E2E smoke test | testing | e2e | T6 | Critical path validated | not-started |

Total: {{count}} tasks ({{impl_count}} implementation, {{test_count}} testing, {{doc_count}} documentation)
```

### Board Update Preview
```
📝 **Board Update Preview** — I will add child tasks to ADO-{{id}}:

{{For each task}}
- Task: "{{task_title}}" | Type: {{type}} | Layer: {{layer}}
{{End for}}

Board actions:
1. Create child work items for each task
2. Link all tasks to parent story ADO-{{id}}
3. Set task state: "To Do"
```

### Approval Gate
```
→ [APPROVE TASKS + CREATE ON BOARD] to create tasks in ADO and proceed
→ [APPROVE TASKS ONLY] to keep tasks local without creating ADO items
→ [EDIT] to modify tasks before proceeding
```

**Wait for user response before proceeding.**

---

## STEP 8: IMPLEMENTATION — Execute Tasks Sequentially

### Action
For each task in dependency order, implement and get approval.

### Approval Gate (Before Loop Starts)
```
📋 Ready to begin implementation of {{total}} tasks.

Task execution order:
{{For each task}}
  T{{n}}: {{task_title}} ({{type}} | {{layer}}) → depends on: {{dependencies}}
{{End for}}

→ [START IMPLEMENTATION] to begin task-by-task execution
→ [REORDER] to adjust task execution order
→ [SKIP TO TASK N] to start from a specific task
→ [PAUSE] to hold here and resume later
```

**Wait for user response before proceeding.**

### Per-Task Loop

For each task `T{{n}}`:

#### 8.1 Pre-Implementation
```
🔨 **Starting Task T{{n}}**: "{{task_title}}"

Type: {{type}} | Layer: {{layer}}
Files to create/modify:
- {{file_1}}
- {{file_2}}

Dependencies satisfied: {{T1 ✅, T2 ✅}}

Proceeding with implementation...
```

#### 8.2 Implementation

Run `speckit.implement` agent for this task.

**Inputs passed to `speckit.implement`**:
- Task: {{task}}
- Constitution: {{constitution}}
- Plan: {{plan}}
- Current File Content: {{file_content}}
- Project Coding Standards: {{coding_standards}}

Rules:
- Modify only files required by this task.
- Follow existing architecture and naming conventions.
- Add validation, logging and error handling where applicable.
- Do not hardcode secrets or environment URLs.
- Include test requirements.
- Explain the change after code output.

1. If `type: implementation`:
   - Generate/modify code following constitution standards
   - Follow existing patterns in the codebase
   - Add inline comments only where complex logic exists
   - **If task involves UI/frontend AND Figma node was provided in Step 3**:
     - Call `mcp_figma_mcp_ser_get_design_context` with the relevant node ID
     - Use the returned reference code, screenshot, and design tokens
     - Map Figma components to existing project components (reuse over recreate)
     - Follow design system variables/tokens from Figma for colors, spacing, typography
     - Match pixel-level accuracy for layout, then adapt to responsive rules in constitution

#### 8.2B Accessibility Audit (UI tasks only)

**Applies when:** `layer: frontend` or `layer: e2e` and the task produces visible UI output.

```
IF task type is implementation AND layer is frontend:
  → Load the `accessibility-auditor` skill
  → Run an accessibility audit on all UI files created or modified in this task
  → Check against WCAG 2.1 AA standards as a minimum
```

Audit checks:
1. **Semantic HTML** — correct use of headings, landmarks, lists and form labels
2. **Colour contrast** — text and interactive elements meet contrast ratio requirements
3. **Keyboard navigation** — all interactive elements reachable and operable via keyboard
4. **Screen reader support** — images have alt text, icons have labels, ARIA roles used correctly
5. **Focus management** — focus is visible and moves logically through the UI
6. **Touch targets** — buttons and links meet minimum size requirements (mobile)

```
♿ **Accessibility Audit — T{{n}}**

Files audited: {{ui_files}}

| Check | Status | Issue | Fix Applied |
|-------|--------|-------|-------------|
| Semantic HTML | ✅ PASS | — | — |
| Colour Contrast | ⚠️ WARN | Button text ratio 3.2:1 | Darkened to 4.6:1 |
| Keyboard Nav | ✅ PASS | — | — |
| Screen Reader | ⚠️ WARN | Icon button missing label | Added aria-label |
| Focus Management | ✅ PASS | — | — |
| Touch Targets | ✅ PASS | — | — |

Fixes applied automatically: {{count}}
Remaining issues: {{count}} (shown above)
WCAG 2.1 AA: {{PASS / NEEDS ATTENTION}}
```

- Issues that can be auto-fixed are corrected immediately
- Issues that require design decisions are flagged for user input before proceeding
2. If `type: testing` **(08-test-generation)**:
   - Inputs: Task, Acceptance Criteria, Code Under Test, Test Framework, Existing Test Pattern
   - Generate test file following project test patterns
   - Output:
     1. Test scenario list
     2. Test data
     3. Test code
     4. Edge cases covered
     5. Remaining uncovered scenarios
3. Run local validation (lint, type-check, test)

#### 8.3 Post-Implementation Report
```
✅ **Task T{{n}} Complete**: "{{task_title}}"

Changes:
- Created: {{new_files}}
- Modified: {{modified_files}}

Validation:
- TypeScript: ✅ No errors
- Lint: ✅ Pass
- Tests: ✅ {{passed}}/{{total}} passing

{{If test task}}
Test Coverage:
- Scenarios covered: {{count}}
- Edge cases: {{count}}
- Mocked dependencies: {{list}}
{{End if}}
```

#### 8.4 Task Approval Gate
```
→ [APPROVE] to mark T{{n}} complete and proceed to T{{n+1}}
→ [FIX] if you see issues (describe what to change)
→ [SKIP] to skip this task and move to next
→ [PAUSE] to stop the pipeline here (resume later)
```

#### 8.5 Board Update (Per Task — if approved in Step 7)
```
📝 **Board Update for T{{n}}**:

1. COMMENT on child task:
---
Task T{{n}} "{{task_title}}" — COMPLETED
- Files: {{files_changed}}
- Tests: {{test_status}}
- Status: Done
---

2. STATE TRANSITION: Child task → "Done"
3. PARENT UPDATE: ADO-{{id}} progress → {{completed}}/{{total}} tasks done

→ [UPDATE BOARD + TRANSITION] to post comment and change state
→ [COMMENT ONLY] to post comment without state change
→ [SKIP UPDATE] to continue without posting
```

#### 8.6 Clean Code Pass (Optional)

**Applies after every implementation task before moving to the next.**

```
IF user has enabled clean-code pass (default: ask once at pipeline start):
  → Load the `clean-code` skill
  → Run a clean code review on all files modified in this task
```

Clean code checks:
1. **Naming** — variables, functions and classes named for intent, not implementation
2. **Function size** — no function does more than one thing; long functions split up
3. **Duplication** — repeated logic extracted into shared helpers
4. **Readability** — complex conditionals simplified; magic numbers replaced with named constants
5. **Dead code** — unused imports, commented-out blocks and unreachable code removed
6. **Modularity** — code is testable in isolation; no hidden dependencies

```
🧹 **Clean Code Report — T{{n}}**

Files reviewed: {{files}}

Improvements applied:
  · {{improvement_1}}
  · {{improvement_2}}

Skipped (require your decision):
  · {{item_1}} — reason: {{reason}}

Readability score: {{before}} → {{after}} / 10
```

- Refactoring changes are made in the same branch, same task scope
- No new behaviour is introduced — clean code only restructures existing logic
- User can type `skip clean` at any task to bypass this step for that task only

**Wait for user response before proceeding to next task.**

---

## STEP 9: TEST VALIDATION & READINESS REPORT

### Action
Run the full test suite, present a structured test case summary, then immediately generate the SpecKit post-implementation readiness report — all before a single approval gate.

### Execution
1. Run project test command (`flutter test` / `npm test` / project equivalent)
2. Collect results for all new/modified test files
3. Generate per-file coverage report
4. Run `speckit.analyze` with: constitution, plan, tasks, git diff, test results

### Test Execution Report
```
🧪 **Test Execution Report**

Test Suites: {{passed}} passed, {{failed}} failed, {{total}} total
Tests: {{passed}} passed, {{failed}} failed, {{total}} total

Coverage (changed files):
| File | Statements | Branches | Functions | Lines |
|------|-----------|----------|-----------|-------|
| {{file_1}} | {{s}}% | {{b}}% | {{f}}% | {{l}}% |
| {{file_2}} | {{s}}% | {{b}}% | {{f}}% | {{l}}% |

{{If failures}}
❌ Failed Tests:
1. {{test_name}} — {{error_message}}
Shall I fix these failures before proceeding?
{{End if}}
```

### Test Case Summary
```
📋 **Test Case Summary — ADO-{{id}}: {{feature_name}}**

| # | Test Name | Type | Layer | AC Covered | Status |
|---|-----------|------|-------|------------|--------|
| 1 | {{test_name_1}} | unit | frontend | AC1 | ✅ Pass |
| 2 | {{test_name_2}} | unit | backend  | AC2 | ✅ Pass |
| 3 | {{test_name_3}} | integration | e2e | AC3 | ✅ Pass |

Summary:
- Total test cases:            {{total}}
- Passing:                     {{passed}}
- Failing:                     {{failed}}
- Acceptance criteria covered: {{ac_covered}} / {{ac_total}}
- Uncovered ACs:               {{uncovered_list}} (if any)

Edge cases covered:  {{edge_case_1}}, {{edge_case_2}}
Known gaps:          {{gap_1}} — reason: {{reason}}
```

### Readiness Report (SpecKit Analyse)
```
📊 **Readiness Report** (09-speckit-analyse)

| Task | Status | Evidence |
|----|-------|----------|
| T1 | ✅ Done | {{file_ref}} |
| T2 | ✅ Done | {{test_ref}} |

| AC | Criterion | Status | Evidence |
|----|-----------|--------|----------|
| AC1 | {{criterion}} | ✅ MET | {{reference}} |
| AC2 | {{criterion}} | ⚠️ PARTIAL | {{explanation}} |

Security/Performance: {{notes}}
Regression Risks: {{areas}}
Remaining Gaps: {{gaps}}

**Recommendation: {{READY FOR PR / FIXES REQUIRED}}**
```

### Board Update Preview
```
📝 **Board Update** — ADO-{{id}}:

- Tests: {{passed}}/{{total}} passing | Coverage: {{coverage}}%
- ACs covered: {{ac_covered}}/{{ac_total}}
- Recommendation: {{READY FOR PR / FIXES REQUIRED}}

### Approval Gate
```
→ [APPROVE + UPDATE BOARD] to post results and proceed to PR
→ [FIX REMAINING] to address gaps first
→ [SKIP UPDATE] to proceed without posting
```

**Wait for user response before proceeding.**

---

## STEP 10: CREATE PULL REQUEST

### Action
Review the PR using SpecKit and Graphify evidence (11-pr-self-review), then create the PR.

### Self-Review Inputs
- ADO Story: {{story}}
- Constitution: {{constitution}}
- Plan: {{plan}}
- Tasks: {{tasks}}
- Analyse Report: {{analyse_report}}
- Graphify Impact Summary: {{graphify_summary}} (if available)
- Git Diff: {{git_diff}}

### Self-Review Checks
1. Requirement alignment
2. Task completion
3. Architecture compliance
4. Regression risk
5. Test coverage
6. Security concerns
7. Unrelated changes
8. Documentation/graph updates

### Self-Review Output
```
🔍 **PR Self-Review (11-pr-self-review)**

- Critical issues: {{count}} (must fix before PR)
- Major issues: {{count}} (should fix)
- Minor suggestions: {{count}}
- Missing tests: {{count}}
- Recommendation: {{READY / NEEDS FIXES}}

{{If critical or major issues}}
❌ Issues to address:
1. {{issue_1}}
2. {{issue_2}}

Shall I fix these before creating the PR?
{{End if}}
```

### Execution (after self-review passes)
1. Ensure all changes are committed on feature branch
2. Generate PR title: `[ADO-{{id}}] {{feature_name}}`
3. Generate PR description from SpecKit analyse report
4. Call `mcp_azure_devops__repo_create_pull_request` (or equivalent for GitHub/JIRA)
5. Link PR to work item via `mcp_azure_devops__wit_link_work_item_to_pull_request`

### PR Preview to User
```
🔀 **Pull Request Preview**

Title: [ADO-{{id}}] {{feature_name}}
Source: feature/{{feature-id}}
Target: {{main / develop}}

Description:
---
## Summary
{{feature_summary}}

## Changes
- {{files_count}} files changed
- {{insertions}} insertions, {{deletions}} deletions

## Acceptance Criteria
| AC | Status |
|----|--------|
| AC1: {{criterion}} | ✅ Met |
| AC2: {{criterion}} | ✅ Met |

## Test Evidence
- Unit Tests: {{passed}}/{{total}} passing
- Coverage: {{coverage}}%

## Linked Work Items
- ADO-{{id}}: {{title}}

## SpecKit Artifacts
- Spec: specs/{{feature-id}}/spec.md
- Plan: specs/{{feature-id}}/plan.md
- Tasks: specs/{{feature-id}}/tasks.md
---

Reviewers: {{suggested_reviewers}}

→ [CREATE PR] to submit the pull request
→ [EDIT] to modify title/description/reviewers
→ [SKIP PR] to skip and complete pipeline without PR
```

### Approval Gate (Post-PR)
```
📋 Transitioning ADO-{{id}}: "In Progress" → "Review" / "Resolved"

→ [APPROVE STATE CHANGE] to update board and proceed to merge step
→ [SKIP] to keep current state
```

**Wait for user response before proceeding.**

---

## STEP 11B: PR MERGE & PIPELINE SUMMARY (Optional)

### Action
Once the PR has been reviewed and approved by the tech lead, this step guides the merge, performs post-merge cleanup and produces a final pipeline delivery summary.

### Approval Gate (Entry)
```
This step runs ONLY after the PR has been approved by a reviewer.

→ [READY TO MERGE] — reviewer has approved, proceed with merge
→ [NOT YET]        — skip this step, pipeline will pause here
→ [SKIP ENTIRELY]  — skip merge step, go straight to Step 12
```

**Wait for user response before proceeding.**

### Execution (after reviewer approval confirmed)
1. Confirm the PR has at least one approver and no outstanding required reviews
2. Confirm all CI/CD checks on the PR have passed (if configured)
3. Determine merge strategy from constitution branching strategy:
   - `squash merge` — default for feature branches (clean history)
   - `merge commit` — if constitution specifies it
   - `rebase`       — if constitution specifies it
4. Confirm merge target branch (`main` or `develop`)
5. Present merge preview to user

```
🔀 **Merge Preview — ADO-{{id}}: {{feature_name}}**

PR:            #{{pr_number}} — [ADO-{{id}}] {{feature_name}}
Source branch: feature/{{feature-id}}
Target branch: {{main / develop}}
Merge strategy: {{squash / merge commit / rebase}}
Approvers:     {{approver_names}}
CI status:     {{all checks passed / warnings noted}}

Files to be merged: {{files_count}}
  · {{file_1}}
  · {{file_2}}

→ [CONFIRM MERGE] to merge the PR
→ [CHANGE STRATEGY] to use a different merge method
→ [SKIP] to skip merge and continue with cleanup
```

### Post-Merge Cleanup
After merge is confirmed:
1. Delete the feature branch (`feature/{{feature-id}}`) from remote
2. Transition ADO story to `"Done"` / `"Closed"`
3. Post final merge comment to ADO story

### Pipeline Delivery Summary
After merge, generate a complete delivery summary:

```
🎉 **Pipeline Delivery Summary — ADO-{{id}}: {{feature_name}}**

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
STORY
  Title:      {{feature_name}}
  ADO ID:     ADO-{{id}}
  Started:    {{pipeline_start_date}}
  Completed:  {{today}}

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
IMPLEMENTATION
  Tasks completed:   {{completed}} / {{total}}
  Files changed:     {{files_count}}
  Lines added:       +{{insertions}}
  Lines removed:     -{{deletions}}
  Branch merged:     feature/{{feature-id}} → {{target}}

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
QUALITY
  Spec score:        {{spec_score}} / 100
  Test cases:        {{total_tests}} ({{passed_tests}} passing)
  Coverage:          {{coverage}}%
  ACs met:           {{ac_met}} / {{ac_total}}
  Accessibility:     {{wcag_status}}
  Clean code pass:   {{clean_code_tasks}} tasks reviewed

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
ARTEFACTS
  Spec:       specs/{{feature-id}}/spec.md
  Plan:       specs/{{feature-id}}/plan.md
  Tasks:      specs/{{feature-id}}/tasks.md
  PR:         #{{pr_number}} (merged ✅)
  Graph:      graphify-out/GRAPH_REPORT.md

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
BOARD
  Story state:       Done / Closed
  Feature branch:    Deleted ✅
  QA handoff:        {{posted / pending}}

→ [ACKNOWLEDGE] to proceed to Graphify update (Step 12)
```

**Wait for user response before proceeding.**

### Action
Update the Graphify knowledge graph after implementation (10-graphify-update).

### Inputs
- Changed Files: {{changed_files}}
- New/Changed APIs: {{apis}}
- Database Changes: {{database_changes}}
- Test Files: {{tests}}
- Documentation Updates: {{docs}}

### Execution
1. Run `/graphify` on changed files and new documentation
2. Generate outputs:
   1. New nodes to add
   2. New relationships to add
   3. Updated clusters
   4. Removed/stale relationships
   5. Regression links
   6. Documentation coverage notes
3. Store at: `graphify-out/graph.html`, `graphify-out/graph.json`, `graphify-out/GRAPH_REPORT.md`

### Report to User
```
🔗 **Knowledge Graph Updated** (10-graphify-update)

New nodes: {{count}}
New relationships: {{count}}
Updated clusters: {{list}}
Removed/stale relationships: {{count}}
Regression links: {{list}}
Documentation coverage: {{percentage}}%

Graph output:
- graphify-out/graph.html (interactive visual map)
- graphify-out/graph.json (machine-readable nodes/edges)
- graphify-out/GRAPH_REPORT.md (audit summary)
```

### Approval Gate
```
→ [APPROVE] — Proceed to Pipeline Summary
→ [SKIP] — Skip graph update, proceed to summary
```

---

## STEP 13: QA HANDOFF (Optional)

### Action
Prepare QA handoff using SpecKit and Graphify outputs (12-qa-handoff).

### Inputs
- Story: {{story}}
- Acceptance Criteria: {{acceptance_criteria}}
- SpecKit Analyse Report: {{analyse_report}}
- Graphify Regression Areas: {{regression_areas}}
- PR Summary: {{pr_summary}}
- Test Evidence: {{test_evidence}}

### Output to User
```
📦 **QA Handoff Package** (12-qa-handoff)

1. **Feature Summary**: {{feature_summary}}
2. **What QA Should Test**:
   - {{test_area_1}}
   - {{test_area_2}}
3. **Test Data Required**: {{test_data}}
4. **API/UI Areas Involved**: {{areas}}
5. **Regression Areas**: {{regression_areas}}
6. **Known Risks**: {{risks}}
7. **Environment/Config Notes**: {{env_notes}}
8. **Suggested Priority Test Cases**:
   - P1: {{test_case_1}}
   - P1: {{test_case_2}}
   - P2: {{test_case_3}}
```

### Approval Gate
```
→ [APPROVE] to post QA handoff to ADO/JIRA and complete pipeline
→ [EDIT] to modify the handoff document
→ [SKIP] to complete pipeline without QA handoff
```

**Wait for user response before proceeding.**

---

## STEP 14: PIPELINE COMPLETE — Summary

```
🎉 **Engineering Pipeline Complete**

Feature: {{feature_name}}
Story: ADO-{{id}}
Branch: feature/{{feature-id}}
PR: {{pr_url}} (if created)

Artifacts Generated:
- ✅ Constitution
- ✅ Feature Branch (feature/{{feature-id}})
- ✅ Specification (specs/{{feature-id}}/spec.md)
- ✅ Plan (specs/{{feature-id}}/plan.md)
- ✅ Tasks (specs/{{feature-id}}/tasks.md)
- ✅ Implementation ({{files_count}} files)
- ✅ Unit Tests ({{test_count}} tests, {{coverage}}% coverage)
- ✅ Analysis Report
- ✅ Pull Request Created
- ✅ Board Updates + State Transitions Posted
- ✅ Knowledge Graph Updated (if run)

Board State: ADO-{{id}} → "Review" / "Resolved"

Next Steps:
1. Tech Lead / Architect Review
2. Address review comments (if any)
3. QA Handoff

Pipeline complete. Good work! 🚀
```

---

## CONFIGURATION

### How to Use This Workflow

**Option 1 — VS Code Copilot Chat (Recommended)**:
1. Save this file at `.github/prompts/automated-engineering-workflow.prompt.md`
2. In VS Code Copilot Chat, type `#` and select this file as context
3. Then say: "Run the automated engineering workflow from Step 1"

**Option 2 — copilot-instructions.md Integration**:
Add to `.github/copilot-instructions.md`:
```markdown
<!-- WORKFLOW START -->
When I say "start engineering workflow" or "run pipeline", follow the complete
automated workflow defined in `.github/prompts/automated-engineering-workflow.prompt.md`.
Execute each step sequentially, pausing for my approval at each gate.
<!-- WORKFLOW END -->
```

**Option 3 — Custom Agent Mode (.agent.md)**:
Create `.github/agents/engineering-pipeline.agent.md` with this file's content
as the agent's instructions. Invoke with `@engineering-pipeline start`.

**Option 4 — Session Kickoff Prompt**:
Copy-paste this single line to start:
```
Follow the workflow in .github/prompts/automated-engineering-workflow.prompt.md. 
Start at Step 1 and proceed through each step, waiting for my approval at every gate.
Use the Orchestrator and specialist agents as specified in the Multi-Agent Orchestration Extension, while preserving all speckit agents, MCP tools, approval gates, and step-specific instructions.
```

### Multi-Agent Configuration

The multi-agent extension is additive. Keep the existing workflow configuration and MCP requirements unchanged.

Recommended agent files, if the repository uses custom agents:

```text
.github/agents/
├── engineering-pipeline.agent.md
├── engineering-orchestrator.agent.md
├── backend.agent.md
├── frontend.agent.md
├── database.agent.md
├── integration.agent.md
├── test.agent.md
├── security.agent.md
├── accessibility.agent.md
└── review.agent.md
```

The main workflow prompt remains the source of truth for the complete pipeline. Specialist `.agent.md` files should define role-specific behavior only and must not contradict the main workflow.

When specialist agents are unavailable, continue using the existing single-agent execution model.

### Required MCP Servers (in .vscode/mcp.json)

```json
{
  "servers": {
    "ado": {
      "type": "stdio",
      "command": "npx",
      "args": ["-y", "@azure-devops/mcp", "{{org}}", "--authentication", "envvar"],
      "env": { "ado_mcp_project": "{{project}}" }
    },
    "figma": {
      "type": "http",
      "url": "https://mcp.figma.com/mcp",
      "headers": { "X-Figma-Token": "{{token}}" }
    }
  }
}
```

### Required SpecKit Agents
- `speckit.constitution` — Project standards and rules
- `speckit.specify` — Feature specification from story
- `speckit.analyze` — Cross-artifact consistency analysis
- `speckit.plan` — Implementation plan generation
- `speckit.tasks` — Atomic task breakdown
- `speckit.implement` — Task execution
- `speckit.clarify` — Requirement clarification

### Trigger Phrases
Start the workflow by saying any of:
- "Start engineering workflow"
- "Run pipeline"  
- "New feature workflow"
- "Start ADLC"
- "Run speckit pipeline"

### Customization
- To skip Graphify: Say "skip graphify" at Step 12
- To skip board updates: Say "skip updates" at any board update gate
- To skip PR creation: Say "skip PR" at Step 11
- To skip PR merge: Say "skip" at Step 11B
- To skip QA handoff: Say "skip" at Step 13
- To skip impact analysis: Say "skip" at Step 6B
- To skip technical spike: Say "skip" or "no" at Step 3C prompt
- To skip accessibility audit on a single task: Say "skip accessibility"
- To skip clean code on a single task: Say "skip clean"
- To disable clean code for the entire pipeline: Say "no clean code" at pipeline start
- To resume from a step: Say "Resume workflow from Step {{N}}"
- To run only specify+plan: Say "Run specify and plan only"
- To skip clarification: Say "skip" when prompted for clarification answers

### Prompt Reference Map (from Softobiz ADLC Playbook)
This workflow aligns with the following prompt templates:
| Step | Playbook Prompt |
|------|-----------------|
| 1 | 01-create-speckit-constitution + 02-validate-speckit-constitution |
| 4 | 01-create-speckit-constitution (feature-level) + speckit.clarify |
| 5 | 02-validate-speckit-constitution |
| 6 | 03-create-speckit-plan |
| 6B | 06-graphify-impact-analysis |
| 7 | 04-create-speckit-tasks |
| 8 | 07-implement-speckit-task + 08-test-generation |
| 9 | Test case summary + 09-speckit-analyse |
| 10 | 11-pr-self-review |
| 10B | PR merge + pipeline delivery summary |
| 11 | 10-graphify-update |
| 12 | 12-qa-handoff |
