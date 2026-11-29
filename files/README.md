# Mechatro PSIRT

Language: **English** | [한국어](README_ko.md)

This internal repository supports Mechatro's response to product security vulnerabilities and incidents.  
It maintains Product Security Incident Response Team (PSIRT) policies, operating procedures, incident record templates, and training materials.  
GitHub Issues serve as PSIRT Issues to register product security incidents and track owners, process stages, decisions, deadlines, and evidence references.

## Getting Started

- [PSIRT Operating Procedure v0.5](docs/common/PSIRT-Operating-Procedure-v0.5_ko.md): overall operating requirements and completion criteria for each stage
- [Documents by Stage](docs/README_ko.md): activity guides and common policies
- [Templates by Stage](templates/README_ko.md): optional supporting artifacts and reporting forms
- [Roles and RACI](docs/common/roles-and-raci_ko.md), [Role-Based Action Guide](docs/common/role-based-action-guide_ko.md): responsibilities and activities for each role

The linked operating documents and templates are in Korean.

Operating Procedure v0.5 is currently a **draft under approval review**. Refer to the procedure for unresolved items, including the effective date, approvals, manufacturer contacts, and notification SLAs.

## Operating Roles

| Party | Role |
| --- | --- |
| Provider(Mechatro) | Product development, production, and PSIRT support within the contractual scope: intake and technical analysis, remediation and verification support, draft reporting materials and evidence, and escalation to the manufacturer |
| Manufacturer(GGS) | The manufacturer selling products under its own name or trademark, with final decision authority and responsibility for product impact, risk acceptance, user notification, and mandatory CRA reporting |
| Mechatro CEO | Conditional approval of major Mechatro business, contractual, cost, and resource commitments, and material external statements made in Mechatro's name |

Mechatro CEO approval does not replace GGS's final product or reporting decisions. When Mechatro sends external notifications or submits regulatory reports on behalf of GGS, it records the scope of written delegation and case-specific approval.

## Seven PSIRT Stages

| Stage | Main Activities | Activity Guide |
| --- | --- | --- |
| 1. Intake/Triage | Record reports and detections, assess scope and initial risk, register Issues, and assess CRA candidates | [Intake/Triage](docs/01-intake-triage/README_ko.md) |
| 2. Analysis | Reproduce the issue, collect technical evidence, and update product impact and risk assessments | [Analysis](docs/02-analysis/README_ko.md) |
| 3. Decision | Assess severity and priority, and record response and CRA reporting decisions | [Decision](docs/03-decision/README_ko.md) |
| 4. Remediation | Record fixes, updates, mitigations, and references to product repository changes | [Remediation](docs/04-remediation/README_ko.md) |
| 5. Verification | Test remediation effectiveness, retain verification evidence, and record release approval | [Verification](docs/05-verification/README_ko.md) |
| 6. Notification | Support manufacturer and user notifications, and record approvals, submissions, and communication history | [Notification](docs/06-notification/README_ko.md) |
| 7. Closure | Review closure readiness, retain evidence, and record improvement actions | [Closure](docs/07-closure/README_ko.md) |

**CRA Fast Track can start at any stage and runs in parallel with the seven-stage procedure.** Escalate CRA candidates immediately to the PSIRT Leader and GGS without waiting for Issue creation, analysis completion, or Stage 6. Refer to the [CRA Reporting Procedure](docs/cra-fast-track/cra-reporting_ko.md) and [Submission Tracking Template](templates/cra-fast-track/submission-tracking_ko.md) for detailed requirements and templates.

## Incident Registration and Tracking

1. Use **New issue → PSIRT Issue** for each new report or detection, including duplicate and out-of-scope reports, with a unique `PSIRT-YYYY-NNNN` ID. Repeated monitoring of an unchanged candidate does not itself create a new intake.
2. After creation, verify the title and sidebar IDs, owner, disposition, source, severity, priority, assignees, type, Tracker connection, and body timestamps and next-action deadline. Correct defaults against the actual report and evidence.
3. Record initial product impact, triage, and AEV/SI assessments. Continue new response work in the same Issue. Cross-link duplicate reports to the representative Issue and record new-information handling or handover before considering intake closure.
4. Apply an agent's proposed update only after the user reviews and explicitly approves that proposal. Record actual notifications, closure, and regulatory submissions separately. See [Operating Procedure §7.1](docs/common/PSIRT-Operating-Procedure-v0.5_ko.md#71-1단계--접수분류-intake--triage).

Manage response work using **1 PSIRT Issue = 1 PSIRT ID = 1 GitHub Issue = 1 Evidence Folder**. Cross-reference the PSIRT IDs of the duplicate report and its representative Issue. GitHub Issue numbers do not replace these identifiers. Copying an ID from the title into a field does not allocate a sequence number; the CVE registration agent may allocate sequential IDs within an explicit registration request and preserves receipts. Keep existing Intake and Case records, IDs, links, timestamps, and evidence structures intact.

## Repository Structure

| Path | Contents |
| --- | --- |
| [docs/](docs/README_ko.md) | Guides for the seven stages, common policies, operating procedures, RACI, flowcharts, and CRA Fast Track guidance |
| [templates/](templates/README_ko.md) | Optional technical, test and evidence artifacts, notification drafts, and CRA reporting and tracking forms |

Refer to the following materials for RACI and process flowcharts:

- [RACI Explanation](docs/common/PSIRT-RACI-Explanation_ko.md)
- [Seven-Stage Flowchart](docs/common/PSIRT-7-Step-Flowchart-v0.5_ko.pptx)

## Security and Evidence Management

Mechatro's official security contact for product vulnerability reports is **security@mechatro.co.kr**. GitHub Issues are used for internal tracking and are not a public reporting channel.

- Record only the minimum necessary information and references to the restricted Evidence Repository in Issues.
- Do not commit passwords, API tokens, private keys, personal data, sensitive original logs, packet captures, memory dumps, exploit binaries, or original high-risk proofs of concept.
- Make product code changes in the relevant product repository. Record commit and PR links, decisions, and verification history in this repository.
- Apply least-privilege access to the repository. Obtain PSIRT Leader approval before public disclosure or copying materials to another repository.
- If secrets are committed, revoke and rotate them immediately, notify the PSIRT Leader, and assess the scope of exposure.

Follow the [PSIRT Policy](docs/common/psirt-policy_ko.md), [Evidence Management Guide](docs/common/evidence-management_ko.md), and [Retention Policy](docs/common/retention-policy_ko.md) for detailed requirements.

## Document Changes

Make policy, procedure, and template changes on a working branch and submit a Pull Request describing their purpose and impact. Merge into `main` after approval by the PSIRT Leader or a designated reviewer.

Review consistency with the seven-stage procedure, CRA-related impact, the division of responsibilities between Mechatro and GGS, and compatibility with existing incident records and evidence structures.
