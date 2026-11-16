# FIELDNOTE 장비별 시야각 연결

2026-11-16 사용자 승인 범위의 연결 기능. 상태 planned → executing.

- 목표: 공식 시야각 앱의 `?vehicle=<id>` 주소에서 해당 차량을 선택한다.
- 수정 파일: public/sightline-app/app.js, vehicle-link.mjs, 집중 Node 검사와 상태·증거 문서.
- 영향: 외부 링크로 진입한 세션의 활성 차량. 기존 저장 자료를 읽은 다음 유효한 차량 ID만 적용한다. 초기 진입만으로 localStorage를 쓰지 않는다.
- 위험: 미등록 ID, 저장된 비교 슬롯의 중복, 새로고침 후 다른 차량 선택. ID 검증 및 세션 단일 차량 선택으로 처리한다.
- 검증: node --check, 기존 시야각 계산/PDF 검사와 URL 선택 집중 검사, 배포 후 공개 주소에서 대상 차량 및 새로고침 확인.
