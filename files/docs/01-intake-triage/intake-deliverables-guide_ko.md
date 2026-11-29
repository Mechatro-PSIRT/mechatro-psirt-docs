# 1단계 기록 지침 — 접수·분류

## 1. 목적과 적용 기준

1단계의 기록은 [PSIRT Issue 양식](../../.github/ISSUE_TEMPLATE/psirt-issue.yml)으로 생성한 같은 Issue에서 관리합니다. 상위 기준은 [PSIRT 운영 절차서](../common/PSIRT-Operating-Procedure-v0.5_ko.md) §7.1, §6, §8 및 §13이며, 역할은 [역할과 RACI](../common/roles-and-raci_ko.md)를 따릅니다. Mechatro의 기술 권고와 GGS의 최종 제품·위험수용·통지·CRA 결정을 구분합니다.

단계별 별도 평가서·결정서·완료보고서 작성은 필수가 아닙니다. 단계·실제 시각(KST)·작성자·결과/결정·증적 링크를 `Response Records / Decisions`에 누적하고 기존 판단·정정 이력을 보존합니다. 남은 조치·담당자·기한은 `Next Action`·`Next Action Due Time`에서 추적합니다. 상세 증적이 필요하면 아래 서식이나 동등한 기존 자료를 활용하며, 같은 내용을 중복 작성하지 않습니다.

## 2. Issue 기록 위치

| 기록 | 위치와 내용 |
|---|---|
| PSIRT ID·CVE ID·Issue Owner·출처 | PSIRT ID·CVE ID·Issue Owner·Report / Detection Source를 사이드바에 확인한다. 접수 시각은 `Received At`, 이번 인지 시각은 `Provider(Mechatro) Awareness Time`에 기록한다. |
| 신고 요약·별도 사고 정황 | `Report Summary / Urgent Security Impact`의 9개 목록과 `Separate Incident Indicators`에 사실·추론·미확인 사항·검토 범위·한계·재평가 조건을 기록한다. |
| 초기 분류·위험평가 | 사이드바 Disposition·Severity·Priority와 `Disposition / Risk Rationale`에 근거를 남긴다. 미평가는 Under Assessment·TBD와 확인 조치로 구분한다. 원본 CVSS를 제품 Severity로 그대로 치환하지 않는다. |
| CRA 후보·긴급 통보 | `Urgent Escalation Record`에 후보 여부·AEV/SI 각각 Yes/No/Unknown·근거, 평가자·실제 KST 시각, Leader·GGS별 실제 통보·수신확인 또는 미수행 상태를 기록한다. M-T0는 GGS가 확정하며 미확정 후보는 Unconfirmed·Provisional M-T0·근거·내부 마감과 추적 조치를 남긴다. |

## 3. 수행·기록 기준

1. 신고·탐지마다 PSIRT ID와 PSIRT Issue를 준비하고 신규 대응·중복·비대상을 분류합니다. 대응은 같은 Issue에서 계속 관리하며 중복은 대표 Issue와 상호 연결해 새 정보의 반영·인계 결과를 남깁니다. 동일 CVE만으로 중복을 확정하지 않습니다.
2. 정확한 제품·릴리스·최종 설정·소스/공식 패치·배포물 연결·입력 경로를 해당 CVE의 영향 조건에 필요한 범위에서 검토합니다. 다른 릴리스의 결론을 복사하거나 확보된 증적을 읽지 않고 재요청하지 않습니다.
3. 평가자는 `양춘석 (Assessed with Codex)`, 후속 확인 담당자는 양춘석으로 기록합니다. 평가 시각·통보·승인·기한은 실제 근거에 따르며 미확정 시 사유·확인 조치를 남깁니다.
4. 단순 CVE 접수의 제품 비영향이 증적으로 확인되고 검토한 접수·관련 기록에 별도 사고 정황이 없으면 해당 범위 SI No가 가능합니다. 사고 자료 부재만으로 Unknown을 강제하지 않으며 별도 사고 정황의 핵심 정보 부족은 Unknown으로 기록합니다. SI No는 AEV 평가나 GGS 최종 CRA 결정을 대체하지 않습니다.
5. 자동 기본값·접수/P-T0·본문 다음 조치 기한(created_at +24시간)은 제출 후 실제 접수 내용과 대조합니다. 기본 기한은 CRA 보고기한·긴급 통보 유예가 아니며 이전 실제 인지·기존 기한을 대체하지 않습니다.
6. 초기 분류 에이전트는 수집 후 실제 평가·모든 본문 필드 검토·수정안 검증까지 수행합니다. 기본 대상은 CVE agent 등록 열린 미분류 Issue 전체이며 생성시각 오래된 순입니다. 사용자가 특정 수정안을 직접 검토·명시적으로 승인한 뒤에만 반영하고 최신 원격 충돌 확인·반영 후 재조회를 수행합니다. 수정안 변경은 재승인이 필요하며 직접 반영을 선택하면 문안만 제공합니다. 통보·종결·규제 제출은 별도 권한과 수행 증적을 구분합니다.

확인 사실·추론·미확인 사항을 구분하고 출처·범위·기준시각·한계를 남깁니다. 시각은 KST ISO 8601 `+09:00`을 사용하며 미확정 시각·기한·승인·수행 결과를 임의로 채우지 않습니다. 민감 원본은 [제한된 증적 저장소](../common/evidence-management_ko.md)에 보관하고 Issue에는 참조만 둡니다.

AEV/SI가 확인되거나 합리적으로 의심되면 기록·분석·단계 완료를 기다리지 않고 Leader·GGS에 즉시 통보하고 CRA Fast Track을 병행합니다. GGS가 M-T0를 확정하며 새 접수나 단계 변경으로 기존 보고기한을 다시 시작하지 않습니다.

## 4. 완료 및 후속 처리

분류 결과·처리 근거·기본정보·담당자와 다음 조치가 갖춰져야 합니다. 중복은 새 정보의 반영·인계 결과를, 비대상은 근거와 이관·접수 종결 결과를 남깁니다. CRA 후보는 실제 즉시 통보와 Fast Track 추적을 병행합니다. 평가 완료만으로 종결 또는 7단계 전체 완료로 표시하지 않습니다.
