# PSIRT 운영 절차서

**Product Security Incident Response Team Operating Procedure**
**Provider(Mechatro)–Manufacturer(GGS) 운영모델**

| 문서관리 항목 | 내용                                         |
| ------------- | -------------------------------------------- |
| 문서번호      | PSIRT-PRO-001                                |
| 버전          | 0.5                                          |
| 상태          | 승인 검토본 — 2026-11-27 운영 변경 반영        |
| 시행일        | [YYYY-MM-DD]                                 |
| 문서 소유자   | Provider(Mechatro) PSIRT Leader              |
| 보안등급      | Internal / 필요 시 Confidential              |
| 정기 검토주기 | 최소 연 1회 및 중대 사건·규제·절차 변경 후 |
| 기준일        | 운영 변경 검토: 2026-11-27 / 공식 자료: 부록 B |

## 승인

| 구분             | 조직/역할                        | 성명        | 서명 | 일자 |
| ---------------- | -------------------------------- | ----------- | ---- | ---- |
| 작성             | Provider(Mechatro) PSIRT Leader  | 김동율      |      |      |
| 검토             | Provider(Mechatro) QA/Compliance | [지정 필요] |      |      |
| 조건부 사업 승인 | Provider(Mechatro) CEO           | [직책자]    |      |      |
| 제조자 승인      | Manufacturer(GGS) Owner/Approver | [지정 필요] |      |      |

> Provider(Mechatro) CEO 승인은 Provider의 중대한 사업·계약·비용·자원 투입 또는 Mechatro 명의의 중대한 대외 발표에 한정한다. 제품 영향, 위험수용, 사용자 통지 및 CRA 보고에 관한 최종 결정과 법적 책임은 Manufacturer(GGS)에 있다.

## 배포 및 미확정 운영정보

본 절차서는 Provider(Mechatro) PSIRT Core, R&D, QA, CS 및 Manufacturer(GGS)의 지정 담당자에게 통제 배포한다. 다음 항목은 운영 개시 전에 Manufacturer(GGS)와 확정해야 한다.

- Manufacturer(GGS) PSIRT/보안 연락처 및 연중무휴 비상 연락망
- Provider-to-Manufacturer 계약상 통보 SLA와 무응답 시 Escalation 경로
- 제품별 지원기간, 보안 업데이트 채널 및 사용자 통지 채널

본 문서는 내부 운영 절차이며 개별 사건의 법률의견을 대체하지 않는다.

---

# 1. 목적

본 절차서는 Manufacturer(GGS)의 제품과 그 구성요소에서 발견되거나 의심되는 취약점 및 제품 보안사고를 Provider(Mechatro)가 일관되게 접수·분류, 분석, 판단 지원, 수정·완화, 검증, 통지 지원 및 종결하기 위한 운영 기준을 정한다.

목적은 다음과 같다.

- 제품 보안 위험을 신속하게 식별하고 최종 사용자 영향을 최소화한다.
- Manufacturer(GGS)의 CRA상 취약점 처리 및 Article 14 보고를 지원한다.
- CVD, SBOM/구성요소 추적, 보안 업데이트 및 사용자 통지를 7단계 절차에 연결한다.
- Provider(Mechatro)의 기술적 권고와 Manufacturer(GGS)의 최종 법적·제품 결정을 명확히 구분한다.
- 모든 판단·수정·검증·통지의 재현 가능하고 감사 가능한 증적을 보존한다.

# 2. 적용 범위

## 2.1 대상

- Provider(Mechatro)가 개발·생산·유지보수하거나 계약상 지원하는 제품
- Firmware, Embedded Linux, Bootloader 및 Application Software
- OSS, Third-party Software/Library 및 공급업체 구성요소
- FPGA/Firmware Image 및 보안 관련 하드웨어 구성요소
- 개발, 생산, 배포, 유지보수 및 지원 과정의 제품 사이버보안 사건
- 외부 신고, 고객 제보, 내부 시험, CVE/SBOM 모니터링 및 공급망 통지

## 2.2 제외 및 전환

일반 설치·설정 문의, 사용법 문의, 단순 로그인 실패, 보안 영향이 없는 기능 오류, 통상적 하드웨어 고장 등은 원칙적으로 PSIRT 대상이 아니다. 다만 조사 중 취약점, 무단 접근, 정보 유출, 악성코드 또는 보안기능 영향이 확인되거나 합리적으로 의심되면 즉시 PSIRT Issue로 전환한다.

# 3. 관련 규정 및 기준

- Regulation (EU) 2024/2847 — Cyber Resilience Act(CRA)
- CRA Article 13 — Obligations of manufacturers
- CRA Article 14 — Reporting obligations of manufacturers
- CRA Article 15 — Voluntary reporting
- CRA Article 16 — Single Reporting Platform
- CRA Article 69 및 Article 71 — Transitional provisions, application dates
- CRA Annex I Part I 및 Part II — Essential cybersecurity and vulnerability-handling requirements
- CRA Annex II — Information and instructions to the user
- CRA Annex VII — Technical documentation
- ISO/IEC 29147 — Vulnerability disclosure
- ISO/IEC 30111 — Vulnerability handling processes
- 사내 PSIRT Policy, Classification Policy, Evidence Management 및 Retention Policy
- 제품별 Secure Development, Risk Management 및 Software Update 절차

공식 기준 링크:

- CRA: https://eur-lex.europa.eu/eli/reg/2024/2847/oj/eng
- ENISA CRA SRP: https://www.enisa.europa.eu/topics/product-security/single-reporting-platform-srp
- ENISA CRA SRP FAQ: https://www.enisa.europa.eu/topics/product-security/single-reporting-platform-srp/frequently-asked-questions

# 4. 용어 및 시각 기준

## 4.1 Vulnerability

사이버 위협에 의해 악용될 수 있는 제품의 약점, 결함 또는 취약한 특성이다. 실제 악용이나 피해가 아직 없어도 취약점은 존재할 수 있다.

## 4.2 PSIRT Issue

본 절차에서 **PSIRT Issue**는 취약점 또는 제품 보안영향을 접수부터 종결까지 7단계 절차에 따라 조사·결정·조치하기 위해 하나의 PSIRT ID로 관리하는 업무 단위이다. 침해 성공이나 실제 피해가 확인되어야만 등록하는 개념이 아니며, CRA의 `Severe Incident`보다 넓다.

다음 중 하나 이상이 신뢰할 수 있는 정보로 확인되거나 합리적으로 의심되면 PSIRT Issue로 등록한다.

1. 대상 제품 또는 구성요소에 악용 가능한 취약점이 존재할 가능성
2. 무단 접근·권한상승·코드 실행·데이터 노출 또는 변조가 발생했거나 시도된 정황
3. 제품의 가용성·인증성·무결성·기밀성 또는 보안기능이 저하되었거나 우회될 가능성
4. 제품, 사용자 시스템 또는 개발·생산·배포 과정에 악성코드가 유입·실행되었거나 그 가능성
5. 서명키·자격증명·업데이트·SBOM·공급망 문제로 제품 보안이 영향을 받을 가능성
6. AEV 또는 Severe Incident에 해당할 가능성

판정 시 실제 피해의 확정까지 기다리지 않는다. 정보가 부족하지만 제품 보안영향을 합리적으로 배제할 수 없으면 `Under Investigation` PSIRT Issue로 등록하고, 조사 결과에 따라 유지·병합·비대상 종결한다. 단순 사용문의, 보안 영향이 없는 기능·하드웨어 장애, 근거 없는 스팸은 비대상으로 분류하고 판정 근거와 이관·종결 결과를 접수한 Issue에 남긴다.

신규 접수는 `PSIRT Issue` 양식을 사용한다. 신고·탐지마다 중복·비대상을 포함해 새 Issue와 고유한 `PSIRT-YYYY-NNNN` 식별자를 부여하고, 초기 분류부터 후속 대응까지 같은 Issue에서 관리한다. Issue 생성 자체는 제품 영향 확정이나 정식 대응 완료를 의미하지 않는다. 대응이 필요한 신규 건은 접수한 Issue에서 계속 관리한다.

중복 접수의 PSIRT ID는 이번 접수의 식별자이며 대표 Issue를 새로 만드는 의미가 아니다. 제품·버전·구성·문제·대응 범위를 대조하여 대표 Issue와 상호 연결하고 새 정보의 검토·반영 또는 조치 인계 결과를 기록한다. 동일 CVE만으로 중복을 확정하지 않는다. 대표 Issue의 최초 인지 시각·보고 이력·기한을 유지하며 접수 원본은 대표 Issue의 Evidence Folder에서 추적할 수 있게 연결한다.

중복 여부와 별개로 추가 신고에 새로운 영향버전, 실제 악용 증거, 보안영향 확대 또는 수정 실패 등 새로운 정보가 있는지 검토한다. 진행 중인 동일 Issue에서 처리할 수 있는 정보는 해당 Issue의 분석·판단과 대응에 반영한다. 그 외 별도 대응이 필요한 보안 문제는 모두 7.1의 동일한 새 Issue 등록 절차로 처리한다. 종결된 Issue는 다시 열지 않으며, 대응이 필요하지 않은 단순 중복 신고는 접수기록과 검토 결과만 기존 Issue에 연결한다. AEV/SI 가능성이 확인되거나 합리적으로 의심되면 분류 결과와 관계없이 8장의 CRA Fast Track을 적용한다.

새 Issue 등록 시 관련 Issue가 있으면 등록 사유, 관련 PSIRT ID·Issue 링크 및 증적 참조 위치를 서로 기록한다. 관련 Issue의 존재나 종결 여부에 따라 별도의 등록 절차를 두지 않는다.

## 4.3 Proof of Concept(PoC)

취약점의 존재, 재현 가능성 또는 악용 경로를 제한된 환경에서 입증하기 위한 코드, 절차, 입력값 또는 시연 자료이다. PoC는 분석·검증 목적으로 승인된 격리 환경에서 최소 범위로 취급한다. PoC가 공개되어 있거나 실제로 동작한다는 사실만으로 실제 악용 또는 AEV를 의미하지 않는다.

## 4.4 Actively Exploited Vulnerability(AEV)

악의적 행위자가 시스템 소유자의 허가 없이 실제로 취약점을 악용했다는 신뢰할 수 있는 증거가 있는 취약점이다. 선의의 보안 연구자의 발견이나 PoC 존재만으로 자동으로 AEV가 되는 것은 아니다.

## 4.5 Severe Incident(SI)

CRA에서 Severe Incident는 제품이 데이터 또는 기능의 가용성, 인증성, 무결성 또는 기밀성을 보호하는 능력에 부정적 영향을 주거나 줄 수 있는 사건 중 다음 하나 이상에 해당하는 경우이다.

- 중요하거나 민감한 데이터 또는 기능의 가용성, 인증성, 무결성 또는 기밀성을 보호하는 제품 능력에 부정적 영향을 주거나 줄 수 있음
- 제품 또는 사용자의 네트워크·정보시스템에 악성코드가 도입·실행되었거나 그렇게 될 수 있음

## 4.6 Coordinated Vulnerability Disclosure(CVD)

신고자, Manufacturer, Provider, 공급자 등 관계자가 수정·완화와 공개 시점을 조정하여 사용자 위험을 줄이는 취약점 공개 절차이다.

## 4.7 Regression Test(회귀 시험)

소프트웨어·Firmware·설정 또는 구성요소를 변경한 후 기존 기능과 보안 통제가 의도대로 동작하며, 변경으로 인한 새로운 결함이 발생하지 않았는지 확인하는 시험이다.

## 4.8 Single Reporting Platform(SRP)

Manufacturer가 CRA에 따른 AEV 및 SI 보고의무를 이행할 수 있도록 ENISA가 구축·운영·유지하는 온라인 단일 보고 플랫폼이다.

## 4.9 CSIRT Designated as Coordinator(CDaC)

CRA에 따라 조정자로 지정된 Computer Security Incident Response Team으로, SRP 통지를 최초 수신하고 관련 기관에 전파·조정하는 역할을 한다.

## 4.10 European Union Agency for Cybersecurity(ENISA)

유럽연합 사이버보안 기관으로, CRA SRP를 구축·운영·유지하고 제출된 통지를 관련 CDaC와 함께 제공받는다.

## 4.11 Service Level Agreement(SLA)

Provider와 Manufacturer 간에 합의한 통보·응답·처리의 목표시간, 책임 및 Escalation 기준을 정한 서비스 수준 약정이다.

## 4.12 Awareness와 기준시각

- `P-T0`: Provider(Mechatro)가 관련 사실을 인지한 시각
- `GGS Notification Time`: Provider가 Manufacturer(GGS)에 최초 전달한 시각
- `M-T0`: Manufacturer(GGS)가 AEV 또는 SI를 인지한 시각으로 Manufacturer가 확정·기록하는 법정 기한 기준시각
- `Provisional M-T0`: M-T0 확인 전 내부 통제용으로 사용하는 보수적 임시시각

접수기록과 PSIRT Issue의 P-T0는 다음과 같이 구분한다.

- 접수기록의 P-T0는 해당 신고·탐지의 관련 사실을 Provider가 인지한 시각이다. 중복 신고도 이번 신고의 인지 시각을 기록하며, 기존 Issue의 P-T0를 복사하지 않는다.
- PSIRT Issue의 P-T0는 해당 Issue의 관련 사실을 Provider가 최초로 인지한 시각이다. 최초 등록 시 원인이 된 접수기록을 기준으로 기록하고, 이후 중복 신고의 인지 시각이나 Issue 생성 시각으로 덮어쓰지 않는다.
- 추가 신고에 새로운 보안정보가 포함되면 그 정보를 인지한 시각과 내용을 별도 이력으로 기록한다. 기존 Issue의 P-T0와 새 정보의 인지 시각을 모두 보존한다.
- 기존 P-T0가 잘못 기록되었거나 더 이른 실제 인지 사실이 증거로 확인되면 근거에 따라 정정하되, 정정 전·후 값, 사유, 증적, 정정자와 정정 시각을 남긴다.

중복 신고의 접수 또는 새 Issue 등록만으로 동일한 보고 대상의 기존 M-T0 또는 보고 기한을 다시 시작하지 않는다. 새 Issue의 P-T0는 해당 Issue의 관련 사실을 최초로 인지한 시각으로 기록하며, Issue 생성 시각으로 대체하지 않는다. 관련 Issue가 있으면 해당 Issue의 P-T0와 보고 이력을 보존하고 새 Issue에서 참조한다. 추가 정보가 AEV/SI 가능성을 새로 드러낸 경우에는 기존 Issue P-T0와 구분하여 그 정보의 인지·GGS 전달 시각을 기록하고 Manufacturer의 M-T0 확인 및 Fast Track 기한 관리를 수행한다.

Provider는 M-T0를 법적으로 확정하지 않는다. 다만 Manufacturer의 확인 지연으로 기한이 인위적으로 늦춰지지 않도록, M-T0 확인 전에는 GGS Notification Time 또는 그보다 이른 합리적 증거 시각을 Provisional M-T0로 사용해 더 이른 내부 마감시간을 관리한다. 시각은 KST(Asia/Seoul)를 기본으로 하며 초 단위 ISO 8601 확장 형식(`YYYY-MM-DDTHH:mm:ss+09:00`)을 사용한다. UTC 변환은 외부 제출·시스템 연계 등 필요한 경우에만 수행하며 상시 병기하지 않는다. 상세 기록·변환 기준은 [증적 관리 지침](evidence-management_ko.md) §4.2를 따른다.

# 5. 역할과 책임

## 5.1 Manufacturer(GGS)

- CRA상 제조자 및 법정 보고 주체
- 제품 영향, Severity/Priority, 위험수용, 사용자 통지 및 CRA 보고 여부의 최종 결정
- SRP 계정·AR·CDaC 관리 및 법정기한 내 제출
- 제품 리콜, 서비스 중단 및 중대한 대외 발표의 최종 승인
- Provider 대행이 필요한 경우 명시적 서면 위임 및 사건별 승인 제공

## 5.2 Provider(Mechatro) CEO

- Provider의 중대한 사업·계약·비용·자원 투입 결정 승인
- Mechatro 명의의 중대한 대외 발표 승인
- 필요한 외부 전문 법률 자문 결정

## 5.3 PSIRT Leader / Incident Manager

- Provider 내부 사건 총괄, 우선순위 및 Working Group 소집
- Issue Owner 지정·대행 활성화, 산출물 품질 및 종결 승인
- 검증자의 `CONDITIONAL PASS` 결과와 조건의 적정성 검토 및 조건부 통과 승인
- Manufacturer 긴급 Escalation 및 법정기한 지원상태 관리
- 이해충돌, 개인정보, 공개범위, 계약·위임 쟁점 Escalation

## 5.4 PSIRT Engineer

- Primary: 양춘석, 정상 운영 시 상시 Issue Owner
- Alternate: 서강열, Primary 부재 시 Leader가 공식 활성화한 기간에만 Acting Issue Owner
- 접수, 기술 분석, 기록, SBOM 추적 및 보고자료 초안 작성
- 대행 전환 시 사유·효력시각·인계·복귀 기록 유지

활성 Issue Owner는 한 시점에 한 명만 둔다.

## 5.5 R&D, QA, CS

- R&D: 근본 원인 분석 지원, 수정·완화 구현, 빌드·배포 정보 제공
- QA: 수정 검증, 보안·기능 회귀 시험, 업데이트·복구 시험
- CS: GGS 연락, 통지, 문의 및 수신확인 이력 관리

## 5.6 공식 연락점

Provider 공식 제품 보안 연락처는 `security@mechatro.co.kr`이다. 메일함은 PSIRT Core가 소유·운영하고 PSIRT Leader, Primary/Alternate Engineer 및 지정 CS 담당자에게 전달한다.

# 6. 공통 운영 통제

1. `1 PSIRT Issue = 1 PSIRT ID = 1 GitHub Issue = 1 Evidence Folder` 원칙을 적용한다.
2. PSIRT Issue의 식별자는 `PSIRT-YYYY-NNNN` 형식의 PSIRT ID를 사용한다. 접수부터 대응·종결까지 같은 ID를 유지한다. 새 Issue의 PSIRT ID는 기존 기록과 중복되지 않게 부여하고 GitHub Issue 번호와 구분한다. 제목의 ID와 사이드바 PSIRT ID를 일치시킨다.
3. 사실, 분석적 추정 및 미확인 사항을 구분한다.
4. 수정·완화 구현과 검증 책임을 분리한다.
5. `Not Affected`, `Mitigated`, `Not Reportable` 결론에는 근거를 첨부한다.
6. 어느 단계에서든 AEV/SI 가능성이 확인되거나 합리적으로 의심되면 Leader와 Manufacturer에 즉시 통보하고 8장의 CRA Fast Track을 개시·유지한다. 법정·계약 기한 사건을 우선 처리하며 단계 완료를 기다리지 않는다.
7. 민감 원본은 제한된 Evidence Repository에 저장한다.
8. Provider는 Manufacturer의 서면 위임과 사건별 승인 없이 Manufacturer 명의로 제출·공개하지 않는다.
9. Provider는 Manufacturer 통보, 법정 보고 준비 또는 긴급 완화를 지연시키지 않는다.
10. 보안 업데이트·Advisory·SBOM과 제품/버전/구성요소 간 추적성을 유지한다.
11. 단계별 산출물과 증적 참조를 PSIRT Issue에 연결한다. 시각과 민감 원본의 관리는 4.12와 13장을 따른다.
12. 미확인 사항과 미완료 조치는 담당자·기한·재검토 시점을 본문 `Next Action`·`Next Action Due Time`에 기록한다. 기한 미확정은 사유와 기한 확인 조치를 남기며 임의로 정하지 않는다. 대응·보고 기한에 영향을 주는 지연은 PSIRT Leader에게 Escalation한다.
13. Issue 변경은 지정된 권한과 승인 범위에 따라 수행하며, 기존 평가·결정·정정·통보 이력과 변경 근거를 보존한다.
14. 자동화 결과는 담당자가 근거·정확성·미확인 사항을 검토한다. 자료 수집·평가·승인·실제 반영·통보·종결의 상태와 증적을 구분하며, 자동화나 승인 대기로 긴급 통보를 지연하지 않는다.

# 7. PSIRT 7단계 운영 절차

1~7단계의 진행·결과·결정·승인·증적 참조는 하나의 PSIRT Issue에서 관리한다. `Response Records / Decisions`에 단계별 기록을 누적하고, 남은 조치는 `Next Action`·`Next Action Due Time`, 종결·이관 결과는 `Closure / Transfer Outcome`에 기록한다. 단계별 별도 양식 작성은 필수 조건이 아니다. 상세 기술자료·시험 원본·통지문·CRA 제출 자료는 필요할 때 별도로 작성·보관하고 해당 Issue에 연결한다. GGS 결정·실제 승인·통보·제출의 증적 요건은 그대로 적용한다.

## 7.1 1단계 — 접수/분류 (Intake & Triage)

### 목적

신고·탐지된 이슈를 접수하고 PSIRT Issue 등록 여부, 긴급도와 초기 처리방향을 정한다.

### 수행사항

- PSIRT Issue로 신고·탐지를 접수하고 신규 대응·중복·비대상을 분류한다(4.2).
- 신규 대응은 같은 Issue에서 계속 관리하며 ID·Evidence Folder·활성 Issue Owner와 기본정보를 확인한다.
- 중복은 대표 Issue와 연결하고 새 정보를 검토한다. 비대상은 근거와 이관·종결 결과를 기록한다.
- 초기 Severity/Priority·정보등급·CRA 후보 여부를 평가하고, AEV/SI가 확인되거나 합리적으로 의심되면 Leader·GGS에 즉시 통보한다.

### 산출물

기록 기준: [1단계 기록 지침](../01-intake-triage/intake-deliverables-guide_ko.md).

- PSIRT Issue의 신고 요약·별도 사고 정황·분류/위험 근거·증적 위치에 초기 평가와 신규·중복·비대상 처리 근거를 기록한다.
- 초기 CRA 후보·AEV/SI 평가와 실제 통보 상태는 `Urgent Escalation Record`에, 분류 결과·확인 이력은 `Response Records / Decisions`에 누적한다.
- 남은 확인·담당자·기한은 `Next Action`·`Next Action Due Time`에서 관리한다. 후보의 제출 초안 지원은 필요 시 [CRA Fast Track 서식](../../templates/README_ko.md#cra-fast-track)을 사용한다.

### 종료 기준

분류 결과와 처리 근거가 기록되고, 등록 건의 기본정보 또는 중복·비대상의 처리 결과가 갖춰져야 한다. CRA 후보는 즉시 통보되어야 한다.

## 7.2 2단계 — 분석 (Analysis)

### 목적

취약점과 제품 보안영향을 분석해 3단계 판단에 필요한 근거를 마련한다.

### 수행사항

- 재현이 필요한 경우 승인된 격리 환경에서 수행하고 결과·조건·기술증적을 기록한다. 비영향 판단에 일률적인 재현시험·링크 맵을 필수로 요구하지 않는다.
- 정확한 제품·릴리스의 최종 설정, 소스와 공식 패치·백포트, 빌드·배포물 연결, 실행 설정·입력 경로를 해당 CVE의 영향 조건에 필요한 범위에서 대조한다. defconfig를 최종 설정으로 간주하지 않고 다른 릴리스의 과거 결론을 복사하지 않는다. 기존 증적부터 확인하며 부족·실패·충돌과 추가 확인 목적을 기록한다.
- SBOM·빌드·노출 조건으로 영향 제품·버전·Variant와 동일 구성요소 사용 제품을 확인한다.
- 원인·공격 조건·보안영향·실제 악용 증거를 분석하고 Severity/Priority를 제안한다.
- 주요 불확실성·임시 완화·근본 수정방안을 기록하고 부족한 분석을 보완한다.

재현 실패만으로 `Not Affected`를 판단하거나 CVSS·KEV만으로 CRA 보고 여부를 결정하지 않는다. 잠정 판단이 가능하면 미확인 사항과 추가 조사계획을 명시해 3단계로 이동할 수 있다.

### 산출물

기록 기준: [2단계 기록 지침](../02-analysis/analysis-deliverables-guide_ko.md).

- 제품 영향·원인·공격 조건·악용 정보·위험평가와 기술 권고를 신고 요약·분류/위험 근거에 반영하고, 분석 범위·결과·증적 참조를 `Response Records / Decisions`의 2단계 기록에 누적한다.
- 추가 조사·담당자·기한은 `Next Action`·`Next Action Due Time`에서 관리한다.
- 상세 분석이나 재현 증적이 필요한 경우 [분석보고서](../../templates/02-analysis/analysis-report_ko.md)·[재현·기술증적 기록](../../templates/02-analysis/reproduction-evidence-record_ko.md)을 참고하거나 동등한 기존 자료를 연결한다.

### 종료 기준

영향범위·보안영향·위험평가·주요 불확실성과 대응안이 기록되어 3단계 판단이 가능해야 한다.

## 7.3 3단계 — 판단 (Assessment & Decision)

### 목적

제품 영향, Severity/Priority, CRA 후보 여부와 대응방향을 공식 결정한다.

### 수행사항

- Provider는 분석 근거에 따라 제품 영향·위험도·CRA 의견을 제안한다.
- Manufacturer는 제품·법적 판단과 대응방향을 결정한다.
- 결정 또는 검토 중 상태와 후속조치 담당자·기한을 기록하고 결정된 후속조치로 진행한다.

### 판단표

| 판단영역               | 선택값                                                     |
| ---------------------- | ---------------------------------------------------------- |
| 유효성                 | Valid / Invalid / Duplicate / Informational / Out of Scope |
| 제품 영향              | Affected / Not Affected / Mitigated / Under Investigation  |
| 실제 악용              | Confirmed / Suspected / No Evidence / Unknown              |
| AEV                    | Yes / No / Unknown                                         |
| Severe Incident        | Yes / No / Unknown                                         |
| Provider CRA 의견      | Potentially Reportable / Not Reportable / Under Review     |
| Manufacturer 최종 상태 | Reportable / Not Reportable / Under Review                 |

정보가 부족해도 AEV/SI 가능성이 합리적으로 의심되면 `Under Review`로 Fast Track을 유지한다.

### 산출물

기록 기준: [3단계 기록 지침](../03-decision/decision-deliverables-guide_ko.md).

- 제품 영향·Severity/Priority·대응방향과 Provider 권고·GGS 결정·승인자·시각·근거를 `Response Records / Decisions`의 3단계 기록에 남긴다. 해당 Issue fields와 분류/위험 근거를 갱신한다.
- AEV/SI·CRA 판단·M-T0 확인은 `Urgent Escalation Record`에 반영한다. CRA 보고가 필요한 경우 기한·승인·제출은 [CRA 제출 추적 기록](../../templates/cra-fast-track/submission-tracking_ko.md)에 연결한다.

### 종료 기준

Manufacturer 결정 또는 `Under Review` 상태와 대응방향·담당자·기한이 기록되어야 한다.

## 7.4 4단계 — 수정·완화 (Remediation)

### 목적

취약점을 제거하거나 사용자 위험을 허용 가능한 수준으로 낮춘다.

### 수행사항

- 수정·완화책을 구현하고 Patch/Backport 필요성을 검토한다.
- 대상 제품·버전·설치경로가 명확한 업데이트 또는 적용 조건이 명확한 완화책을 준비한다.
- 서명·무결성·안전한 배포·anti-rollback·실패 시 복구 요구를 반영한다.
- 공급자 조치와 SBOM을 갱신하고 변경·빌드·Release 이력을 연결한다.

근본 수정을 우선 검토한다. 대규모 비용·자원, 서비스 중단 또는 중대한 계약 영향은 실행 약정 전 CEO 승인을 받되, 긴급 완화와 분석은 먼저 수행할 수 있다.

### 산출물

기록 기준: [4단계 기록 지침](../04-remediation/remediation-deliverables-guide_ko.md).

- 수정·완화 내용과 Commit·PR·빌드·Release·패키지 해시·SBOM·설치/복구 자료를 `Response Records / Decisions`의 4단계 기록에 연결한다.
- 실제 패치·업데이트 파일과 적용 자료는 제품 저장소·제한된 증적 저장소에서 관리한다. 별도 실행·확인·원복 절차가 필요한 완화책은 [완화 절차 서식](../../templates/04-remediation/mitigation-procedure_ko.md)을 참고한다.

### 종료 기준

Issue와 연결되고 검증 가능한 업데이트 또는 완화책이 준비되어야 한다.

## 7.5 5단계 — 검증 (Verification)

### 목적

수정이 원래 취약점을 해결하고 새로운 보안·기능 문제를 만들지 않았음을 독립적으로 입증한다.

### 수행사항

- 수정·완화의 효과와 보안·기능 회귀 여부를 독립적으로 검증한다.
- 대상 제품·버전·Variant의 업데이트 서명·무결성·설치·복구 경로를 시험한다.
- 필요한 보안시험을 수행하고 결과·증적·잔여 위험을 기록한다.

### 승인기준

- 원래 취약점이 재현되지 않거나 승인된 완화가 효과적임
- 새로운 Critical/High 보안 문제가 없음
- 필수 기능에 회귀 문제가 없음
- 업데이트·복구 경로가 검증됨
- 증적과 잔여 위험이 기록됨

검증자는 결과를 `PASS`, `CONDITIONAL PASS`, `FAIL` 중 하나로 기록한다. `CONDITIONAL PASS`에는 미해결 조건, 잔여 위험, 후속조치별 Owner와 Due Date를 명시한다. PSIRT Leader는 검증 증적과 조건의 적정성을 검토해 조건부 통과를 승인한다. 제품의 잔여 위험 수용은 Manufacturer(GGS)가 최종 결정한다. 승인자, 결정시각, 근거와 조건을 PSIRT Issue에 연결한다.

`FAIL`이거나 조건부 통과 또는 잔여 위험 수용이 승인되지 않으면 4단계로 되돌아가 대응책을 보완한다.

### 산출물

기록 기준: [5단계 기록 지침](../05-verification/verification-deliverables-guide_ko.md).

- 검증 범위·총괄 결과(`PASS / CONDITIONAL PASS / FAIL`)·잔여 위험·조건과 검토/승인·배포 결정의 실제 증적을 `Response Records / Decisions`의 5단계 기록에 남긴다.
- 상세 시험 환경·절차·예상/실제 결과·원본 로그가 필요한 경우 [시험 증적 서식](../../templates/05-verification/test-evidence-record_ko.md) 또는 기존 시험 자료를 연결한다. 시험 통과·Leader 조건부 승인·GGS 위험수용·릴리스 승인을 구분한다.

### 종료 기준

위 승인기준에 따른 `PASS` 또는 필요한 승인을 갖춘 `CONDITIONAL PASS`가 기록되어야 한다. 미통과 시 4단계로 돌아간다.

## 7.6 6단계 — 통지 (Notification)

### 목적

Manufacturer, 규제기관, 사용자, 신고자 및 공급망 관계자에게 승인된 정보를 적시에 전달한다.

### 수행사항

- Manufacturer의 SRP 제출과 후속 보고를 지원한다.
- 영향·완화·업데이트 방법을 담은 사용자 통지자료를 준비한다.
- 신고자·공급자와 상태 및 공개시점을 조정하고 필요한 공개 지연 결정을 기록한다.
- 승인된 통지를 전달하고 발송·수신확인 이력을 보존한다.

Manufacturer 명의의 대행은 서면 위임과 사건별 승인 범위에서 수행한다.

### Security Advisory 최소항목

Advisory ID, CVE/EUVD, 게시일, 영향 제품·버전, Severity, 설명, 영향, 조건, 완화, 업데이트 방법, Fixed Version, Credit, 연락처.

### 산출물

기록 기준: [6단계 기록 지침](../06-notification/notification-deliverables-guide_ko.md).

- 실제 발송·게시·전달·수신확인·문의·공개 조정 이력과 승인·위임·원본 증적은 `Response Records / Decisions`의 6단계 기록에 연결한다. 긴급 최초 통보는 `Urgent Escalation Record`와 연결한다.
- 별도 통지문이 필요한 경우 [제조자 통지 초안](../../templates/06-notification/manufacturer-notification_ko.md)·[사용자 보안 통지 초안](../../templates/06-notification/customer-advisory_ko.md)을 참고한다.
- CRA 제출 초안과 기한·승인·실제 제출본·SRP 참조·receipt는 [CRA Fast Track 서식 및 제출 추적](../../templates/README_ko.md#cra-fast-track)에서 관리하며 Issue에 연결한다.

### 종료 기준

요구된 통지가 전달되고 수신확인 증적이 보존되거나, 미완료 통지의 담당자·기한이 추적되어야 한다.

## 7.7 7단계 — 종결 (Closure)

### 목적

대응 완료를 확인하고 사건을 감사 가능한 형태로 종료한다.

### 수행사항

- 분석·수정·검증·배포·통지와 Manufacturer의 제품·보고 조치 완료를 확인한다.
- SBOM·위험평가·증적 색인·SHA-256 Manifest를 갱신한다.
- 잔여 위험·위험수용 주체·증적 위치·보존기준을 기록한다.
- PSIRT Leader의 종결 승인을 받는다.

종결된 Issue는 다시 열지 않는다. 이후 별도 대응이 필요한 보안 문제는 4.2의 기준에 따라 7.1의 새 Issue 등록 절차로 처리한다. 단순 중복 신고는 접수기록과 검토 결과를 기존 Issue에 연결하고 종결 상태를 유지한다.

### 산출물

기록 기준: [7단계 기록 지침](../07-closure/closure-deliverables-guide_ko.md).

- 최종 분류·필수 조치 완료 근거·잔여 위험·GGS 확인·Leader 승인과 실제 종결 시각을 `Closure / Transfer Outcome`에 기록하고 7단계 이력을 `Response Records / Decisions`에 남긴다.
- 실제 증적 색인·SHA-256 manifest·검증·보존 자료는 [증적 목록·무결성 서식](../../templates/07-closure/evidence-manifest-record_ko.md) 또는 동등한 기존 자료로 연결한다.
- 장기·여러 Issue의 개선을 별도로 추적해야 할 때만 [개선조치 서식](../../templates/07-closure/capa-lessons-learned_ko.md) 또는 개선 Issue를 연결한다. 필수 대응·보고를 개선조치로 옮겨 종결 조건을 우회하지 않는다.

### 종료 기준

필수 조치와 기록이 완료되고 PSIRT Leader가 종결을 승인해야 한다. 미완료 필수 조치가 있으면 종결하지 않는다.

# 8. CRA Article 14 Fast Track

## 8.1 개시조건

다음 중 하나가 확인되거나 합리적으로 의심되면 일반 7단계와 병행한다.

- 제품에 포함된 Actively Exploited Vulnerability
- 제품 보안에 영향을 미치는 Severe Incident

AEV와 SI는 각각 `Yes / No / Unknown`과 근거를 기록한다. PoC 존재만으로 AEV를 확정하거나 KEV 미등재·조회 실패만으로 실제 악용을 부정하지 않는다. 단순 CVE 접수에서 정확한 제품·버전·구성의 비영향이 증적으로 확인되고 검토한 접수·관련 기록에 별도 사고를 의심할 구체적 정황이 없으면 해당 접수 범위의 SI를 `No`로 평가할 수 있다. 고객 운영 환경 전체의 사고 부재 증명이나 일률적인 운영 로그 수집은 요구하지 않는다. 검토 자료·범위·기준시각·한계·재평가 조건을 기록하며 미검토 자료를 확인한 것으로 쓰지 않는다. 별도 사고 정황이 있으면 CVE 영향과 독립적으로 SI를 평가하고 핵심 정보가 부족하면 `Unknown`으로 기록한다. 단순 사고 자료 부재만으로 `Unknown`을 강제하지 않는다. SI `No`는 AEV 평가나 GGS의 최종 CRA 결정을 대체하지 않는다.

어느 단계에서든 개시조건을 인지하면 Issue 생성이나 분류 완료를 기다리지 않고 PSIRT Leader와 Manufacturer(GGS)에 즉시 통보한다. 새 Issue 등록 또는 기존 Issue 연결 여부와 관계없이 Fast Track을 일반 절차와 병행한다. 심층 분석이나 수정 완료를 기다린다는 이유로 24시간 또는 72시간 통지를 지연하지 않는다.

## 8.2 법정기한과 Provider 내부 목표

| 구분                | 법정기한(Manufacturer awareness 기준)      | Provider 지원목표                                   |
| ------------------- | ------------------------------------------ | --------------------------------------------------- |
| Early Warning       | 지체 없이, 최대 24시간                     | P-T0 즉시 Escalation; Provisional/M-T0+12h까지 초안 |
| AEV/SI Notification | 지체 없이, 최대 72시간                     | Provisional/M-T0+48h까지 검토용 초안                |
| AEV Final Report    | 시정·완화조치 제공 가능 후 14일 이내      | 제공 가능시각 즉시 기록, Due Date 산출              |
| SI Final Report     | 72시간 Incident Notification 후 1개월 이내 | 제출시각 기준 Due Date 산출                         |

Provider의 초기 기술자료 목표는 P-T0+4시간 이내이다. 계약/SLA가 더 짧으면 더 짧은 기한을 적용한다.

## 8.3 필수 타임스탬프

- P-T0, GGS Notification Time, receipt 및 M-T0/Provisional M-T0
- 내부 Escalation, Provider Recommendation, Draft Ready
- Manufacturer 결정·승인, 제출자·제출시각·receipt
- 시정·완화조치 제공 가능시각
- 24h/72h/Final Due Date와 실제 제출시각
- 중간보고 요청·제출시각(해당 시)

Leader와 GGS별로 실제 통보시각·수신자·발송 증적 위치, 수신확인 시각·증적 또는 수신확인 대기 상태를 구분해 기록한다. 미통보·미수행·미확인을 구분하고 예정·자동 안내를 실제 수행으로 쓰지 않는다. 다른 접수·Issue에 기록했으면 해당 위치를 참조한다. M-T0 확인 요청과 GGS 확정 여부를 기록하며 미확정 후보는 `Unconfirmed`, Provisional M-T0·근거·내부 마감과 양춘석의 추적 조치를 남긴다. 기준시각이 미확인이면 확인 조치를 기록하며 임의로 확정하지 않는다.

## 8.4 사용자 통지

Manufacturer는 AEV 또는 SI를 인지한 후 영향받는 사용자와 필요 시 모든 사용자에게 취약점/사고와 사용자가 적용할 수 있는 완화·시정조치를 알린다. Provider는 영향범위, 안전한 조치 및 기계판독 가능한 정보 초안을 지원한다.

## 8.5 구제품과 적용일

Article 14는 2026-09-11부터 적용되며, CRA 범위 내라면 2027-12-11 이전 시장출시 제품에도 적용된다. 다만 2026-09-11 이전에 Manufacturer가 이미 인지한 active exploitation을 소급 신고하는지 여부는 최신 유럽위원회/ENISA 지침을 사건별로 확인한다.

# 9. CRA Single Reporting Platform(SRP) 운영

## 9.1 기본 원칙

- Manufacturer(GGS)가 관련 CDaC를 선택해 CRA SRP로 제출한다.
- SRP 제출은 관련 CDaC와 ENISA에 동시에 제공되는 단일 통지 흐름이다.
- Provider(Mechatro)는 현재 법정 보고 주체가 아니며, 서면 위임과 사건별 승인 범위에서만 대행한다.

# 10. 취약점 모니터링과 SBOM

지원기간 동안 다음을 지속한다.

- CVE/EUVD, Vendor/OSS Advisory 및 신뢰 가능한 악용정보 모니터링
- SBOM 기반 구성요소·버전·dependency·제품 Variant 매핑
- 공급업체 EOL/보안 업데이트 상태와 Patch 가용성 추적
- 내부 보안시험, 고객·연구자 신고 및 위협정보 모니터링
- 구성요소 취약점 발견 시 영향을 받는 모든 제품 조사와 Upstream 공유 검토

SBOM은 일반적으로 사용되는 기계판독 형식으로 최소 top-level dependency를 포함하도록 관리하고, Release와 연결해 변경 이력을 보존한다.

모니터링 결과는 제품·릴리스·구성요소와 기존 Issue의 범위를 대조하고 담당자가 실제 제품 영향과 대응 필요성을 검토한다. 같은 후보의 반복 탐지만으로 새 접수를 만들거나 후보가 사라졌다는 이유로 자동 종결하지 않는다. 새 정보·별도 신고의 처리는 4.2의 기준을 따른다.

후보 0건·KEV 미등재·자료 수집 완료를 제품 비영향이나 취약점 부재로 해석하지 않는다. 조회 범위·기준시각·실패·누락과 판단 한계를 기록하고 필요한 확인을 담당자·기한과 연결한다. 원본 스캔 심각도는 제품 Severity/Priority와 구분한다.

# 11. 보안 업데이트 및 지원기간

- 제품별 Product Security Plan에서 지원기간, 예상 사용기간과 근거를 관리한다.
- CRA 전면 적용 후 Manufacturer의 지원기간은 원칙적으로 최소 5년이며 제품 예상 사용기간이 5년 미만인 경우 그 기간에 맞출 수 있다.
- 지원기간 중 제공한 각 보안 업데이트는 발행 후 최소 10년 또는 남은 지원기간 중 더 긴 기간 동안 이용 가능하도록 Manufacturer를 지원한다.
- 업데이트는 가능한 경우 기능 업데이트와 분리하고, 지체 없이 안전하게 배포한다.
- 맞춤형 제품의 기업 사용자와 별도 합의가 있는 경우를 제외하고 CRA 조건에 따라 무료 제공 여부를 Manufacturer가 확인한다.
- 업데이트 Authenticity/Integrity, 대상 Version, 설치·복구, Advisory와 사용자 조치를 함께 제공한다.

# 12. CVD 정책

Provider는 Manufacturer의 CVD 체계와 연계해 외부 연구자와 사용자가 안전하게 신고할 수 있도록 한다.

최소 운영항목:

- 신고 연락처와 암호화 통신방법
- 권장 신고정보와 안전한 파일전달 방식
- 접수 확인 및 정기 상태갱신 목표
- Confidentiality, 공개 조정 및 Credit 정책
- Safe-harbour 적용 여부와 범위
- 중복, 비대상, 분쟁 및 조정 실패 처리
- Manufacturer, Provider, 제3자 공급자 간 공개 승인권

Provider 공식 연락처는 `security@mechatro.co.kr`이며 Manufacturer(GGS)의 대외 CVD 주소와 정책 URL은 별도 확정한다.

# 13. 증적, 접근통제 및 보존

## 13.1 구조

```text
PSIRT-YYYY-NNNN/
├── 01-intake/
├── 02-analysis/
├── 03-decision/
├── 04-remediation/
├── 05-verification/
├── 06-notification/
├── 07-closure/
└── manifest.sha256
```

PSIRT Issue의 `Response Records / Decisions`는 단계가 진행될 때 기존 기록 아래에 누적한다. 같은 단계의 추가 평가도 해당 단계 아래에 시각(KST)·작성자·결과/결정·증적 링크를 남기고 정정 전후 값·사유·정정자·시각을 보존한다. 초기 분류 평가 완료를 1단계 전체 또는 7단계 전체 완료로 기록하지 않는다.

평가 근거·변경 내용·실제 승인과 반영 결과를 관련 Issue에 연결하여 추적할 수 있게 보존한다. 수정안 작성이나 승인만으로 실제 반영·통보·종결이 완료된 것으로 기록하지 않는다.

## 13.2 Metadata

PSIRT ID, 작성자, 작성일시, Version, 승인자, 제품, Firmware/Software Version, Evidence Source 및 접근등급을 유지한다.

## 13.3 보호

Exploit/PoC, Private Key/Credential, 개인정보, 원본 로그·dump·pcap, 미공개 Patch, 규제 제출자료는 Need-to-Know와 최소권한으로 보호한다. GitHub에는 민감 원본 대신 제한 저장위치와 해시·참조정보만 둔다.

## 13.4 보존

PSIRT 기록은 내부 기본값으로 Issue Closure부터 최소 10년 보존하되, 제품 지원기간, 계약, 제품책임, 법적 보존 또는 Legal Hold가 더 길면 더 긴 기간을 적용한다. 파기 전 참조관계와 Hold를 확인하고 대상·승인자·일자·방법을 기록한다.

# 14. KPI 및 정기검토

관리 가능한 지표:

- 접수/유효 취약점 건수, 평균 Triage·분석·수정시간
- P0/P1 및 Aging Vulnerability 건수
- Provider-to-Manufacturer SLA 준수율
- 24h/72h/Final Report 지원 및 Manufacturer 제출 준수율
- 보안 업데이트 배포시간, 재발률, 검증 실패율
- SBOM 매핑률, 증적 색인 및 Manifest 완료율

KPI를 위해 Severity를 낮추거나 미완료 사건을 종결하지 않는다.

본 절차서는 최소 연 1회, CRA/ENISA 지침 변경, 중대사건, 조직·제품·개발절차 변경 또는 감사 지적 후 검토한다.

---

# 15. 연계 문서와 서식

운영 절차서에는 의사결정 기준과 단계별 최소 통제만 둔다. 세부 행동지침은 아래 문서를 따르며, 상세 기술·증적·통지·CRA 자료가 필요한 경우에만 보조 서식을 참고한다.

| 용도                        | 참조 문서 또는 서식                                                 |
| --------------------------- | ------------------------------------------------------------------- |
| 단계별 세부 활동과 RACI     | `docs/README_ko.md`, `docs/common/roles-and-raci_ko.md`             |
| 역할별 실행 방법            | `docs/common/role-based-action-guide_ko.md`                              |
| 분류와 우선순위             | `docs/common/classification-policy_ko.md`                                |
| 접수·초기 분류 실행 기준   | `docs/01-intake-triage/intake-deliverables-guide_ko.md`                               |
| CRA 판단·기한·SRP 제출    | `docs/cra-fast-track/cra-reporting_ko.md`, `templates/cra-fast-track/`          |
| 상세 자료·통지·CRA 보조 서식 | `templates/README_ko.md`                                           |
| 증적 구조·접근·보존       | `docs/common/evidence-management_ko.md`, `docs/common/retention-policy_ko.md` |

연계 문서가 본 절차와 충돌하면 본 절차를 우선하며, 법령 또는 최신 공식 지침이 변경된 경우 해당 요구사항을 우선 적용하고 본 절차를 개정한다.

---

# 부록 A — 문서 개정이력

| Version | Date       | Description                                                                                               | Author                   | Approver    |
| ------- | ---------- | --------------------------------------------------------------------------------------------------------- | ------------------------ | ----------- |
| 0.5 개정 검토 | 2026-11-27 | PSIRT Issue의 1~7단계 기록, 제품 영향·AEV/SI 평가, 자동화 검토·변경 권한·증적 보존 원칙 및 중복 양식 정리 반영 | Provider(Mechatro) PSIRT | [승인 필요] |
| 0.5     | 2026-10-01 | 자문 반영: 중복 부록을 연계 문서로 분리하고, PSIRT Case·PoC 용어와 7단계 최소 Exit Criteria를 명확화 | Provider(Mechatro) PSIRT | [승인 필요] |

# 부록 B — 출처와 검토 기준일

본 문서는 2026-10-01 현재 다음 공식 자료를 기준으로 작성했다.

1. Regulation (EU) 2024/2847, Article 13, 14, 16, 69, 71, Annex I Part II, Annex II 및 Annex VII.
2. ENISA, CRA Single Reporting Platform(SRP) 안내.
3. ENISA, CRA SRP Frequently Asked Questions(2026-09-17 갱신본 확인).

규정·지침은 변경될 수 있으므로 사건별 제출 직전에 최신본을 다시 확인한다.

운영 기준은 2026-11-20~2026-11-27(KST)의 접수·평가·기록 관리 변경을 검토하여 반영했다. 이번 문서 검토는 개별 사건의 실제 통보·승인·제출 수행 확인이나 법령 최신성 재검증을 의미하지 않는다. 공식 자료의 검토 기준일은 위와 같으며, 시행일·승인은 확정하지 않았다.
