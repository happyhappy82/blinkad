# 카페 글 정면 여행자 GIF 구도 검토 — 2026-11-30

**2026-11-30 최신 완료:** 형님 배포지시로 main d18c031·Vercel 운영 배포 및 실제 글 확인 완료. 공식 https://www.blinkad.kr/blog/how-foreign-tourists-find-and-visit-korean-cafes · BLINKAD_CAFE_TRAVELER_DEPLOYED_20261130.md가 최신이며 아래 미배포 상태는 이전 이력이다.

**11월30일 후속:** 형님 승인 후 GIF를 카페 글 본문에 로컬 반영했다. 첫H2 첫 설명 뒤·코드1f6e355·본문 검토 https://fans-explicit-perhaps-subtle.trycloudflare.com/blog/how-foreign-tourists-find-and-visit-korean-cafes/ . BLINKAD_CAFE_TRAVELER_BODY_PREVIEW_20261130.md가 최신이며 공식 배포는 아직이다.

형님 요청대로 외국인 여행자가 스마트폰으로 길을 확인하는 모습을 정면에서 보여주는 GIF를 제작했다. 휴대폰 화면은 보이지 않고 뒷면만 보이게 했다. 이전 ‘영업시간·메뉴·입구 정보 화면→길찾기 버튼’ 시연안은 이번 인물 중심 구도로 대체한다.

검토 페이지: https://fans-explicit-perhaps-subtle.trycloudflare.com/

GIF 직접 보기: https://fans-explicit-perhaps-subtle.trycloudflare.com/cafe-traveler-front.gif

대상 글: https://www.blinkad.kr/blog/how-foreign-tourists-find-and-visit-korean-cafes

## 실제 제작

- 기준 이미지1장: 내장 image_gen 사용, CLI/OpenAI API fallback0. 가상의 유럽계 성인 여성 여행자·한국 카페 거리·눈높이 정면·상반신·양손에 든 스마트폰·화면 숨김·자연스러운 표정으로 생성. 실제 고객·실제 방문 사례가 아닌 AI 예시다.
- Higgsfield MAGI-2 1080p/16:9/4초/무음1회. 손가락을 작게 움직이며 폰 확인→고개를 들어 옆을 살핌→다시폰 확인. 기준 사진 인물·고정카메라·휴대폰뒷면 유지.
- 모델 견적 Seedance2.5 28 / MAGI-2 10크레딧 비교 후 비용이 낮은 MAGI-2 한 편만 생성. job008f55f6-584c-4e3e-b78e-0d3de92b750f 완료, 2026-11-30T01:04:41.447589Z MAGI-2 spend -10 거래·잔액443.5→433.5 확인. 이미지 기준생성은 Higgsfield 크레딧 사용0, 영상만10. 새 프로젝트·결제·충전·라이선스 설치0.
- 요청4초와 달리 실제 원본1920×1080/106프레임/4.24초였으며 그대로 보존. FFmpeg 변환은 Higgsfield sandbox에서 수행. 결과 GIF768×432/51프레임/4.26초/무한반복/3,867,984바이트, MP41280×720/4.24초/무음/616,992바이트. 추가 영상 생성0.
- GIF SHA256 81e1b7a99362f493a6a70cf7fbd4a291ef287e33ad918831e8c7b5e7b3853c76. 메타·매체URL·실제 길이/용량/해시·제작 프롬프트는 docs/research/cafe-traveler-20261130/metadata.json·media.json·prompts.md.

## 검증과 공유

스토리8개 시점과 GIF의 모든51프레임 휴대폰 영역을 배열해 직접 확인. 정면 카메라·인물 일관성·휴대폰 화면 미노출·자연스러운 작은 움직임 확인. GIF는 색상 수 제한으로 원본MP4보다 질감이 거칠고, 반복 경계가 완벽한 무봉제는 아니다. 실제 촬영이나 시청/검색/문의 성과로 표현하지 않는다.

검토 화면은 GIF/MP4 전환·44px이상 재생/정지·움직임줄이기 포스터·스크롤중 뒤로/전체글 링크를 제공한다. 외부HTTPS HTML/GIF/MP4/JPG 4경로200·원본바이트 일치, 비공유 prompts.md/.env/API 404 확인. PC1280·모바일390/320 UI 결과와 스크린샷을 같은 자료 폴더에 저장. 실제 휴대폰5G 접속 자체는 측정하지 않았다.

초기 원격 매체 PUT은520이었으며 다운로드403 확인 후 조건부 If-None-Match:* 헤더를 추가한 PUT이200으로 성공. 이후 모든 매체200 확인 후 media_confirm. 생성/과금 재시도0. 이전/tmp 검토 체크아웃은.git이 없어 사용하지 않고 아래 영구 작업폴더를 새로 만들었다. 기존 서버/터널 종료나 다른 작업 파일 변경0.

## 저장·현재 상태

소스 폴더: /Users/mcbookpro/Documents/Claude Code/worktrees/blinkad-cafe-traveler-20261130

브랜치: happyhappy82/blinkad erp/cafe-traveler-20261130. 최신 main ecdddd2 pull 후 작업. erp/* 자동배포 제외 유지. 이 요청은 **구도/GIF 제작·검토 공유까지 완료**, 공식 본문 수정·main 병합·공식 배포0이다. 기존1·2번 배포는 유지,4번 신규검색어 글은 미착수. 다음 형님 구도검토 후 요청 범위에서 본문 배치.

GIF 저장: /Users/mcbookpro/Documents/Claude Code/outputs/cafe-traveler-20261130/cafe-traveler-front.gif

기준사진·MP4·포스터·연속프레임·프롬프트도 같은 outputs 폴더와 Git 자료 폴더에 보존. Git에는 기준이미지/GIF/MP4/포스터/검증 프레임·프롬프트·메타·뷰어 원본을 저장. 원본 영상은 outputs/source.mp4 및 media.json의 생성결과 URL로 보존.

검토 서버: 127.0.0.1:18958. 공유 루트 /Users/mcbookpro/.local/share/blinkad/previews/cafe-traveler-20261130/public 의 HTML/GIF/MP4/JPG만 허용한다. serve.py·tunnel.log는 공개 루트 밖이며, cloudflared는 기존 설치본 재사용. 서버/터널은 검토 후에도 유지한다.
