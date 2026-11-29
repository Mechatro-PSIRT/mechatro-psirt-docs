# PSIRT 보조 자료·제출 서식 안내

1~7단계의 기본 기록은 [PSIRT Issue](../.github/ISSUE_TEMPLATE/psirt-issue.yml) 하나에서 관리합니다. 단계별 결과·결정·승인·증적 링크는 `Response Records / Decisions`에 누적하고, 남은 조치·기한은 `Next Action`·`Next Action Due Time`, 종결·이관 결과는 `Closure / Transfer Outcome`에 기록합니다. 접수·위험평가·판단·수정 이력·검증 요약·승인·소통·종결을 별도 양식으로 다시 작성하지 않습니다.

이 폴더는 Issue 본문과 별도 목적이 있는 상세 자료·실제 통지문·CRA 제출 자료를 위한 참고 서식만 제공합니다. 모든 서식을 매번 작성하지 않으며 기존 자료로 충분하면 해당 자료를 연결합니다. 서식 미작성만으로 단계를 미완료로 판단하지 않되 실제 분석·검증·승인·통보·제출·증적 요건은 충족해야 합니다.

## 상세 기술·증적 자료

| 서식 | 필요한 경우 |
|---|---|
| [상세 분석보고서](02-analysis/analysis-report_ko.md) | 여러 제품·버전·Variant의 코드·원인·공격 조건·대응안 비교가 Issue에서 검토하기 어려울 때 |
| [재현·기술증적 기록](02-analysis/reproduction-evidence-record_ko.md) | 승인된 시험 환경·절차·입력·예상/실제 결과와 원본 로그를 상세히 남길 때 |
| [완화 절차](04-remediation/mitigation-procedure_ko.md) | 적용·확인·중단·원복의 실행 절차를 별도 자료로 전달할 때 |
| [시험 증적](05-verification/test-evidence-record_ko.md) | 검증 시험별 환경·방법·결과·원본 증적을 상세히 관리할 때 |
| [증적 목록·무결성 기록](07-closure/evidence-manifest-record_ko.md) | 실제 보존대상 색인·SHA-256 manifest·검증·접근·보존 자료가 필요할 때 |
| [장기 개선조치](07-closure/capa-lessons-learned_ko.md) | 여러 Issue 또는 종결 후 장기 개선의 조치·효과 확인을 별도 추적할 때 |

분석·시험 원본이나 실제 SHA-256 manifest는 서식으로 대체할 수 없습니다. 민감 원본은 제한된 저장소에 두고 PSIRT ID·Issue 링크·제품/버전·작성자·실제 KST 시각·정보등급과 참조를 유지합니다. 기존 자료·승인·이력은 [증적 관리 지침](../docs/common/evidence-management_ko.md)에 따라 보존합니다.

## 통지문 초안

- [제조자 통지 초안](06-notification/manufacturer-notification_ko.md): GGS에 전달할 기술자료·상태·요청 결정을 별도 문서로 작성할 때 사용합니다.
- [사용자 보안 통지 초안](06-notification/customer-advisory_ko.md): 사용자에게 제공할 Advisory를 준비할 때 사용합니다.

통지문 작성·승인과 실제 발송·게시·수신확인은 구분합니다. 수행 이력과 증적은 Issue에 연결하며 별도 소통 기록 양식을 만들지 않습니다. GGS가 최종 통지·공개를 결정하고 GGS 명의 대행은 서면 위임과 사건별 승인 범위에서 수행합니다.

## CRA Fast Track

CRA 후보는 어느 단계에서든 Fast Track을 병행하며 6단계 진입을 기다리지 않습니다. 아래 서식은 보고 유형·단계에 맞는 제출 초안·추적 자료이고 일반 Issue 이력과 별도 목적을 가집니다. 적용되지 않는 보고를 일률적으로 작성하지 않습니다. Mechatro는 기술자료·초안을 지원하고 GGS가 최종 보고 여부·내용·승인·제출을 책임집니다.

| 서식 | 용도 |
|---|---|
| [Early Warning](cra-fast-track/early-warning_ko.md) | 초기 경보 초안 |
| [72-Hour Notification](cra-fast-track/72h-notification_ko.md) | 해당 취약점·중대 사고의 상세 통지 초안 |
| [AEV Final Report](cra-fast-track/actively-exploited-vulnerability-final-report_ko.md) | 실제 악용 취약점 최종보고 초안 |
| [SI Final Report](cra-fast-track/severe-incident-final-report_ko.md) | 중대 사고 최종보고 초안 |
| [Submission Tracking](cra-fast-track/submission-tracking_ko.md) | 기한·승인·실제 제출본·SRP 참조·receipt·후속 요청 추적 |

기한·권한·증적의 기준은 [CRA 보고 지침](../docs/cra-fast-track/cra-reporting_ko.md)과 [PSIRT 운영 절차서](../docs/common/PSIRT-Operating-Procedure-v0.5_ko.md)를 따릅니다. 템플릿 작성 자체는 실제 제출·수신확인 또는 GGS 최종 결정의 증적이 아닙니다.
