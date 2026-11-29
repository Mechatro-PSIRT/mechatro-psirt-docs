# PSIRT 보존 정책

## 1. 목적

PSIRT Issue와 관련된 기술적 판단, 수정·완화, 검증, 통지, 규제 보고의 감사 추적성을 장기간 유지합니다.

## 2. 기본 보존기간

PSIRT 사건 기록과 관련 증적은 원칙적으로 **최소 10년** 보존하는 것을 내부 기본값으로 합니다. 다만 제품의 지원기간, 계약, 제품책임, 규제 또는 회사 보존정책이 더 긴 기간을 요구하면 더 긴 기간을 적용합니다.

CRA Regulation (EU) 2024/2847 Article 13(13)에 따른 기술문서와 EU 적합성 선언의 보존 의무는 CRA상 Manufacturer(GGS)에 적용됩니다. PSIRT 사건 증적 전체가 모두 해당 'technical documentation'이라고 단정하지는 않지만, Provider(Mechatro)는 Manufacturer(GGS)의 적합성 입증 지원 및 계약상 추적성을 위해 최소 10년을 내부 기본값으로 채택합니다. 계약, 개인정보 또는 Manufacturer(GGS)의 지시와 충돌하면 PSIRT Leader가 CEO에게 Escalation하고, 필요 시 CEO가 별도로 결정한 외부 전문 자문을 거쳐 적용 기준을 기록합니다.

공식 원문: https://eur-lex.europa.eu/eli/reg/2024/2847/oj/eng

## 3. 보존 기산점

운영상 기본 기산점은 `Closure / Transfer Outcome`에 기록한 실제 Issue 종결 시각으로 하되, 해당 자료가 특정 제품의 CRA 기술문서 또는 적합성 증적의 일부라면 제품 출시/지원기간 기준을 함께 적용하여 더 긴 기간을 선택합니다.

## 4. 보존 대상

- PSIRT Issue export 또는 변경 이력
- Analysis/Decision/Verification/Closure 기록
- Manufacturer(GGS) 전달·승인 기록과 최종 사용자/규제기관 통지본 또는 Manufacturer(GGS) 보관 참조
- 해당 시 Provider(Mechatro) CEO의 중대한 사업 결정 및 Mechatro 명의의 대외 발표 승인 기록
- 제출 receipt/acknowledgement
- 수정 Commit/PR/Release 참조
- Evidence Manifest
- PSIRT 정책 및 SOP의 해당 시점 버전

## 5. 파기

보존기간 종료 후에도 다음 조건을 확인하기 전에는 파기하지 않습니다.

- 진행 중인 소송/분쟁/조사 없음
- 규제기관 또는 Manufacturer(GGS)의 Legal Hold 없음
- 지원기간/계약상 보존 의무 종료
- 동일 증적이 다른 활성 Issue 또는 적합성 문서에서 참조되지 않음

파기 시 대상, 승인자, 일자, 방법을 기록합니다.
