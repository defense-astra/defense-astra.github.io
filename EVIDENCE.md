# 2026-10-16 V6 검증 및 공개 완료

- 상태: completed. 승인 범위: 10월 이슈, 개선 의견 복사, PC 지도 여백.
- 빌드: node scripts/build-public-release.mjs 성공. TypeScript/Vite 및 V6/V5/V4 패키징 통과. 의견 경로 HTML과 /versions/v6/assets/ 경로 확인.
- 테스트: Vitest 7개 파일·33개 테스트 통과. 복사 성공/권한 실패/공백 입력/초안 보존과 10월 데이터 참조 검사 포함. 마지막 링크 수정 후 재실행 통과.
- 린트: ESLint 통과. 마지막 링크 수정 후 재실행 통과.
- 데이터: npm run validate:data는 tsx CLI의 IPC 소켓 EPERM으로 실패. node --import tsx scripts/validate-data.mjs로 같은 스크립트를 실행하여 15 장비/30 파생형/23 부품/7 기술/7 사례/6 관점/8 참고자료 검증 성공.
- 원본 보존: V5 36개 파일의 SHA-256이 매니페스트와 일치. 공개 V5 트리 3e8176be45a46a0cce8060f8420bb92501cc5e6c, V4 트리 8682f8bf3a164119502c09c95fe2d38bdf90a42b를 그대로 재사용.
- 공개 커밋: 최초 V6 79208001ea1eb6cf07b4767327e64c3287f0bbeb → 링크 수정 fea1f0c74f1b4c874b514ae604aca40b34014d9f. 실제 사이트의 index-DqT_LdSa.js 확인.
- 실제 Chrome 1363×936: 지도 높이 634.47px, 3열 영역 636.47px. 기존 V5 지도 약 4120px에 비해 과대 높이 해소. 가로 넘침 없음, OSM 타일/지역 라벨/12개 사례 마커 표시.
- 검색: 전체 15종, '독일 8x8' 검색으로 Boxer 1건. 자료 현황은 공개 출처 55건.
- 최신 이슈: 10월 4건·9월 4건·전체 기간 10건 확인. 연표에 10월 발표 연결. 기존 9월 검토일 유지.
- 의견 복사: 한글과 줄바꿈이 포함된 테스트 의견을 실제 클립보드에서 읽어 미리보기와 완전 일치 확인. 선택 장비·버전·한국 날짜 포함. 메뉴 이동과 새로고침 후 초안 복원 확인.
- 발견/수정: 관련 링크가 /feedback으로 기록되는 오류를 history 변경 전 캡처로 수정. 최종 배포에서 /insights → /feedback 이동 시 /insights 주소 유지 및 복사 일치 확인. 테스트 초안은 이후 비움.
- 경로: https://defense-astra.github.io/ → /versions/v6/ 전환, /versions/v6/feedback 직접 열기, /versions/의 V6/V5/V4 표시와 V5 링크 연결 확인.
- 검증 한계: 실제 휴대폰, 전체 3D/GLB 내보내기 재검증 및 로컬 브라우저 E2E 스크립트 실행은 하지 않음. 기존 3D 청크 500kB 초과 경고 잔존. 외부 지도/이미지는 해당 제공자의 상태에 의존.

# 2026-10-16 Defense Astra 주소 이전

- 상태: completed. 사용자 승인에 따라 defense-astra 조직을 생성하고 기존 저장소의 main/gh-pages 및 변경 이력을 가져왔다.
- 목표: https://defense-astra.github.io/ (최신 v5, v4/v3 보관). 기존 개인 저장소는 유지한다.
- 계획: 공개 파일의 /defense-trends-web/ 접두사를 /로 변경하고, 재빌드 기본 경로 및 README 링크를 새 조직에 맞춘다. 데이터·기능 구조는 유지한다.
- 공개 브랜치: f351069431471822b9207dc491b2817c2dab3744. Pages: gh-pages 루트, HTTPS.
- 검증: node scripts/build-public-release.mjs 성공(v5/v4/v3), npm test 28개 통과, npm run lint 통과. 실제 Chrome에서 루트→v5 이동, 독일 8x8→Boxer 1건, Boxer 상세, 버전 목록 및 새 GitHub 링크 확인.
- 한계: 주소 이전 범위의 검증이며, 3D 전체 기능·외부 이미지/지도 서비스의 전수 재검증은 수행하지 않았다.

# v5 공개 검증 완료

- 공개 URL: https://qkfhvnfrl-ux.github.io/defense-trends-web/versions/v5/
- Pages 실행 36731676575 성공, 산출물 850ccbc4fac7d1dc4f1d6b41dcf560184f86d256.
- 실제 Chrome: OSM 타일 배경 정상, 사례 마커 12개, Stryker 사례 팝업 및 확대 타일 확인. API KEY REQUIRED 대체 이미지 없음.
- 기존 v4/v3 공개 산출물은 변경하지 않음. 3D WebGL 환경 제약은 지도 수정과 별도.

# 2026-09-30 v5 지도 복구

- CARTO 무키 타일에서 API KEY REQUIRED 이미지 재현. OpenStreetMap 표준 타일 URL 및 attribution으로 교체.
- node scripts/build-public-release.mjs 성공(v5/v4/v3); npm test 28개 통과; npm run lint 통과.
- v4 원본 공개 산출물을 보관하고 복구 경로 유지. 실제 v5 브라우저에서 지도 배경, 지역 라벨, 사례 팝업, 확대 후 OSM 타일 표시 확인. Pages 36731676575 completed/success.

# 2026-09-11 GitHub v4 공개 배포

- 소스 commit bec45475a3b57353a97d4663fc081012450e37d9, main 및 release/v4 저장 확인.
- Pages commit 069b213d33c519ad886392fa742beb8ca7c63bb0.
- Pages workflow 34563747353 completed / success, 대상 SHA 일치 확인.
- 공개 빌드 성공, ESLint 통과, 3개 버전의 HTML 자산 경로·중복 접두어 부재 검사 통과.
- 직접 HTTP 해시 검증은 네트워크 승인 취소로 미완료. web 공개 URL 조회도 도구의 열기 제한으로 실패. 배포 완료는 GitHub Pages 성공 상태에 근거한다. 브라우저 클릭 검증은 사용자 수행.

# 2026-09-10 v4 게시 성공

- 원본 commit: 5d7e01f18cbef8a8c434ce9b531f6b061078484b.
- 저장 버전: appgprj_6aa1d395b1908191b4260843e8117c44~appgver_be3b3d928f4c8191a812659031cdcc1f.
- 배포: appgdep_6aa24abec1648191b6b8019b8224c0eb, succeeded.
- URL: https://hoseung-equipment-review.tko-korean.chatgpt.site/versions/v4/
- 본인 전용 배포 검사 통과. 공개 GitHub Pages v3는 변경하지 않음.
- 실제 배포 아카이브에 v2/v3/v4 포함, v1 미포함 확인.

# 2026-09-10 v4 검증

- node node_modules/vitest/vitest.mjs run: 5개 파일 28개 테스트 통과. PDF HTML 탈출/실행 URL 차단, 파생형 기본 제원 구분 포함.
- node node_modules/eslint/bin/eslint.js .: 통과.
- Sites build-site.mjs: TypeScript, Vite 및 3개 버전 패키징 통과. PDF 테스트 JSON 타입 캐스팅 오류 1건 수정 후 통과.
- v2/v3 아카이브 해시 및 버전별 HTML 자산 경로 검사 통과. 잔존 v1 출력 제거, 원본 아카이브는 보존.
- 사진 URL 13건 조회: 5건 image/jpeg 정상, 나머지는 404/502/시간 초과 또는 HTML 응답. 사진 실패 안내와 원문 링크 제공. 일부 원본 서버 접근은 환경별 차이가 있을 수 있음.
- 신규 날짜 확인: 영국 국방부 Challenger 3 계약 발표 2021-05-07, 148대, £800m. 2026-09-10 원문 확인.
- 기존 6건 연표는 2026-09-09 확인 자료. 배치 근거 없는 사건은 배치로 변환하지 않음.
- 사용자 방침에 따라 브라우저 클릭/시각 및 실제 PDF 저장 확인은 수행하지 않음. 3D 청크 크기 경고는 잔존.

# 2026-09-10 v3 공개 배포 검증

- 상태: completed. Pages commit e211a7fdc356b99cab10edbb5323b7f4ab54b940.
- Pages workflow 34434589481 completed / success, 대상 SHA 일치.
- node scripts/build-public-release.mjs: TypeScript 및 Vite 통과.
- 공개 루트, v3 HTML, insights HTML, JS/CSS 3개, JSON 9개: 15건 모두 HTTP 200 및 로컬 SHA-256 일치.
- 모든 생성 HTML의 자산 경로 검사 및 원본 JSON 바이트 비교 통과. 공개 산출물에 v1/v2 없음.
- npm run lint: 생성 dist-public 제외 누락으로 최초 실패, ESLint 생성물 제외 후 통과. 기존 기능 테스트는 9월 9일 26개 통과 결과 유지; 이번에는 배포 경로만 변경.
- 이전 npm run build는 남아 있는 dist/versions 때문에 패키징 실패. 공개 배포는 독립 출력과 --emptyOutDir를 쓰는 재현 가능한 빌드로 해결.
- 남은 제한: 3D 지연 로딩 청크 크기 경고, 실제 클릭/시각 확인은 사용자 수행. 3D는 사진 참고 외형이며 실측 CAD가 아님.

# 2026-09-09 비공개 게시 완료

- URL: https://hoseung-equipment-review.tko-korean.chatgpt.site
- 소스: 5ca8718ddc441f7ebc0e1dcb94b99a9685344dff.
- 배포 appgdep_6aa1d7289c088191bf280ad2c4cff4b3 succeeded.
- 접근 재확인: current_user_role=owner, access_mode=custom, allowed_users=1, allowed_groups=0. 소유자 전용 배포 검증도 통과.
- v1/v2는 장비 확인일 이전 상태 유지, v3만 9종 설명 갱신. 3개 버전의 경로·데이터·아카이브 검사 통과.
- 공개 Pages 종료 커밋 a3d5d6531ebe3d8d35af26fd14111c9c0d0d88d3, workflow 34410175143 success. 현재 공개 트리는 종료 안내 HTML과 .nojekyll만 포함한다.
- 공개 URL 재조회: index.html HTTP 200 종료 안내, data/equipment.json 및 이전 3D JS HTTP 404 확인.
- GitHub 과거 소스와 커밋의 공개 설정은 별개로 유지됨.

# 2026-09-09 비공개 검토 버전 검증

- npm run test: 4개 파일 / 26개 통과.
- npm run lint: 미사용 technologies 매개변수를 수정한 후 통과.
- node --import tsx scripts/validate-data.mjs: 장비 15 / 파생형 30 / 기술 7 / 사례 7 등 참조·스키마 통과.
- 프로덕션 tsc/Vite 빌드 통과. 3D 청크 크기 경고는 비차단이며 지연 로딩을 유지한다.
- 이전 두 버전은 원래 소스 커밋에서 전용 base 경로로 빌드했다. SHA-256을 기록하고 패키징에서 검사한다.
- 3개 버전의 JS/CSS 경로, insights/sources/equipment 상세 파일, trailing slash 정규화 스크립트 확인.
- 최신 자료는 src/content/september-review.json과 각 레코드 sources에서 날짜·원문·확인 범위를 추적한다.
- 브라우저 시각/상호작용 검사는 수행하지 않았다. 사용자가 새 링크에서 확인할 예정.

# 2026-09-09 공개 배포 완료

- PR #2 병합: 252eee377c6d39e3d1a552637fb4ea76a7631a6d.
- gh-pages 배포: 142bb3caeb9eab86dbf024a68e8416b4e35a409f.
- GitHub Pages workflow 34379134872: completed / success 확인.
- 공개 index.html, 메인 JS, 지연 로딩 3D JS, CSS 모두 HTTP 200 및 로컬 빌드와 SHA-256 일치 확인. 배포 완료 전 조회의 구버전 HTML/404는 완료 후 재조회에서 해결됐다.
- URL: https://qkfhvnfrl-ux.github.io/defense-trends-web/

# 2026-09-09 차량 3D 및 사이트 반영

- 프로덕션 빌드(tsc + Vite 6.4.3), 단위 테스트 4개 파일/26개, lint, 데이터 검증 통과.
- 15개 기본형 + 27개 파생형의 유한 좌표/4개 부위/드로콜 수와 실제 GLB 바이너리 헤더·노드·메타데이터 검증 통과.
- 3D는 별도 지연 로딩 청크(655.30 kB, gzip 171.19 kB). 500 kB 경고는 비차단이며 남아 있다.
- 브라우저 렌더링 및 E2E 검사는 수행하지 않았다. 사진 기반 비례 추정이라 정밀 형상 일치를 보증하지 않는다.
- 명령: npm run test; npm run lint; node --import tsx scripts/validate-data.mjs; GITHUB_ACTIONS=true GITHUB_REPOSITORY=qkfhvnfrl-ux/defense-trends-web node /root/.codex/plugins/cache/openai-curated-remote/sites/0.1.52/scripts/build-site.mjs; node scripts/prepare-gh-pages.cjs.
- 초기 타입/임포트 및 effect 상태 변경 lint 오류를 수정한 후 위 검증이 통과했다.
- 검색 배포 f230da32c014e40c0cc3b166114dbeefc96222fb: Pages workflow 34330184814 성공, 공개 HTML HTTP 200 및 새 JS 연결 확인.

# 2026-09-09 검색 정확도 개선

## 작업 상태

completed — 구현 및 로컬 검증 완료. 브라우저 E2E 및 공개 사이트 배포는 수행하지 않았다.

## 수정 전 재현

main c5f6eb4fa74d39ba89363264a53f8b20cc2bce11의 검색 로직과 실제 equipment/variants JSON으로 확인했다.

| 검색어 | 수정 전 | 수정 후 |
| --- | --- | --- |
| 독일 8x8 | 0건 | boxer |
| 스트라이커 | 0건 | stryker |
| T90M | 0건 | t90m |
| Leopard2A7 | 0건 | leopard-2a7 |
| Boxer | boxer | boxer |
| 독일 8x8 스트라이커 | 0건 | 0건 |

## 실행 및 결과

- node /root/.codex/plugins/cache/openai-curated-remote/sites/0.1.52/scripts/build-site.mjs
  - 프로젝트의 npm run build (tsc -b && vite build) 실행 및 통과.
  - Vite 6.4.3, 161 modules, JS 434.07 kB / CSS 45.79 kB.
- npm run test: 3개 파일, 23개 테스트 통과.
  - 기존 데이터 스키마/참조/라우팅 테스트 5개 포함.
  - 새 검색 테스트 18개: 한글 별칭 11종, 여러 단어, 이름 정규화, 파생형, 분류, 불일치 및 기존 검색.
- npm run lint: 통과.
- node --import tsx scripts/validate-data.mjs: 통과.
  - 장비 15, 파생형 30, 부품 23, 기술 7, 사례 7, 개발 관점 6, 참고자료 8.
- 새 검색 함수를 실제 JSON과 별도로 실행해 위 검색 결과를 재확인했다.
- diff 검토: 기존 상세 필터, 정렬, URL, 후보/내보내기 로직과 package-lock.json 변경 없음.

## 확인된 오류와 해결

- 최초 build에서 테스트 JSON의 직접 타입 단언이 specs의 추론 타입과 맞지 않아 TS2352 발생.
  - 기존 Zod 스키마로 테스트 데이터를 파싱하도록 변경하고 build/test/lint 재실행 통과.
- npm run validate:data는 tsx CLI의 로컬 IPC 소켓 생성이 EPERM으로 거부되어 실행 실패.
  - 소켓을 생성하지 않는 node --import tsx로 동일한 검증 스크립트를 실행해 통과.
  - 권한 변경이나 실행 제한 해제는 수행하지 않았다.

## 검증 한계

- npm run quality 전체 및 브라우저 렌더링/E2E 검사는 실행하지 않았다.
- 검색 결과 정확도는 현재 제공되는 정적 데이터 범위의 키워드 일치를 의미하며 제원 자체를 새로 검증하지 않았다.

# 2026-06-20 필터 배지 개별 해제

## 작업 상태

completed

## 실행 명령어
```powershell
& "C:\Program Files\nodejs\npm.cmd" run typecheck
& "C:\Program Files\nodejs\npm.cmd" run lint
```

## 수정 내역

- `src/App.tsx`: 활성 필터 라벨을 개별 해제 액션이 있는 항목 배열로 변경
- `src/App.tsx`: 필터 배지를 버튼으로 렌더링하고 조건별 해제 처리 추가
- `src/styles.css`: 필터 배지 버튼 스타일 추가
- `scripts/verify-render.cjs`: 프리셋 배지 클릭 후 조건 해제/목록 복원/URL 갱신 검증 추가
- `scripts/verify-design.cjs`: 필터 배지 버튼 크기와 해제 동작 검증 추가

## 검증 결과

- `npm run typecheck`: 통과
- `npm run lint`: 통과
- 권한 상승 후 `npm run quality`: 통과
  - validate:data 통과: 15 equipment / 30 variants / 23 components / 7 battlefield technologies / 7 case studies / 6 development lens items / 8 engineering references
  - test 통과: 2 files / 5 tests
  - build 통과: JS 429.62 kB / CSS 44.41 kB
  - test:e2e 통과: presetFilterTags 1 / presetFilterTagsAfterClear 0 / presetRowsAfterTagClear 15 / presetUrlAfterTagClear `/`
  - design:check 통과: presetFilterTags 1 / presetFilterTagsAfterClear 0 / presetRowsAfterTagClear 15 / undersized controls 없음
  - dev:check 통과: browser errors 없음

## 남은 리스크

- 다중 조건이 적용된 경우 배지는 각 조건을 독립적으로 해제한다. 조건 간 의존성이 생기면 별도 정책이 필요하다.

# 2026-06-20 적용 필터 배지 표시

## 작업 상태

completed

## 실행 명령어
```powershell
& "C:\Program Files\nodejs\npm.cmd" run typecheck
& "C:\Program Files\nodejs\npm.cmd" run lint
```

## 수정 내역

- `src/App.tsx`: 활성 필터 라벨 배열 생성 추가
- `src/App.tsx`: 활성 필터 영역에 적용 조건 배지 표시 추가
- `src/styles.css`: 필터 배지 줄바꿈/시각 스타일 추가
- `scripts/verify-render.cjs`: 프리셋 적용 후 필터 배지 표시 검증 추가
- `scripts/verify-design.cjs`: 필터 배지 표시 및 컨트롤 크기 검증 추가

## 검증 결과

- `npm run typecheck`: 통과
- `npm run lint`: 통과
- 권한 상승 후 `npm run quality`: 통과
  - validate:data 통과: 15 equipment / 30 variants / 23 components / 7 battlefield technologies / 7 case studies / 6 development lens items / 8 engineering references
  - test 통과: 2 files / 5 tests
  - build 통과: JS 428.86 kB / CSS 44.21 kB
  - test:e2e 통과: presetFilterTags 1 / presetNeedsReviewRows 3 / browser errors 없음
  - design:check 통과: presetFilterTags 1 / undersized controls 없음
  - dev:check 통과: browser errors 없음

## 남은 리스크

- 필터 배지는 읽기 전용이다. 개별 배지 클릭 해제는 필요성이 확인되면 별도 작업으로 추가한다.

# 2026-06-20 선택 장비 요약 복사 추가

## 작업 상태

completed

## 실행 명령어
```powershell
& "C:\Program Files\nodejs\npm.cmd" run typecheck
& "C:\Program Files\nodejs\npm.cmd" run lint
```

## 수정 내역

- `src/App.tsx`: 선택 장비 요약 텍스트 생성 함수 추가
- `src/App.tsx`: 선택 장비 요약 복사 상태와 Clipboard API 처리 추가
- `src/App.tsx`: 선택 장비 패널에 `요약 복사`, `상세 페이지 열기` 작업 버튼 추가
- `src/styles.css`: 선택 장비 빠른 작업 버튼 레이아웃 추가
- `scripts/verify-render.cjs`: 선택 장비 빠른 작업 버튼 2개 검증 추가
- `scripts/verify-design.cjs`: 선택 장비 빠른 작업 버튼 2개와 컨트롤 크기 검증 추가

## 검증 결과

- `npm run typecheck`: 통과
- `npm run lint`: 통과
- 권한 상승 후 `npm run quality`: 통과
  - validate:data 통과: 15 equipment / 30 variants / 23 components / 7 battlefield technologies / 7 case studies / 6 development lens items / 8 engineering references
  - test 통과: 2 files / 5 tests
  - build 통과: JS 428.26 kB / CSS 43.91 kB
  - test:e2e 통과: quickActionButtons 2 / equipmentRows 15 / browser errors 없음
  - design:check 통과: quickActionButtons 2 / undersized controls 없음
  - dev:check 통과: browser errors 없음

## 남은 리스크

- Clipboard API는 브라우저 권한에 따라 실패할 수 있으며, 실패 시 상태 메시지로 안내한다.

# 2026-06-20 중복 상단 메뉴 축소

## 작업 상태

completed

## 실행 명령어
```powershell
& "C:\Program Files\nodejs\npm.cmd" run typecheck
& "C:\Program Files\nodejs\npm.cmd" run lint
```

## 수정 내역

- `src/App.tsx`: 상단 `전체 장비` 메뉴 제거
- `src/App.tsx`: `/equipment`와 장비 상세 경로에서 `장비 검색` 메뉴가 활성화되도록 정리
- `scripts/verify-render.cjs`: 상단 메뉴 3개와 `전체 장비` 미노출 검증 추가
- `scripts/verify-design.cjs`: 상단 메뉴 3개와 `전체 장비` 미노출 디자인 검증 추가

## 검증 결과

- `npm run typecheck`: 통과
- `npm run lint`: 통과
- 권한 상승 후 `npm run quality`: 통과
  - validate:data 통과: 15 equipment / 30 variants / 23 components / 7 battlefield technologies / 7 case studies / 6 development lens items / 8 engineering references
  - test 통과: 2 files / 5 tests
  - build 통과: JS 427.03 kB / CSS 43.65 kB
  - test:e2e 통과: navButtons 3 / hiddenWholeEquipmentNav 0 / routeChecks 전체 렌더링
  - design:check 통과: navButtons 3 / hiddenWholeEquipmentNav 0 / undersized controls 없음
  - dev:check 통과: browser errors 없음

## 남은 리스크

- `/equipment` 경로는 호환용으로 유지한다. 완전 제거가 필요하면 외부 공유 링크 영향 검토가 먼저 필요하다.
- Pages 배포 후 공개 번들에 3개 메뉴 기준이 반영됐는지 확인해야 한다.

# 2026-06-20 팀 작업 큐 추가

## 작업 상태

completed

## 실행 명령어
```powershell
& "C:\Program Files\nodejs\npm.cmd" run typecheck
& "C:\Program Files\nodejs\npm.cmd" run lint
& "C:\Program Files\nodejs\npm.cmd" run quality
```

## 수정 내역

- `src/App.tsx`: 첫 화면 작업 큐 계산 및 버튼 UI 추가
- `src/App.tsx`: 출처 재확인 큐를 `/sources?freshness=stale`로 연결
- `src/App.tsx`: `/sources`가 `freshness` query를 초기 필터로 읽도록 개선
- `src/styles.css`: 작업 큐 버튼 그리드와 반응형 스타일 추가
- `scripts/verify-render.cjs`: 작업 큐 버튼, 출처 재확인 URL, 빈 상태 검증 추가
- `scripts/verify-design.cjs`: 작업 큐 버튼 수, 컨트롤 크기, 출처 재확인 이동 검증 추가

## 검증 결과

- `npm run typecheck`: 통과
- `npm run lint`: 통과
- 권한 상승 후 `npm run quality`: 통과
  - validate:data 통과: 15 equipment / 30 variants / 23 components / 7 battlefield technologies / 7 case studies / 6 development lens items / 8 engineering references
  - test 통과: 2 files / 5 tests
  - build 통과: JS 427.08 kB / CSS 43.65 kB
  - test:e2e 통과: teamQueueButtons 4 / sourceQueueUrlHasFreshness true / sourceQueueCards 0 / sourceQueueEmptyStates 1
  - design:check 통과: teamQueueButtons 4 / sourceQueueEmptyStates 1 / undersized controls 없음
  - dev:check 통과: browser errors 없음

## 남은 리스크

- 작업 큐는 현재 정적 데이터 기준으로 계산된다. 추후 데이터가 대량 확장되면 큐 기준을 별도 정책 파일로 분리할 수 있다.

# 2026-06-19 팀용 장비 검색 프리셋 추가

## 작업 상태

completed

## 실행 명령어
```powershell
& "C:\Program Files\nodejs\npm.cmd" run typecheck
& "C:\Program Files\nodejs\npm.cmd" run lint
& "C:\Program Files\nodejs\npm.cmd" run quality
```

## 수정 내역

- `src/App.tsx`: 장비 검색 프리셋 타입, 설정 배열, 적용 함수, 프리셋 버튼 UI 추가
- `src/styles.css`: 프리셋 버튼 그리드와 모바일 반응형 스타일 추가
- `scripts/verify-render.cjs`: 프리셋 버튼 수, 보강 필요 결과 축소, URL 동기화 검증 추가
- `scripts/verify-design.cjs`: 프리셋 버튼 수, 터치 크기, URL 동기화 검증 추가

## 검증 결과

- `npm run typecheck`: 통과
- `npm run lint`: 통과
- `npm run quality`: 샌드박스에서는 Vitest 설정 접근 권한 문제로 1회 실패, 권한 상승 후 통과
  - validate:data 통과: 15 equipment / 30 variants / 23 components / 7 battlefield technologies / 7 case studies / 6 development lens items / 8 engineering references
  - test 통과: 2 files / 5 tests
  - build 통과: JS 425.48 kB / CSS 43.00 kB
  - test:e2e 통과: presetButtons 4 / presetNeedsReviewRows 3 / presetUrlHasDataParam true
  - design:check 통과: presetButtons 4 / presetRows 3 / undersized controls 없음
  - dev:check 통과: browser errors 없음

## 남은 리스크

- 프리셋 목록은 현재 코드 상수로 관리한다. 운영자가 프리셋을 직접 편집해야 하면 추후 JSON 외부화가 필요하다.

# 2026-06-19 출처 필터 결과 내보내기 추가

## 작업 상태

completed

## 실행 명령어

```powershell
& "C:\Program Files\nodejs\npm.cmd" run typecheck
& "C:\Program Files\nodejs\npm.cmd" run lint
& "C:\Program Files\nodejs\npm.cmd" run quality
```

## 수정 내역

- `src/App.tsx`: 필터링된 출처 결과 요약 생성 함수 추가
- `src/App.tsx`: 필터링된 출처 결과 CSV 생성 및 다운로드 추가
- `src/App.tsx`: `/sources` 화면에 `출처 요약 복사`, `출처 CSV 다운로드` 버튼 및 상태 메시지 추가
- `src/styles.css`: 출처 내보내기 버튼 레이아웃 추가
- `scripts/verify-render.cjs`: 출처 내보내기 버튼 2개와 `source-index-results.csv` 다운로드 파일명 검증 추가
- `scripts/verify-design.cjs`: 출처 내보내기 버튼 2개와 컨트롤 크기 검증 추가

## 검증 결과

- `npm run typecheck`: 통과
- `npm run lint`: 통과
- 권한 상승 후 `npm run quality`: 통과
  - validate:data 통과: 15 equipment / 30 variants / 23 components / 7 battlefield technologies / 7 case studies / 6 development lens items / 8 engineering references
  - test 통과: 2 files / 5 tests
  - build 통과: JS 424.51 kB / CSS 42.36 kB
  - test:e2e 통과: sourceActionButtons 2 / csvSuggestedFilename `source-index-results.csv`
  - design:check 통과: sourceActionButtons 2 / undersized controls 없음
  - dev:check 통과: browser errors 없음

## 남은 리스크

- Clipboard API는 브라우저 권한에 따라 실패할 수 있으며, 이 경우 CSV 다운로드를 대체 수단으로 안내한다.
- CSV에는 정적 데이터의 확인 상태만 포함되며 실제 접속 실패 여부는 `sources:check` 결과와 별도다.

# 2026-06-19 출처 인덱스 필터/확인 상태 추가

## 작업 상태

completed

## 실행 명령어

```powershell
& "C:\Program Files\nodejs\npm.cmd" run typecheck
& "C:\Program Files\nodejs\npm.cmd" run lint
& "C:\Program Files\nodejs\npm.cmd" run quality
```

## 수정 내역

- `src/App.tsx`: `/sources` 화면에 출처 검색, 유형 필터, 확인 상태 필터, 상태 요약 추가
- `src/App.tsx`: 출처 카드에 `최근 확인` 또는 `재확인 필요` 표시 추가
- `src/styles.css`: 출처 상태 요약과 필터바 스타일 및 반응형 레이아웃 추가
- `scripts/verify-render.cjs`: 출처 카드/필터/상태 요약/유형 필터/검색 필터 검증 추가
- `scripts/verify-design.cjs`: 출처 필터 UI와 undersized control 검증 추가

## 검증 결과

- `npm run typecheck`: 통과
- `npm run lint`: 통과
- 권한 상승 후 `npm run quality`: 통과
  - validate:data 통과: 15 equipment / 30 variants / 23 components / 7 battlefield technologies / 7 case studies / 6 development lens items / 8 engineering references
  - test 통과: 2 files / 5 tests
  - build 통과: JS 423.19 kB / CSS 42.04 kB
  - test:e2e 통과: sourceCards 46 / sourceFilterInputs 1 / sourceFilterSelects 2 / sourceHealthStats 3 / officialCards 16 / searchFilteredCards 5
  - design:check 통과: sourceCards 46 / officialCards 16 / searchFilteredCards 5 / undersized controls 없음
  - dev:check 통과: browser errors 없음

## 남은 리스크

- `재확인 필요`는 `checkedAt` 날짜 기반이며 실제 링크 접속 성공/실패를 뜻하지 않는다.
- 실제 URL 소실 여부는 `npm run sources:check` 결과를 별도로 확인해야 한다.

# 2026-06-19 데이터 보강 필요 필터 추가

## 작업 상태

completed

## 실행 명령어

```powershell
& "C:\Program Files\nodejs\npm.cmd" run typecheck
& "C:\Program Files\nodejs\npm.cmd" run lint
& "C:\Program Files\nodejs\npm.cmd" run quality
```

## 수정 내역

- `src/App.tsx`: `dataStatus` 필터, `data` URL 파라미터, 데이터 상태 배지, 보강 사유 표시 추가
- `src/App.tsx`: 결과 요약 복사와 CSV에 데이터 상태/보강 사유 추가
- `src/styles.css`: 데이터 상태 배지와 행 배지 레이아웃 추가
- `scripts/verify-render.cjs`: readinessPills 15, filterSelects 8, needsReviewRows 3, `data=needs-review` 검증 추가
- `scripts/verify-design.cjs`: readinessPills 15, filterSelects 8, 보강 필요 필터/URL 검증 추가

## 검증 결과

- `npm run typecheck`: 통과
- `npm run lint`: 통과
- 권한 상승 후 `npm run quality`: 통과
  - validate:data 통과: 15 equipment / 30 variants / 23 components / 7 battlefield technologies / 7 case studies / 6 development lens items / 8 engineering references
  - test 통과: 2 files / 5 tests
  - build 통과: JS 421.19 kB / CSS 40.88 kB
  - test:e2e 통과: readinessPills 15 / filterSelects 8 / needsReviewRows 3 / dataStatusUrlHasParam true / mobile overflow 없음
  - design:check 통과: readinessPills 15 / filterSelects 8 / needsReviewRows 3 / undersized controls 없음
  - dev:check 통과: browser errors 없음

## 남은 리스크

- 보강 필요 기준은 현재 수동 데이터셋 기준의 운영 규칙이며, 실제 링크 상태 자동 점검 결과와 아직 직접 연결되어 있지 않다.
- 전장 사례 없음은 결측으로 보지 않으므로, 사례 조사 대상은 별도 필터 `전장 사례 없음`과 함께 운영해야 한다.

# 2026-06-19 검색 결과 핵심 지표 스트립 추가

## 작업 상태

completed

## 실행 명령어

```powershell
& "C:\Program Files\nodejs\npm.cmd" run typecheck
& "C:\Program Files\nodejs\npm.cmd" run lint
& "C:\Program Files\nodejs\npm.cmd" run quality
```

## 수정 내역

- `src/App.tsx`: 장비 검색 결과 행마다 `운용국`, `계열`, `전장 사례`, `출처` 지표 스트립 추가
- `src/styles.css`: 지표 스트립의 4열 grid, 모바일 안전 텍스트 처리, 시각 구분 스타일 추가
- `scripts/verify-render.cjs`: 장비 행별 지표 스트립 1개와 지표 셀 4개 검증 추가
- `scripts/verify-design.cjs`: 디자인 검증에 지표 스트립/셀 카운트 검증 추가

## 검증 결과

- `npm run typecheck`: 통과
- `npm run lint`: 통과
- sandbox 내부 `npm run quality`: 실패
  - 원인: `Cannot read directory "../..": Access is denied.`
  - 성격: Vitest/Vite 설정 로드 시 샌드박스 파일 접근 제한
- 권한 상승 후 `npm run quality`: 통과
  - lint 통과
  - validate:data 통과: 15 equipment / 30 variants / 23 components / 7 battlefield technologies / 7 case studies / 6 development lens items / 8 engineering references
  - test 통과: 2 files / 5 tests
  - build 통과: JS 419.85 kB / CSS 40.39 kB
  - test:e2e 통과: metricStrips 15 / metricCells 60 / mobile overflow 없음
  - design:check 통과: metricStrips 15 / metricCells 60 / undersized controls 없음
  - dev:check 통과: browser errors 없음

## 남은 리스크

- 지표는 현재 보유 데이터의 수량을 표시하므로, 데이터 자체의 최신성은 별도 출처 재검증 주기에 의존한다.
- 장비 수가 크게 늘어나면 결과 행의 정보 밀도와 스크롤 성능을 다시 점검해야 한다.

# EVIDENCE

## 2026-06-19 불필요한 3D/구형 코드 제거

### 작업 상태

completed

### 실행 명령어

```powershell
rg "@react-three|three|pngjs|canvas-frame|viewer-controls|hotspot|DevelopmentLensPage|TrendPanel|development-page|requirements-matrix|lifecycle-rail" -n package.json package-lock.json src scripts
& "C:\Program Files\nodejs\npm.cmd" uninstall @react-three/drei @react-three/fiber three pngjs
& "C:\Program Files\nodejs\npm.cmd" run typecheck
& "C:\Program Files\nodejs\npm.cmd" run lint
& "C:\Program Files\nodejs\npm.cmd" run validate:data
& "C:\Program Files\nodejs\npm.cmd" run test
& "C:\Program Files\nodejs\npm.cmd" run build
& "C:\Program Files\nodejs\npm.cmd" run quality
```

### 수정 내역

- `package.json`, `package-lock.json`: `@react-three/drei`, `@react-three/fiber`, `three`, `pngjs` 제거
- `src/components/DevelopmentLensPage.tsx`: 미사용 구형 개발 렌즈 페이지 삭제
- `src/components/TrendPanel.tsx`: 미사용 트렌드 패널 삭제
- `src/styles.css`: 3D 캔버스 조작 UI, 핫스팟 버튼, 삭제된 개발 렌즈 페이지 전용 스타일 제거
- `src/styles.css`: CSS 블록 정리 중 발생한 `reference-grid` 닫힘 누락을 복구

### 검증 결과

- `npm run typecheck`: 통과
- `npm run lint`: 통과
- `npm run validate:data`: 통과, 15 equipment / 30 variants / 23 components / 7 technologies / 7 case studies / 6 development lens items / 8 engineering references
- `npm run test`: 통과, 2 files / 5 tests
- `npm run build`: 통과, JS 415.91 kB / CSS 39.47 kB
- `npm run test:e2e`: 통과, 장비 15건 / 필터 4개 / 결과 내보내기 버튼 2개 / CSV 파일명 확인 / 모바일 overflow 없음
- `npm run design:check`: 통과
- `npm run dev:check`: 통과
- `npm run quality`: 통과

### 남은 리스크

- 실제 3D 뷰어를 다시 활성화할 때는 제거한 3D 런타임 의존성을 재도입해야 한다.
- `hotspotPosition` 필드는 현재 화면에서 직접 사용하지 않지만 향후 GLB 핫스팟 연동을 위해 유지했다.

---

## 2026-06-19 검색 결과 내보내기 추가

### 작업 상태

completed

### 실행 명령어

```powershell
& "C:\Program Files\nodejs\npm.cmd" run typecheck
& "C:\Program Files\nodejs\npm.cmd" run lint
& "C:\Program Files\nodejs\npm.cmd" run test
& "C:\Program Files\nodejs\npm.cmd" run validate:data
& "C:\Program Files\nodejs\npm.cmd" run build
& "C:\Program Files\nodejs\npm.cmd" run test:e2e
& "C:\Program Files\nodejs\npm.cmd" run design:check
& "C:\Program Files\nodejs\npm.cmd" run dev:check
& "C:\Program Files\nodejs\npm.cmd" run quality
```

### 수정 내역

- `src/App.tsx`: 필터 결과 요약 텍스트 생성 기능 추가
- `src/App.tsx`: 필터 결과 CSV 생성 및 다운로드 기능 추가
- `src/App.tsx`: `결과 요약 복사`, `CSV 다운로드` 버튼 추가
- `src/styles.css`: 결과 내보내기 버튼 그리드 및 모바일 레이아웃 스타일 추가
- `scripts/verify-render.cjs`: 결과 내보내기 버튼 2개와 CSV 다운로드 파일명 검증 추가
- `scripts/verify-design.cjs`: 결과 내보내기 버튼 렌더링 및 크기 검증 추가

### 검증 결과

- `npm run typecheck`: 통과
- `npm run lint`: 통과
- `npm run test`: 통과, 2 files / 5 tests
- `npm run validate:data`: 통과, 15 equipment / 30 variants / 23 components / 7 technologies / 7 case studies / 6 development lens items / 8 engineering references
- `npm run build`: 통과, JS 415.91 kB / CSS 44.47 kB
- `npm run test:e2e`: 통과, result action buttons 2개 / CSV 파일명 `equipment-search-results.csv` 확인
- `npm run design:check`: 통과, result action buttons 2개 / undersized controls 없음
- `npm run dev:check`: 통과
- `npm run quality`: 통과

### 남은 리스크

- 요약 복사는 Clipboard API 권한에 따라 제한될 수 있다.
- CSV 컬럼은 현재 검색 실무에 필요한 최소 필드이며, 향후 팀 요구에 따라 컬럼 확장이 필요할 수 있다.

---

## 2026-06-19 검색 조건 공유 링크 추가

### 작업 상태

completed

### 실행 명령어

```powershell
& "C:\Program Files\nodejs\npm.cmd" run typecheck
& "C:\Program Files\nodejs\npm.cmd" run lint
& "C:\Program Files\nodejs\npm.cmd" run test
& "C:\Program Files\nodejs\npm.cmd" run validate:data
& "C:\Program Files\nodejs\npm.cmd" run build
& "C:\Program Files\nodejs\npm.cmd" run test:e2e
& "C:\Program Files\nodejs\npm.cmd" run design:check
& "C:\Program Files\nodejs\npm.cmd" run dev:check
& "C:\Program Files\nodejs\npm.cmd" run quality
```

### 수정 내역

- `src/App.tsx`: 검색 조건을 URL query string에서 초기화하도록 추가
- `src/App.tsx`: 검색 필터/검색어/선택 장비 변경 시 URL query string 동기화
- `src/App.tsx`: 검색 링크 복사 버튼과 상태 메시지 추가
- `src/styles.css`: 공유 버튼과 상태 메시지 스타일 추가
- `scripts/verify-render.cjs`: 필터 URL 파라미터 생성 및 reload 복원 검증 추가
- `scripts/verify-design.cjs`: 공유 버튼 렌더링 및 국가 필터 URL 동기화 검증 추가

### 검증 결과

- `npm run typecheck`: 통과
- `npm run lint`: 통과
- `npm run test`: 통과, 2 files / 5 tests
- `npm run validate:data`: 통과, 15 equipment / 30 variants / 23 components / 7 technologies / 7 case studies / 6 development lens items / 8 engineering references
- `npm run build`: 통과, JS 414.06 kB / CSS 44.16 kB
- `npm run test:e2e`: 통과, share button 1개 / role URL param 생성 / reload 후 필터 결과 1건 유지
- `npm run design:check`: 통과, country URL param 생성 / undersized controls 없음
- `npm run dev:check`: 통과
- `npm run quality`: 통과

### 남은 리스크

- Clipboard API는 브라우저 보안 정책에 따라 http 로컬 환경에서 제한될 수 있으나, GitHub Pages HTTPS 환경에서는 정상 동작 대상이다.
- 공유 링크는 현재 데이터셋 ID와 필터값을 기준으로 하므로, 향후 데이터 명칭을 바꿀 때 구 링크 호환성을 고려해야 한다.

---

## 2026-06-19 팀원용 장비 검색 필터 고도화

### 작업 상태

completed

### 실행 명령어

```powershell
& "C:\Program Files\nodejs\npm.cmd" run typecheck
& "C:\Program Files\nodejs\npm.cmd" run lint
& "C:\Program Files\nodejs\npm.cmd" run test
& "C:\Program Files\nodejs\npm.cmd" run validate:data
& "C:\Program Files\nodejs\npm.cmd" run build
& "C:\Program Files\nodejs\npm.cmd" run test:e2e
& "C:\Program Files\nodejs\npm.cmd" run design:check
& "C:\Program Files\nodejs\npm.cmd" run dev:check
& "C:\Program Files\nodejs\npm.cmd" run quality
```

### 수정 내역

- `src/App.tsx`: 임무/파생형, 국가, 운용 상태, 계열 성숙도 필터 추가
- `src/App.tsx`: 검색 대상에 계열차량 명칭, 임무, 무장, 성숙도 포함
- `src/App.tsx`: 필터 적용 조건 수와 초기화 버튼 추가
- `src/App.tsx`: 검색 결과 행에 역할 태그와 계열 수 표시
- `src/styles.css`: 필터 그리드, 선택 상자, 적용 조건 바, 결과 행 보조 텍스트 스타일 추가
- `scripts/verify-render.cjs`: 필터 4개 렌더링 및 역할 필터 축소 동작 검증 추가
- `scripts/verify-design.cjs`: 필터 UI, 초기화 버튼 크기, 국가 필터 축소 동작 검증 추가

### 검증 결과

- `npm run typecheck`: 통과
- `npm run lint`: 통과
- `npm run test`: 통과, 2 files / 5 tests
- `npm run validate:data`: 통과, 15 equipment / 30 variants / 23 components / 7 technologies / 7 case studies / 6 development lens items / 8 engineering references
- `npm run build`: 통과, JS 411.96 kB / CSS 43.78 kB
- `npm run test:e2e`: 통과, 필터 select 4개 / 역할 필터 결과 1건 / 모바일 overflow 없음
- `npm run design:check`: 통과, 국가 필터 결과 4건 / 검색어 필터 결과 1건 / undersized controls 없음
- `npm run dev:check`: 통과
- `npm run quality`: 통과

### 남은 리스크

- 현재 장비 데이터는 15종이므로 필터 구조는 준비됐지만 실제 “전 세계 장비 검색” 수준의 DB 확장이 필요하다.
- 국가 데이터가 일부 대표 운용국 중심이라 향후 `operatorCountries` 정밀 확장이 필요하다.
- 일부 과거 문서 텍스트가 콘솔 인코딩 환경에서 깨져 보일 수 있다.

---

## 2026-06-19 운영 문서 체계 도입

### 작업 상태

completed

### 실행 명령어

```powershell
Get-ChildItem -Force AGENTS.md,PROJECT_STATE.md,TASKS.md,DECISIONS.md,EVIDENCE.md,CHANGELOG.md -ErrorAction SilentlyContinue | Select-Object Name,Length,LastWriteTime
& 'C:\Program Files\Git\cmd\git.exe' status --short --branch
rg --files
```

### 초기 확인 결과

- `CHANGELOG.md`만 존재했다.
- `AGENTS.md`, `PROJECT_STATE.md`, `TASKS.md`, `DECISIONS.md`, `EVIDENCE.md`는 없었다.
- Git 상태는 `main...origin/main`이었다.
- 미추적 파일 `ax-development-journey.html`이 있었다.

### 수정 내역

- `AGENTS.md` 신규 생성
- `PROJECT_STATE.md` 신규 생성
- `TASKS.md` 신규 생성
- `DECISIONS.md` 신규 생성
- `EVIDENCE.md` 신규 생성
- `CHANGELOG.md`에 운영 문서 체계 도입 이력 추가

### 검증 결과

- 문서 존재 확인: 통과
  - `AGENTS.md`
  - `PROJECT_STATE.md`
  - `TASKS.md`
  - `DECISIONS.md`
  - `EVIDENCE.md`
  - `CHANGELOG.md`
- `npm run validate:data`: 통과
  - 15 equipment
  - 30 variants
  - 23 components
  - 7 battlefield technologies
  - 7 case studies
  - 6 development lens items
  - 8 engineering references
- `git status --short --branch`: 확인
  - `main...origin/main`
  - 운영 문서 변경 파일 확인
  - 미추적 `ax-development-journey.html`은 이번 작업 범위 제외

### 남은 리스크

- `README.md`, `CHANGELOG.md`의 과거 한글 내용이 콘솔에서 깨져 보인다.
- `ax-development-journey.html`은 미추적 상태이며 이번 작업 범위에서 제외했다.
## 2026-06-19 장비 검색 카탈로그 중심 UI 개편

### 작업 상태

completed

### 실행 명령어

```powershell
& "C:\Program Files\nodejs\npm.cmd" run typecheck
& "C:\Program Files\nodejs\npm.cmd" run lint
& "C:\Program Files\nodejs\npm.cmd" run test
& "C:\Program Files\nodejs\npm.cmd" run validate:data
& "C:\Program Files\nodejs\npm.cmd" run build
& "C:\Program Files\nodejs\npm.cmd" run test:e2e
& "C:\Program Files\nodejs\npm.cmd" run design:check
& "C:\Program Files\nodejs\npm.cmd" run dev:check
& "C:\Program Files\nodejs\npm.cmd" run quality
```

### 수정 내역

- `src/App.tsx`: 장비 검색 중심 첫 화면, 메뉴 단순화, `/insights` 및 `/sources` 화면 추가, 기존 `/development`, `/technologies`, `/cases`, `/compare` 흡수
- `src/components/ModelViewer.tsx`: 기본 3D 캔버스 제거, GLB 추후 연동 슬롯과 부품 스펙 버튼으로 단순화
- `src/styles.css`: 검색 카탈로그, 모델 슬롯, 모바일 레이아웃 스타일 추가
- `scripts/verify-render.cjs`: 캔버스 검증을 모델 슬롯/부품 슬롯 검증으로 변경
- `scripts/verify-design.cjs`: KPI 4개, 검색 필드, 모델 슬롯 기준으로 갱신
- `scripts/verify-dev-render.cjs`: 개발 서버 검증 기준을 `.model-slot`으로 변경
- `src/routing.test.ts`: `/insights` 경로 기준으로 라우팅 테스트 갱신

### 검증 결과

- `npm run typecheck`: 통과
- `npm run lint`: 통과
- `npm run test`: 통과, 2 files / 5 tests
- `npm run validate:data`: 통과, 15 equipment / 30 variants / 23 components / 7 technologies / 7 case studies / 6 development lens items / 8 engineering references
- `npm run build`: 통과, JS 408.88 kB
- `npm run test:e2e`: 통과, 장비 15건 / 지도 마커 12건 / 모델 슬롯 1건 / 모바일 overflow 없음
- `npm run design:check`: 통과
- `npm run dev:check`: 통과
- `npm run quality`: 통과

### 남은 리스크

- 현재 장비 데이터는 15종이므로 "전 세계 모든 장비 검색" 목표에는 지속적인 데이터 확장이 필요하다.
- 실제 GLB 3D 모델은 아직 추가되지 않았다.
- 일부 기존 문서의 과거 한글 텍스트가 콘솔에서 깨져 보인다.

---
## 2026-06-19 3D 준비 영역 제거 및 공개 장치 스펙 패널 전환

### 작업 상태

completed

### 실행 명령어

```powershell
& "C:\Program Files\nodejs\npm.cmd" run typecheck
& "C:\Program Files\nodejs\npm.cmd" run lint
& "C:\Program Files\nodejs\npm.cmd" run validate:data
& "C:\Program Files\nodejs\npm.cmd" run test
& "C:\Program Files\nodejs\npm.cmd" run build
& "C:\Program Files\nodejs\npm.cmd" run test:e2e
& "C:\Program Files\nodejs\npm.cmd" run design:check
& "C:\Program Files\nodejs\npm.cmd" run dev:check
& "C:\Program Files\nodejs\npm.cmd" run quality
```

### 수정 내역

- `src/components/ComponentSpecPanel.tsx`: 공개 장치/부품 스펙 패널 추가
- `src/components/ModelViewer.tsx`: 3D 준비 컴포넌트 제거
- `src/App.tsx`: 상세 영역에서 `ComponentSpecPanel` 사용
- `src/components/BattlefieldLens.tsx`: GLB 전제 문구 제거
- `src/components/EquipmentDetail.tsx`: 이미지 대체 문구에서 3D 전제 제거
- `src/styles.css`: `.model-slot` 스타일을 `.component-spec-panel` 기준으로 전환
- `scripts/verify-render.cjs`, `scripts/verify-design.cjs`, `scripts/verify-dev-render.cjs`: 검증 기준 갱신

### 검증 결과

- `npm run typecheck`: 통과
- `npm run lint`: 통과
- `npm run validate:data`: 통과, 15 equipment / 30 variants / 23 components / 7 battlefield technologies / 7 case studies / 6 development lens items / 8 engineering references
- `npm run test`: 통과, 2 files / 5 tests
- `npm run build`: 통과, JS 415.87 kB / CSS 39.26 kB
- `npm run test:e2e`: 통과, 장비 15건 / 지도 마커 12건 / 장치 스펙 패널 1건 / 모바일 overflow 없음
- `npm run design:check`: 통과, KPI 4개 / 필터 4개 / 장치 스펙 패널 1건 / undersized controls 없음
- `npm run dev:check`: 통과, 장비 15건 / 장치 스펙 패널 1건 / 브라우저 오류 없음
- `npm run quality`: 통과

### 남은 리스크

- 실제 3D GLB 뷰어를 다시 도입하려면 3D 의존성, 파일 검증, 모바일 성능 검증을 별도 작업으로 재개해야 한다.
- `modelPath`, `hotspotPosition`은 미래 호환용으로 남아 있으나 현재 화면에서는 직접 사용하지 않는다.

---
## 2026-06-19 검색 결과 출처 신뢰도 즉시 표시

### 작업 상태

completed

### 실행 명령어

```powershell
& "C:\Program Files\nodejs\npm.cmd" run typecheck
& "C:\Program Files\nodejs\npm.cmd" run lint
& "C:\Program Files\nodejs\npm.cmd" run validate:data
& "C:\Program Files\nodejs\npm.cmd" run test
& "C:\Program Files\nodejs\npm.cmd" run build
& "C:\Program Files\nodejs\npm.cmd" run test:e2e
& "C:\Program Files\nodejs\npm.cmd" run design:check
& "C:\Program Files\nodejs\npm.cmd" run dev:check
& "C:\Program Files\nodejs\npm.cmd" run quality
```

### 수정 내역

- `src/App.tsx`: 검색 행에 출처 신뢰도 배지, 공개 출처 수, 최근 확인일 추가
- `src/App.tsx`: 선택 장비 요약 패널에 출처 신뢰도/확인일/출처 수 추가
- `src/App.tsx`: 결과 요약 복사와 CSV 다운로드에 출처 등급, 최근 확인일, 출처 수 추가
- `src/styles.css`: 신뢰도 배지와 확인일 보조 라인 스타일 추가
- `scripts/verify-render.cjs`: 모든 장비 행의 신뢰도 배지/확인일 라인 검증 추가
- `scripts/verify-design.cjs`: 디자인 검증에 신뢰도 배지/확인일 라인 카운트 추가

### 검증 결과

- `npm run typecheck`: 통과
- `npm run lint`: 통과
- `npm run validate:data`: 통과, 15 equipment / 30 variants / 23 components / 7 battlefield technologies / 7 case studies / 6 development lens items / 8 engineering references
- `npm run test`: 통과, 2 files / 5 tests
- `npm run build`: 통과, JS 416.89 kB / CSS 39.87 kB
- `npm run test:e2e`: 통과, trustPills 15 / sourceQuicklines 15 / 모바일 overflow 없음
- `npm run design:check`: 통과, trustPills 15 / sourceQuicklines 15 / undersized controls 없음
- `npm run dev:check`: 통과, 장비 15건 / 브라우저 오류 없음
- `npm run quality`: 통과

### 남은 리스크

- 출처 신뢰도 점수는 현재 수동 데이터셋의 참고 지표이며, 실제 URL 재검증 자동 점수는 아직 연결되지 않았다.
- 향후 데이터가 대량 확장되면 낮은 신뢰도 장비만 따로 보는 필터가 필요할 수 있다.

---
## 2026-06-19 출처 신뢰도 필터 추가

### 작업 상태

completed

### 실행 명령어

```powershell
& "C:\Program Files\nodejs\npm.cmd" run typecheck
& "C:\Program Files\nodejs\npm.cmd" run lint
& "C:\Program Files\nodejs\npm.cmd" run validate:data
& "C:\Program Files\nodejs\npm.cmd" run test
& "C:\Program Files\nodejs\npm.cmd" run build
& "C:\Program Files\nodejs\npm.cmd" run test:e2e
& "C:\Program Files\nodejs\npm.cmd" run design:check
& "C:\Program Files\nodejs\npm.cmd" run dev:check
& "C:\Program Files\nodejs\npm.cmd" run quality
```

### 수정 내역

- `src/App.tsx`: `CatalogFilters.confidence` 추가
- `src/App.tsx`: `confidence` URL query string 읽기/쓰기 추가
- `src/App.tsx`: 신뢰도 등급별 검색 결과 필터링 추가
- `src/App.tsx`: 검색 패널에 `출처 신뢰도` 선택 상자 추가
- `scripts/verify-render.cjs`: 필터 5개, Low 신뢰도 필터, URL 동기화 검증 추가
- `scripts/verify-design.cjs`: 필터 5개, Low 신뢰도 필터, URL 동기화 검증 추가

### 검증 결과

- `npm run typecheck`: 통과
- `npm run lint`: 통과
- `npm run validate:data`: 통과, 15 equipment / 30 variants / 23 components / 7 battlefield technologies / 7 case studies / 6 development lens items / 8 engineering references
- `npm run test`: 통과, 2 files / 5 tests
- `npm run build`: 통과, JS 417.41 kB / CSS 39.87 kB
- `npm run test:e2e`: 통과, filterSelects 5 / lowConfidenceRows 1 / confidenceUrlHasParam true / 모바일 overflow 없음
- `npm run design:check`: 통과, filterSelects 5 / lowConfidenceRows 1 / undersized controls 없음
- `npm run dev:check`: 통과, 장비 15건 / 브라우저 오류 없음
- `npm run quality`: 통과

### 남은 리스크

- 현재 Low 신뢰도 장비는 1건이므로 데이터가 늘어날수록 신뢰도 등급 분포를 재점검해야 한다.
- 출처 신뢰도 점수 산정 자체는 아직 수동 데이터 기반이다.

---
## 2026-06-19 전장 사례 유무 필터 추가

### 작업 상태

completed

### 실행 명령어

```powershell
& "C:\Program Files\nodejs\npm.cmd" run typecheck
& "C:\Program Files\nodejs\npm.cmd" run lint
& "C:\Program Files\nodejs\npm.cmd" run validate:data
& "C:\Program Files\nodejs\npm.cmd" run test
& "C:\Program Files\nodejs\npm.cmd" run build
& "C:\Program Files\nodejs\npm.cmd" run test:e2e
& "C:\Program Files\nodejs\npm.cmd" run design:check
& "C:\Program Files\nodejs\npm.cmd" run dev:check
& "C:\Program Files\nodejs\npm.cmd" run quality
```

### 수정 내역

- `src/App.tsx`: `CatalogFilters.casePresence` 추가
- `src/App.tsx`: `cases` URL query string 읽기/쓰기 추가
- `src/App.tsx`: `battlefieldCaseIds` 기반 전장 사례 유무 필터링 추가
- `src/App.tsx`: 검색 패널에 `전장 사례` 선택 상자 추가
- `src/App.tsx`: 결과 요약 복사와 CSV 다운로드에 전장 사례 수 추가
- `scripts/verify-render.cjs`: 필터 6개, 사례 있음 필터, URL 동기화 검증 추가
- `scripts/verify-design.cjs`: 필터 6개, 사례 있음 필터, URL 동기화 검증 추가

### 검증 결과

- `npm run typecheck`: 통과
- `npm run lint`: 통과
- `npm run validate:data`: 통과, 15 equipment / 30 variants / 23 components / 7 battlefield technologies / 7 case studies / 6 development lens items / 8 engineering references
- `npm run test`: 통과, 2 files / 5 tests
- `npm run build`: 통과, JS 418.20 kB / CSS 39.87 kB
- `npm run test:e2e`: 통과, filterSelects 6 / withCaseRows 7 / casesUrlHasParam true / 모바일 overflow 없음
- `npm run design:check`: 통과, filterSelects 6 / withCaseRows 7 / undersized controls 없음
- `npm run dev:check`: 통과, 장비 15건 / 브라우저 오류 없음
- `npm run quality`: 통과

### 남은 리스크

- 전장 사례 유무는 현재 `battlefieldCaseIds` 데이터 입력 품질에 의존한다.
- 향후 사례 데이터가 늘어나면 분쟁 지역, 시기, 사례 신뢰도 기준의 추가 필터가 필요할 수 있다.

---
## 2026-06-19 검색 결과 정렬 기준 추가

### 작업 상태

completed

### 실행 명령어

```powershell
& "C:\Program Files\nodejs\npm.cmd" run typecheck
& "C:\Program Files\nodejs\npm.cmd" run lint
& "C:\Program Files\nodejs\npm.cmd" run validate:data
& "C:\Program Files\nodejs\npm.cmd" run test
& "C:\Program Files\nodejs\npm.cmd" run build
& "C:\Program Files\nodejs\npm.cmd" run test:e2e
& "C:\Program Files\nodejs\npm.cmd" run design:check
& "C:\Program Files\nodejs\npm.cmd" run dev:check
& "C:\Program Files\nodejs\npm.cmd" run quality
```

### 수정 내역

- `src/App.tsx`: `CatalogSortMode` 및 정렬 옵션 추가
- `src/App.tsx`: `sort` URL query string 읽기/쓰기 추가
- `src/App.tsx`: 신뢰도, 전장 사례 수, 계열 수, 최근 확인일 기준 정렬 로직 추가
- `src/App.tsx`: 검색 패널에 `정렬 기준` 선택 상자 추가
- `scripts/verify-render.cjs`: select 7개, 전장 사례 많은순, URL 동기화 검증 추가
- `scripts/verify-design.cjs`: select 7개, 전장 사례 많은순, URL 동기화 검증 추가

### 검증 결과

- `npm run typecheck`: 통과
- `npm run lint`: 통과
- `npm run validate:data`: 통과, 15 equipment / 30 variants / 23 components / 7 battlefield technologies / 7 case studies / 6 development lens items / 8 engineering references
- `npm run test`: 통과, 2 files / 5 tests
- `npm run build`: 통과, JS 419.30 kB / CSS 39.87 kB
- `npm run test:e2e`: 통과, filterSelects 7 / sortedFirstRow Boxer / sortUrlHasParam true / 모바일 overflow 없음
- `npm run design:check`: 통과, filterSelects 7 / sortedFirstRow Boxer / undersized controls 없음
- `npm run dev:check`: 통과, 장비 15건 / 브라우저 오류 없음
- `npm run quality`: 통과

### 남은 리스크

- 기본순은 현재 JSON 데이터 입력 순서를 따른다.
- 대량 데이터 확장 후에는 검색어 매칭 점수 기반 정렬도 검토할 수 있다.

---

# 2026-06-20 구형 라우트 canonical 정리

## 작업 상태

completed

## 실행 명령어

```powershell
& "C:\Program Files\nodejs\npm.cmd" run typecheck
& "C:\Program Files\nodejs\npm.cmd" run lint
& "C:\Program Files\nodejs\npm.cmd" run quality
```

## 수정 내역

- `src/App.tsx`: `canonicalRouteFor` 추가
- `src/App.tsx`: `/compare`를 `/`로, `/development`, `/technologies`, `/cases`를 `/insights`로 history replace 처리
- `src/App.tsx`: 내부 화면 판정은 canonical path 기준으로 정리
- `scripts/verify-render.cjs`: routeChecks에 최종 URL 경로 검증 추가
- `scripts/verify-design.cjs`: `/compare?data=needs-review` query 보존과 `/cases` -> `/insights` 검증 추가

## 검증 결과

- `npm run typecheck`: 통과
- `npm run lint`: 통과
- 최초 `npm run quality`: 샌드박스 상위 디렉터리 접근 제한으로 Vitest/esbuild가 `vite.config.ts` 로드 실패
- 권한 상승 후 `npm run quality`: 통과
  - validate:data 통과: 15 equipment / 30 variants / 23 components / 7 battlefield technologies / 7 case studies / 6 development lens items / 8 engineering references
  - test 통과: 2 files / 5 tests
  - build 통과: JS 429.79 kB / CSS 44.41 kB
  - test:e2e 통과: `/compare` finalPath `/`, `/development|/technologies|/cases` finalPath `/insights`
  - design:check 통과: compareCanonicalPath `/`, casesCanonicalPath `/insights`
  - dev:check 통과: browser errors 없음

## 배포 검증

- main 커밋: `3b1749c` (`Canonicalize legacy routes`)
- gh-pages 커밋: `7802a4d` (`Deploy canonical legacy routes`)
- GitHub Pages build: `built`
- 공개 HTML 조회: `https://qkfhvnfrl-ux.github.io/defense-trends-web/?deployCheck=7802a4d` status 200
- 공개 JS asset: `assets/index-DhlUAwCU.js`
- 공개 Playwright 검증:
  - `/defense-trends-web/compare?data=needs-review` -> `/defense-trends-web/?data=needs-review`
  - `/defense-trends-web/cases` -> `/defense-trends-web/insights`

## 남은 리스크

- 미추적 `ax-development-journey.html`은 이번 작업 범위에서 제외했다.
# 2026-06-20 팀 후보 목록 추가

## 작업 상태

completed

## 실행 명령어

```powershell
& "C:\Program Files\nodejs\npm.cmd" run typecheck
& "C:\Program Files\nodejs\npm.cmd" run lint
& "C:\Program Files\nodejs\npm.cmd" run quality
```

## 수정 내역

- `src/App.tsx`: 후보 목록 상태와 후보 요약 복사 로직 추가
- `src/App.tsx`: 선택 장비 패널에 `후보 추가/후보 제외`, `팀 후보 목록`, 후보 제거/비우기/요약 복사 UI 추가
- `src/styles.css`: 후보 목록 패널, 후보 행, 후보 action 버튼 스타일 추가
- `scripts/verify-render.cjs`: 후보 패널 수, 후보 추가/삭제/비우기, action 활성화 검증 추가
- `scripts/verify-design.cjs`: 후보 UI 수, action 활성화, 버튼 크기 검증 추가

## 검증 결과

- `npm run typecheck`: 통과
- `npm run lint`: 통과
- 최초 `npm run quality`: 샌드박스 상위 디렉터리 접근 제한으로 Vitest/esbuild가 `vite.config.ts` 로드 실패
- 권한 상승 후 `npm run quality`: 통과
  - validate:data 통과: 15 equipment / 30 variants / 23 components / 7 battlefield technologies / 7 case studies / 6 development lens items / 8 engineering references
  - test 통과: 2 files / 5 tests
  - build 통과: JS 432.89 kB / CSS 45.79 kB
  - test:e2e 통과: quickActionButtons 3 / shortlistPanels 1 / shortlistItemsAfterAdd 1 / shortlistItemsAfterRemove 0 / shortlistItemsAfterClear 0
  - design:check 통과: shortlistItemsAfterAdd 1 / shortlistEnabledActionsAfterAdd 2 / shortlistItemsAfterClear 0 / undersized controls 없음
  - dev:check 통과: browser errors 없음

## 남은 리스크

- 후보 목록은 현재 브라우저 세션 상태이며 URL 공유나 영구 저장은 아직 포함하지 않는다.
- 미추적 `ax-development-journey.html`은 이번 작업 범위에서 제외했다.

## 배포 검증

- main 커밋: `5a24510` (`Add team equipment shortlist`)
- gh-pages 커밋: `21ea5de` (`Deploy team equipment shortlist`)
- GitHub Pages build: `built`
- 공개 HTML 조회: `https://qkfhvnfrl-ux.github.io/defense-trends-web/?deployCheck=21ea5de` status 200
- 공개 JS asset: `assets/index-JnQzQEGo.js`
- 공개 CSS asset: `assets/index-DOE9sDjZ.css`
- 공개 Playwright 검증:
  - shortlist initial 0
  - shortlist afterAdd 1
  - enabledActions 2
  - shortlist afterClear 0
  - horizontal overflow 없음
# 2026-06-20 후보 목록 공유 URL 지원

## 작업 상태

completed

## 실행 명령어

```powershell
& "C:\Program Files\nodejs\npm.cmd" run typecheck
& "C:\Program Files\nodejs\npm.cmd" run lint
& "C:\Program Files\nodejs\npm.cmd" run quality
```

## 수정 내역

- `src/App.tsx`: `CatalogUrlState`에 `shortlistIds` 추가
- `src/App.tsx`: `shortlist` query string 파싱/생성 추가
- `src/App.tsx`: 후보 목록 초기화, popstate 복원, URL 동기화, 검색 링크 복사에 후보 목록 포함
- `scripts/verify-render.cjs`: 후보 추가 URL 동기화, 제거/비우기 query 제거, 공유 URL 복원 검증 추가
- `scripts/verify-design.cjs`: 후보 URL 동기화와 공유 URL 복원 검증 추가

## 검증 결과

- `npm run typecheck`: 통과
- `npm run lint`: 통과
- 최초 `npm run quality`: 샌드박스 상위 디렉터리 접근 제한으로 Vitest/esbuild가 `vite.config.ts` 로드 실패
- 권한 상승 후 `npm run quality`: 통과
  - validate:data 통과: 15 equipment / 30 variants / 23 components / 7 battlefield technologies / 7 case studies / 6 development lens items / 8 engineering references
  - test 통과: 2 files / 5 tests
  - build 통과: JS 433.17 kB / CSS 45.79 kB
  - test:e2e 통과: shortlistUrlAfterAdd `?shortlist=m1a2-abrams`, remove/clear 후 query 제거, 공유 URL `boxer,leopard-2a7` 2건 복원
  - design:check 통과: shortlistItemsFromUrl 2 / shortlist URL add-clear 동기화 / undersized controls 없음
  - dev:check 통과: browser errors 없음

## 남은 리스크

- 후보 목록은 URL query string 길이에 맞는 경량 후보 공유용이다. 대량 후보 저장이나 사용자별 저장은 아직 포함하지 않는다.
- 미추적 `ax-development-journey.html`은 이번 작업 범위에서 제외했다.

## 배포 검증

- main 커밋: `3d52fb2` (`Sync shortlist with shared URLs`)
- gh-pages 커밋: `9fb78ba` (`Deploy shared shortlist URLs`)
- GitHub Pages build: `built`
- 공개 HTML 조회: `https://qkfhvnfrl-ux.github.io/defense-trends-web/?deployCheck=9fb78ba` status 200
- 공개 JS asset: `assets/index-CifoxJpY.js`
- 공개 Playwright 검증:
  - `?shortlist=boxer,leopard-2a7` 접속 시 후보 2건 복원
  - Boxer / Leopard 2A7 텍스트 확인
  - 비우기 후 URL에서 `shortlist` 제거
  - 후보 추가 후 URL에 `shortlist=m1a2-abrams` 반영
# 2026-06-20 후보 링크 복사 액션 추가

## 작업 상태

completed

## 실행 명령어

```powershell
& "C:\Program Files\nodejs\npm.cmd" run typecheck
& "C:\Program Files\nodejs\npm.cmd" run lint
& "C:\Program Files\nodejs\npm.cmd" run quality
```

## 수정 내역

- `src/App.tsx`: 후보 목록 전용 링크 복사 함수 추가
- `src/App.tsx`: 후보 패널에 `후보 링크 복사` 버튼 추가
- `src/styles.css`: 후보 action grid를 3열로 변경
- `scripts/verify-render.cjs`: 후보 action 3개, 링크 복사 버튼 1개, URL 동기화 검증 추가
- `scripts/verify-design.cjs`: 후보 action 3개와 버튼 크기 검증 추가

## 검증 결과

- `npm run typecheck`: 통과
- `npm run lint`: 통과
- 최초 `npm run quality`: 샌드박스 상위 디렉터리 접근 제한으로 Vitest/esbuild가 `vite.config.ts` 로드 실패
- 권한 상승 후 `npm run quality`: 통과
  - validate:data 통과: 15 equipment / 30 variants / 23 components / 7 battlefield technologies / 7 case studies / 6 development lens items / 8 engineering references
  - test 통과: 2 files / 5 tests
  - build 통과: JS 433.82 kB / CSS 45.79 kB
  - test:e2e 통과: shortlistActionButtons 3 / shortlistEnabledActionsAfterAdd 3 / shortlistLinkButtons 1 / shortlist URL add-remove-clear 동기화
  - design:check 통과: shortlistActionButtons 3 / shortlistLinkButtons 1 / undersized controls 없음
  - dev:check 통과: browser errors 없음

## 남은 리스크

- Clipboard API가 차단된 브라우저에서는 상태 메시지를 보여주며, 사용자는 주소창 URL을 직접 복사해야 한다.
- 미추적 `ax-development-journey.html`은 이번 작업 범위에서 제외했다.

## 2026-10-16 · 발표 사전 검수

32장 시간 합계 1,800초. 정적 자산 49파일 약 5.46 MB. app.js/slides.js/sources.js/damping.js 구문 확인. 로컬 상대 참조 및 이미지·영상 파일 존재 확인. 앱 공개 화면을 직접 조작해 캡처. WebGL 실패 상태 그대로 사용. file:// 직접 열기는 검수 브라우저 정책에 차단되어 미확인으로 기록. 공개 HTTPS 검수 결과는 후속 기록에 추가한다.

### 발표 브라우저 검수 결과 · 2026-10-16

공개 Pages에서 32장 렌더링, 두 영상 재생, 댐핑 정지/재생, REA 6단계, CAN 단계, 발표자 동기화, 시연 복귀, 모바일 크기 뷰포트 확인. 이미지 사전 로딩과 REA 버튼 간격 보완. 네이티브 전체화면·file://는 검수 브라우저 제약을 명시하고 발표 모드·파일 의존성을 분리 검증. 회사 PC·실물 휴대폰과 실차/연구 재현 실험은 미확인. 상태: verifying → completed (배포된 HTML 기능 범위). 배포 파일의 `verification.txt`에 세부 범위를 유지한다.

## 2026-10-18 · 발표 V2 검증
- node scripts/build-presentation.mjs 통과:40장/1800초/자산·출처·대본존재.
- 5개JS node --check 통과. REA103상태검사, CAN JS/Python독립계산, 게임3단계API 및 캔버스렌더 검증.
- 실제공개검수경로40장 전체렌더·캡처·가독성 검토, REA6장면수동/자동, CAN4단계보고서, 게임5.1초끝까지재생(error없음), 게임원리3단계재생/정지.
- 모바일크기390×844/844×390배치와세로노트 조작, 별도발표자창의 현재/다음 장표 및16→17원격이동, 전체화면대체모드 확인.
- V1원본50파일 SHA256동일. node scripts/set-presentation-version.mjs v1 후v2통과.
- https://defense-astra.github.io/presentations/ai-curiosity/versions/v1/ 및v2/·버전목록200. 공통주소V2redirect 브라우저 확인.
- gh-pages commit:3653de1b4c16497440d825d6300d3fba92658617. 기존루트·장비앱·다른버전 보존.
- PDF40쪽렌더검수·ZIP무결성 통과.
- 제한: 발표PC/실물모바일/file://미검증. 클라우드WebGL3D실패. 외부연구/REA/게임실험재실행아님.
- 로컬미리보기bwrap/proc환경실패 후 허용된공개검수경로사용. 앱소스미변경으로 전체앱회귀빌드대신 정적발표빌드수행.

## 2026-10-18 · 발표 V3 정적 검증
- 상태: verifying. 브라우저 및 공개 배포 결과는 후속 기록으로 분리한다.
- `node v3-work/test-navigation.cjs` 실행 결과 150개 통과. 원 작업 디렉터리에서 실행했으며 배포 준비본 app.js와 바이트 일치를 다시 확인했다. DOM·미디어·모듈 스텁 검사로 실제 브라우저 재생 검증을 대신하지 않는다.
- slides.json: 37장, 1800초, 참조 자산·출처 누락 0개, 중복 ID 0개.
- V2 63개 파일을 기존 V2 배포 소스와 SHA-256으로 대조해 모두 동일함을 확인했다.
- fontTools 문자표와 V3 텍스트를 대조: 사용 한글 음절 누락 0자. media-manifest의 DeckKR.woff 기록을 현재 해시·145504바이트로 수정했다.
- V3 verification.txt와 checklist.txt의 V2 표기·이전 장표 번호를 정정했다.

## 2026-10-18 · 발표 V3 공개 배포·브라우저 검증 완료
- 상태: verifying → completed (공개 배포 및 명시한 확인 범위).
- main: d3c94d42d8fb047e1176c9593e27e8297103c19c. gh-pages: 76df215da95d7420043065e7e715f1f3247f840d. GitHub Pages 실행 39098645774 성공.
- https://defense-astra.github.io/presentations/ai-curiosity/ → versions/v3/ 이동 및 총 37장 표시. 버전 목록 V3/V2/V1 확인.
- 실제 브라우저 PageDown 1→2, PageUp 2→1 확인.
- Beat Saber 14장: 다음 조작으로 재생 시작, duration 12, currentTime 0.195, readyState 4, media error 없음.
- REA 29장: 다음 1→2, 이전 2→1, 화면 다음 버튼 1→2 확인.
- Waymo 35장: duration 12, currentTime 11.17까지 진행, readyState 4, media error 없음. 영상 화면 캡처 확인.
- 범위: 전체 장표·REA 24단계·모바일·발표자 동기화·전체화면의 전수 재검증은 아님. 실물 포인터·발표 PC·회사망·file://는 미확인.
- V2 공개 원격 Git tree SHA 1753852773f034713b25c20ddca21e354419f21a 불변 확인. 실제 브라우저에서 V2 첫 화면과 총 40장 표시 확인.

## 발표 V4 시각화 개선 · 2026-10-18
- node v4-work/render-scene.cjs: seek·신호 결합·결정적 재현·start·pause·reset·cleanup 통과.
- 실제1600×660 정적 장면의 0/6.25/11/15초 렌더를 생성하고6.25초 이미지를 직접 검수.
- 차량7개시간대 좌표·구문검사, 뇌600프레임 캐싱·동일시점 재현 검사.
- 공개 브라우저와 배포 결과는 아래에 후속 기록.

### 발표 V4 배포 검수 통과 · 2026-10-18
상태: verifying. V4 공개 경로 검수 통과, 기본 주소 전환 진행.

공개 브라우저 검증 · 2026-10-18
- V4 17장 실제 화면: 전체 배치·차량 4축·뇌 양측 구조·한글 표시 정상 확인.
- PageDown으로 1/2→2/2 재생, canvas data-time 6.35→7.51 진행 확인.
- 화면 일시정지 후 7.59 유지, 처음부터 누른 뒤 0.00 및 1/2단계 복원.
- 다음 포인터로 재생 후 한 번 더 눌러18장 이동, PageUp으로17장복귀 확인.
- 새 애플리케이션 콘솔 오류 없음(기존 브라우저 확장 메시지 제외).
- V4 공개검수 배포 8ae633e45740c08a24ec357ce09e67868b44baa8 / Pages39107770197 성공.
- V1 tree7d5cbf703fc295060ad1ff3f76dbea69e12dc5c8, V2 tree1753852773f034713b25c20ddca21e354419f21a, V3 treec0a39e65038656fbdfe1d77459201efbcff81cdb 불변 확인.
- 범위: 17번장표와 인접이동 중심 검수. 전체37장·모바일·실물포인터·회사망·실제발표PC는 이번 전수검증에 포함하지 않음.

### 발표 V4 완료 · 2026-10-18
상태: verifying → completed (배포 및 명시한 검증 범위).
- 기본 발표 주소에서 V4/17번으로 이동 확인. 버전 목록 V4/V3/V2/V1 확인.
- 원본 V1/V2/V3 원격 tree 보존. 37장·1800초 및 기존조작유지.
- source main82c0ffd61e634fbe19e21932a2a0fa18e0ae5bbd, 공개기본전환 gh-pages74820020b64635869dbe3fb5ec3c0b9c0da4b720.
- 최종기록용 글꼴 문구를 추가 반영했으며 글꼴148160바이트·한글누락0.
- JS구문, 조작회귀150개, 장표자산빌드, 신규렌더API, 공개17장화면·재생/정지/초기화·인접장표이동 통과.
- 실제 CAD·신경데이터·차량동역학 검증은 포함하지 않음. 모바일·실물포인터·발표PC는 현장확인범위.

## 발표 V7 재제작 검증 · 2026-10-20
- 상태: executing → verifying. 소스 및 대표 브라우저 동작 검증 완료, GitHub 공개 반영 진행.
- 39장, slides.js/json 일치, 고유 ID·출처·미디어 참조 검사 통과. node --check 전체 JS 통과. node scripts/build-presentation.mjs V7 성공.
- Nature 원논문과 FlyWire 공식 설명 교차 확인: 2024 FAFB 139,255 뉴런, 약 5,450만 시냅스. 반응 예측 사례 별도 논문 명시.
- Chrome 로컬 검수: 9장 세 사례와 부제 제거, 10장 이미지 단독, 11장 제목 단독, 12장 연구 소개 배치 확인.
- 직접 입력+이동 버튼 및 Enter: 10/18/14/27장 이동 확인. REA 1↔2 단계 유지. 주행 영상 duration=10, paused=false, time 진행 확인. 댐퍼 시간 3.00→3.78 및 정지·개념 표기 확인.
- 모바일 390×844 / 844×390 iframe 조작부 표시, 세로 화면에서 12장 입력 이동 확인. 실물 휴대폰/발표 PC/실물 포인터는 미시험.
- 신경 렌더러: native Canvas 시간별 변화, seek/reset 결정성, start/pause/destroy 검사 통과. 실제 신경 활동/실차 제어 검증이 아님.
- V6 git diff 없음. 세계장비 웹앱 코드는 수정하지 않음.

## 발표 V7 공개 완료 · 2026-10-20
- 상태: verifying → completed (명시한 검증 범위). 사용자 요청 7개 구현 및 기존 GitHub 발표 주소의 V7 연결 완료.
- 소스 commit: 38c4559fdda0bb33f6c3b44e4f796cdf2766f141
- 공개 commit: 2e6e056f93d70d5e6524a39068b155a13f7020a9
- 공개 주소: https://defense-astra.github.io/presentations/ai-curiosity/versions/v7/
- 실제 Chrome에서 공통 발표 주소→V7 자동 이동, V7·39장 표시 및 번호 입력 컨트롤 확인.
- 새 연구 장표 12장, 댐퍼 장표 18장. 기존 V6 및 세계장비 웹앱 버전 경로 보존.


## V7 추가 조정 검증 · 2026-10-20
- 상태: executing → verifying. 41장, 32장 질문·33장 Thales 사례 추가. 전환 등장 600ms/퇴장440ms.
- 영역별 공통 밝기: 1초 유지·0.35초 인접 영역 전환, 무작위 독립 반짝임 제거.
- Thales 공식 출시·실험·제품 설명 교차 확인. 161KB/의도적 취약점10개, 자체 실험8→0개이며 취약점 제거 아님을 명시.
- slides/sources JS·JSON 미러, 고유 ID·미디어·출처·대본 검사, node --check 및 build-presentation 통과. 글꼴 한글 누락0.
- Chrome 실제 화면: 32/33장 배치, 번호 입력 Enter, 연속 다음·이전 및 잔상 요소0 확인. 18장 재생·정지 및 국소 발광 확인.
- 렌더러 네이티브 Canvas: 시간별3프레임, seek/reset 결정성·start/pause/destroy 확인. 실측 신경 활동/실차 제어 검증 아님.
- V6 및 세계장비 웹앱 변경 없음. 발표 PC·실물 포인터는 현장 확인 대상. 공개 반영 진행.


## V7 추가 조정 공개 완료 · 2026-10-20
- 상태: verifying → completed (명시한 검증 범위).
- 41장 공개, 전환0.6초, 32장 REA 질문·33장 Thales 대응, 국소 영역별 뇌 활성 반영.
- 소스 commit: 27ebec54eb7ab01a9de76d188541cf81b0447ac9
- 공개 commit: c9142683b8585bb479a41c6b6b3c29d8aaadaee5
- GitHub Pages 실행39360962249 성공. Chrome 공개 주소에서41장과33장 실제 내용·번호 이동 확인.
- 공개 주소: https://defense-astra.github.io/presentations/ai-curiosity/versions/v7/


## 발표 V9 검증 · 2026-10-20
V9 검증 · 2026-10-20
상태: executing → verifying
47장, 기존44장(사례 목록 S09 갱신 외) 보존, NS01~NS03 추가.
검증: 모든 JS node --check, slides/sources JS·JSON 동일, 고유ID47개, 미디어·출처·대본 참조 검사, 한글글리프 누락0, 기존 미디어 바이트 보존 통과.
node scripts/build-presentation.mjs 통과: V9,47장,2325초(발표 시간 상한 아님).
Chrome: 신규10~12장 및9장 목록 확인, 번호 입력 이동, 나선 자동재생·정지·초기화 확인. 390x844와844x390 iframe 화면 확인(실물 휴대폰 시험 아님).
독립 코드 검토로 반복12초 후 진행 막대 고정 문제를 발견해 누적시간%12로 수정.
원논문·공식 발표와 Clay 성명·독립 비판논문을 대조. 검증 논의 상태 명시.
한계: 과학 계산 엔진/CFD 해석이 아닌 개념 애니메이션. 기존 모든 영상·실물 포인터·발표 PC 전수 시험은 수행하지 않음.
- 기존 GitHub 발표 주소의 V9 공개 반영 진행.


## 발표 V9 공개 완료 · 2026-10-20
- 상태: verifying → completed. 47장, 신규 나비에–스토크스 10~12장.
- 소스: e6725d34c87ac52f01caba71f8dc40aafe978579. 공개: dc058f6a6382096e8b7a7680454b11029db78776.
- Pages 실행 39440420195 success. 공개 V9/10에서 새 내용·47장·조건·검증 상태를 직접 확인.
- 공개 주소: https://defense-astra.github.io/presentations/ai-curiosity/versions/v9/#10
- 나선 회전·중심 유입·축방향 유출·코어 수축과 재생/정지/초기화/시간 조절 구현. 설명용 애니메이션으로 CFD 결과와 구분.
- 기존 V8 및 이전 발표 tree 보존. 세계장비 웹앱 변경 없음.
- 검증 범위: 구문·자료·글꼴·미디어 참조, 신규 장표 및 번호 이동, 화면 크기별 표시. 실물 발표 PC/포인터와 모든 기존 영상의 전수 검사는 별도.


## V9 12번 설명 교체 검증 · 2026-10-21
- 상태: executing → verifying. 기존 난점과 AI 접근의 3행 비교로 변경.
- 공식 발표 How we found the proof와 원논문 §1–2를 재대조하고 별도 검토자 확인. 약 1만 에이전트의 병렬 탐색·성과 공유, 수축 소용돌이와 진동 보정, 해석적 증명·Lean 형식화를 구분. 특정 외력 조건과 검증 논의 표기 유지.
- node --check app.js 및 slides.js, node scripts/build-presentation.mjs 통과: V9 47장, 2325초, 참조 자산 모두 존재. JSON/JS·대본 미러 일치, 한글 글리프 누락0.
- origin/main 비교: NS03만 자료 변경, 나머지46장·나선 렌더러 보존.
- Chrome 로컬 화면: 12번 전체3행과 각주/쪽수 가독성, 11→12 이전·다음 이동 확인. 정적 문구 교체로 기존 애니메이션 전수 재시험은 수행하지 않음.


## V9 12번 공개 완료 · 2026-10-21
- 상태: verifying → completed. 기존 난점과 AI의 접근을 탐색·구성·증명 3행 비교로 반영. 대본·자료·글꼴 동기화 완료.
- 소스 edc34c5e3d9b2dbffaa724c5d94114eb7e5c4dc2, 공개 8c95af49743d95c10c93b7124e38565403ebef8e. Pages 실행39500967832 success.
- 실제 공개 주소 https://defense-astra.github.io/presentations/ai-curiosity/versions/v9/#12 에서 제목,3행,검증 각주,12/47 확인.
- 화면 증거: presentations/ai-curiosity/qa/v9-slide12-20261021.jpg. 기존46장·나선 렌더러·세계장비 웹앱 보존.


## V9 Lean 설명 추가 완료 · 2026-10-21
- 상태: executing → verifying → completed. 12번 Lean 제목 아래 “Lean(린): 증명의 논리 단계를 컴퓨터로 검사하는 도구” 추가, 발표 대본 동기화.
- Lean 공식 소개와 공식 교재의 정의를 대조하고 독립 문구 검토 완료. JS 구문·47장 자료 미러·한글 글꼴·발표 빌드 통과. Chrome 로컬 배치 및 공개 문구 확인.
- 공개 commit66dc571bd2cdcc3a915629398c7ef56fa471590e, Pages 실행39503525272 success. https://defense-astra.github.io/presentations/ai-curiosity/versions/v9/#12
- 화면 증거: presentations/ai-curiosity/qa/v9-slide12-20261021.jpg. 변경된 문구와 대본 이외의 장표/기능은 보존.


## 공개 화면 탐색 링크 정리 검증 · 2026-10-22
- 상태: executing → verifying. 웹앱 V6의 24개 경로에서 버전 목록 제거, 발표 V9 도구모음의 버전 기록 제거.
- 목록 주소는 현행 웹앱/발표로 리다이렉트. 사용자 저장소 링크 제거. 일반·공개 빌드 및 발표 버전 전환 생성기에 동일 정책 반영.
- 검증: npm run build, node scripts/build-public-release.mjs, node scripts/build-presentation.mjs 통과. 47장/2325초 및 참조 자산 존재. 수정 JS node --check, git diff --check 통과.
- 링크 검사: 일반 빌드 27개, 공개 빌드 33개, 배포 후보 33개 HTML에서 버전 탐색 문구와 사용자 GitHub 링크 부재 확인. 과거 버전·발표 장표 데이터·런타임 JS 미변경 확인.
- 기존 번들 크기 경고만 발생. 브라우저 화면 배치·실물 발표 기기 재검증은 수행하지 않음.
- 기존 gh-pages로 공개 반영 진행.


## 공개 반영 완료 · 2026-10-22
- 상태: verifying → completed.
- 소스 수정 e6d09ea3ec7c5f4b8d4560792a243754225d8064, 공개 176e3698629299ae148b3e9f163b469117bb9948.
- GitHub Pages 실행 39709830961 completed/success.
- 공개 HTTP 검사: /versions/v6/, /versions/v6/equipment/boxer/, /versions/, /presentations/ai-curiosity/versions/v9/, /presentations/ai-curiosity/versions/ 모두 HTTP 200. 버전 목록·버전 기록 및 사용자 GitHub 저장소 링크 부재 확인.
- 수정 커밋의 V6·V9 HTML 재조회도 통과. 기존 공개 URL 사용. 브라우저 화면 및 실물 기기 재검증은 수행하지 않음.


## 웹앱 V10 검증 · 2026-10-26
- 상태: executing → verifying. 신규 피탄·손상/옵션표/내부사진/변경사항 화면 구현.
- 자료: 피탄사례6 + 복구기록1, 위협유형4개 비교, 해석관점6개, 드론동향1. BOXER·STRYKER 각10계열형과11구성 항목. 4차종 내부사진7장.
- 자료 점검: 제조사·군·정부 원문 1차 조사 후 독립 재검토. 상태·기본구성·예시옵션 구분, Stryker 과거운용 근거시점 명시. 사진 메타+실제 이미지 확인, 저작자·라이선스·재압축 표시.
- 통과: npm run build, npm run test(7파일33개), node --import tsx scripts/validate-data.mjs, 수정 TS/TSX ESLint, 배포 스크립트 구문, git diff --check.
- 기존 test의 v6 문자열을 releases.current 검증으로 바꿔 V10 메타데이터와 일치시킴.
- 환경 제약: npm run validate:data의 tsx CLI IPC가 EPERM으로 실패해 동일 스크립트를 node --import tsx로 실행해 통과.
- 전체 npm run lint는 기존 발표자료 JS의 browser globals 설정/기존 변수 경고 등 811건으로 실패. 해당 발표파일 미수정; 변경 파일 lint는 통과.
- 브라우저: IED필터4건, 초기화7건, 분석4유형·6관점; BOXER 관심 선택/복사 대체 textarea, 차종전환 초기화, CSV 파일내용 확인; 내부사진 BOXER2/CV90 2/전체7, 확대닫기; 실제 캡처4장.
- 모바일: 390px iframe 3화면 및 CV90 필터 확인, 옵션 body clientWidth/scrollWidth=375/375. 실물기기 시험은 아님.
- 검증 한계: HTTP preview에서 Clipboard API 미지원으로 수동복사 fallback 확인; HTTPS 공개본에서 복사 재확인 예정. 기존 외부 OSM 타일은 자동화 브라우저에서403으로 표시됨, 지도코드는 미변경.
- 기존 V6 37파일은 gh-pages176e369 원본과 바이트 일치. 발표 V9와 이전 배포파일 유지.


## 웹앱 V10 공개 완료 · 2026-10-26
- 상태: verifying → completed. 신규 4개 탭 및 실제 캡처·내부사진 공개 완료.
- 소스: 793bcefd1183370a412fa818852981606c75ac76. 공개: de9edc67a84afe4a2ac71e71d41eac4d3c19d552. GitHub Pages 실행40287033269 completed/success.
- 공개 URL: https://defense-astra.github.io/versions/v10/changes
- 공개 검증: V10 기본·신규4경로, 캡처4장, 내부사진2장, V6, 발표V9 등13개 URL 모두 HTTP200 및 배포 빌드와 바이트 일치.
- HTTPS 옵션표에서 360° 상황인식 항목 선택 후 관심 구성 복사 성공. 실제 클립보드의 차종·계열형·선택 항목·주의문 확인.
- 공개 변경사항 화면에서 실제 캡처4장과 기능 이동 버튼 확인. 화면 증거 qa/v10-live-changes.jpg, HTTP 검증 qa/v10-public-verification.json.
- 빌드·33개 테스트·자료 검증 통과. 기존 발표자료 전체 lint 문제와 자동화 브라우저 OSM 타일403은 앞선 검증 기록의 범위·한계를 유지함.


## 웹앱 버전 정정 V10 → V7 · 2026-10-26
- 상태: new_task → planned → executing. 사용자의 버전 변경 지시를 구현·기존 공개주소 반영 승인으로 적용.
- 목표: 기능·자료는 그대로 두고 웹앱의 버전과 공개 경로를 V7로 정정. 별도 발표자료 버전은 변경하지 않음.
- 수정: releases.json, App/V10Workspace 표시·내보내기, 이미지 크레딧, 실제 화면 캡처, 버전 별칭 생성 스크립트.
- 위험: 공유된 V10 링크 단절과 캡처 안의 V10 잔존. V10 → V7 경로별 자동이동과 신규 캡처로 해소. 내부 파일·CSS 식별자는 호환성 유지를 위해 유지.
- 검증: 빌드·기존 테스트·변경 파일 검사, 독립 범위 검토, 공개 V7 화면과 기존 V10 경로 이동 확인.


## 웹앱 V7 버전 정정 완료 · 2026-10-26
- 상태: executing → verifying → completed. 기능은 유지하고 정식 버전을 V7로 정정. UI·복사 제목·CSV 파일명·크레딧과 실제 캡처3장 동기화.
- 공개 commit: 89825d46e58102aa97da101c0de87c62b89ec584. GitHub Pages 실행40288728168 completed/success.
- 공개 URL: https://defense-astra.github.io/versions/v7/changes
- 검증: npm run build 및 node scripts/build-public-release.mjs 통과, npm run test 7파일33개 통과, 변경 TS/TSX/스크립트 ESLint 및 git diff --check 통과. 기존 번들 크기 경고 유지.
- 독립 재검토: 별칭28경로×slash/no-slash/index.html 형태 총84건에서 경로·쿼리·해시 보존 확인.
- 공개 브라우저: /versions/v10/changes 접속 후 /versions/v7/changes 자동이동, V7 배너·메뉴·본문·캡처4장 정상 표시 확인. 증거 qa/v7-live-changes.jpg.
- 발표자료와 기존 버전 보관자료는 변경하지 않음. 내부 V10 컴포넌트/CSS/미디어 경로는 식별자로 유지하며, 과거 V10 기록은 정정 이력으로 보존.


## V7 시야각 검토 통합 검증 · 2026-11-10
- 상태: executing → verifying. /sightline 메뉴 및 같은 출처의 독립 스튜디오 추가, 방문 후 iframe 유지.
- 원본: qkfhvnfrl-ux/defense-trends-web gh-pages 8225747e34e8eee1e4dab8039d86d6850ded75f8의 afv-8x8-lab. 모든 원본 파일 바이트 일치, 사진/크레딧/라이선스 보존.
- npm run build 및 node scripts/build-public-release.mjs 통과. 기존 큰 번들 경고 유지.
- npm test: 7파일 33개 통과. node --import tsx scripts/validate-data.mjs 통과.
- npm run validate:data는 환경의 tsx IPC EPERM으로 실행 불가하여 동일 검증을 node --import tsx로 완료.
- 변경 TS/TSX/빌드 스크립트 ESLint, git diff --check 및 내장 앱 구문 검사 통과.
- 독립 검토: 경로·메뉴 활성화·자산·iframe 생명주기·JSON 호환 확인. /sightline/index.html 정규화 보완.
- Chrome 미리보기: 사진 10/10 로딩, BOXER 선 측정 18.4°, 다른 탭 복귀 시 기록 유지, 새로고침 후 기록·두 차량 선택 복원, 비교표 10행, index.html 직접 접속 정규화 확인.
- 공개본 후보: 변경 경로를 versions/v7 및 versions/v10 별칭으로 제한. 기존 발표자료·V6/V5와 기타 공개 경로 유지.
- 한계: 회사 PC·실물 휴대폰·기존 3D 전체 재검증은 미포함. 기존 다른 origin 기록은 JSON으로 이전 필요.


## V7 시야각 검토 공개 완료 · 2026-11-10
- 상태: verifying → completed. V7 상단 시야각 검토 탭 및 독립 스튜디오 공개 반영 완료.
- 공개 주소: https://defense-astra.github.io/versions/v7/sightline
- 소스 20d741a8d65a726d612d9ef287a34fce2a265d7a, 공개 67df7faefe866e0180647110539ea6f4c0716185. Pages 실행 42744948215 completed/success.
- 공개 Chrome: 활성 탭 page, 내부 스튜디오, 사진 10/10 loaded, BOXER 선택 및 실제 캔버스 사진 렌더 확인.
- 기존 V6/V5 및 발표자료 트리 불변. V7/V10의 구형 번들도 캐시 호환을 위해 보존.
- 전송 후 Git 트리 해시를 로컬과 대조하여 소스·배포본 일치 검증. 한계 및 기존 기록 JSON 이전 안내는 앞 검증 기록 참조.


## V7 축척·길이·지상고 측정 검증 · 2026-11-10
- 상태: executing → verifying. 이 항목은 계산·코드 통합 검증이며 신규 기능의 공개 배포 완료를 의미하지 않음.
- 구현: 사진의 두 점과 실제 길이(mm·cm·m)로 차량별 축척 설정, 두 점 직선거리 및 차체 하단 점에서 지면 기준선까지의 수직거리 계산. 확대·반전 화면 좌표 대신 원본 사진 좌표를 사용.
- 타이어 예시는 규격상 계산 외경이며 실측 제품 외경이 아님. 365/80 R20=1092 mm, 395/85 R20=1179.5 mm, 415/80 R685=1349 mm, 395/90 R560=1271 mm. R560/R685는 mm 림으로 처리하고, 편평비 없는 14.00 R20 및 알 수 없는 미터식 림은 자동 계산에서 제외.
- `node --test scripts/test-sightline-measurement.mjs`: 12개 통과. 비정방형 사진의 3–4–5 거리, 원본 해상도 변경·반전 불변성, 0/비유한/1 px 미만 기준 거부, 실제 기준 길이 수정, 경사진 지면의 수직 투영, 인치·mm 림 구분을 검증.
- `node --check public/sightline-app/measurement.mjs` 및 해당 작업 시점 `git diff --check` 통과.
- 독립 Node VM 통합 검증: app.js의 실제 계산·상태·내보내기/가져오기 함수를 호출하고 DOM 렌더링은 대체. 100 px=1000 mm 축척, 길이 1000 mm, 지상고 3000 mm, cm→mm 적용, 실행 취소·다시 실행, 차량 A/B 독립 축척 통과.
- 기준 구간 재지정 회귀: 기존 1200 mm 기준을 100 px에서 200 px로 다시 그려도 실제 길이와 입력 근거가 유지되고, 기존 길이 측정값이 1200→600 mm로 재계산됨.
- 실제 프로젝트 V2 JSON 내보내기→가져오기에서 기준 길이·입력 근거·길이·지상고 보존. V1 프로젝트의 기존 각도 기록 가져오기 통과. 중복 축척 기준·음수 기준 길이 거부 확인.
- 한계: 사진 원근·렌즈 왜곡·기준물과 측정 대상의 깊이 차이·타이어 하중변형을 보정하지 않음. 선택 지점의 사진상 지상고 추정값이며 차량 전체의 공인 최저지상고가 아님. 브라우저·전체 빌드·공개 배포 검증은 별도 기록.
- 자료 대조: Michelin [표기 설명](https://www.michelinman.com/auto/auto-tips-and-advice/tires-101/tire-markings-explained), [Eurosatory 공식자료 p.6](https://mb.cision.com/Public/55/9610598/b34a4070519813d8.pdf), [XZL+ 제품 제원](https://business.michelinman.com/tires/michelin-xzl-plus)을 별도 조사자가 대조. 예: 395/85R20 규격 계산 1179.5 mm와 XZL+ 제품 외경 1176 mm의 차이를 확인하여 UI에서 계산값과 실측 제품 치수를 구분.

### 추가 통합 검증 · 같은 작업
- 기존 Vitest 33개와 신규 측정 모듈 12개 테스트 통과. TypeScript·공개 빌드 및 `node --import tsx scripts/validate-data.mjs` 통과.
- `npm run validate:data`는 기존 tsx IPC EPERM 환경 제약으로 실패하여 동일 스크립트를 위 Node import 방식으로 검증.
- 변경 파일 ESLint 통과(app.js는 browser globals 명시). 전체 `npm run lint`는 기존 발표자료·복사된 앱의 browser globals 설정 등 846건 오류가 있어 통과로 기록하지 않음.
- Chrome 미리보기: 타이어 예시 1092 mm 적용 후 같은 기준 구간의 길이 1092 mm, 임의 지면·점 지상고 428.3 mm 확인. 기준 길이를 2184 mm로 수정하자 길이 2184 mm·지상고 856.6 mm로 비례 변경.
- 확대·좌우 반전·새로고침 후 측정값 유지 확인. 이 값들은 기능 검증용 화면 좌표의 결과이며 사진 속 차량의 실제 제원·지상고로 해석하지 않음.
- 공개 배포 완료 여부는 후속 배포 기록에서 확인.


## V7 축척 측정 공개 완료 · 2026-11-10
- 상태: verifying → completed. 기존 공개주소 https://defense-astra.github.io/versions/v7/sightline 유지.
- 소스2fe49cb9ce02e02c349fae37df74aedbd1deccc8, 배포98247e75028619b77c1ba5f0d7764b2a5ba94740. GitHub Pages 실행42749243614 completed/success.
- 공개 Chrome에서 축척 패널/길이·지상고 도구/공개 타이어 예시 확인, K808 1092 mm 예시 실제 입력, 사진10/10 loaded.
- 미리보기에서 PNG 다운로드 및 실제 이미지의 길이·지상고 라벨/축척/추정값 안내/사진 크레딧 확인.
- 소스/배포 전송 후 Git 트리 SHA를 로컬 예상값과 대조. 공개 변경은 versions/v7 내부로만 한정, V6/V5·발표자료·구형 캐시 번들 보존.
- 수치·저장·브라우저 검증 범위와 기존 전체 린트 한계는 위 기록 참조.

## V7 측정 PDF·공개 높이 제원 검증 · 2026-11-10
- 상태: executing → verifying. 공개 배포는 후속 기록에서 확정.
- 브라우저 직접 PDF: Freccia 공개 차체 높이 2040 mm 선택 → 사진 기준 구간 → 지면 기준선 → 하단 점 측정 → 패널 PDF 다운로드 확인. 임의 QA 측정 지상고 약686 mm는 실제 차량 지상고가 아님.
- 실제 PDF를 Poppler pdfinfo/pdftoppm으로 검사: A4 가로841.89×595.28pt, PDF1.4, 3페이지,812334bytes, 비암호화/JavaScript없음. 전 페이지 한글·사진비율·측정선·기록·축척·공개 제원·긴 URL·사진 주의사항의 잘림/겹침 없음을 두 검토자가 확인.
- `npm test`: 기존 Vitest33개 통과. `node --test scripts/test-sightline-measurement.mjs scripts/test-sightline-pdf.mjs`:19개 통과. PDF의 xref 바이트 위치, JPEG payload 보존, 다중 페이지, 120개 기록 누락/줄바꿈, 잘못된 입력 거부 포함.
- `node --import tsx scripts/validate-data.mjs` 통과. `node scripts/build-public-release.mjs`의 TypeScript·Vite·버전 패키징 통과. 기존 대형 번들 경고는 유지.
- 변경 app.js/pdf-report.mjs/SightlineWorkspace.tsx/test-sightline-pdf.mjs의 ESLint 통과(독립 브라우저 스크립트는 browser globals 명시). 전체 저장소의 기존 린트846건 미해결 이력은 앞 항목 참조.
- 독립 VM/jsdom11개 그룹 통과: 실제10차종33개 치수의 양수값/ID/출처연결, 제원 선택/축척 재적용/입력근거/undo-redo/차량별 독립성/V1·V2 호환, 단일·2차량 PDF snapshot 일치, 비동기 상태 고정·중복 방지·오류 복구, 확대·반전과 무관한 원본 전체 캔버스 및 지상고선 좌표.
- 자료 교차 확인: IDV와 CIO의 Freccia 차체2040 mm/포탑포함3180 mm 일치. Patria AMV XP의 기본/선택 차체높이2400/2700 mm, ARTEC Samson의 포탑지붕3470 mm를 원문과 대조. K808의2016인용치, Stryker2002형, BTR의2725/2750상충, 높이끝점 미명시 값은 조건 확인으로 표기. K808기사 전폭2.1 m 및 VBCI의부정확한 한계값은 기준 선택에서 제외.
- 한계: 사진 원근/촬영 평면/차량 형식/현가·하중/장비구성이 맞아야 하며, 높이를 가장 정확한 기준으로 보장하지 않음. PDF는 한글 폰트 이식성을 위한 래스터 페이지 방식으로 본문 텍스트 선택·URL 클릭은 지원하지 않음. 회사 PC·실물 Android의 다운로드 정책은 별도 환경으로 미검증.
- 2차량 실제 PDF: Freccia3페이지+K8083페이지, 총6페이지/1651865bytes. K808 좌우반전·각 차량 축척·서로 다른 기록·페이지번호·사진조건 보존, 전체 렌더 정상. QA값은 공인 제원으로 사용하지 않음.


## V7 측정 PDF·공개 높이 제원 공개 완료 · 2026-11-10
- 상태: verifying → completed. 기존 공개주소 https://defense-astra.github.io/versions/v7/sightline 유지.
- 기능 소스56b431bf7660de63c5dd237be560b0b5710547a1, 배포65e33900a9b231b3c40d480e0f26342e9ad7e168. GitHub Pages 실행42752195393 completed/success.
- 공개 Chrome의 V7 iframe에서 PDF 버튼·높이 제원과 출처 표시, Freccia 차체2040 mm 입력 확인. 공개 독립 스튜디오에서 실제 PDF 다운로드 파일 확인, 사진10/10 로딩.
- iframe의 PDF 완료 토스트/오류 로그 없음은 확인했으나 자동화 도구의 iframe 다운로드 이벤트 대기는 시간초과. 별도 크게 열기 경로에서는 실제 PDF 파일 수신 성공. iframe 파일 수신 자체까지 검증했다고 해석하지 않음.
- 미리보기 단일3페이지 및 2차량6페이지 PDF 전 페이지 렌더 검토, 기능·회귀 검증 상세는 EVIDENCE.md 해당 항목.
- 변경37개 공개 파일은 versions/v7에 한정. V6/V5·발표자료·구형 번들 보존. 소스/배포 Git 트리 해시가 로컬과 일치하며 브랜치 반영 후 동기화 확인.
- 화면 증거: docs/evidence/v7-pdf-specs-live-20261110.png. 회사 PC와 실물 Android 다운로드 정책은 미검증.

## TIGON 착좌 갤러리 구현 검증 · 2026-11-10
- 상태: verifying. 기존 제작5종을 Library에서 확인하고 원본 종횡비 유지 WebP로 재수록. 별도 /tigon-seating 탭·큰 이미지 선택·크게 보기 추가.
- 원본5개 육안확인, Vitest33개/TypeScript/공개 빌드 통과. Chrome 미리보기 6/6 이미지로딩 및 1→3번 선택·링크 변경 확인. 치수 가정/AI합성 구분 표시. 공개 반영은 후속 배포 기록 참조.

## TIGON 착좌 검토 공개 완료 · 2026-11-10
- 상태: completed. 소스f5ed13cf52126e0fce6afe4209ade5ec4fdbf561 / 배포d68b687b36dee3b9440f80adc28915d7ab6be13e. Pages 실행42753529080.
- https://defense-astra.github.io/versions/v7/tigon-seating 공개에서 메뉴활성/5종목록/6개 이미지로딩/3번선택·확대링크 전환 확인. 기존 테스트33개, 공개빌드, 변경React 린트 통과.
- 공개 변경은 versions/v7 내38개 파일. 기존 시야각 앱과 V6/V5·발표자료 유지. 화면 증거 docs/evidence/tigon-seating-live-20261110.webp.
- 5개 합성안은 가정치 시각화이며 실측이나 인체공학 적합성 검증 자료가 아님. 별도 신규 이미지 생성 없음.


## 2026-11-16 FIELDNOTE 장비 링크

사용자가 요청한 전시회 앱→세계 장비 시야각 연결의 필요 변경. 상태 planned → executing → verifying. 유효한 vehicle URL 파라미터로 차량을 선택하고 초기 로드의 저장 선택 덮어쓰기를 방지했다. 독립 정적 JS 문법검사와 기존 계산/PDF 포함 22개 검사를 통과했다. 계획 docs/FIELDNOTE_LINK_PLAN.md, 증거 docs/FIELDNOTE_LINK_EVIDENCE.md. 공개 배포와 브라우저 검증은 주 작업에서 이어서 수행한다.

## 2026-12-03 장비 검색 V8

Blender 재생성 후 원본 15개를 다시 열고 기본 상부 외형 표시를 점검했다. 웹용 GLB는 15개, 합계 30,890,180바이트다. 공개 V7 파일 92개의 원본 바이트와 SHA-256을 보관했다. npm run test 33/33, validate:data, 프로덕션 빌드, src·scripts ESLint 통과. 저장소 전체 ESLint는 기존 별도 발표자료와 sightline-app에서 오류 853개가 발생했다. 해당 파일과 검사 규칙은 기존 상태다. Playwright 결과와 실제 화면은 qa의 V8 검증 기록을 참조한다.

2026-12-03 KST · verifying → completed. GitHub Pages c8b1416에서 42/42 구성 렌더, 15/15 공개 GLB 해시, 모바일 회전·확대·부위 선택과 GLB 저장, 모델 요청 실패 시 대체 외형 표시를 검증했다. 기록은 qa/v8-public-verification.json과 qa/v8-public-exteriors.jpg에 있다.

## 2026-12-03 V8 모델·제원 검토 연결

로컬 공개 빌드 성공. Vitest 33개, 스튜디오 Node 검사 23개, 데이터 검증, 웹앱 src/scripts 린트 통과. 실제 Chromium으로 15종 왕복, 공개 치수 후보·근거 링크, 저장된 비교 슬롯 보호, 390px 화면에서 차종 재선택·새로고침·크게 열기와 복귀 링크를 확인했다. 추가 사진 11장의 원문·저작자·라이선스는 public/sightline-app/PHOTO_CREDITS.md에 기록했다.

공개 검증에서 ‘node scripts/verify-model-review.mjs https://defense-astra.github.io/versions/v8/’로 15/15 왕복, 참고 사진 로드, 14종의 공개 치수 선택과 Challenger 3의 수동 축척 안내, 모바일 차종 유지, 페이지 오류 0건을 확인했다. Pages 빌드 fc9dd5a가 built였고 V7과 V8 모두 HTTP 200으로 응답했다. 차종별 결과는 qa/v8-model-review.json에 있다. 직접 작성한 파일의 git diff --check는 통과했다. 빌드가 생성한 JS 두 파일에는 번들 내부 공백 경고가 있다.
