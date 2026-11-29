# PSIRT Roles and RACI

![PSIRT 조직도](psirt-organization-chart.png)

## 1. 역할 정의

### Manufacturer(GGS) Owner / Approver

제조자로서 제품 영향, 위험수용, 사용자 통지, CRA 보고 및 사업 조치의 최종 결정·승인자입니다.

### Provider(Mechatro) CEO

Provider(Mechatro)의 중대한 사업·계약·비용·자원 투입 및 Mechatro 명의의 중대한 대외 발표를 승인합니다. Manufacturer(GGS)의 제품 영향, 위험수용, 사용자 통지 및 CRA 보고에 관한 최종 결정을 대신하지 않습니다.

### PSIRT Leader / Incident Manager

Provider(Mechatro) 내부 Incident의 Accountable 역할을 가지며 우선순위, 소집, 기술적 예비 판단, Manufacturer(GGS) Escalation과 산출물 종결을 총괄합니다.

### PSIRT Engineer (Primary)

양춘석이 상시 Issue Owner로서 접수부터 종결까지 PSIRT Issue를 추적합니다. 정상 운영 중에는 Primary가 기술 분석과 기록을 주도합니다.

### PSIRT Engineer (Alternate)

서강열은 Primary 부재 기간에만 대체합니다. PSIRT Leader가 Alternate를 Acting Issue Owner로 활성화하고 전환 사유, 효력 발생 일시 및 인계 참조를 PSIRT Issue에 기록합니다. Primary 복귀 시 책임을 다시 인계하고 복귀 일시를 기록합니다. 활성 Issue Owner는 한 시점에 한 명만 유지합니다.

### R&D

기술 분석을 지원하고 수정/완화 구현을 책임집니다.

### QA

수정 결과와 Regression을 검증합니다.

### CS

Manufacturer(GGS)와의 접점, Provider(Mechatro)-to-Manufacturer(GGS) 통지 및 문의 이력을 관리합니다. 공식 보안 메일함의 지정 수신자로서 필요한 연락 업무를 지원하지만 메일함을 소유하거나 Provider(Mechatro) 내부 기술 권고·사건 처리 결정을 담당하지 않습니다. 최종 사용자 통지는 Manufacturer(GGS) 승인에 따라 지원합니다.

## 1.1 현행 역할 담당자

| 역할                       | 담당자 / 연락처                                 |
| -------------------------- | ----------------------------------------------- |
| Provider(Mechatro) CEO     | CEO 직책자                                      |
| PSIRT Leader               | 김동율                                          |
| PSIRT Engineer (Primary)   | 양춘석                                          |
| PSIRT Engineer (Alternate) | 서강열                                          |
| CS                         | 곽동우                                          |
| Single Point of Contact    | security@mechatro.co.kr (PSIRT Core 소유·운영) |

### 1.2 공식 보안 메일함 운영

- **security@mechatro.co.kr**은 Provider(Mechatro)의 공식 제품 보안 접수 주소이며 PSIRT Core가 소유·운영합니다.
- 수신 메일은 PSIRT Leader, PSIRT Engineer(Primary), PSIRT Engineer(Alternate) 및 CS 담당자에게 자동 전달됩니다.
- PSIRT Core는 접수 분류, 기술 분석, Issue Owner 지정 및 Provider(Mechatro) 내부 기술 권고·사건 처리 결정을 담당합니다. 제품 영향, 위험수용, 사용자 통지 및 CRA 보고의 최종 결정은 Manufacturer(GGS)가 담당합니다.
- CS는 GGS 연락, 통지 및 문의 이력을 관리하며, 자동 전달 수신은 이러한 연락 지원을 위한 것입니다.

### 1.3 비상 대행 및 외부 자문 역할(상시 조직도 외)

- PSIRT Leader의 Deputy는 상시 조직 직책이 아니며, Leader 부재 시 사전 지정과 대행 기록을 전제로 Accountable 권한을 한시적으로 대행합니다.
- Manufacturer(GGS)의 대체 승인자는 GGS가 법정 보고 연속성을 위해 지정하는 외부 대응 관계자이며, Provider(Mechatro) 상시 조직에 포함되지 않습니다.
- 외부 전문 법률 자문은 필요 시 CEO가 별도로 선정하는 자문 역할이며, PSIRT RACI상의 수행·승인 권한이나 Manufacturer(GGS)의 최종 결정권을 갖지 않습니다.

## 2. 7단계 RACI

| 단계          | Manufacturer(GGS) | Provider(Mechatro) CEO | Provider(Mechatro) Leader | Engineer | R&D | QA | CS |
| ------------- | ----------------- | ---------------------- | ------------------------- | -------- | --- | -- | -- |
| 1. 접수/분류  | I/C               | I                      | A                         | R        | I   | I  | C  |
| 2. 분석       | C                 | I                      | A                         | R        | R/C | C  | I  |
| 3. 판단       | A                 | I/A†                  | R                         | R        | C   | C  | I  |
| 4. 수정·완화 | A/C               | I/A†                  | A                         | C        | R   | C  | I  |
| 5. 검증       | A/C               | I                      | A                         | C        | C   | R  | I  |
| 6. 통지       | A/R               | I/A†                  | R                         | C        | C   | C  | R  |
| 7. 종결       | A/C               | I                      | A                         | R        | C   | C  | C  |

- **R (Responsible):**실제 수행 책임
- **A (Accountable):**최종 책임/승인
- **C (Consulted):**협의
- **I (Informed):**통보
- `†`: Provider(Mechatro)의 중대한 사업·계약·비용·자원 투입 또는 Mechatro 명의의 중대한 대외 발표 결정이 필요한 경우에만 CEO의 A를 적용하며, 그 외에는 I로 적용

## 3. 운영 원칙

- 한 단계에서 동일한 의사결정 영역의 최종 Accountable은 한 명/한 역할로 명확히 합니다. Manufacturer(GGS), PSIRT Leader 및 CEO의 Accountable은 각각 제조자 결정, PSIRT 서비스 수행, Provider 사업 결정이라는 서로 다른 의사결정 영역에 적용됩니다.
- `Manufacturer(GGS)`의 A는 제조자 법적·제품 결정에 대한 책임이고, `Provider(Mechatro) Leader`의 A는 Provider(Mechatro) 서비스 수행 및 산출물 품질에 대한 책임이며, `Provider(Mechatro) CEO`의 A†는 Provider(Mechatro)의 중대한 사업 결정에만 적용됩니다.
- PSIRT Leader는 긴급 완화, 기술 분석 및 Manufacturer(GGS) 통보를 CEO 승인 이전에도 수행할 수 있습니다. CEO 승인은 Manufacturer(GGS)의 법정 기한이나 긴급 보안조치를 지연시키지 않습니다.
- RACI의 `Engineer`는 활성 Issue Owner를 의미합니다. 정상 운영 중에는 Primary, 공식 대행 활성화 기간에는 Alternate가 해당 역할을 수행합니다.
- R&D가 수정한 결과는 QA 또는 독립 검증자가 검증해야 합니다.
- Provider(Mechatro)는 Manufacturer(GGS)가 제공한 지정 연락처와 대체 승인자를 사용하고, 연락 실패 시 사용할 Escalation 경로를 유지합니다.
