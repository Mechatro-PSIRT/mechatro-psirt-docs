# Mechatro PSIRT

언어: **한국어** | [English](README.md)

Mechatro의 제품 보안 취약점 및 보안사고 대응을 위한 내부 운영 저장소입니다.  
Product Security Incident Response Team(PSIRT)의 정책, 운영 절차, 사건 기록 서식과 교육 자료를 관리합니다.  
GitHub의 PSIRT Issue로 제품 보안 사건을 등록하고, 담당자·진행 단계·판단·기한·증적 참조를 기록하며 관리합니다.

## 시작하기

- [PSIRT 운영 절차서 v0.5](docs/common/PSIRT-Operating-Procedure-v0.5_ko.md): 전체 운영 기준과 단계별 완료 조건
- [단계별 문서 안내](docs/README_ko.md): 수행 지침과 공통 정책
- [보조 자료·제출 서식 안내](templates/README_ko.md): 필요한 상세 기술·증적 자료와 통지·CRA 제출 서식
- [역할 및 RACI](docs/common/roles-and-raci_ko.md), [역할별 행동 지침](docs/common/role-based-action-guide_ko.md): 담당자별 책임과 수행사항

운영 절차서 v0.5은 현재 **승인 검토본**입니다. 시행일, 승인 및 제조자 연락망·통보 SLA 등 미확정 항목은 해당 절차서에서 확인합니다.

## 운영 역할

| 구분 | 역할 |
| --- | --- |
| Provider(Mechatro) | 제품 개발·생산 및 계약 범위의 PSIRT 지원. 접수·기술 분석, 수정·완화와 검증 지원, 보고자료 초안·증적 제공 및 제조자 상향 보고 |
| Manufacturer(GGS) | 자사 명칭·상표로 제품을 판매하는 제조자. 제품 영향, 위험수용, 사용자 통지 및 CRA 의무 보고의 최종 판단과 책임 |
| Mechatro CEO | Mechatro의 중대한 사업·계약·비용·자원 투입 및 Mechatro 명의의 중대한 대외 발표에 대한 조건부 승인 |

Mechatro CEO의 승인은 GGS의 최종 제품·보고 결정을 대신하지 않습니다. Mechatro가 GGS 명의의 외부 통지나 규제 제출을 대행할 때에는 서면 위임 범위와 사건별 승인을 기록합니다.

## PSIRT 7단계

| 단계 | 주요 활동 | 수행 지침 |
| --- | --- | --- |
| 1. 접수·분류 | 신고·탐지 기록, 대상 여부와 초기 위험 확인, Issue 등록 및 CRA 후보 평가 | [접수·분류](docs/01-intake-triage/README_ko.md) |
| 2. 분석 | 재현, 기술 증적 수집, 제품 영향 및 위험평가 갱신 | [분석](docs/02-analysis/README_ko.md) |
| 3. 판단 | 심각도·우선순위 평가, 대응 및 CRA 보고 결정 기록 | [판단](docs/03-decision/README_ko.md) |
| 4. 수정·완화 | 수정·업데이트, 완화책 및 제품 저장소 변경 참조 기록 | [수정·완화](docs/04-remediation/README_ko.md) |
| 5. 검증 | 수정 효과 시험, 검증 증적 및 릴리스 승인 기록 | [검증](docs/05-verification/README_ko.md) |
| 6. 통지 | 제조자·사용자 통지 지원, 승인·제출 및 소통 이력 기록 | [통지](docs/06-notification/README_ko.md) |
| 7. 종결 | 종결 검토, 증적 보존 및 개선조치 기록 | [종결](docs/07-closure/README_ko.md) |

**CRA Fast Track은 어느 단계에서든 개시하여 7단계 절차와 병행합니다.** CRA 후보는 Issue 생성이나 분석 완료, 6단계 진입을 기다리지 않고 PSIRT Leader와 GGS에 즉시 상향 보고합니다. 상세 기준과 서식은 [CRA 보고 지침](docs/cra-fast-track/cra-reporting_ko.md)과 [제출 추적 서식](templates/cra-fast-track/submission-tracking_ko.md)을 확인합니다.

## 사건 등록과 추적

1. GitHub의 **New issue → PSIRT Issue** 양식으로 신고·탐지마다 새 Issue와 `PSIRT-YYYY-NNNN` 식별자를 준비합니다. 중복·비대상도 접수하며 정기 스캔의 동일 후보 재확인은 새 접수와 구분합니다.
2. 생성 후 제목과 사이드바 ID, Issue Owner·Disposition·출처·Severity·Priority, Assignees·Type·PSIRT Tracker 연결 및 본문의 접수·인지 시각·다음 조치 기한을 확인합니다. 자동 기본값은 실제 접수 내용과 근거에 맞게 정정합니다.
3. 초기 평가·분류·AEV/SI 판단을 기록하고 신규 대응은 같은 Issue에서 계속 추적합니다. 중복은 대표 Issue와 상호 연결하여 새 정보의 반영·인계 결과를 남기고 비대상은 근거·이관 또는 접수 종결 결과를 기록합니다.
4. 에이전트의 수정안은 사용자가 검토하여 명시적으로 반영을 승인한 뒤 적용합니다. 통보·종결·규제 제출은 별도 수행 증적을 남깁니다. 상세 기준은 [운영 절차서 §7.1](docs/common/PSIRT-Operating-Procedure-v0.5_ko.md#71-1단계--접수분류-intake--triage)을 따릅니다.

실제 대응은 **1 PSIRT Issue = 1 PSIRT ID = 1 GitHub Issue = 1 Evidence Folder**로 관리합니다. 중복 접수와 대표 Issue는 각각의 PSIRT ID로 연결하며 GitHub Issue 번호(`#123`)는 이를 대체하지 않습니다. 제목에서 필드로 ID를 복사하는 자동화는 순번 발급이 아닙니다. CVE 등록 에이전트는 명시적 등록 요청 범위에서 순차 ID를 배정하고 등록 결과를 남깁니다. 기존 Intake·Case 기록은 원래 ID·연결·시각·증적 구조를 유지합니다.

## 저장소 구성

| 경로 | 내용 |
| --- | --- |
| [docs/](docs/README_ko.md) | 7단계별 지침, 공통 정책·운영 절차서·RACI·흐름도 및 CRA Fast Track 지침 |
| [templates/](templates/README_ko.md) | 필요 시 사용하는 상세 기술·시험·증적 자료, 통지문 초안 및 CRA 보고·추적 서식 |

RACI와 흐름도는 다음 자료를 참고합니다.

- [RACI 설명 자료](docs/common/PSIRT-RACI-Explanation_ko.md)
- [7단계 흐름도](docs/common/PSIRT-7-Step-Flowchart-v0.5_ko.pptx)
## 보안 및 증적 관리

제품 취약점 신고를 위한 Mechatro 공식 보안 연락처는 **security@mechatro.co.kr**입니다. GitHub Issue는 내부 추적에 사용하며 외부 공개 신고 채널로 사용하지 않습니다.

- Issue에는 필요한 최소 정보와 제한된 Evidence Repository의 참조 위치를 기록합니다.
- 비밀번호, API 토큰, 비밀키, 개인정보, 민감한 원본 로그·패킷 캡처·메모리 덤프, exploit binary 및 고위험 PoC 원본은 커밋하지 않습니다.
- 제품 코드 수정은 해당 제품 저장소에서 수행하고, 이 저장소에는 commit·PR 링크와 판단·검증 이력을 남깁니다.
- 저장소 접근은 최소권한 원칙을 적용합니다. 외부 공개 또는 다른 저장소로 복사하기 전에는 PSIRT Leader 승인을 받습니다.
- 비밀정보가 커밋되면 즉시 폐기·회전하고 PSIRT Leader에게 알린 뒤 노출 범위를 확인합니다.

자세한 기준은 [PSIRT 정책](docs/common/psirt-policy_ko.md), [증적 관리](docs/common/evidence-management_ko.md), [보존 정책](docs/common/retention-policy_ko.md)을 따릅니다.

## 문서 변경

정책·절차·서식 변경은 작업 브랜치에서 수행하고 변경 목적과 영향을 기록한 Pull Request로 검토합니다. PSIRT Leader 또는 지정 검토자의 승인 후 `main`에 병합합니다.

검토 시 7단계 절차와의 일관성, CRA 관련 영향, Mechatro와 GGS의 책임 구분, 기존 사건 기록·증적 구조와의 호환성을 확인합니다.
