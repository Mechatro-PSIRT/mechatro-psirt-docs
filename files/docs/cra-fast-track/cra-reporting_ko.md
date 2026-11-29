# CRA Reporting Procedure — CRA 보고 지침

> 이 문서는 PSIRT 운영용 절차입니다. 규제기관 제출 전 적용 가능한 최신 법령, 관할 CSIRT, 단일 보고 플랫폼 및 필요한 전문적 법률 판단을 재확인하십시오.

상위 운영 기준은 [PSIRT 운영 절차서 v0.5](../common/PSIRT-Operating-Procedure-v0.5_ko.md) §4.12, §8 및 §9입니다. 본 지침과 충돌하면 운영 절차서를 우선하며, 법령 또는 최신 공식 지침이 변경되면 해당 요구사항을 우선 적용하고 문서를 개정합니다.

## 1. 법적 기준

EU Cyber Resilience Act, Regulation (EU) 2024/2847 Article 14는 제조자가 인지한 다음 항목에 대해 보고 의무를 규정합니다.

- 제품에 포함된 **actively exploited vulnerability**
- 제품 보안에 영향을 미치는 **severe incident**

공식 원문: https://eur-lex.europa.eu/eli/reg/2024/2847/oj/eng

본 절차에서 **Provider(Mechatro)** 는 제품 개발·생산 및 PSIRT 지원을 제공하고, **Manufacturer(GGS)** 는 자사 명칭·상표로 제품을 판매하는 CRA상 제조자이자 법정 보고 주체입니다. 이후 각각 `Provider(Mechatro)`와 `Manufacturer(GGS)`로 표기합니다. Provider(Mechatro)는 보고 대상의 기술적 예비 평가와 자료 준비를 지원하지만 Manufacturer(GGS)의 최종 법적 판단을 대신하지 않습니다. Manufacturer(GGS)의 서면 위임이 있는 제출 대행은 위임·승인 범위 내에서만 수행합니다.

## 2. PSIRT 판단 시점과 Fast Track

Provider(Mechatro)는 3단계 판단에서 CRA 후보 의견을 문서화하고 Manufacturer(GGS)가 공식 결정합니다. 다만 어느 단계에서든 AEV 또는 SI가 확인되거나 합리적으로 의심되면 Issue 생성·분류·분석·수정 완료를 기다리지 않고 PSIRT Leader와 Manufacturer(GGS) 지정 연락처에 즉시 상향 보고하고, 일반 7단계와 병행하여 CRA Fast Track을 개시·유지합니다. `Under Review`는 기한 연장이나 추적 중단을 의미하지 않습니다.

법정 기한 기준인 `M-T0`는 Manufacturer(GGS)가 AEV 또는 SI를 인지한 시각으로 GGS가 확정·기록합니다. Provider(Mechatro)는 P-T0, GGS 통보시각·수신확인 및 M-T0의 근거를 각각 기록하며 M-T0를 임의로 확정하지 않습니다.

M-T0 확인 전에는 GGS 통보시각 또는 그보다 이른 합리적 증거 시각을 `Provisional M-T0`로 사용하여 보수적인 내부 마감을 관리합니다. 임시시각은 확정 M-T0와 구분하고 선정 근거·GGS 확인 요청·담당자·기한을 기록합니다. M-T0가 확정·정정되면 기한을 재확인하고 변경 전후 값과 근거를 보존합니다.

## 3. Actively Exploited Vulnerability 보고 시간

Article 14(2) 기준:

- Early warning: 인지 후 지체 없이, **최대 24시간 이내**
- Vulnerability notification: 인지 후 지체 없이, **최대 72시간 이내**
- Final report: corrective 또는 mitigating measure가 제공 가능해진 후 **최대 14일 이내**

최종 보고에는 최소한 취약점 설명, severity/impact, 가능한 경우 악용 주체 정보, 보안 업데이트/수정 조치 상세를 포함합니다.

## 4. Severe Incident 보고 시간

Article 14(4) 기준:

- Early warning: 인지 후 지체 없이, **최대 24시간 이내**
- Incident notification: 인지 후 지체 없이, **최대 72시간 이내**
- Final report: 실제 72시간 incident notification 제출 후 **달력상 1개월 이내**

1개월을 30일로 대체하지 않습니다. 최종보고 기산시각은 실제 72시간 사고 통지 제출시각과 증적으로 확인합니다.

## 5. Provider(Mechatro) 지원 목표 시간

내부 지원 목표와 Manufacturer(GGS)의 법정기한을 구분합니다. 최대시간까지 기다리지 않고 지체 없이 통보·준비·제출을 지원합니다.

| 구분 | 기준시각 / 목표 | 수행사항 |
|---|---|---|
| 즉시 상향 보고 | P-T0 / 후보 인지 즉시 | P-T0를 기록하고 Leader와 GGS 지정 연락처에 통보 |
| 초기 기술자료 | P-T0 + 4시간 이내 | 초기 영향·악용·CRA 후보 분석과 확인된 자료 전달 |
| Early Warning 초안 | Provisional/M-T0 + 12시간 이내 | GGS 검토용 초안 제공 |
| 72시간 통지 초안 | Provisional/M-T0 + 48시간 이내 | GGS 검토용 초안 제공 |
| Early Warning 법정기한 | GGS 확정 M-T0 + 최대 24시간 | GGS 승인·제출 상태 확인 및 지원 |
| 72시간 통지 법정기한 | GGS 확정 M-T0 + 최대 72시간 | GGS 승인·제출 상태 확인 및 지원 |

M-T0 미확정 시 Provisional M-T0로 24시간·72시간 내부 마감도 관리하되, 이를 확정 법정기한으로 표기하지 않습니다. AEV와 SI가 모두 해당하면 유형별 기준시각·기한을 구분합니다. 계약/SLA가 더 짧은 지원·통보 목표를 정하면 그 기한과 근거를 기록하여 우선 적용합니다.

GGS의 응답이 없더라도 반복 상향 보고와 전달 증적을 남기고 미완료 조치의 담당자·기한·재검토 시점을 관리합니다. Mechatro는 GGS 승인 없이 보고 여부를 확정하거나 제출하지 않습니다. Mechatro CEO의 조건부 사업 승인이 GGS 통보·법정 보고 준비·긴급 완화를 지연시키지 않도록 합니다.

## 6. 기준시각과 변경 이력

다음 시각과 근거를 보고 유형별로 기록하거나 PSIRT Issue·접수기록의 해당 위치와 연결합니다.

- Issue의 관련 사실을 Mechatro가 최초로 인지한 P-T0
- 각 신고·탐지의 접수별 P-T0와 PSIRT ID
- GGS 최초 통보시각, 수신자 및 수신확인 증적
- GGS가 확정한 M-T0, 확정자와 근거
- M-T0 미확정 시 Provisional M-T0, 선정 근거와 확인 요청
- 내부 상향 보고·Mechatro 권고·초안 준비 완료 시각
- GGS 결정·승인 시각, 결정자·승인자, 승인 대상 버전과 범위
- 실제 제출자·제출 권한·제출시각, 대행 시 서면 위임과 사건별 승인
- 접수 확인 시각과 증적 또는 확인 대기 상태
- 시정·완화조치 제공 가능시각과 근거
- 24시간·72시간·최종보고의 법정기한, 내부 마감 및 실제 제출시각
- 중간보고 요청·기한·승인·제출시각(해당 시)

시각은 KST를 기본으로 하며 초 단위 ISO 8601 확장 형식(`YYYY-MM-DDTHH:mm:ss+09:00`)으로 기록합니다. UTC 변환은 필요한 경우에만 수행합니다. 예:

```text
2026-09-11T09:30:00+09:00
```

접수별 P-T0는 이번 신고·탐지를 인지한 시각이며, 중복 신고에도 기존 Issue P-T0를 복사하지 않습니다. Issue P-T0는 최초 인지 시각으로 유지하고 Issue 생성시각이나 이후 중복 접수시각으로 덮어쓰지 않습니다. 추가 정보의 인지·GGS 전달 시각은 별도 이력으로 남깁니다.

기준시각·기한·보고 유형·결정·상태를 정정할 때에는 변경 전후 값, 사유, 증적, 변경자·변경시각과 기한 영향을 기록합니다. 중복 접수나 새 Issue 등록만으로 동일 보고 대상의 기존 M-T0 또는 보고 기한을 다시 시작하지 않습니다. 관련 Issue의 P-T0와 보고 이력을 보존하고 상호 참조합니다.

## 7. 제출 증적

Evidence Repository의 `06-notification/`에 다음 자료를 보존하거나 GGS 보관 위치를 참조합니다. 준비·승인·제출 증적은 생성 시점부터 연결하며 6단계 진입을 기다리지 않습니다.

- PSIRT ID(`PSIRT-YYYY-NNNN`), PSIRT Issue 링크, 관련 접수·대표 Issue 참조와 보고 유형·단계 (기존 Intake 기록은 원래 ID·링크 유지)
- 실제 제출본의 위치·버전, SRP 사건·제출 참조번호 및 제출시각
- GGS 결정자·승인자·결정/승인 시각·승인 근거·승인 대상 버전과 범위
- 실제 제출자·제출 권한, 대행 시 유효한 서면 위임의 범위와 사건별 승인
- 접수 확인 시각·receipt, 또는 GGS 보관 위치·확인자·확인시각·접근/제공 절차
- 관련 Patch/Commit/Release ID와 조치 제공 가능시각의 근거
- 중간보고 요청·승인·실제 제출본·receipt와 후속 요청 이력

receipt가 아직 없으면 수신확인 대기 상태, 후속 담당자·기한을 기록합니다. 제출 상태만으로 접수 증적 확인까지 완료한 것으로 처리하지 않습니다. 메타데이터·접근등급·무결성 관리는 [증적 관리 지침](../common/evidence-management_ko.md)을 따릅니다.

## 8. 정보가 불완전한 경우

Mechatro는 확인된 정보와 미확인 사항을 구분하여 GGS에 전달하고 후속 자료를 갱신합니다. 근거 없는 단정이나 추정값을 사실처럼 작성하지 않습니다. 미확인 사항에는 담당자·기한·재검토 시점을 지정하고, 지연이 대응·보고 기한에 영향을 주면 Leader와 GGS에 상향 보고합니다.

AEV/SI 가능성이 합리적으로 의심되면 `Under Review`에서도 Fast Track과 초안 준비를 유지합니다. M-T0 확인 지연은 Provisional M-T0에 따른 내부 마감 관리를 중단하는 사유가 아닙니다. 제출 내용과 시점, 보고 대상 여부의 최종 결정은 GGS가 수행합니다.

## 9. 표준 서식과 수동 제출 추적

CRA 후보를 인지하면 PSIRT Issue 또는 접수기록에 [CRA 제출 추적 기록](../../templates/cra-fast-track/submission-tracking_ko.md)을 작성·연결합니다. 담당자는 다음 절차로 기한·승인·제출·접수 증적을 수동으로 관리합니다.

1. 보고 유형, GGS 결정 상태, 기준시각·근거와 추적 담당자를 기록합니다. Issue 등록 전에도 확보한 접수 자료로 보고 준비·긴급 통보를 시작하며 등록 후 같은 Issue에 기록을 연결합니다.
2. 법정기한과 내부 목표·임시 마감을 구분하여 계산하고 적용 계약/SLA와 계산 근거를 기록합니다. AEV 최종보고는 조치 제공 가능시각부터 14일, SI 최종보고는 실제 72시간 사고 통지 제출시각부터 달력상 1개월로 계산합니다.
3. 초안·GGS 승인 대상 버전과 범위·제출 권한을 확인하고, 실제 제출 후 제출본·제출자·제출시각·SRP 참조·receipt를 연결합니다.
4. 미완료·승인 지연·접수 확인 대기·중간보고 요청은 담당자·기한·다음 검토시각을 기록하고 반복 확인합니다. 기한 임박·초과 또는 기한에 영향을 주는 장애는 Leader와 GGS에 상향 보고하며 증적을 남깁니다.
5. 기준시각·기한·보고 유형·상태를 변경할 때에는 기존 기록을 삭제하지 않고 변경 이력을 보존합니다.

### 보고 유형과 상태

AEV와 SI가 모두 해당하는 `Both`에서는 두 유형의 기준시각·기한·승인·제출·receipt를 독립적으로 추적합니다. 같은 제출이 두 유형을 포함해도 각각의 보고 범위를 충족하는지 확인하고 참조를 연결합니다. AEV의 조치 제공 가능시각과 SI의 실제 72시간 사고 통지 제출시각은 서로 대체하지 않습니다.

선택 항목은 실제 상태 하나만 남깁니다.

- `Not Started`: 보고 준비를 시작하지 않은 상태
- `Drafting`: 초안 작성·보완 중
- `Awaiting Approval`: GGS 승인 대기 중
- `Submitted`: 실제 제출 완료. 제출자·시각·제출본을 연결하고 receipt 대기는 별도 추적
- `Not Required`: GGS가 해당 보고가 불필요하다고 결정한 상태. 결정자·시각·근거·승인 기록 연결

`Under Review`는 GGS 보고 여부의 검토 상태이며 위 제출 상태와 구분합니다. 제출 추적의 완료 여부는 상태 문구만으로 판단하지 않고 승인·제출 권한·실제 제출본·receipt를 확인합니다. 미완료 필수 보고·조치가 있으면 Issue를 종결하지 않으며, CRA 제출만으로 자동 종결하지 않습니다.

### 보고 초안 서식

- [24시간 초기 경고](../../templates/cra-fast-track/early-warning_ko.md)
- [72시간 취약점·사고 통지](../../templates/cra-fast-track/72h-notification_ko.md)
- [AEV 최종보고](../../templates/cra-fast-track/actively-exploited-vulnerability-final-report_ko.md)
- [SI 최종보고](../../templates/cra-fast-track/severe-incident-final-report_ko.md)

GitHub Issue에는 진행 상태와 제한된 증적 위치만 기록합니다. 공격 세부정보, 고객정보, SRP 인증정보 및 민감한 제출 원문은 Evidence Repository에 보관합니다.

## 10. 운영 준비 점검

보고 의무 적용 기간에는 Manufacturer(GGS)와 다음 운영 준비 상태를 유지하고 정기적으로 확인합니다.

- CRA Single Reporting Platform 조직 등록 및 접근 가능 여부
- Primary/Backup 제출자와 계정 복구 절차
- Manufacturer(GGS) 최종 승인자와 대체 승인자
- Provider(Mechatro)가 제출을 대행할 경우 유효한 서면 위임과 건별 승인
- Manufacturer(GGS)의 main establishment 및 coordinator CSIRT 확인
- 휴일·야간 연락과 플랫폼 장애 시 Escalation 경로
- 제출본과 receipt의 Evidence Repository 보존 위치
- 정기 tabletop exercise 또는 모의 제출 준비 점검 결과
