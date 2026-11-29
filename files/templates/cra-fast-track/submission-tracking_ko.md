# CRA Submission Tracking — CRA 제출 추적 기록

> 이 서식은 CRA 후보를 인지한 시점부터 PSIRT Issue 또는 접수기록에서 보고의 기한, 승인, 제출 및 접수 증적을 수동으로 추적할 때 사용합니다. Issue 생성이나 분류·분석·수정 완료를 기다리지 않습니다. 민감한 제출 내용이나 인증정보는 GitHub에 복사하지 말고 제한된 Evidence Repository 위치만 참조하십시오. Mechatro의 준비·권고와 GGS의 최종 결정·승인·제출 책임을 구분합니다.
>
> 상위 기준: [PSIRT 운영 절차서 v0.5](../../docs/common/PSIRT-Operating-Procedure-v0.5_ko.md) §4.12, §8 및 §9. 시각·증적 관리는 [증적 관리 지침](../../docs/common/evidence-management_ko.md)을 따릅니다. 충돌 시 운영 절차서를 우선합니다.

<!-- CRA-SUBMISSION-TRACKING -->

## 작성 및 상태 관리 원칙

- 시각은 KST를 기본으로 기록하고 `2026-10-08T09:00:00+09:00`처럼 초 단위 ISO 8601 확장 형식으로 기록합니다. UTC 변환은 필요한 경우에만 수행합니다.
- 선택 항목은 실제 상태 하나만 남깁니다. 미확인·해당 없음은 상태와 사유를 기록하고 후속 확인의 담당자·기한을 지정합니다.
- `Report Type`은 보고 유형이며 GGS의 보고 여부 결정과 구분합니다. `Under Review`는 기한 연장이나 추적 중단을 의미하지 않습니다. AEV/SI 가능성이 합리적으로 의심되면 CRA Fast Track을 유지합니다.
- `Both`이면 AEV와 SI의 기준시각·기한·승인·제출·receipt를 독립적으로 추적합니다. Early Warning과 72-Hour Notification의 기록 블록을 유형별로 작성하고, 최종보고는 아래 분리된 두 블록을 사용합니다. 같은 제출이 두 유형을 포함해도 해당 제출본·승인·receipt가 각각의 보고 범위를 충족하는지 확인하여 서로 연결합니다.
- `Status`는 `Not Started / Drafting / Awaiting Approval / Submitted / Not Required` 중 하나를 기록합니다. `Submitted`는 실제 제출 후에만 사용하고 제출자·제출시각·제출본을 연결합니다. receipt가 아직 없으면 수신확인 대기 상태와 후속 담당자·기한을 남기며, 증적 확인까지 완료로 처리하지 않습니다.
- `Not Required`에는 GGS의 결정자·결정시각·판단 근거·승인 기록을 연결합니다. Mechatro가 단독으로 보고 불필요를 확정하지 않습니다.
- 담당자는 기록된 상태만으로 제출 완료를 판단하지 않고 실제 제출본·GGS 승인·제출 권한·receipt를 확인합니다.

## Control

- PSIRT ID / PSIRT Issue: `PSIRT-YYYY-NNNN` / 링크 (등록 전에는 Pending과 접수기록을 참조)
- Related PSIRT ID / Issue: `PSIRT-YYYY-NNNN` / 링크 (기존 Intake 기록은 원래 ID·링크 참조)
- Related Issue / Reporting History Reference:
- Report Type: `Actively Exploited Vulnerability / Severe Incident / Both / Under Review`
- Provider(Mechatro) Recommendation / Time (KST) / Evidence:
- Manufacturer(GGS) Decision: `Reportable / Not Reportable / Under Review`
- Manufacturer(GGS) Decision Owner / Decision Time (KST) / Rationale Reference:
- Tracking Owner / Alternate Contact:
- Planned Submitter: `Manufacturer(GGS) Direct / Provider(Mechatro) Under Written Delegation / Pending`
- Written Delegation Reference / Scope / Validity (if applicable):
- Restricted Evidence Location / Access Classification:
- Last Updated (KST) / Updated By:

## Awareness and Internal Targets

- Issue P-T0 (KST) / Evidence Reference:
- Related Intake P-T0 (KST) / Intake Reference:
- GGS Notification Time (KST) / Recipient / Receipt Reference or Pending Follow-up:
- Internal Escalation Time (KST) / Recipient / Evidence:

| 보고 유형 | GGS가 확정한 M-T0 (KST) / 확정자·근거 | Provisional M-T0 (KST) / 근거 | 현재 내부 계산 기준 / 선택 근거 |
|---|---|---|---|
| AEV | | | |
| SI | | | |

M-T0는 GGS가 확정·기록하며 Mechatro가 임의로 확정하지 않습니다. 미확정이면 `Unconfirmed`와 확인 요청·담당자·기한을 기록합니다. 확인 전에는 GGS 통보시각 또는 더 이른 합리적 증거 시각을 Provisional M-T0로 사용하여 보수적인 내부 마감을 관리합니다. M-T0 확정·정정 후 기한을 재확인하고 이전 값과 변경 근거를 보존합니다.

| 지원 항목 | 운영 절차서 목표 | 적용 목표시각 (KST) / 계산 근거 | 실제 완료시각 (KST) / 증적 | 담당자·미완료 후속조치 |
|---|---|---|---|---|
| 초기 기술자료 전달 | P-T0 + 4시간 이내 | | | |
| AEV Early Warning 초안 | Provisional/M-T0 + 12시간 이내 | | | |
| SI Early Warning 초안 | Provisional/M-T0 + 12시간 이내 | | | |
| AEV 72시간 통지 초안 | Provisional/M-T0 + 48시간 이내 | | | |
| SI 72시간 통지 초안 | Provisional/M-T0 + 48시간 이내 | | | |

- Applicable Contract / SLA Reference / Shorter Target:
- GGS Response Pending / Next Escalation Owner and Time (KST):

더 짧은 계약/SLA 목표가 있으면 그 기한을 적용합니다. 내부 지원 목표·임시 마감은 GGS의 법정기한과 구분합니다. 지체 없이 보고하는 원칙을 유지하며 최대시간까지 기다리지 않습니다. 중복 신고 접수나 새 Issue 등록만으로 동일 보고 대상의 기존 M-T0 또는 보고 기한을 다시 시작하지 않습니다. Issue P-T0는 Issue 생성시각이나 이후 중복 접수시각으로 덮어쓰지 않습니다.

## Early Warning

`Both`이면 아래 블록을 AEV와 SI 각각 작성합니다.

- Report Type: `Actively Exploited Vulnerability / Severe Incident`
- Confirmed M-T0 (KST) / Evidence Reference:
- Statutory Due Time (confirmed M-T0 + 24h, KST) / Calculation Reference:
- Internal Due Time (Provisional/M-T0 + 24h or Earlier Target, KST) / Basis:
- Draft Ready Time (KST) / Prepared By / Draft Version and Restricted Location:
- Manufacturer(GGS) Approver / Approval Time (KST) / Approved Version and Scope / Evidence:
- Actual Submitter / Submission Authority / Issue-Specific Delegation Approval (if applicable):
- Submission Time (KST) / Actual Submission Copy Location and Version:
- Status: `Not Started / Drafting / Awaiting Approval / Submitted / Not Required`
- Not Required Decision Owner / Time (KST) / Rationale and Approval Reference (if applicable):
- SRP Issue / Submission Reference:
- Receipt / Acknowledgement Time (KST) / Evidence or GGS Storage Reference:
- Pending Receipt / Follow-up Owner / Due Time (KST):
- Delay / Missed Target / Escalation Reference:

## 72-Hour Notification

`Both`이면 아래 블록을 AEV와 SI 각각 작성합니다.

- Report Type: `Actively Exploited Vulnerability / Severe Incident`
- Related Early Warning Reference:
- Confirmed M-T0 (KST) / Evidence Reference:
- Statutory Due Time (confirmed M-T0 + 72h, KST) / Calculation Reference:
- Internal Due Time (Provisional/M-T0 + 72h or Earlier Target, KST) / Basis:
- Draft Ready Time (KST) / Prepared By / Draft Version and Restricted Location:
- Manufacturer(GGS) Approver / Approval Time (KST) / Approved Version and Scope / Evidence:
- Actual Submitter / Submission Authority / Issue-Specific Delegation Approval (if applicable):
- Submission Time (KST) / Actual Submission Copy Location and Version:
- Status: `Not Started / Drafting / Awaiting Approval / Submitted / Not Required`
- Not Required Decision Owner / Time (KST) / Rationale and Approval Reference (if applicable):
- SRP Issue / Submission Reference:
- Receipt / Acknowledgement Time (KST) / Evidence or GGS Storage Reference:
- Pending Receipt / Follow-up Owner / Due Time (KST):
- Delay / Missed Target / Escalation Reference:

## Intermediate Reports

요청별로 한 행씩 기록하고, 내용 변경이나 추가 제출은 이력으로 남깁니다.

| Report Type / Requested By | Request Time (KST) / Scope | Due Time (KST) / Owner | GGS Approver / Approval Time (KST) / Version and Scope Reference | Actual Submitter / Authority / Submission Time (KST) | Submission Copy / SRP Reference / Receipt Time (KST) and Evidence | Status / Pending Action and Due |
|---|---|---|---|---|---|---|
| | | | | | | |

## Final Report

### Actively Exploited Vulnerability

- Corrective or Mitigating Measure Available Time (KST) / Evidence:
- Due Time (Measure Available + 14 days, KST) / Calculation Reference:
- Internal Submission Target (KST) / Contract or SLA Reference:
- Draft Ready Time (KST) / Prepared By / Draft Version and Restricted Location:
- Manufacturer(GGS) Approver / Approval Time (KST) / Approved Version and Scope / Evidence:
- Actual Submitter / Submission Authority / Issue-Specific Delegation Approval (if applicable):
- Submission Time (KST) / Actual Submission Copy Location and Version:
- Status: `Not Started / Drafting / Awaiting Approval / Submitted / Not Required`
- Not Required Decision Owner / Time (KST) / Rationale and Approval Reference (if applicable):
- SRP Issue / Submission Reference:
- Receipt / Acknowledgement Time (KST) / Evidence or GGS Storage Reference:
- Pending Trigger or Receipt / Follow-up Owner / Due Time (KST):
- Delay / Missed Target / Escalation Reference:

### Severe Incident

- 72-Hour Incident Notification Submission Time (KST) / Actual Submission Reference:
- Due Time (Incident Notification Submitted + 1 calendar month, KST) / Calculation Reference:
- Internal Submission Target (KST) / Contract or SLA Reference:
- Draft Ready Time (KST) / Prepared By / Draft Version and Restricted Location:
- Manufacturer(GGS) Approver / Approval Time (KST) / Approved Version and Scope / Evidence:
- Actual Submitter / Submission Authority / Issue-Specific Delegation Approval (if applicable):
- Submission Time (KST) / Actual Submission Copy Location and Version:
- Status: `Not Started / Drafting / Awaiting Approval / Submitted / Not Required`
- Not Required Decision Owner / Time (KST) / Rationale and Approval Reference (if applicable):
- SRP Issue / Submission Reference:
- Receipt / Acknowledgement Time (KST) / Evidence or GGS Storage Reference:
- Pending Trigger or Receipt / Follow-up Owner / Due Time (KST):
- Delay / Missed Target / Escalation Reference:

SI 최종보고의 1개월은 30일로 대체하지 않고 달력상 1개월로 계산합니다. AEV의 조치 제공 가능시각과 SI의 실제 72시간 사고 통지 제출시각은 서로 대체하지 않습니다. 기산시각이 미확정이면 임의 값을 사실로 입력하지 않고 확인 담당자·기한을 지정합니다.

## Current Escalation

- Report Type / Submission Stage:
- Blocking Issue / Deadline Impact:
- Next Action:
- Owner:
- Due / Next Review Time (KST):
- Escalation Time (KST) / Recipient / Evidence:
- Receipt Confirmation or Pending Follow-up:

GGS 응답 또는 승인이 지연되어도 통보·자료 준비·반복 Escalation을 계속하고 전달 증적을 남깁니다. Mechatro CEO의 조건부 사업 승인이 GGS 통보·법정 보고 준비·긴급 완화를 지연시키지 않도록 합니다. GGS 명의의 제출 대행은 유효한 서면 위임과 사건별 승인 범위에서 수행합니다.

## Completion Check

- [ ] AEV/SI 각각의 기준시각과 근거를 확인하고 법정기한·내부 마감을 구분했다.
- [ ] 요구된 제출을 지체 없이 수행했으며 적용 기한 준수 여부와 지연·Escalation 이력을 기록했다.
- [ ] 보고별 GGS 승인자·승인시각·승인 대상 버전·범위를 확인했다.
- [ ] 실제 제출자·제출 권한 및 해당 시 유효한 서면 위임·사건별 승인을 확인했다.
- [ ] 실제 제출본·SRP 참조·receipt를 보존하거나 GGS 보관 위치와 확인 기록을 연결했다.
- [ ] 각 최종보고의 기산시각·기한·상태·제출 증적을 독립적으로 확인했다.
- [ ] `Not Required`는 GGS 결정자·시각·근거·승인 기록으로 확인했다.
- [ ] 미완료 중간보고·수신확인·후속조치의 담당자·기한·재검토 시점을 기록했다.

이 체크리스트는 제출 추적 확인용이며, Issue 종결 승인이나 미완료 필수 조치의 완료를 대신하지 않습니다.

## Change History

기준시각·기한·보고 유형·결정·상태 또는 제출 증적을 정정하면 변경 전·후 값, 사유, 근거, 변경자와 변경시각을 보존합니다. 기존 기록을 지워 이력을 제거하지 않습니다.

| Changed At (KST) / Changed By | Report Type / Stage / Field | Before / After | Reason / Evidence | Deadline Impact / GGS Confirmation / Follow-up |
|---|---|---|---|---|
| | | | | |
