# FIELDNOTE 연결 검증 — 2026-11-16

상태 verifying. 소스 수정 및 집중 검증 완료, 공개 검증은 배포 담당이 수행한다.

- 변경: app.js의 초기 URL 선택과 이미지 자동 로드 저장 보호, 새 vehicle-link.mjs, URL 회귀검사 3건.
- 명령: `node --check public/sightline-app/app.js` 성공.
- 명령: `node --test scripts/test-sightline-links.mjs scripts/test-sightline-measurement.mjs scripts/test-sightline-pdf.mjs` 22/22 통과, 실패/skip 0.
- 유효한 vehicle ID만 기존 프로젝트 로드 후 세션 선택에 적용한다. 초기 이미지 로드가 저장된 선택을 덮어쓰지 않으며 사용자가 편집/차량 선택을 하면 기존 자동 저장을 이어간다.
- 소스는 public/sightline-app 아래의 독립 정적 JavaScript다. 배포 경로는 기존 gh-pages의 versions/v7/sightline-app이며 해당 app.js와 신규 vehicle-link.mjs 두 파일이 배포 대상이다.
- 공개 검증 대상: https://defense-astra.github.io/versions/v7/sightline-app/index.html?vehicle=piranha5
- React 전체 빌드와 전수 UI 검증은 수행하지 않았다. 기존 계산/PDF 집중 검사와 문법 검사를 수행했다. 공개 URL 선택·새로고침은 배포 후 확인한다.
