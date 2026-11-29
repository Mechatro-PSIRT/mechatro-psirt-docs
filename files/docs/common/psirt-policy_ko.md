# PSIRT 정책

- 문서 책임자: PSIRT Leader
- 보안 등급: 내부용 / 필요시 기밀
- 검토 주기: 최소 연 1회 및 중대 사건이나 규제·절차 변경 이후

## 1. 목적

Manufacturer(GGS)의 제품에 영향을 줄 수 있는 보안 취약점과 보안사고를 일관되게 처리하고, 최종 사용자 위험을 줄이며, Manufacturer(GGS)의 규제 보고와 증적 보존을 지원합니다.

## 1.1 역할 및 책임 경계

- **Provider(Mechatro)** 는 제품 개발·생산 및 PSIRT 지원을 제공하고, **Manufacturer(GGS)** 는 자사 명칭·상표로 제품을 판매하는 CRA상 제조자입니다. 이후 각각 `Provider(Mechatro)`와 `Manufacturer(GGS)`로 표기합니다.
- Manufacturer(GGS)는 제품 영향, Severity/Priority, 위험수용, 사용자 통지 및 CRA 보고 여부에 대한 최종 결정권과 법적 책임을 보유합니다.
- Provider(Mechatro)는 계약/SLA에 따라 기술적 예비 판단, 수정·완화 및 검증, 통지/보고 초안 및 증적을 제공하고, 보고 후보 사건을 Manufacturer(GGS) 지정 연락처에 지체 없이 알립니다.
- Provider(Mechatro)는 Manufacturer(GGS)의 명시적 서면 위임과 승인 없이 Manufacturer(GGS) 명의의 대외 통지 또는 규제 보고를 하지 않습니다. 대행하는 경우에도 제출 주체, 승인자, 위임 근거와 receipt를 기록합니다.
- Provider(Mechatro) CEO는 Provider(Mechatro)의 중대한 사업·계약·비용·자원 투입 및 Mechatro 명의의 중대한 대외 발표를 승인합니다. 이 승인은 Manufacturer(GGS)의 최종 제품·위험수용·사용자 통지·CRA 보고 결정을 대신하지 않습니다.
- Provider(Mechatro) 자체 제품이나 별도의 법적 지위에서 발생하는 의무는 본 문서의 Manufacturer(GGS) 지원 절차와 구분하여 평가합니다.

## 2. 적용 범위

다음 출처의 제품 보안 이슈에 적용합니다.

- 외부 취약점 신고
- Manufacturer(GGS) 또는 최종 사용자의 보안사고 제보
- CVE/공급망 취약점 모니터링
- R&D 또는 QA 내부 발견
- 공급업체/파트너 보안 통지
- CERT/CSIRT/규제기관 통지

일반 IT 헬프데스크 장애는 다음과 같은 통상적인 기술지원·운영 문제를 의미합니다.

- 제품 설치 또는 설정 문의
- 사용법 및 기능 문의
- 비밀번호 재설정이나 단순 로그인 실패
- 보안 영향이 없는 기능 오류
- 일시적인 성능 저하 또는 서비스 중단
- 일반적인 하드웨어 고장

이러한 문제는 원칙적으로 PSIRT 적용 대상이 아닙니다. 다만 조사 과정에서 제품 보안 취약점, 무단 접근, 정보 유출 또는 기타 보안 영향이 확인되거나 의심되면 PSIRT 사건으로 전환합니다.

## 3. 운영 원칙

1. 모든 PSIRT Issue는 고유한 `PSIRT-YYYY-NNNN` PSIRT ID를 가지며, `1 PSIRT Issue = 1 PSIRT ID = 1 GitHub Issue = 1 Evidence Folder`로 관리합니다. 접수부터 대응·종결까지 같은 Issue와 ID를 사용하며 중복 접수는 대표 Issue와 연결합니다.
2. 정상 운영 중에는 Primary PSIRT Engineer를 모든 사건의 Issue Owner로 지정합니다. Primary 부재 시에만 PSIRT Leader가 Alternate PSIRT Engineer를 Acting Issue Owner로 활성화할 수 있습니다. 전환 사유, 효력 발생 일시, 인계 참조 및 Primary 복귀 후 재인계를 기록하며, 활성 Issue Owner는 한 시점에 한 명만 유지합니다.
3. 사실, 추정, 미확인 사항을 구분하여 기록합니다.
4. Provider(Mechatro)의 `Not Affected`, `Mitigated` 및 CRA `Not Reportable` 의견에는 근거를 남기고 Manufacturer(GGS)의 최종 결정을 별도로 기록합니다.
5. 수정·완화와 검증의 책임을 분리합니다.
6. 대외 통지는 승인된 정보만 사용합니다.
7. 민감 증적은 최소권한이 적용된 별도 Evidence Repository에 저장합니다.
8. 종결 전 필수 조치와 기록의 완료를 확인하고, SBOM·위험평가·증적 색인·SHA-256 Manifest를 갱신하며, 잔여 위험·위험수용 주체·증적 위치·보존기준을 기록합니다. PSIRT Leader가 종결을 승인해야 하며, 미완료 필수 조치가 있으면 종결하지 않습니다.
9. 법정 또는 계약상 기한이 있는 사건은 일반 프로세스보다 우선합니다.
10. 중복 신고도 별도의 접수기록을 남기고 기존 Issue와 PSIRT ID·Issue 링크·증적 참조를 상호 연결합니다. 진행 중인 동일 Issue에서 처리할 수 있는 새로운 보안정보는 해당 Issue의 분석·판단과 대응에 반영하며, 그 외 별도 대응이 필요한 보안 문제는 동일한 새 Issue 등록 절차로 처리합니다. 새 Issue와 관련 Issue에는 등록 사유·PSIRT ID·Issue 링크·증적 참조를 서로 기록합니다. 종결된 Issue는 다시 열지 않고, 대응이 필요하지 않은 단순 중복 신고는 기존 Issue에 연결하여 종결 상태를 유지합니다.
11. 단계별 산출물과 증적 참조를 PSIRT Issue에 연결합니다. 미확인 사항과 미완료 조치는 담당자·기한·재검토 시점을 기록하고, 대응·보고 기한에 영향을 주는 지연은 PSIRT Leader에게 Escalation합니다.

## 4. 표준 7단계

1. 접수/분류
2. 분석
3. 판단
4. 수정·완화
5. 검증
6. 통지
7. 종결

각 단계의 상세 활동과 산출물은 [PSIRT 운영 절차서 v0.5](PSIRT-Operating-Procedure-v0.5_ko.md)에 정의합니다. 본 정책과 운영 절차서가 충돌하면 운영 절차서를 우선하며, 법령 또는 최신 공식 지침이 변경되면 해당 요구사항을 우선 적용하고 문서를 개정합니다.

## 5. 승인 원칙

- Provider(Mechatro) PSIRT Leader: Provider(Mechatro) 산출물, Escalation 및 서비스 수행의 최종 책임자
- 검증 결과가 `CONDITIONAL PASS`이면 PSIRT Leader가 검증 증적과 조건의 적정성을 검토하여 조건부 통과를 승인합니다. 제품의 잔여 위험 수용은 Manufacturer(GGS)가 최종 결정하며, 두 승인과 그 근거·조건을 PSIRT Issue에 연결합니다.
- Provider(Mechatro) CEO: 3단계 판단, 4단계 수정·완화 또는 6단계 통지 중 Provider(Mechatro)의 중대한 사업·계약·비용·자원 투입 또는 Mechatro 명의의 중대한 대외 발표 결정이 필요한 경우의 조건부 승인자
- Manufacturer(GGS) Owner/Approver: 제품 판단, 위험수용, 규제기관 공식 보고, 중대한 대외 발표, 리콜/서비스 중단의 최종 승인자
- PSIRT Leader는 CRA, 계약, 위임, 개인정보 또는 공개범위에 전문적인 법률 검토가 필요한지 식별하여 CEO에게 Escalation합니다. CEO는 필요 시 상시 조직도 밖의 외부 전문 자문을 결정할 수 있습니다. 외부 자문에는 PSIRT RACI상의 수행·승인 권한이 없으며, Manufacturer(GGS)의 최종 결정을 대신하지 않습니다.

## 6. 예외

어느 단계에서든 Actively Exploited Vulnerability(AEV) 또는 Severe Incident(SI)가 확인되거나 합리적으로 의심되면 PSIRT Leader와 Manufacturer(GGS)에 즉시 통보하고, 일반 7단계와 병행하여 CRA Fast Track을 개시·유지합니다. Issue 생성, 접수 분류, 심층 분석 또는 수정·검증 완료를 기다리지 않습니다. `Under Review` 상태에서도 AEV/SI 가능성이 합리적으로 의심되면 Fast Track을 유지합니다.

긴급 완화자료와 CRA 보고 초안은 병행 준비합니다. PSIRT Leader는 긴급 완화, 기술 분석 및 Manufacturer(GGS) 통보를 CEO 승인 이전에도 수행할 수 있으며, Manufacturer(GGS)의 법정 기한이나 긴급 보안조치를 Provider(Mechatro) 내부 승인 때문에 지연시키지 않습니다. 시각과 기한 관리는 운영 절차서 §4.12 및 §8을 따릅니다.
