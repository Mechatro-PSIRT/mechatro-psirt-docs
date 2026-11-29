# 3단계 기록 지침 — 판단

## 1. 목적과 적용 기준

3단계의 기록은 [PSIRT Issue 양식](../../.github/ISSUE_TEMPLATE/psirt-issue.yml)으로 생성한 같은 Issue에서 관리합니다. 상위 기준은 [PSIRT 운영 절차서](../common/PSIRT-Operating-Procedure-v0.5_ko.md) §7.3, §6, §8 및 §13이며, 역할은 [역할과 RACI](../common/roles-and-raci_ko.md)를 따릅니다. Mechatro의 기술 권고와 GGS의 최종 제품·위험수용·통지·CRA 결정을 구분합니다.

단계별 별도 평가서·결정서·완료보고서 작성은 필수가 아닙니다. 단계·실제 시각(KST)·작성자·결과/결정·증적 링크를 `Response Records / Decisions`에 누적하고 기존 판단·정정 이력을 보존합니다. 남은 조치·담당자·기한은 `Next Action`·`Next Action Due Time`에서 추적합니다. 상세 증적이 필요하면 아래 서식이나 동등한 기존 자료를 활용하며, 같은 내용을 중복 작성하지 않습니다.

## 2. Issue 기록 위치

| 기록 | 위치와 내용 |
|---|---|
| Severity·Priority | 사이드바 Severity·Priority와 Disposition / Risk Rationale에 제품별 노출·공격 조건·사용자 영향·실제 악용을 반영한 권고와 결정 근거를 기록한다. |
| 제품 영향·대응방향·권한별 승인 | Response Records / Decisions의 3단계 기록에 유효성·제품 영향·대응방향·GGS 결정자·시각·근거·승인 범위와 후속 담당자를 남긴다. |
| CRA 판단 | Urgent Escalation Record에 AEV/SI 각각의 근거·Provider 권고·GGS 최종 결정 또는 검토 중 상태를 기록하고 CRA 제출 추적과 연결한다. |

## 3. 수행·기록 기준

1. 2단계 분석·위험평가·증적의 제품·버전·범위를 확인합니다. CVSS는 참고 지표이며 제품 Severity/Priority와 동일시하지 않습니다.
2. Provider 기술 권고와 GGS의 제품 영향·위험수용·통지·CRA 보고 결정을 구분합니다. CEO 사업 승인은 중대한 Mechatro 사업·계약·비용·자원 또는 Mechatro 명의의 중대한 대외 발표에 한정합니다.
3. Not Affected·Mitigated·Not Reportable에는 근거를 연결합니다. GGS 결정 대기는 Under Review로 기록하며 합리적 AEV/SI 의심 시 Fast Track을 유지합니다. 미결정 상태를 Provider 승인으로 대체하지 않습니다.
4. 결정자·시각·근거·승인 대상 버전·범위·조건을 Issue의 3단계 이력에 기록합니다. 필요한 실제 승인 원본을 연결하며 별도 심각도 평가서·판단서·CRA 결정서를 반복 작성하지 않습니다. CRA 기한·제출 현황은 [CRA 제출 추적](../../templates/cra-fast-track/submission-tracking_ko.md)에서 관리합니다.

확인 사실·추론·미확인 사항을 구분하고 출처·범위·기준시각·한계를 남깁니다. 시각은 KST ISO 8601 `+09:00`을 사용하며 미확정 시각·기한·승인·수행 결과를 임의로 채우지 않습니다. 민감 원본은 [제한된 증적 저장소](../common/evidence-management_ko.md)에 보관하고 Issue에는 참조만 둡니다.

AEV/SI가 확인되거나 합리적으로 의심되면 기록·분석·단계 완료를 기다리지 않고 Leader·GGS에 즉시 통보하고 CRA Fast Track을 병행합니다. GGS가 M-T0를 확정하며 새 접수나 단계 변경으로 기존 보고기한을 다시 시작하지 않습니다.

## 4. 완료 및 후속 처리

GGS의 결정 또는 검토 중 상태, 대응방향·담당자·기한이 확인되어야 합니다. 새 근거로 결정이 달라지면 이전 결정을 보존하고 변경 전후 값·사유·근거·정정자·시각을 누적합니다.
