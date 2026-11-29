# 7단계 기록 지침 — 종결

## 1. 목적과 적용 기준

7단계의 기록은 [PSIRT Issue 양식](../../.github/ISSUE_TEMPLATE/psirt-issue.yml)으로 생성한 같은 Issue에서 관리합니다. 상위 기준은 [PSIRT 운영 절차서](../common/PSIRT-Operating-Procedure-v0.5_ko.md) §7.7, §6, §8 및 §13이며, 역할은 [역할과 RACI](../common/roles-and-raci_ko.md)를 따릅니다. Mechatro의 기술 권고와 GGS의 최종 제품·위험수용·통지·CRA 결정을 구분합니다.

단계별 별도 평가서·결정서·완료보고서 작성은 필수가 아닙니다. 단계·실제 시각(KST)·작성자·결과/결정·증적 링크를 `Response Records / Decisions`에 누적하고 기존 판단·정정 이력을 보존합니다. 남은 조치·담당자·기한은 `Next Action`·`Next Action Due Time`에서 추적합니다. 상세 증적이 필요하면 아래 서식이나 동등한 기존 자료를 활용하며, 같은 내용을 중복 작성하지 않습니다.

## 2. Issue 기록 위치

| 기록 | 위치와 내용 |
|---|---|
| 종결·이관 결과 | Closure / Transfer Outcome에 최종 분류·필수 조치 완료·잔여 위험·후속 조치·GGS 확인·Leader 승인자/시각/증적·실제 종결 시각을 남긴다. |
| 종결 이력·증적 보존 | Response Records / Decisions의 7단계 기록에 검토 결과·증적 색인·실제 SHA-256 manifest·검증·보존 자료를 연결한다. |
| 장기 개선조치 | Issue의 후속 조치로 추적하며 여러 Issue 또는 장기 개선을 별도 관리해야 하는 경우에만 개선 Issue나 CAPA 기록을 연결한다. |

## 3. 수행·기록 기준

1. Issue Owner가 1~6단계와 GGS 결정·배포·통지·CRA 최종/중간보고·후속 요청의 필수 완료 상태를 확인합니다. R&D·QA·CS의 실제 증적을 연결합니다.
2. 최종 SBOM·위험평가·잔여 위험수용과 실제 승인·제출·receipt·변경 이력을 확인하고 보존 자료를 정리합니다. 별도 종결보고서나 단계별 체크리스트를 반복 작성하지 않습니다.
3. 실제 파일의 SHA-256 manifest를 생성·검증하고 범위·제외 사유·도구·생성/검증자·시각·방법·결과를 남깁니다. [증적 목록·무결성 서식](../../templates/07-closure/evidence-manifest-record_ko.md) 또는 동등한 기존 색인·검증 자료를 연결합니다. 확보하지 않은 자료의 해시를 만들어 쓰지 않습니다.
4. 보존기간·기산점·Legal Hold·접근 책임자는 [보존 정책](../common/retention-policy_ko.md)을 따릅니다. GGS 보관 자료는 접근 가능한 위치·담당자·확인 이력을 남깁니다.
5. 장기·여러 Issue에 걸친 개선은 필요 시 [개선조치 서식](../../templates/07-closure/capa-lessons-learned_ko.md)을 참고합니다. 종결 전 필수 대응·보고·위험 해소를 개선 Issue로 옮겨 종결 조건을 우회하지 않습니다.

확인 사실·추론·미확인 사항을 구분하고 출처·범위·기준시각·한계를 남깁니다. 시각은 KST ISO 8601 `+09:00`을 사용하며 미확정 시각·기한·승인·수행 결과를 임의로 채우지 않습니다. 민감 원본은 [제한된 증적 저장소](../common/evidence-management_ko.md)에 보관하고 Issue에는 참조만 둡니다.

AEV/SI가 확인되거나 합리적으로 의심되면 기록·분석·단계 완료를 기다리지 않고 Leader·GGS에 즉시 통보하고 CRA Fast Track을 병행합니다. GGS가 M-T0를 확정하며 새 접수나 단계 변경으로 기존 보고기한을 다시 시작하지 않습니다.

## 4. 완료 및 후속 처리

필수 조치·기록·필요한 GGS 결정이 완료되고 Leader가 종결을 승인해야 합니다. 미완료 필수 보고·대응은 종결을 차단합니다. 종결된 Issue는 다시 열지 않으며 새 대응이 필요하면 새 Issue로 접수하고 상호 연결합니다.
