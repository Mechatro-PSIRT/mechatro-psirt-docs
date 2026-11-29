# PSIRT 역할별 단계별 행동 지침

1~7단계의 평가·결정·승인·진행·소통·종결 기록은 같은 PSIRT Issue에서 관리합니다. 아래의 보고·평가·승인 기록은 별도 양식의 필수 작성을 뜻하지 않으며 `Response Records / Decisions`와 해당 본문 필드에 남깁니다. 상세 기술·시험·증적·통지문·CRA 제출 자료가 필요할 때만 별도 자료를 연결합니다. 실제 승인·통보·제출 증적 요건은 유지합니다.

## 1. 목적

이 문서는 PSIRT 7단계 운영 절차에서 각 역할이 단계별로 수행해야 할 행동을 정의합니다. 상위 기준은 [PSIRT 운영 절차서 v0.5](PSIRT-Operating-Procedure-v0.5_ko.md)이며, 책임 구분은 [역할 및 RACI](roles-and-raci_ko.md), 심각도 판단은 [분류 정책](classification-policy_ko.md), 증적 관리는 [증적 관리 지침](evidence-management_ko.md), CRA 보고 지원은 [CRA 보고 지침](../cra-fast-track/cra-reporting_ko.md)을 따릅니다. 충돌 시 운영 절차서를 우선합니다.

## 2. 공통 원칙

- 신고·탐지는 PSIRT Issue로 기록하고 `PSIRT-YYYY-NNNN` PSIRT ID를 부여합니다. `1 PSIRT Issue = 1 PSIRT ID = 1 GitHub Issue = 1 Evidence Folder`로 추적하며 접수부터 대응·종결까지 같은 Issue와 ID를 사용합니다. 중복 접수는 대표 Issue와 상호 연결하고 기존 Intake·Case 기록의 식별자와 연결은 유지합니다.
- 한 시점의 활성 Issue Owner는 한 명만 유지합니다. 정상 운영 중에는 PSIRT Engineer (Primary), Primary 부재 시에는 PSIRT Leader가 Alternate를 Acting Issue Owner로 명시적으로 활성화합니다.
- Provider(Mechatro)는 기술 분석, 수정·완화, 검증 지원, 보고자료 초안 및 증적을 제공합니다.
- Manufacturer(GGS)는 제품 영향, Severity/Priority, 위험수용, 사용자 통지, CRA 보고 여부 및 보고 제출의 최종 결정권과 책임을 가집니다.
- Provider(Mechatro) CEO 승인은 Mechatro의 중대한 사업·계약·비용·자원 투입 또는 Mechatro 명의의 중대한 대외 발표가 필요한 경우에만 적용합니다.
- 사실, 추정, 미확인 사항을 구분해 기록하고, 민감 원본 증적은 제한된 Evidence Repository에 저장합니다. 증적 또는 관리 기록에 PSIRT ID·작성자·작성일시·버전·승인자·제품과 소프트웨어 버전·출처·접근등급을 유지합니다.
- 시각은 KST를 기본으로 하며 초 단위 ISO 8601 확장 형식(`YYYY-MM-DDTHH:mm:ss+09:00`)으로 기록합니다. UTC 변환은 필요한 경우에만 수행합니다. 접수별 P-T0와 Issue 최초 P-T0를 구분하고, Issue P-T0를 Issue 생성시각이나 이후 중복 접수시각으로 덮어쓰지 않습니다. 정정 시 변경 전후 값·사유·증적·정정자·시각을 보존합니다.
- M-T0는 GGS가 확정합니다. 미확정 시 GGS 통보시각 또는 더 이른 합리적 증거 시각을 Provisional M-T0로 사용해 보수적인 내부 마감을 관리하고 근거·확인 담당자·기한을 기록합니다. 중복 접수나 새 Issue 등록만으로 동일 보고 대상의 기존 M-T0 또는 보고 기한을 다시 시작하지 않습니다.
- 어느 단계에서든 AEV/SI가 확인되거나 합리적으로 의심되면 Leader와 GGS에 즉시 통보하고 CRA Fast Track을 개시·유지합니다. Issue 생성·분류·분석·수정 완료를 기다리지 않으며, `Under Review`에서도 기한 관리를 계속합니다.
- [CRA 제출 추적 기록](../../templates/cra-fast-track/submission-tracking_ko.md)을 사용하여 기한·승인·제출·receipt를 수동으로 관리합니다. AEV/SI가 모두 해당하면 각 유형의 기준시각·보고 상태·기한·증적을 독립적으로 추적합니다.
- 미확인 사항·미완료 조치는 담당자·기한·재검토 시점을 남깁니다. 단계 진행과 종결의 완료 조건을 구분하며, 미완료 필수 조치·기록이 있으면 종결하지 않습니다.
- 종결 Issue는 다시 열지 않습니다. 이후 별도 대응이 필요한 보안 문제는 새 Issue로 등록해 관련 Issue·증적을 상호 연결하고, 대응이 필요하지 않은 단순 중복은 접수·검토 결과를 기존 Issue에 연결하여 종결 상태를 유지합니다.

## 3. PSIRT Engineer (Primary) 행동 지침

### 1단계: 접수/분류

- 공식 보안 메일함, 내부 접수 Issue, 내부 제보, Manufacturer(GGS) 또는 외부 신고를 확인합니다. GitHub Issue는 내부 추적에 사용하며 외부 공개 신고 채널로 사용하지 않습니다.
- 신고·탐지별 PSIRT ID를 부여하여 [PSIRT Issue의 Report Summary / Urgent Security Impact](../../.github/ISSUE_TEMPLATE/psirt-issue.yml)을 작성하고 신규·중복·비대상 처리 근거를 남깁니다.
- 접수 시 PSIRT ID·PSIRT Issue·Evidence Folder를 마련하고 활성 Issue Owner를 기록하며 신규 대응도 같은 Issue에서 계속 관리합니다. 중복은 기존 Issue와 PSIRT ID·Issue·추가 증적을 상호 연결하고 새 보안정보를 검토하며, 비대상은 이관·종결 결과를 기록합니다.
- 접수별·Issue 최초 P-T0, 접수 출처, 제품·버전·구성요소, 최초 증적 위치·접근등급을 기록합니다. GGS 통보시각·수신확인과 확정 M-T0 또는 Provisional M-T0의 근거를 연결합니다.
- 초기 Severity/Priority와 중복/비대상 여부를 분류합니다.
- [PSIRT Issue의 Urgent Escalation Record](../../.github/ISSUE_TEMPLATE/psirt-issue.yml)를 작성하고 후보이면 Leader와 GGS 지정 연락처에 즉시 통보합니다. CS와 협력하여 실제 전달·수신확인을 추적하며, 연락 지원 담당자에게 전달한 것만으로 GGS 통보 완료로 처리하지 않습니다.

### 2단계: 분석

- SBOM, 구성요소 버전, 취약 코드 포함 여부, 빌드/설정/기능 활성 여부를 확인합니다.
- 승인된 격리 환경에서 최소 범위로 PoC·재현 시험을 수행하고 재현 조건·로그·스크린샷·시험 환경을 Evidence Folder에 저장합니다. PoC 존재만으로 실제 악용이나 AEV를 확정하지 않습니다.
- 공격 경로, 전제조건, 영향 범위, KEV/PoC/악용 정황을 분석합니다.
- `Affected`, `Not Affected`, `Mitigated`, `Under Investigation` 판단에 필요한 근거를 정리합니다.
- 재현 실패만으로 `Not Affected`를 판단하거나 CVSS·KEV만으로 CRA 보고 여부를 결정하지 않습니다. 동일 구성요소 사용 제품·Variant, 갱신 위험평가, 주요 불확실성·임시 완화·근본 수정방안과 추가 조사계획을 정리합니다.
- R&D 또는 QA 지원이 필요한 항목을 PSIRT Leader에게 요청합니다.

### 3단계: 판단

- 분석 결과를 바탕으로 Provider(Mechatro) 기술 의견과 권고안을 작성합니다.
- Severity/Priority, 수정·완화 필요성, CRA 후보 여부, 잔여 위험을 Issue의 판단 이력에 기록합니다.
- GGS 결정 또는 `Under Review` 상태를 Mechatro 의견과 구분하고, 결정자·결정시각·근거·대응방향·담당자·기한을 PSIRT Issue에 남깁니다. `Not Affected`, `Mitigated`, `Not Reportable` 의견의 근거를 연결합니다.
- Provider(Mechatro) CEO 승인이 필요한 사업 영향이 있는지 PSIRT Leader에게 알립니다.
- 결정 결과에 따라 수정·완화 Action, 담당자, 목표 기한을 Issue에 반영합니다.

### 4단계: 수정·완화

- R&D가 수행하는 패치, 설정 변경, 기능 비활성화, 업데이트 패키지 준비 현황을 추적합니다.
- 제품 저장소의 commit, PR, release candidate, 임시 완화책 참조를 PSIRT Issue에 연결합니다.
- 임시 완화책이 사용자 통지 또는 Manufacturer(GGS) 승인을 필요로 하는지 PSIRT Leader와 확인합니다.
- 변경 사항의 보안 목적, 영향 범위, 알려진 제한사항을 기록합니다.
- 대상 제품·버전·패키지·저장 위치, 적용·설치·복구 경로를 연결하고 서명·무결성·롤백 방지 요구, 공급자 조치·SBOM·변경·빌드·릴리스 이력이 준비되었는지 확인합니다.

### 5단계: 검증

- QA 또는 지정 검증자에게 재현 절차, 기대 결과, 수정 전/후 비교 기준을 전달합니다.
- 검증 결과와 테스트 로그가 Evidence Folder에 저장되었는지 확인합니다.
- QA 결과를 `PASS / CONDITIONAL PASS / FAIL`로 기록하고, 조건부 통과의 미해결 조건·잔여 위험·후속 담당자·기한을 PSIRT Issue에 연결합니다.
- Leader의 조건부 통과 승인과 GGS의 제품 잔여 위험 수용을 구분하여 승인자·시각·근거·조건을 추적합니다. FAIL이거나 필요한 승인이 없으면 4단계로 돌아가 보완합니다.
- PASS 또는 필요한 승인을 갖춘 CONDITIONAL PASS인 경우 검증된 대상·릴리스 승인·배포 인계를 연결합니다. 검증 통과만으로 제품 배포 승인까지 완료된 것으로 처리하지 않습니다.

### 6단계: 통지

- Manufacturer(GGS) 검토용 Advisory, Release Note, CRA 보고자료 초안 작성에 필요한 기술 내용을 제공합니다.
- 신고자 회신에 필요한 범위의 기술 답변 초안을 준비합니다.
- 통지 대상·시각, GGS 승인자·승인 대상 버전·범위, 실제 제출자·권한·제출본·receipt 또는 GGS 보관 위치를 PSIRT Issue에 기록합니다. 대행 시 서면 위임과 사건별 승인을 연결합니다.
- 수동 제출 추적 기록을 갱신하고 초안 목표·내부 마감·법정기한을 구분합니다. 초안 준비는 6단계 전부터 병행하며 미완료 통지·수신확인·중간보고는 담당자·기한을 지정합니다.
- 승인되지 않은 exploit 세부정보, 개인정보, 비밀정보가 외부 통지에 포함되지 않도록 확인합니다.

### 7단계: 종결

- 분석·수정·검증·배포·필수 통지와 GGS의 제품·보고 조치 완료를 확인합니다. 미완료 필수 조치·보고·기록이 있으면 종결 요청하지 않습니다.
- [PSIRT Issue의 Closure / Transfer Outcome](../../.github/ISSUE_TEMPLATE/psirt-issue.yml)와 [PSIRT Issue의 Evidence Location / Information Classification](../../.github/ISSUE_TEMPLATE/psirt-issue.yml)를 작성·갱신하고 최종 SBOM·위험평가·잔여 위험·위험수용 주체·승인 근거를 연결합니다.
- 최종 보존대상의 실제 SHA-256 Manifest를 생성·갱신·검증하고 결과·위치를 [증적 목록·무결성 기록](../../templates/07-closure/evidence-manifest-record_ko.md)에 연결합니다. [보존 정책](retention-policy_ko.md)에 따른 기산점·기간·근거·Legal Hold를 기록합니다.
- Leader의 종결 승인 후 PSIRT Issue를 Closed로 전환합니다. 이후 별도 대응이 필요한 문제는 새 Issue로 등록하고, 단순 중복은 기존 Issue에 접수·검토 결과만 연결합니다.

## 4. PSIRT Engineer (Alternate) 행동 지침

### 1단계: 접수/분류

- Primary 부재 시 PSIRT Leader의 지시에 따라 Acting Issue Owner로 활성화됩니다.
- 전환 사유, 효력 발생 일시, 인계 참조, 현재 사건 상태를 Issue에 기록합니다.
- 활성화 기간에는 각 단계에서 Primary와 동일한 기록·기한·승인·증적 통제를 수행합니다. 대행 활성화로 P-T0·M-T0 또는 보고 기한을 다시 시작하지 않습니다.

### 2단계: 분석

- 기존 분석 기록과 Evidence Folder를 검토하고 누락된 근거를 보완합니다.
- Primary가 진행하던 재현, 영향 범위 확인, R&D/QA 협업을 이어받습니다.
- 새로 확인한 사실과 기존 추정이 충돌하면 PSIRT Leader에게 즉시 알립니다.

### 3단계: 판단

- Acting Issue Owner로서 Provider(Mechatro) 기술 의견과 Issue의 판단 이력 작성을 지원합니다.
- Manufacturer(GGS) 최종 결정과 Provider(Mechatro) 내부 승인 필요사항이 구분되어 기록되었는지 확인합니다.
- Primary 복귀가 예정된 경우 판단 근거와 열린 Action을 인계 가능한 형태로 정리합니다.

### 4단계: 수정·완화

- R&D 수정 진행상황, PR/commit/release 참조, 임시 완화책 적용 상태를 추적합니다.
- 긴급 완화가 진행 중이면 변경 시각, 적용 범위, 승인 상태를 빠짐없이 기록합니다.

### 5단계: 검증

- QA 검증 요청과 결과 수집을 수행합니다.
- PASS·CONDITIONAL PASS·FAIL과 조건부 통과의 Leader 승인·GGS 위험수용을 추적합니다. FAIL 또는 필요한 승인 미확보 시 재수정 항목을 기록하고 4단계 재진입을 조정합니다.

### 6단계: 통지

- CS와 협력해 Manufacturer(GGS) 전달 자료, 질의응답, 승인 이력을 추적합니다.
- 수동 제출 추적을 인계받아 유형별 기한·상태·초안·대행 위임·사건별 승인·실제 제출본·receipt 위치를 확인합니다.

### 7단계: 종결

- 종결 전 Primary 복귀 여부를 확인하고, 복귀 시 Issue Owner 재인계 일시와 인계 내용을 기록합니다.
- 계속 Acting Issue Owner인 경우 Issue의 종결 결과, 증적 색인, Issue 종료를 Primary와 동일하게 수행합니다.

## 5. PSIRT Leader / Incident Manager 행동 지침

### 1단계: 접수/분류

- 사건의 우선순위와 PSIRT 적용 여부를 승인합니다.
- Primary를 Issue Owner로 지정하고, Primary 부재 시 Alternate를 Acting Issue Owner로 활성화합니다.
- P0/P1, CRA 후보, 실제 악용, 중대한 고객 영향이 의심되면 Working Group을 즉시 소집합니다.
- CRA 후보의 GGS 실제 통보·수신확인과 M-T0 확인 요청을 관리합니다. 미확정 시 Provisional M-T0의 근거·내부 마감을 확인하며 분류·Issue 등록 승인 대기로 긴급 통보를 늦추지 않습니다.

### 2단계: 분석

- Engineer, R&D, QA의 분석 범위와 기한을 조정합니다.
- 분석이 지연되거나 정보가 불완전한 경우에도 Manufacturer(GGS)에 전달할 확인 사실과 미확인 사항을 구분하게 합니다.
- 긴급 Escalation 필요성을 지속적으로 재평가합니다.
- P-T0+4시간 초기 자료, Provisional/M-T0+12시간 초기 경고 초안·+48시간 통지 초안 및 더 짧은 계약/SLA 목표를 수동으로 관리합니다. 유형별 법정기한·중간보고·최종보고 기한과 승인 지연을 확인합니다.

### 3단계: 판단

- Provider(Mechatro)의 기술 판단과 권고안을 확정합니다.
- Manufacturer(GGS)의 최종 제품·위험·통지·CRA 결정을 받을 수 있도록 결정 항목을 정리합니다.
- CEO 승인이 필요한 Provider(Mechatro) 사업 결정이 있으면 승인 요청을 준비합니다.
- 수정·완화, 검증, 통지 담당자와 목표 기한을 확정합니다.

### 4단계: 수정·완화

- R&D 수정 계획과 긴급 완화의 우선순위를 승인합니다.
- Mechatro의 중대한 자원·사업·계약 영향은 실행 약정 전 CEO 승인 필요성을 판단하고, GGS 제품의 서비스 중단·리콜 최종 결정은 GGS에 요청합니다.
- 긴급 보안조치와 Manufacturer(GGS) 통보가 내부 승인 대기 때문에 지연되지 않도록 관리합니다.

### 5단계: 검증

- QA 또는 독립 검증자의 검증 범위가 충분한지 확인합니다.
- 검증 실패 시 재수정 방향과 일정 재조정을 승인합니다.
- PASS·CONDITIONAL PASS·FAIL 결과와 증적을 확인합니다. CONDITIONAL PASS이면 조건의 적정성을 검토하여 승인하고, 승인자·시각·근거·조건을 PSIRT Issue에 남깁니다.
- 제품 잔여 위험 수용은 GGS가 최종 결정하도록 요청하고 추적합니다. 필요한 승인 미확보 시 4단계 보완을 지시하며, 릴리스 승인 대상·조건·기존 권한별 승인을 확인합니다.

### 6단계: 통지

- Manufacturer(GGS)에 제공할 Advisory, CRA 보고자료, 신고자 회신 초안의 품질을 승인합니다.
- Mechatro 명의의 중대한 대외 발표가 있으면 CEO 승인 여부를 확인합니다.
- 유형별 통지·CRA 초안·GGS 승인·제출·receipt와 중간보고를 수동으로 추적합니다. 기한 임박·초과와 응답 지연 시 GGS에 반복 Escalation하며, Submitted 문구만으로 제출 증적 확인을 완료하지 않습니다.

### 7단계: 종결

- GGS 제품·보고 조치를 포함한 모든 필수 조치·기록 완료, 최종 SBOM·위험평가, Manifest 검증, 위험수용·증적 위치·보존기준을 확인합니다. 미완료 필수 항목이 있으면 종결을 승인하지 않습니다.
- Issue의 종결 결과와 증적 색인를 검토하고 Provider(Mechatro) 서비스 종결을 승인합니다.
- 종결 후 개선사항, 재발 방지 조치, 정책/템플릿 개정 필요성을 결정합니다.

## 6. Manufacturer(GGS) Owner / Approver 행동 지침

### 1단계: 접수/분류

- Mechatro 통지에 수신확인을 제공하고 AEV/SI 인지 시각인 M-T0를 유형별로 확정하여 확정자·시각·근거를 공유합니다. 미확정이면 확인 상태·담당자·예정기한을 공유하며 일반 신고 수신시각과 구분합니다.
- 제품 영향 가능성, 고객 영향, CRA 후보 여부에 대한 초기 검토를 시작합니다.

### 2단계: 분석

- Provider(Mechatro)의 기술 분석에 필요한 제품 사용 조건, 고객 배포 범위, 운영 환경 정보를 제공합니다.
- 추가 조사나 특정 제품/버전 확인이 필요한 경우 요청사항을 명확히 전달합니다.

### 3단계: 판단

- 제품 영향, Severity/Priority, 위험수용, 사용자 통지 필요성, CRA 보고 여부를 최종 결정합니다.
- 결정자, 결정 시각, 근거, 승인 범위를 Provider(Mechatro)가 추적할 수 있도록 제공합니다.
- 정보가 불완전하더라도 법정 기한이 있는 경우 Early Warning 또는 72시간 통지 필요성을 우선 판단합니다.

### 4단계: 수정·완화

- 수정·완화 방향, 배포 전략, 사용자 영향, 위험수용 여부를 승인합니다.
- 임시 완화책을 고객에게 안내할지 여부와 안내 범위를 결정합니다.

### 5단계: 검증

- Provider(Mechatro)의 검증 결과와 잔여 위험을 검토합니다.
- CONDITIONAL PASS의 조건과 제품 잔여 위험을 검토하여 위험수용 여부·결정자·시각·근거·조건을 기록합니다. Leader의 조건부 통과 승인을 제품 위험수용 결정으로 대체하지 않습니다.
- 제품 출시·배포·고객 적용 조건을 최종 결정하고 릴리스 승인 기록을 제공합니다.

### 6단계: 통지

- 최종 사용자 통지, CRA/CSIRT/ENISA 보고, 대외 발표 여부와 내용을 승인합니다.
- GGS가 직접 제출하거나 유효한 서면 위임과 사건별 승인 범위에서 Mechatro의 제출 대행을 승인합니다. 관련 CDaC를 선택하여 CRA SRP로 제출하는 절차를 관리합니다.
- 유형별 승인 대상 버전·범위, 실제 제출본·제출자·시각·SRP 참조·receipt와 보관 위치를 Mechatro에 공유합니다. receipt 대기는 확인 담당자·기한을 지정합니다. 이 제출 준비·승인·확인은 필요한 시점부터 7단계와 병행합니다.

### 7단계: 종결

- 제품 조치, 사용자 통지, 규제 보고, 잔여 위험 수용이 완료되었는지 확인합니다.
- Provider(Mechatro)의 Issue의 종결 결과에 필요한 최종 결정 상태와 증적 참조를 제공합니다.

## 7. Provider(Mechatro) CEO 행동 지침

### 1단계: 접수/분류

- 일반 사건은 통보만 받습니다.
- 중대한 사업 영향, 계약 리스크, 대규모 비용 또는 대외 발표 가능성이 있는 사건은 PSIRT Leader로부터 초기 보고를 받습니다.

### 2단계: 분석

- 필요한 경우 추가 자원 투입, 외부 전문 자문, 계약 검토 지원 여부를 결정합니다.
- 기술 분석 자체 또는 Manufacturer(GGS)의 제품 판단을 대신하지 않습니다.

### 3단계: 판단

- Provider(Mechatro)의 중대한 사업·계약·비용·자원 투입 결정이 필요한 경우 승인 또는 보류 결정을 내립니다.
- Mechatro의 승인 범위와 Manufacturer(GGS)의 최종 제품·CRA 결정 범위가 혼동되지 않도록 승인 내용을 명확히 남깁니다.

### 4단계: 수정·완화

- Mechatro의 중대한 사업·계약·비용·자원 투입을 수반하는 수정 계획을 실행 약정 전에 승인합니다. Mechatro의 사업상 서비스 제공 변경과 GGS 제품의 서비스 중단 결정을 구분하며, 제품 서비스 중단·리콜의 최종 승인은 GGS가 수행합니다.
- 긴급 완화와 Manufacturer(GGS) 통보가 CEO 승인 대기 때문에 지연되지 않도록 PSIRT Leader에게 필요한 권한을 부여합니다.

### 5단계: 검증

- 일반 검증 결과는 통보만 받습니다.
- 중대한 잔여 위험 또는 사업 영향이 남는 경우 PSIRT Leader의 보고를 받고 Provider(Mechatro) 차원의 조치를 결정합니다.

### 6단계: 통지

- Mechatro 명의의 중대한 대외 발표 또는 Provider(Mechatro)의 중대한 사업 결정을 수반하는 통지를 승인합니다.
- Manufacturer(GGS)의 사용자 통지 또는 CRA 보고 최종 결정을 대신하지 않습니다.

### 7단계: 종결

- 중대한 사건의 사후 보고를 받고 조직 차원의 재발 방지, 자원 보강, 외부 자문 필요성을 결정합니다.
- 일반 사건은 종결 상태를 통보받습니다.

## 8. R&D 행동 지침

### 1단계: 접수/분류

- PSIRT Leader 또는 Engineer 요청 시 제품 구조, 구성요소, 담당 모듈 정보를 제공합니다.
- 초기 분류에 필요한 기술 사실을 확인합니다.

### 2단계: 분석

- 취약 코드 포함 여부, 기능 활성 조건, 공격 가능 경로, Root Cause를 분석합니다.
- 승인된 격리 환경에서 최소 범위의 PoC·재현 시험과 로그 수집을 지원합니다. 재현 실패만으로 영향 없음을 판단하지 않고 실제 악용·노출 조건·동일 구성요소 사용 제품을 구분합니다.
- 수정 난이도, 영향 범위, 임시 완화 가능성을 Engineer에게 제공합니다.

### 3단계: 판단

- 수정 필요성, 수정 방식, 부작용 가능성, 예상 일정에 대한 기술 의견을 제공합니다.
- Severity/Priority 판단에 필요한 기술 근거를 보완합니다.

### 4단계: 수정·완화

- 코드 패치, 설정 변경, 기능 비활성화, 업데이트 패키지 또는 이미지 생성을 수행합니다.
- 변경 사항을 제품 저장소의 commit/PR/release candidate로 추적 가능하게 남깁니다.
- 임시 완화와 영구 수정의 차이, 적용 조건, 제한사항을 기록합니다.
- 대상 제품·버전·Variant, 패키지·저장 위치와 설치·복구 방법을 제공하고 서명·무결성·안전한 배포·롤백 방지·실패 시 복구 요구를 반영합니다. 공급자 조치·SBOM·빌드·릴리스 이력을 갱신합니다.

### 5단계: 검증

- QA가 검증할 수 있도록 빌드, 배포 절차, 테스트 포인트, 알려진 위험을 제공합니다.
- 검증 실패 시 원인을 분석하고 수정본을 갱신합니다.

### 6단계: 통지

- Advisory 또는 Release Note에 포함될 수정 버전, 완화 방법, 기술 제한사항을 제공합니다.
- 공개하면 안 되는 exploit 세부정보나 민감 구현정보가 통지문에 포함되지 않도록 검토를 지원합니다.

### 7단계: 종결

- Root Cause, 재발 방지 조치, 장기 개선 과제를 Issue의 종결 결과에 제공할 수 있도록 정리합니다.
- 관련 제품 backlog, hardening 과제, dependency update 계획을 연결합니다.

## 9. QA 행동 지침

### 1단계: 접수/분류

- 필요한 경우 영향 제품, 버전, 테스트 환경 준비 가능 여부를 확인합니다.
- 기존 결함, 회귀 이력, 테스트 커버리지 정보를 제공합니다.

### 2단계: 분석

- 재현 시험 환경 구성과 로그 확보를 지원합니다.
- 영향 조건과 재현 가능성을 Engineer/R&D와 함께 확인합니다.

### 3단계: 판단

- 수정 검증 가능성, 회귀 위험, 테스트 범위에 대한 의견을 제공합니다.
- 검증 일정과 필요 리소스를 PSIRT Leader에게 공유합니다.

### 4단계: 수정·완화

- Release Candidate 또는 완화책을 검증할 테스트 계획을 준비합니다.
- R&D 수정 사항의 적용 방법과 테스트 전제조건을 확인합니다.

### 5단계: 검증

- 취약점 재현 시험을 수정 전/후 기준으로 재수행합니다.
- Regression Test, 업데이트/복구 경로, 잔여 위험을 확인합니다.
- 구현자와 검증자의 책임을 분리하여 독립적으로 시험하고, 원 취약점 미재현 또는 승인된 완화 효과, 새로운 Critical/High 문제 없음, 필수 기능 회귀 없음 및 업데이트 경로를 확인합니다.
- 대상 제품·버전·Variant의 업데이트 서명·무결성·설치·복구 경로를 시험하고 검증 대상과 릴리스 승인 대상의 동일성을 확인합니다.
- PASS·CONDITIONAL PASS·FAIL, 시험 환경·절차·예상/실제 결과·원본 로그·잔여 위험을 [PSIRT Issue의 Response Records / Decisions](../../.github/ISSUE_TEMPLATE/psirt-issue.yml)와 [시험 증적](../../templates/05-verification/test-evidence-record_ko.md)에 기록합니다.
- CONDITIONAL PASS에는 미해결 조건·잔여 위험·후속 담당자·기한을 제시하여 Leader의 조건부 통과 승인과 GGS 위험수용을 받도록 지원합니다. QA가 두 승인을 대신하지 않습니다.
- FAIL 또는 필요한 승인 미확보 시 실패·미충족 조건을 남기고 4단계 재진입을 요청합니다. [PSIRT Issue의 Response Records / Decisions](../../.github/ISSUE_TEMPLATE/psirt-issue.yml)에 검증 증적을 연결합니다.

### 6단계: 통지

- 통지문에 포함되는 수정 버전, 검증 상태, 알려진 제한사항이 QA 결과와 일치하는지 확인합니다.
- 배포 후 고객 확인 또는 현장 검증이 필요한 경우 조건을 명시합니다.

### 7단계: 종결

- 최종 Issue의 검증 결과와 테스트 증적 보존 위치를 확인합니다.
- 회귀 테스트 보강, 자동화 필요사항, 품질 개선 과제를 제안합니다.

## 10. CS 행동 지침

### 1단계: 접수/분류

- Manufacturer(GGS), 최종 사용자, 외부 신고자로부터 접수한 보안 의심 사항을 security@mechatro.co.kr 또는 PSIRT Leader에게 전달합니다.
- 원문·수신시각·발신자·제품/버전·문의 이력을 제한된 위치에 보존하고 PSIRT ID·Issue 연결을 확인합니다.
- CRA 후보이면 Leader·Engineer와 협력하여 GGS 지정 연락처에 즉시 전달하고 전달시각·수신자·수신확인 또는 대기 상태를 기록합니다. 연락 실패 시 정해진 Escalation 경로를 따라 재통보하고 담당자·기한을 남깁니다.
- 기술 판단을 임의로 답변하지 않고 접수기록과 PSIRT Issue 연결 여부를 확인합니다.

### 2단계: 분석

- Manufacturer(GGS) 또는 신고자에게 추가 정보 요청이 필요한 경우 PSIRT Engineer의 요청 문안을 전달합니다.
- 제품 배포, 고객 문의, 현장 증상 등 분석에 필요한 연락 정보를 수집합니다.

### 3단계: 판단

- GGS의 결정 요청·회신·승인과 M-T0 확인 요청을 추적하고 실제 전달·수신확인 시각을 KST로 기록하고 +09:00 시간대를 명시합니다. M-T0는 GGS가 확정하도록 하며 CS가 임의로 확정하지 않습니다.
- 사용자 통지 필요성 또는 고객 영향 범위에 대한 운영 정보를 제공합니다.

### 4단계: 수정·완화

- Manufacturer(GGS) 또는 고객 접점에서 필요한 배포 일정, 적용 가능 시간, 현장 제약 정보를 수집합니다.
- 승인된 임시 완화 안내가 필요한 경우 전달 준비를 지원합니다.

### 5단계: 검증

- 고객 환경 확인, 현장 재현 결과, 적용 후 증상 변화를 수집해 PSIRT Engineer와 QA에 전달합니다.
- 검증 결과는 QA 또는 독립 검증자가 기록하고 조건부 통과는 Leader가 승인하도록 지원합니다. CS는 기술 결과나 GGS의 제품 잔여 위험 수용을 임의로 확정하지 않습니다.

### 6단계: 통지

- Manufacturer(GGS)와의 공식 연락, 신고자 회신, 고객 문의 응대를 승인된 문안으로 수행합니다.
- 통지 대상·발송시각·수신확인·문의 이력을 PSIRT Issue 또는 Evidence Folder에 남기고 수동 제출 추적 기록과 연결합니다. 승인·접수확인 대기 및 GGS 후속 요청은 담당자·기한을 지정해 Engineer·Leader에게 전달합니다.
- 승인되지 않은 취약점 세부정보, exploit 방법, 개인정보 또는 비밀정보를 공유하지 않습니다.

### 7단계: 종결

- 남은 고객 문의, Manufacturer(GGS) 후속 요청, 통지 이력을 정리합니다.
- 종결 후 재문의는 기존 PSIRT ID와 새 접수기록을 연결하여 Leader·Engineer에게 전달합니다. 단순 중복은 종결 상태를 유지하고, 새로운 보안정보로 별도 대응이 필요하면 새 Issue 등록 검토를 요청하며 기존 Issue를 다시 열지 않습니다.


## 11. 단계별 기록 지침과 보조 자료

기본 기록은 모든 단계에서 [PSIRT Issue](../../.github/ISSUE_TEMPLATE/psirt-issue.yml)를 사용합니다. 아래 보조 자료는 필요한 경우에만 작성하거나 동등한 기존 자료로 대체합니다.

| 단계 | 기록 지침 | 필요한 경우의 보조 자료 |
|---|---|---|
| 1. 접수·분류 | [기록 지침](../01-intake-triage/intake-deliverables-guide_ko.md) | 별도 초기 분류·CRA 후보 평가 양식 없이 Issue에 기록 |
| 2. 분석 | [기록 지침](../02-analysis/analysis-deliverables-guide_ko.md) | [상세 분석](../../templates/02-analysis/analysis-report_ko.md)·[재현 증적](../../templates/02-analysis/reproduction-evidence-record_ko.md) |
| 3. 판단 | [기록 지침](../03-decision/decision-deliverables-guide_ko.md) | 제품·위험·CRA 판단과 승인 증적을 Issue에 연결 |
| 4. 수정·완화 | [기록 지침](../04-remediation/remediation-deliverables-guide_ko.md) | [완화 실행 절차](../../templates/04-remediation/mitigation-procedure_ko.md), 실제 패치·빌드·배포 자료 |
| 5. 검증 | [기록 지침](../05-verification/verification-deliverables-guide_ko.md) | [시험 증적](../../templates/05-verification/test-evidence-record_ko.md) |
| 6. 통지 | [기록 지침](../06-notification/notification-deliverables-guide_ko.md) | [제조자 통지 초안](../../templates/06-notification/manufacturer-notification_ko.md)·[사용자 통지 초안](../../templates/06-notification/customer-advisory_ko.md) |
| 7. 종결 | [기록 지침](../07-closure/closure-deliverables-guide_ko.md) | [증적 색인·무결성](../../templates/07-closure/evidence-manifest-record_ko.md)·[장기 개선조치](../../templates/07-closure/capa-lessons-learned_ko.md) |

CRA 후보의 기한·승인·제출·SRP 참조·receipt는 [CRA 제출 추적 기록](../../templates/cra-fast-track/submission-tracking_ko.md)에서 관리하고 Issue에 연결합니다. 별도 자료 작성 여부와 실제 단계별 완료·승인·통보 수행을 구분합니다.
