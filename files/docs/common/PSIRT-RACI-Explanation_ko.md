# PSIRT RACI 설명 자료

1~7단계의 평가·결정·승인·진행·소통·종결 기록은 같은 PSIRT Issue에서 관리합니다. 아래의 보고·평가·승인 기록은 별도 양식의 필수 작성을 뜻하지 않으며 `Response Records / Decisions`와 해당 본문 필드에 남깁니다. 상세 기술·시험·증적·통지문·CRA 제출 자료가 필요할 때만 별도 자료를 연결합니다. 실제 승인·통보·제출 증적 요건은 유지합니다.

> 용도: PSIRT 참여자 온보딩, 역할 합의, 사건 착수 회의 및 내부 교육
> 주 기준: [PSIRT 운영 절차서 v0.5](PSIRT-Operating-Procedure-v0.5_ko.md) — 기준일 2026-10-01, 상태 **승인 검토본**, 시행일 미확정
>
> 적용 조직: Manufacturer(GGS)와 Provider(Mechatro)의 공동 제품보안 대응

이 설명 자료는 운영 절차서 v0.5의 역할·단계별 통제를 교육용으로 해설합니다. 한국어 정책·RACI·분류·CRA 보고·증적·보존 문서를 함께 참조하되, 연계 문서와 충돌하면 운영 절차서를 우선합니다. 법령 또는 최신 공식 지침이 변경된 경우 해당 요구사항을 우선 적용하고 관련 문서를 개정합니다.

## 1. 한 장 요약

PSIRT RACI의 목적은 단순히 업무를 나누는 것이 아니라, 사건의 각 단계에서 **누가 수행하고(R), 누가 최종 책임·승인하며(A), 누구와 협의하고(C), 누구에게 알릴지(I)**를 사전에 고정하는 것입니다.

이 운영 모델의 핵심은 다음 세 책임 영역을 구분하는 데 있습니다.

| 책임 영역 | 최종 Accountable | 핵심 결정 |
|---|---|---|
| 제조자 법적·제품 결정 | Manufacturer(GGS) | 제품 영향, Severity/Priority, 위험수용, 사용자 통지, CRA 보고 |
| Provider의 PSIRT 서비스 수행 | PSIRT Leader | 우선순위·소집, 기술적 예비 판단, GGS Escalation, 산출물 품질과 종결 |
| Provider의 중대한 사업 결정 | Provider(Mechatro) CEO | 중대한 계약·비용·자원 투입, Mechatro 명의의 중대한 대외 발표 |

따라서 한 단계에 여러 `A`가 보이더라도 같은 결정을 중복 승인하는 구조가 아닙니다. 각 `A`는 서로 다른 의사결정 영역에 적용됩니다.

**핵심 메시지**

- Mechatro는 기술 분석, 수정·완화, 검증 지원, 통지·보고자료와 증적을 제공합니다.
- GGS는 CRA상 제조자이자 제품·법적 판단의 최종 결정자입니다.
- Mechatro CEO는 GGS의 제품·법적 결정을 대신하지 않습니다.
- 긴급 완화, 기술 조사, GGS 통보와 법정 보고 준비는 Mechatro 내부 승인 대기로 지연하지 않습니다.
- 등록된 사건은 `1 PSIRT Issue = 1 PSIRT ID = 1 GitHub Issue = 1 Evidence Folder`로 추적합니다. 접수부터 대응·종결까지 같은 Issue와 ID를 사용하며 중복 접수는 대표 Issue와 연결합니다. 기존 Intake·Case 기록의 식별자와 연결은 유지합니다.

---

## 2. RACI 읽는 법

| 기호 | 의미 | 실무 질문 |
|---|---|---|
| **R — Responsible** | 실제 수행 책임 | 누가 이 일을 직접 완료하는가? |
| **A — Accountable** | 최종 책임·승인 | 누가 결과와 결정에 최종 책임을 지는가? |
| **C — Consulted** | 사전 협의 | 결정 또는 수행 전에 누구의 의견이 필요한가? |
| **I — Informed** | 통보 | 진행 또는 결과를 누구에게 알려야 하는가? |

### 적용 규칙

1. 동일한 의사결정 영역의 `A`는 한 명 또는 한 역할로 명확히 합니다.
2. `R`은 실제 작업자이며, `A`와 반드시 같을 필요는 없습니다.
3. `C`는 결정 전에 양방향으로 의견을 주고받고, `I`는 필요한 정보를 전달받습니다.
4. `Engineer`는 이름이 아니라 **현재 활성화된 Issue Owner**를 의미합니다.
5. `I/A†` 또는 `A†`의 CEO 책임은 중대한 Provider 사업 결정이 있을 때만 활성화됩니다.

---

## 3. 조직과 역할

![PSIRT 조직도](psirt-organization-chart.png)

| 역할 | 핵심 책임 | 현재 담당 또는 접점 |
|---|---|---|
| Manufacturer(GGS) Owner / Approver | 제품 영향·위험수용·사용자 통지·CRA 보고의 최종 결정과 승인 | GGS 지정 담당자 및 대체 승인자 |
| Provider(Mechatro) CEO | 중대한 Provider 사업·계약·비용·자원 투입과 Mechatro 명의의 중대한 외부 발표 승인 | CEO 직책자 |
| PSIRT Leader / Incident Manager | 우선순위·소집, Issue Owner 지정·대행 활성화, 기술적 예비 판단, 조건부 검증 통과 승인, GGS Escalation·기한 지원, 산출물·종결 총괄 | 김동율 |
| PSIRT Engineer (Primary) | 상시 Issue Owner, 접수부터 종결까지 기술 분석과 기록 주도 | 양춘석 |
| PSIRT Engineer (Alternate) | Primary 부재 중에만 Acting Issue Owner 역할 수행 | 서강열 |
| R&D | 기술 분석 지원, 수정·완화 구현 | 사건별 지정 |
| QA | 수정 결과와 Regression 독립 검증 | 사건별 지정 |
| CS | GGS 연락, 통지, 문의 이력 관리; 승인된 최종 사용자 통지 지원 | 곽동우 |
| Single Point of Contact | 공식 제품보안 접수 | `security@mechatro.co.kr` |

### 반드시 기억할 경계

- 공식 보안 메일함은 **PSIRT Core가 소유·운영**합니다. CS는 지정 수신자이자 연락 지원 역할이며, 기술 판단이나 Issue Owner 지정을 결정하지 않습니다.
- Primary와 Alternate는 동시에 Issue Owner가 될 수 없습니다. Alternate 활성화와 Primary 복귀 시 사유·시각·인계 참조를 Issue에 기록합니다.
- PSIRT Leader Deputy는 상시 직책이 아닙니다. Leader 부재 시 사전 지정과 기록된 위임이 있을 때만 한시적으로 권한을 대행합니다.
- 외부 법률 자문은 자문 역할이며 RACI상의 수행·승인 권한이나 GGS를 대신하는 최종 결정권이 없습니다.

---

## 4. PSIRT 7단계 RACI

| 단계 | Manufacturer(GGS) | Provider CEO | PSIRT Leader | Engineer | R&D | QA | CS |
|---|---|---|---|---|---|---|---|
| 1. 접수/분류 | I/C | I | A | R | I | I | C |
| 2. 분석 | C | I | A | R | R/C | C | I |
| 3. 판단 | A | I/A† | R | R | C | C | I |
| 4. 수정·완화 | A/C | I/A† | A | C | R | C | I |
| 5. 검증 | A/C | I | A | C | C | R | I |
| 6. 통지 | A/R | I/A† | R | C | C | C | R |
| 7. 종결 | A/C | I | A | R | C | C | C |

`†` CEO의 `A`는 중대한 Provider 사업·계약·비용·자원 투입 또는 Mechatro 명의의 중대한 대외 발표가 필요한 경우에만 적용합니다. 그 외에는 `I`입니다.

### 검증·종결에서 구분해야 할 결정

| 업무 또는 결정 | 수행·판정 | 승인 또는 최종 책임 | 기록 |
|---|---|---|---|
| 독립 검증 결과 판정 | QA 또는 지정 독립 검증자 | Leader: 검증 독립성·범위·결과 품질 책임 | `PASS / CONDITIONAL PASS / FAIL`, 시험 증적 |
| 조건부 검증 통과 승인 | QA: 미해결 조건·잔여 위험·후속조치 제시 | PSIRT Leader | 조건 적정성, 승인자·시각·근거, Owner·Due Date |
| 제품 잔여 위험 수용 | Leader/Engineer: 기술 의견 제공 | Manufacturer(GGS) | 위험수용 결정자·시각·근거·조건 |
| 제조자 제품·통지·보고 조치 완료 확인 | GGS, Provider 자료 지원 | Manufacturer(GGS) | 제조자 확인 및 관련 결정·증적 |
| Provider 서비스 종결 승인 | Engineer: 필수 조치·증적 정리 | PSIRT Leader | Issue의 종결 결과, 필수 조치 완료 확인, 종결 승인 |

Leader의 조건부 통과 승인은 GGS의 제품 잔여 위험 수용을 대신하지 않습니다. 조건부 통과가 있더라도 미완료 필수 조치가 있으면 종결할 수 없습니다.

### 단계 흐름

```text
접수/분류 → 분석 → 판단 → 수정·완화 → 검증 → 통지 → 종결
                         ↑          │
                         └── FAIL 또는 필요한 조건부 통과·위험수용 승인 미확보

CRA 후보 또는 긴급 통지 필요 발견
        └── 어느 단계에서든 즉시 GGS Escalation 및 보고자료 병행 준비
```

---

## 5. 단계별 책임 해설

### 5.1 1단계 — 접수/분류

**목표:** 신고·탐지를 접수하고 신규·중복·비대상을 분류하여 Issue 등록 여부, 긴급도와 초기 처리방향을 정합니다.

- **R — Engineer:** PSIRT ID(`PSIRT-YYYY-NNNN`)와 접수별 P-T0·원본 위치·분류 근거 기록; 신규 Issue의 ID(`PSIRT-YYYY-NNNN`)·Issue·Evidence Folder 등록, 초기 Severity/Priority·정보등급·CRA 후보 평가; 중복 연결 및 새 정보 검토, 비대상 이관·종결 결과 기록
- **A — PSIRT Leader:** 사건 수용, Issue Owner와 우선순위, 긴급 소집·Escalation의 적정성 책임
- **C — CS:** GGS/신고자 연락 정보와 수신 이력 제공
- **I/C — GGS:** 일반 사건은 통보받고, 제품·계약·보고 가능성 판단에 필요한 경우 즉시 협의
- **완료 기준:** 분류 결과와 처리 근거가 기록되고, 등록 건의 기본정보·단일 활성 Issue Owner 또는 중복·비대상의 처리 결과가 갖춰짐. CRA 후보는 즉시 통보됨

제품 보안영향을 신뢰할 수 있는 정보로 확인하거나 합리적으로 의심하면 Issue로 등록합니다. 실제 피해 확정까지 기다리지 않으며, 정보가 부족하지만 보안영향을 합리적으로 배제할 수 없으면 `Under Investigation`으로 등록합니다. 보안 영향이 없는 사용문의·기능/하드웨어 장애·근거 없는 스팸은 비대상 근거를 접수기록에 남깁니다.

중복 신고도 별도 접수기록을 남기고 기존 Issue와 PSIRT ID·Issue 링크·증적 위치를 상호 연결합니다. 원본은 기존 Issue의 Evidence Folder에서 추적 가능하게 보존하며, 중복 접수도 고유한 PSIRT ID를 사용하며 별도 대응용 ID를 추가로 발급하지 않습니다.

**주요 증적:** 접수기록, PSIRT Issue, Issue의 초기 분류 기록, Issue의 초기 CRA 후보 평가, 원본 신고 위치, 접수별/Issue P-T0, GGS 통보·수신확인, M-T0 또는 Provisional M-T0 근거

### 5.2 2단계 — 분석

**목표:** 실제 제품 영향, 공격 조건과 Root Cause를 기술적으로 확인합니다.

- **R — Engineer:** SBOM·구성·빌드·기능 활성 여부 확인, 승인된 격리 환경에서 재현, 공격 경로·보안영향·실제 악용 증거와 영향 제품·버전·Variant 및 동일 구성요소 사용 제품 분석
- **R/C — R&D:** 코드·설계 관점 분석을 수행하거나 Engineer 분석을 지원
- **A — PSIRT Leader:** 분석 범위와 품질, 기술적 예비 결론의 충분성 책임
- **C — GGS/QA:** 제품 사용환경·최종 사용자 영향 또는 검증 가능성에 관한 의견 제공
- **완료 기준:** 영향범위·보안영향·위험평가·주요 불확실성과 대응안이 기록되어 3단계 판단이 가능함. 잠정 판단이 가능하면 미확인 사항과 추가 조사계획을 명시하여 진행할 수 있음

재현 실패만으로 `Not Affected`를 판단하거나 CVSS·KEV만으로 CRA 보고 여부를 결정하지 않습니다.

**주요 증적:** Issue의 분석 결과(필요 시 상세 분석보고서), 재현·기술증적, Issue의 갱신 위험평가, SBOM 조회, 설정·코드·공격 경로 분석, 추가 조사계획·CRA 지원 이력

### 5.3 3단계 — 판단

**목표:** 제품 영향 상태, Severity/Priority, CRA 후보 여부와 대응방향을 공식 결정하거나, 검토 중 상태와 후속조치를 명확히 기록합니다.

- **R — Leader/Engineer:** 기술 의견, Issue의 판단 이력, 수정·완화 Action과 CRA 후보 의견 준비
- **A — GGS:** 제품 영향, 최종 Severity/Priority, 위험수용, 사용자 통지 및 CRA 보고 여부 결정
- **A† — CEO:** 중대한 Mechatro 사업·계약·비용·자원 투입 결정이 있을 때만 승인
- **C — R&D/QA:** 수정 가능성, 일정, 검증 기준과 잔여 위험 협의
- **완료 기준:** GGS 결정 또는 `Under Review` 상태와 대응방향·담당자·기한이 기록되고, 결정된 조치에 필요한 권한별 승인 기록이 연결됨

**제품 영향 상태:** `Under Investigation`, `Affected`, `Not Affected`, `Mitigated`
**우선순위:** P0(즉시 소집) → P1(긴급 대응) → P2(계획 주기) → P3(정기 유지보수)

**Provider CRA 의견:** `Potentially Reportable / Not Reportable / Under Review`

**GGS 최종 보고 상태:** `Reportable / Not Reportable / Under Review`

유효성, 실제 악용(`Confirmed / Suspected / No Evidence / Unknown`), AEV 및 Severe Incident(`Yes / No / Unknown`)도 구분해 기록합니다. 정보가 부족하더라도 AEV/SI 가능성이 합리적으로 의심되면 `Under Review`로 Fast Track과 보고 초안 준비를 유지합니다. 미확인 사항과 미완료 조치에는 담당자·기한·재검토 시점을 지정하고, 대응·보고 기한에 영향을 주는 지연은 Leader에게 Escalation합니다.

`Not Affected`, `Mitigated`, `Not Reportable` 의견에는 재현·구성·코드 경로 등 근거가 필요하며, Provider 의견과 GGS 최종 결정을 구분해 기록합니다.

**주요 증적:** Issue의 심각도·우선순위 평가, Issue의 판단 이력, Issue의 CRA 보고 결정

### 5.4 4단계 — 수정·완화

**목표:** 취약 원인을 제거하거나 위험을 허용 가능한 수준으로 낮춥니다.

- **R — R&D:** 근본 수정과 Patch/Backport를 우선 검토하고 패치·업데이트·설정 변경·기능 비활성화 또는 임시 완화를 구현; 대상 제품·버전·설치경로, 서명·무결성·안전한 배포·anti-rollback·실패 시 복구 요구 반영, 공급자 조치·SBOM 갱신
- **A — PSIRT Leader:** Provider의 수정·완화 수행과 산출물 품질 책임
- **A/C — GGS:** 제품 변경, 배포, 위험수용과 사업 영향에 대한 제조자 결정·협의
- **A† — CEO:** 대규모 비용·자원, 서비스 중단 또는 중대한 계약·사업 영향에 관한 Provider 실행 약정 전에 승인. 긴급 완화와 분석은 먼저 수행할 수 있음
- **C — Engineer/QA:** 취약점 요구사항과 검증 가능성 확인
- **완료 기준:** Issue와 연결되고 검증 가능한 업데이트 또는 적용 조건이 명확한 완화책이 준비됨

**주요 증적:** 수정·업데이트 기록과 실제 패키지·버전·저장 위치, 문서화된 완화책(실행·효과 확인·제약·원복·잔여 위험), Change Reference(Commit/PR/빌드/Release/공급자 조치/SBOM 연결)

### 5.5 5단계 — 검증

**목표:** 수정 효과와 기능 회귀 여부를 독립적으로 확인합니다.

- **R — QA:** 재현 시험 재수행, 전후 비교, 보안·기능 Regression, 대상 제품·버전·Variant의 업데이트 서명·무결성·설치·복구 경로 검증; 결과를 `PASS / CONDITIONAL PASS / FAIL`로 기록
- **A — PSIRT Leader:** 검증 독립성·범위·결과 품질 책임, 조건부 통과의 증적과 조건 적정성 검토·승인
- **A/C — GGS:** 제품 출시·배포 관련 제조자 결정·협의, 제품 잔여 위험 수용의 최종 결정
- **C — Engineer/R&D:** 재현 조건, 수정 의도와 기술 자료 제공
- **완료 기준:** 승인기준에 따른 `PASS` 또는 필요한 승인을 갖춘 `CONDITIONAL PASS`가 기록됨
- **반려 시:** `FAIL`이거나 조건부 통과 또는 잔여 위험 수용이 승인되지 않으면 4단계로 돌아가 대응책을 보완함

승인기준은 원래 취약점이 재현되지 않거나 승인된 완화가 효과적일 것, 새로운 Critical/High 보안 문제가 없을 것, 필수 기능 회귀가 없을 것, 업데이트·복구 경로가 검증될 것, 증적과 잔여 위험이 기록될 것입니다.

`CONDITIONAL PASS`에는 미해결 조건, 잔여 위험 및 후속조치별 Owner·Due Date를 명시합니다. Leader의 조건부 통과 승인과 GGS의 제품 잔여 위험 수용을 구분하고 승인자·결정시각·근거·조건을 PSIRT Issue에 연결합니다.

**주요 증적:** Issue의 검증 결과, Test Evidence·원본 로그 참조, Regression Result, 수정 전후 비교, Issue의 릴리스 승인 이력

### 5.6 6단계 — 통지

**목표:** 승인된 정보를 필요한 이해관계자와 규제 보고 채널에 제때 전달합니다.

- **A/R — GGS:** 사용자 통지와 CRA 보고 여부·내용·시점의 최종 결정 및 원칙적 제출 주체
- **R — PSIRT Leader:** Advisory/보고자료의 Provider 산출물과 Escalation 총괄, GGS의 SRP 제출·후속 보고 지원 및 신고자·공급자와 상태·공개시점 조정 총괄
- **R — CS:** GGS·사용자·신고자·공급자 연락, 승인된 통지 실행 지원, 대상·발송/게시·수신확인·문의·공개 조정 이력 관리
- **C — Engineer/R&D/QA:** 기술 내용, 수정·완화, 검증 결과의 정확성 확인
- **A† — CEO:** Mechatro 명의의 중대한 대외 발표 또는 중대한 Provider 사업 결정이 있을 때만 승인
- **완료 기준:** 요구된 통지가 전달되고 수신확인 증적이 보존되거나, 미완료 통지의 담당자·기한이 추적됨. 6단계 진행 중 추적 가능한 미완료 통지가 있어도 종결 전에는 필수 조치를 완료해야 함

GGS 명의의 제출·공개 대행은 **명시적 서면 위임과 사건별 GGS 승인 범위**에서만 수행합니다. 승인 대상 버전·범위, 실제 제출본·제출자·권한 근거·승인자·제출 시각·SRP 참조번호·receipt를 보존하거나 GGS 보관 위치를 연결합니다. 수신확인 대기는 완료로 처리하지 않고 담당자·기한을 추적합니다. 공개 지연 결정도 근거와 함께 기록합니다.

Security Advisory에는 Advisory ID, CVE/EUVD, 게시일, 영향 제품·버전, Severity, 설명·영향·조건, 완화, 업데이트 방법, Fixed Version, Credit, 연락처를 포함합니다.

**주요 증적:** Manufacturer Notification, CRA 통지 증적, 사용자 통지자료, Issue의 소통 이력(발송·게시·수신확인·공개 조정 이력), CRA 제출 추적 기록

### 5.7 7단계 — 종결

**목표:** 필요한 조치와 증적을 완료하고 감사 가능한 상태로 사건을 닫습니다.

- **R — Engineer:** 분석·수정·검증·배포·통지 및 GGS 제품·보고 조치 완료 확인, Issue의 종결 결과·RCA·잔여 위험·위험수용 주체·증적 위치·보존기준 정리, SBOM·위험평가·증적 색인·SHA-256 Manifest 갱신
- **A — PSIRT Leader:** Provider 서비스 종결과 산출물 완전성 승인
- **A/C — GGS:** 제품·통지·보고 Action 완료 확인 및 관련 제조자 결정
- **C — R&D/QA/CS:** 수정, 검증, 통지 미결사항 확인
- **완료 기준:** 필수 조치와 기록이 완료되고 PSIRT Leader가 종결을 승인한 뒤 Issue을 Closed로 전환함. 미완료 필수 조치가 있으면 종결하지 않음

**종결된 Issue는 다시 열지 않습니다.** 추가 신고에 새로운 영향버전·실제 악용·보안영향 확대·잘못된 판단·수정 실패가 있으면 별도 대응 필요성을 검토합니다. 진행 중인 동일 Issue에서 처리할 수 있는 정보는 해당 Issue의 분석·판단·대응에 반영하고, 그 외 별도 대응이 필요한 문제는 운영 절차서 §4.2·§7.1에 따라 새 Issue로 등록합니다. 관련 Issue가 있으면 등록 사유·PSIRT ID·Issue 링크·증적 참조를 서로 기록합니다. 대응이 필요하지 않은 단순 중복은 접수기록과 검토 결과만 기존 Issue에 연결하고 종결 상태를 유지합니다.

**주요 증적:** Issue의 종결 결과, Evidence Manifest(실제 SHA-256 manifest·증적 색인 연결), CAPA 또는 Lessons Learned Action. 개선조치는 원인·교훈·시정/예방 조치·담당자·기한·효과 확인과 후속 추적을 기록합니다.

---

## 6. CRA 긴급 대응과 RACI

어느 단계에서든 제품에 포함된 Actively Exploited Vulnerability(AEV) 또는 제품 보안에 영향을 미치는 Severe Incident(SI)가 확인되거나 합리적으로 의심되면 PSIRT Leader와 GGS 지정 연락처에 즉시 Escalation하고 CRA Fast Track을 일반 7단계와 병행합니다. Issue 생성·분류·최종 판단·심층 분석·수정 완료를 기다리지 않습니다.

### 기준 시각과 기록 책임

| 시각 | 의미 | 기록 책임의 중심 |
|---|---|---|
| `P-T0` | Provider가 관련 사실을 인지한 시각 | Engineer 기록, Leader 관리 |
| `GGS Notification Time` | Provider가 GGS에 최초 전달한 시각 | Engineer/CS: 수신자·전달·수신확인 증적 기록 |
| `M-T0` | GGS가 AEV 또는 SI를 인지한 시각으로 GGS가 확정·기록하는 법정 기한 기준 | GGS 확정·기록, Provider 근거 연결 |
| `Provisional M-T0` | M-T0 확인 전 보수적인 내부 마감 관리용 임시시각 | Engineer 기록, Leader 내부 마감 관리 |

`M-T0`는 GGS의 확인 응답 시각과 구분하며 Provider가 법적으로 확정하지 않습니다. 확인 전에는 GGS Notification Time 또는 그보다 이른 합리적 증거 시각을 Provisional M-T0로 사용하고 선정 근거·확인 요청·담당자·기한을 기록합니다. 24h/72h 내부 마감도 관리하되 확정 법정기한으로 표기하지 않습니다. 확정·정정 시 변경 전후 값·사유·근거·변경자·시각과 기한 영향을 보존합니다.

- 접수별 P-T0는 이번 신고·탐지를 인지한 시각이며 중복 신고에도 기존 Issue P-T0를 복사하지 않습니다.
- Issue P-T0는 해당 Issue의 관련 사실을 최초로 인지한 시각입니다. Issue 생성 시각이나 이후 중복 접수 시각으로 덮어쓰지 않으며, 추가 보안정보의 인지·GGS 전달 시각은 별도 이력으로 기록합니다.
- 새 Issue도 실제 최초 인지 시각을 기록합니다. 중복 접수나 새 Issue 등록만으로 동일 보고 대상의 기존 M-T0 또는 보고 기한을 다시 시작하지 않습니다. 관련 Issue의 P-T0·보고 이력은 보존하고 상호 참조합니다.
- 시각은 KST를 기본으로 초 단위 ISO 8601 확장 형식(`YYYY-MM-DDTHH:mm:ss+09:00`)으로 기록합니다. UTC 변환은 필요한 경우에만 수행합니다. 예: `2026-10-13T10:00:00+09:00`.

### 운영 절차서 v0.5의 지원 목표와 보고 기한

| 구분 | 기준시각·기한 | RACI 관점 |
|---|---|---|
| 즉시 Escalation | P-T0 / AEV·SI 후보 인지 즉시 | Engineer R, Leader A, CS 연락 지원 |
| 초기 기술자료 | P-T0 + 4시간 이내 | Engineer R, Leader 품질·기한 관리 |
| Early Warning 초안 | Provisional/M-T0 + 12시간 이내 | Engineer 초안 작성, Leader 총괄, GGS 검토·승인 |
| Early Warning 제출 | GGS 확정 M-T0부터 지체 없이, 최대 24시간 이내 | GGS A/R, Provider 승인·제출 상태 확인 및 지원 |
| AEV/SI Notification 초안 | Provisional/M-T0 + 48시간 이내 | Engineer 초안 작성, Leader 총괄, GGS 검토·승인 |
| AEV/SI Notification 제출 | GGS 확정 M-T0부터 지체 없이, 최대 72시간 이내 | GGS A/R, Provider 승인·제출 상태 확인 및 지원 |
| AEV Final Report | 시정·완화조치 제공 가능 후 14일 이내 | GGS A/R, Engineer 제공 가능시각·근거·Due Date 기록, Leader 지원상태 관리 |
| SI Final Report | 실제 72시간 Incident Notification 제출 후 달력상 1개월 이내 | GGS A/R, Engineer 제출시각·근거·Due Date 기록, Leader 지원상태 관리 |

초안 목표의 `Provisional/M-T0`는 확인 전 임시시각과 GGS 확정 시각을 구분해 적용한다는 의미입니다. 내부 지원 목표와 법정기한을 구분하고 최대시간까지 기다리지 않습니다. SI 최종보고의 1개월은 30일로 대체하지 않습니다. AEV와 SI가 모두 해당하면 유형별 기준시각·기한·승인·제출·receipt를 각각 추적합니다.

계약/SLA가 더 짧은 지원·통보기한을 정하면 그 기한과 근거를 기록하여 우선 적용합니다. GGS의 응답이 없더라도 반복 Escalation과 전달 증적을 남기고, 미완료·승인 지연·수신확인 대기는 담당자·기한·재검토 시점을 관리합니다. Provider가 승인 없이 보고 여부를 확정하거나 제출하지 않습니다.

**필수 추적 기록:** 내부 Escalation·Provider 권고·초안 준비 완료, GGS 결정·승인, 실제 제출자·권한·제출시각·receipt, 시정·완화조치 제공 가능시각, 24h/72h/Final Due Date·실제 제출시각, 중간보고 요청·기한·제출시각(해당 시). [CRA 제출 추적 기록](../../templates/cra-fast-track/submission-tracking_ko.md)을 접수기록 또는 PSIRT Issue에 연결하고, 증적은 생성 시점부터 보존합니다.

GGS는 관련 CDaC를 선택해 SRP로 제출하며 통지는 CDaC와 ENISA에 동시에 제공됩니다. Provider는 위임·승인 범위에서 제출을 지원합니다. 사용자 통지는 GGS가 결정하며, Provider는 영향범위·안전한 완화/시정조치·기계판독 가능한 정보 초안을 지원합니다.

> 운영 절차서 v0.5는 Article 14 제조자 보고 의무의 적용일을 2026-09-11로 명시합니다. 사건별 제출 직전에는 최신 법령·공식 지침, 관련 CDaC, SRP 및 필요한 전문 법률 판단을 다시 확인합니다.

---

## 7. 사건 착수 시 사용하는 실무 체크리스트

### 접수 직후

- [ ] PSIRT ID(`PSIRT-YYYY-NNNN`)와 신규·중복·비대상 분류 결과·근거를 기록했다.
- [ ] 신규 Issue는 `PSIRT-YYYY-NNNN` PSIRT ID·Issue 링크·Evidence Folder를 등록하고 활성 Issue Owner를 한 명 지정했다.
- [ ] 중복은 접수기록과 기존 Issue를 상호 연결하고 새 보안정보를 검토했으며, 비대상은 이관·종결 결과를 기록했다.
- [ ] 접수별 P-T0와 Issue 최초 P-T0를 구분하여 시각을 KST 기본 초 단위 ISO 8601 확장 형식(`YYYY-MM-DDTHH:mm:ss+09:00`)으로 기록했다.
- [ ] 중복 접수·새 Issue 등록으로 기존 Issue P-T0를 덮어쓰거나 동일 보고 대상의 M-T0·보고 기한을 재시작하지 않았다.
- [ ] 원본 신고는 제한된 Evidence Repository에 저장하고 Issue에는 위치만 연결했다.
- [ ] GGS 지정 연락처와 대체 승인자 경로를 확인했다.
- [ ] CRA 후보 또는 P0/P1 가능성을 확인하고 필요 시 즉시 Escalation했으며 Issue 생성·분류 완료를 기다리지 않았다.
- [ ] CRA 후보는 GGS 전달·수신확인과 M-T0 근거를 기록하고, 확인 전 Provisional M-T0에 따른 내부 마감을 관리했다.

### 판단 시

- [ ] 사실, 추정, 미확인 사항을 구분했다.
- [ ] 제품·버전·구성요소·빌드/배포·기능 활성 여부를 확인했다.
- [ ] Severity와 Priority를 CVSS만으로 결정하지 않았다.
- [ ] Provider 기술 의견과 GGS 최종 결정을 분리해 기록했다.
- [ ] `Not Affected`, `Mitigated`, `Not Reportable`에 근거가 있다.
- [ ] GGS 결정 또는 `Under Review`와 대응방향·담당자·기한을 기록하고, AEV/SI 의심 시 Fast Track을 유지했다.
- [ ] 미확인 사항·미완료 조치의 담당자·기한·재검토 시점을 지정하고 기한에 영향을 주는 지연을 Escalation했다.
- [ ] CEO 조건부 승인이 필요한 Provider 사업 결정인지 확인했다.

### 수정·검증 시

- [ ] R&D의 변경은 Commit/PR/빌드/Release·공급자 조치·SBOM에 연결되어 있다.
- [ ] 대상 제품·버전·Variant의 업데이트 서명·무결성·설치·복구와 적용 조건·원복·잔여 위험을 기록했다.
- [ ] 수정 수행자와 검증자가 분리되어 있다.
- [ ] QA 또는 독립 검증자가 승인기준에 따라 `PASS / CONDITIONAL PASS / FAIL`을 기록했다.
- [ ] 조건부 통과는 미해결 조건·잔여 위험·Owner·Due Date, Leader 승인과 GGS 제품 잔여 위험 수용을 구분해 기록했다.
- [ ] `FAIL` 또는 필요한 조건부 통과·위험수용 승인 미확보 시 4단계로 되돌렸다.

### 통지·종결 시

- [ ] GGS의 사용자 통지/CRA 결정과 결정자·시각을 기록했다.
- [ ] GGS 명의의 제출·공개 대행이면 서면 위임·사건별 승인 범위와 대상 버전을 확인했다. 제출은 실제 제출본·제출자·권한·시각·SRP 참조·receipt 또는 GGS 보관 위치를 연결했다.
- [ ] AEV/SI별 24h·72h·최종보고 기한과 제출 상태, 조치 제공 가능시각·중간보고 요청(해당 시)을 추적했다.
- [ ] 승인된 Advisory의 최소항목, 신고자·공급자 공개시점 조정과 공개 지연 결정을 확인하고 발송·게시·수신확인 증적을 연결했다.
- [ ] 미완료 Action의 담당자·기한과 잔여 위험·위험수용 주체가 명확하며, 미완료 필수 조치가 있으면 종결하지 않았다.
- [ ] 분석·수정·검증·배포·통지 및 GGS 제품·보고 조치 완료를 확인하고 Leader의 종결 승인을 기록했다.
- [ ] SBOM·위험평가를 갱신하고 CAPA/Lessons Learned의 담당자·기한·효과 확인·후속 추적을 기록했다.
- [ ] 종결 후 별도 대응이 필요한 문제는 새 Issue로 등록하여 관련 Issue와 상호 연결하고, 단순 중복은 접수기록만 연결했다.
- [ ] 증적 색인와 SHA-256 Manifest를 확인했다.
- [ ] 보존 기준은 사건 종결일로부터 최소 10년을 기본값으로 검토했다.
- [ ] 법적·계약상 더 긴 기간 또는 Legal Hold 여부를 확인했다.

---

## 8. 자주 생기는 오해

| 오해 | 올바른 해석 |
|---|---|
| PSIRT Leader가 기술 책임자이므로 제품 영향도 최종 결정한다. | Leader는 Provider 기술 의견과 서비스 수행을 책임지며, 제품·법적 최종 결정은 GGS가 한다. |
| CEO 승인을 받아야 GGS에 사건을 알릴 수 있다. | 긴급 완화, 기술 조사, GGS 통보와 법정 보고 준비는 CEO 승인 전에 진행할 수 있다. |
| CS가 보안 메일을 받으므로 사건의 기술 Owner다. | 메일함은 PSIRT Core가 소유·운영하며, CS는 연락과 문의 이력을 관리한다. |
| Primary와 Alternate가 함께 맡으면 더 안전하다. | 한 시점의 활성 Issue Owner는 한 명이다. Alternate는 공식 활성화 기간에만 대행한다. |
| R&D가 패치를 만들었으므로 자체 확인으로 검증을 끝낼 수 있다. | 수정과 검증을 분리하고 QA 또는 독립 검증자가 결과를 기록해야 한다. |
| Provider가 보고 초안을 만들었으므로 바로 제출할 수 있다. | GGS가 보고 여부·내용·시점을 결정한다. Provider 대행 제출에는 서면 위임과 승인이 필요하다. |
| CVSS 점수가 곧 최종 Severity다. | 실제 노출, 악용 가능성, 영향 범위와 최종 사용자 영향을 함께 고려한다. |
| QA가 조건부 통과를 기록하면 배포·종결까지 자동 승인된다. | Leader의 조건부 통과 승인과 GGS의 제품 잔여 위험 수용을 구분하며, 미완료 필수 조치가 있으면 종결하지 않는다. |
| GGS가 M-T0를 확인할 때까지 기한 관리를 기다린다. | 확인 전에도 Provisional M-T0로 보수적인 내부 마감을 관리한다. |
| 중복 신고나 새 Issue 등록으로 보고 기한이 다시 시작된다. | 동일 보고 대상의 기존 M-T0·기한은 유지하고 관련 Issue와 보고 이력을 연결한다. |
| 종결 뒤 새 악용 사실이 나오면 기존 Issue를 다시 연다. | 종결된 Issue는 다시 열지 않는다. 별도 대응이 필요하면 새 Issue를 등록하고 상호 연결한다. |
| 공개 PoC가 있으므로 곧바로 AEV다. | 공개 PoC·재현 성공만으로 실제 악용·AEV가 되지 않는다. 실제 악용 증거와 SI 가능성을 별도로 평가한다. |
| 이메일에 기록이 있으므로 별도 증적이 필요 없다. | 이메일·메신저만을 최종 기록으로 사용하지 않고 Issue과 Evidence Repository에 연결해야 한다. |

---

## 9. 예시: 공개 PoC가 있는 원격 취약점 신고

1. `security@mechatro.co.kr`로 신고가 들어오면 Engineer가 PSIRT ID와 접수별 P-T0를 기록하고 신규·중복·비대상을 분류합니다. 신규 대응 대상은 PSIRT ID·Issue 링크·Evidence Folder를 등록하고, 중복은 기존 Issue와 연결해 새 정보를 검토합니다.
2. Leader는 활성 Issue Owner, 초기 Priority와 긴급 Escalation을 확인하고 CS는 GGS 통지·수신확인 이력을 관리합니다. AEV/SI 가능성을 먼저 인지했다면 등록·분류 완료 전에 즉시 통보합니다.
3. Engineer와 R&D는 승인된 격리 환경에서 영향 제품·버전·Variant, 코드 포함·활성 여부, 공격 경로·재현 결과·실제 악용 증거를 분석합니다. **공개 PoC 또는 재현 성공만으로 실제 악용이나 AEV가 되는 것은 아닙니다.**
4. AEV/SI가 확인되거나 합리적으로 의심되면 Fast Track을 병행합니다. Engineer는 GGS 전달·수신확인과 M-T0 근거를 기록하고 확인 전에는 Provisional M-T0로 내부 마감을 관리합니다.
5. Leader와 Engineer가 기술 권고를 작성하고 GGS가 제품 영향·위험수용·사용자 통지·CRA 보고 여부를 결정합니다. `Under Review`에서도 의심 근거가 있으면 Fast Track과 초안 준비를 유지하고 담당자·기한을 추적합니다.
6. R&D가 수정·완화를 구현하고 SBOM·빌드·Release를 연결합니다. QA는 독립 검증 결과를 세 가지 상태로 기록하며, 조건부 통과에는 Leader 승인과 GGS 제품 잔여 위험 수용을 구분해 연결합니다. 필요한 승인이 없거나 `FAIL`이면 4단계로 돌아갑니다.
7. GGS 승인 범위에 따라 통지·보고를 수행하고 CS는 발송·수신확인 및 신고자·공급자와 공개시점 조정을 기록합니다. Provider는 위임 범위 내에서 제출을 지원하고, 보고 대상이면 24h·72h·최종보고 기한과 receipt까지 추적합니다.
8. Engineer는 필수 조치와 GGS 제품·보고 조치 완료, 증적·위험평가·SBOM·개선조치를 정리하고 Leader의 종결 승인을 받습니다. 종결 후 별도 대응이 필요한 새 정보는 새 Issue로 등록하여 관련 Issue와 상호 연결합니다.

이 사례에서 가장 중요한 통제는 **빠른 기술 대응과 최종 결정권을 분리하면서도, 승인 대기 때문에 긴급 통보가 늦어지지 않게 하는 것**입니다.

---

## 10. 발표용 마무리 문구

> GGS는 제품과 법적 결정을 내리고, Mechatro PSIRT는 근거 있는 기술 대응과 추적 가능한 산출물을 책임집니다. R&D가 고치고 QA가 독립 검증하며, CS는 승인된 정보를 정확히 연결합니다. 모든 결정과 전달은 하나의 PSIRT ID와 Evidence 체계로 남깁니다.

---

## 11. 근거 문서

- `docs/common/roles-and-raci_ko.md` — 역할, 담당자, 7단계 RACI와 운영 원칙
- `docs/common/psirt-policy_ko.md` — 책임 경계, 적용 범위, 승인·예외 원칙
- [PSIRT 운영 절차서 v0.5](PSIRT-Operating-Procedure-v0.5_ko.md) — 주 기준; §4.2·§4.12 Issue·시각, §5 역할, §6 공통 통제, §7 단계별 활동·산출물·종료 기준, §8·§9 CRA 지원, §15 문서 우선순위
- `docs/common/classification-policy_ko.md` — 제품 영향 상태, Severity/Priority 기준
- `docs/cra-fast-track/cra-reporting_ko.md` — P-T0/M-T0/Provisional M-T0, 보고 지원 목표·최종보고 기한·제출 추적과 증적
- `docs/common/evidence-management_ko.md` — 단계별 증적, 접근통제와 무결성
- `docs/common/retention-policy_ko.md` — 최소 10년 기본 보존 및 파기 조건
- [EU Cyber Resilience Act, Regulation (EU) 2024/2847 Article 14](https://eur-lex.europa.eu/eli/reg/2024/2847/oj/eng) — 제조자의 보고 의무와 기한
