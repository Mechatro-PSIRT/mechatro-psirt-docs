# PSIRT 증적 관리

본 문서는 [PSIRT 운영 절차서 v0.5](PSIRT-Operating-Procedure-v0.5_ko.md) §4.12, §6, §7 및 §13의 증적 관리 기준을 구체화합니다. 충돌 시 운영 절차서를 우선합니다.

## 1. 핵심 원칙

**1 PSIRT Issue = 1 PSIRT ID = 1 GitHub Issue = 1 Evidence Folder**

PSIRT ID는 `PSIRT-YYYY-NNNN` 형식을 사용합니다. PSIRT Issue를 증적 색인·진행 관리에 사용하고, 민감 원본은 제한된 별도 Evidence Repository에 저장합니다. 단계별 산출물의 위치·버전·승인·증적 참조를 PSIRT Issue에 연결합니다.

신고·탐지마다 PSIRT ID를 부여하고 접수부터 대응·종결까지 같은 PSIRT Issue에서 관리합니다. 중복 접수는 대표 Issue와 상호 연결하고 접수 원본의 증적 위치를 추적할 수 있게 보존합니다. 기존 Intake·Case 기록의 식별자와 연결은 유지합니다.

Provider(Mechatro) 기록과 Manufacturer(GGS)의 결정·승인 기록을 구분하고 상호 참조합니다.

## 2. 권장 Evidence 구조

```text
PSIRT/
└── 2026/
    └── PSIRT-2026-0001/
        ├── 01-intake/
        ├── 02-analysis/
        ├── 03-decision/
        ├── 04-remediation/
        ├── 05-verification/
        ├── 06-notification/
        ├── 07-closure/
        └── manifest.sha256
```

## 3. 단계별 대표 증적

| 단계 | 대표 증적 |
|---|---|
| 1. 접수/분류 | 원본 신고, PSIRT ID·관련 Issue 연결, 신규·중복·비대상 판단 근거, CVE/Advisory, Manufacturer(GGS)/최종 사용자 제보, 초기 CRA 후보 평가, P-T0·GGS Notification Time·receipt·M-T0/Provisional M-T0 근거 |
| 2. 분석 | SBOM 조회 결과, 영향 제품·버전·Variant, 재현 조건·로그, 설정/코드·공격 경로 분석, 실제 악용 증거, 갱신 위험평가, 주요 불확실성 및 추가 조사계획 |
| 3. 판단 | Issue의 판단 이력, Provider(Mechatro) 의견, Manufacturer(GGS) 최종 결정, Severity/Priority 및 CRA 근거, 해당 시 CEO 사업 승인 기록 |
| 4. 수정·완화 | Patch/Commit/PR/Release 참조, 변경 내역, 완화책 |
| 5. 검증 | Issue의 검증 결과, 시험 환경·절차·예상/실제 결과와 원본 로그 참조, 보안·기능 회귀 및 업데이트·서명·무결성·설치·복구 시험, 재현 전후 비교, 검증 결과·조건·잔여 위험, 조건부 통과 및 잔여 위험 수용 기록, Issue의 릴리스 승인 이력 |
| 6. 통지 | Provider(Mechatro)-to-Manufacturer(GGS) 통지, Manufacturer(GGS) 승인, 사용자 Advisory, CRA 제출본/receipt 또는 Manufacturer(GGS) 보관 참조, 해당 시 Mechatro 명의의 중대한 대외 발표에 대한 CEO 승인 |
| 7. 종결 | Issue의 종결 결과, 필수 조치 완료와 GGS 제품·보고 조치 확인, 최종 SBOM·위험평가, RCA·CAPA/Lessons Learned, 증적 색인, 실제 SHA-256 Manifest 및 검증 기록, 보존기준, PSIRT Leader 종결 승인 |

검증자는 결과를 `PASS`, `CONDITIONAL PASS`, `FAIL` 중 하나로 기록합니다. `CONDITIONAL PASS`에는 미해결 조건·잔여 위험·후속조치별 Owner와 Due Date를 명시하고, PSIRT Leader의 조건부 통과 승인과 Manufacturer(GGS)의 제품 잔여 위험 수용 결정을 구분해 보존합니다. 승인자·결정시각·근거·조건을 PSIRT Issue에 연결합니다. `FAIL`이거나 필요한 조건부 통과·위험수용 승인이 없으면 4단계로 돌아가 보완하며, 승인 완료로 기록하지 않습니다.

CRA Fast Track 증적은 6단계까지 기다리지 않고 해당 자료가 생성된 시점부터 연결합니다. 내부 Escalation·권고·초안 준비, GGS 결정·승인, 제출자·제출시각·receipt, 시정·완화조치 제공 가능시각, 보고별 기한과 실제 제출시각 및 중간보고 요청·제출시각(해당 시)을 [제출 추적 서식](../../templates/cra-fast-track/submission-tracking_ko.md)과 연결합니다.

## 4. 파일명 규칙

권장 형식:

```text
<PSIRT_ID>_<DocumentType>_<Date-or-Version>.<ext>
```

예:

```text
PSIRT-2026-0001_analysis_20260911.md
PSIRT-2026-0001_reproduction-log_20260911.txt
PSIRT-2026-0001_qa-test-result_v1.pdf
PSIRT-2026-0001_customer-advisory_v1.pdf
PSIRT-2026-0001_closure-report.pdf
```

### 4.1 필수 메타데이터

각 증적 또는 해당 증적을 식별하는 관리 기록에 PSIRT ID, 작성자, 작성일시, 버전, 승인자, 제품, Firmware/Software 버전, 증적 출처(Evidence Source) 및 접근등급을 유지합니다. 미확인·미승인·해당 없음은 상태와 사유를 명시하고, 후속 확인이 필요하면 담당자·기한·재검토 시점을 기록합니다. 파일명만으로 메타데이터 기록을 대체하지 않습니다.

### 4.2 시각과 정정 이력

- 시각은 KST를 기본으로 하며 초 단위 ISO 8601 확장 형식(`YYYY-MM-DDTHH:mm:ss+09:00`)으로 기록합니다. UTC 변환은 필요한 경우에만 수행합니다.
- 운영 기본 시간대는 `Asia/Seoul`입니다. 입력·표시는 초 단위 ISO 8601 확장 형식의 `2026-10-22T18:00:00+09:00`을 사용합니다. 날짜만 있는 항목을 제외하고 시간대 없는 시각은 사용하지 않습니다. 시각 값에는 `+09:00` 오프셋을 포함하고 뒤에 `KST` 약어를 덧붙이지 않습니다. 항목명의 `(KST)`는 기본 시간대 안내이며 입력값의 일부가 아닙니다. 날짜만 기록하는 항목은 `YYYY-MM-DD` 형식을 사용합니다.
- 외부 제출처의 지정 형식이나 시스템 연계에 필요한 경우에만 UTC 등으로 변환하며, 내부 문서에 UTC를 상시 병기하지 않습니다. 변환은 도구로 수행하고 동일 시각을 사람이 두 번 입력하지 않습니다. 자동화는 시간대가 포함된 값을 해석해 동일한 순간을 기준으로 기한을 비교합니다.
- 기존 UTC 기록과 원본 로그·접수증의 시각·시간대는 그대로 보존합니다. KST 등 변환값을 추가할 때에는 원본과의 관계를 남깁니다. 시간대 표시 변경만으로 P-T0·M-T0·제출시각 또는 기존 보고기한을 정정하거나 재시작하지 않습니다.
- 접수기록의 P-T0는 이번 신고·탐지의 관련 사실을 Mechatro가 인지한 시각입니다. 중복 신고에도 기존 Issue의 P-T0를 복사하지 않습니다.
- PSIRT Issue의 P-T0는 해당 Issue의 관련 사실을 최초로 인지한 시각이며, Issue 생성시각이나 이후 중복 신고의 인지 시각으로 덮어쓰지 않습니다.
- 추가 신고의 새로운 보안정보와 그 인지·GGS 전달 시각은 별도 이력으로 보존합니다. 기존 P-T0 정정 시 정정 전·후 값, 사유, 증적, 정정자와 정정시각을 기록합니다.
- GGS Notification Time과 receipt를 보존하고, M-T0는 GGS가 확정·기록한 시각과 근거를 연결합니다. Mechatro가 M-T0를 임의로 확정하지 않습니다.
- M-T0 확인 전에는 GGS Notification Time 또는 더 이른 합리적 증거 시각을 Provisional M-T0로 사용하고, 그 근거와 내부 기한을 기록합니다.
- 중복 신고 접수나 새 Issue 등록만으로 동일 보고 대상의 M-T0 또는 보고 기한을 다시 시작하지 않습니다. 관련 Issue의 P-T0와 보고 이력을 보존하고 서로 참조합니다.

## 5. 무결성

Issue 종결 시 최종 보존대상 파일을 확정한 뒤 실제 SHA-256 Manifest를 생성·갱신하고 무결성을 검증합니다. 생성 범위·제외 대상과 사유, 생성자·생성시각, 검증자·검증시각·방법·결과·로그를 [증적 목록·무결성 기록](../../templates/07-closure/evidence-manifest-record_ko.md)에 남기고 실제 Manifest의 위치·버전을 PSIRT Issue과 종결 승인 기록에 연결합니다. 해당 서식은 실제 Manifest 파일을 대체하지 않습니다.

예시 명령은 Issue Evidence Folder에서 실행하며, 생성 범위는 최종 보존대상에 맞게 확인합니다.

```bash
find . -type f ! -name manifest.sha256 -print0 \
  | sort -z \
  | xargs -0 sha256sum > manifest.sha256
sha256sum -c manifest.sha256
```

빈 칸이나 외부 URL을 해시 검증으로 취급하지 않으며, 확보하지 않은 GGS 원본의 해시를 추정하지 않습니다. GGS 보관 자료는 보관 참조, 확인자·확인시각 및 접근·제공 절차를 기록합니다.

보존 파일 변경 시 이전 Manifest와 변경 사유를 보존하고 재생성·검증합니다. 최종 Manifest는 승인 기록 또는 변경통제된 저장소와 연결합니다. 누락·불일치가 필수 증적의 완료를 방해하면 보완 전 종결하지 않습니다. 보존기간과 파기 조건은 [보존 정책](retention-policy_ko.md)을 따릅니다.

## 6. 접근통제

- 최소권한(Least Privilege)
- PSIRT Core와 필요한 Working Group 구성원만 사건별 접근
- CS가 Manufacturer(GGS) 또는 최종 사용자 자료에 접근하더라도 기술 exploit 원본 접근은 업무상 필요할 때만 허용
- 외부 공유 링크의 무기한 공개 금지
- 퇴사/조직변경 시 즉시 권한 회수

## 7. 민감정보 처리

원본 증적에서 불필요한 개인정보/secret을 복사하지 않습니다. 분석에 필요한 경우 별도 제한 영역에 원본을 보존하고 공유본은 Redaction 처리합니다. Exploit/PoC, Private Key/Credential, 개인정보, 원본 로그·dump·pcap, 미공개 Patch 및 규제 제출자료는 Need-to-Know와 최소권한으로 보호합니다. GitHub에는 민감 원본 대신 제한 저장위치와 해시·참조정보만 기록합니다.

## 8. 금지사항

- 개인 PC에만 증적 보관
- 이메일/메신저만을 최종 기록으로 사용
- 파일 덮어쓰기로 이전 버전 제거
- 근거 없이 `Not Affected`/`Mitigated`/`Not Reportable` 결론만 남김
- Manufacturer(GGS) 또는 최종 사용자의 원본 증적을 일반 Git 저장소에 커밋
