# 카페 글 여행자 GIF 본문 로컬 검토 — 2026-11-30

**2026-11-30 최신 완료:** 형님 배포지시로 main d18c031·Vercel 운영 배포 및 실제 글 확인 완료. 공식 https://www.blinkad.kr/blog/how-foreign-tourists-find-and-visit-korean-cafes · BLINKAD_CAFE_TRAVELER_DEPLOYED_20261130.md가 최신이며 아래 미배포 상태는 이전 이력이다.

형님이 정면 여행자 GIF를 승인하고 ‘글 본문에 넣어서 로컬로 보여달라’고 지시했다. 3번 글 **외국인 관광객은 어떤 카페를 저장하고 방문할까? 카페 마케팅 방법**의 첫H2 ‘외국인 관광객은 카페를 어디에서 발견할까?’ 바로 다음 첫 설명 문단 뒤에 승인된 GIF1개를 반영했다.

본문 검토: https://fans-explicit-perhaps-subtle.trycloudflare.com/blog/how-foreign-tourists-find-and-visit-korean-cafes/

맥 로컬 검토: http://127.0.0.1:18958/blog/how-foreign-tourists-find-and-visit-korean-cafes/

검토 목록: 같은 호스트 /blog/ . 기존 GIF 단독 검토는 같은 호스트 / 경로에 그대로 유지했다. 공유 주소에는 fragment를 붙이지 않는다.

## 반영 내용

앞 문단은 ‘여행 전에는 검색, 소셜 콘텐츠와 여행 정보를 통해 후보를 발견하고, 현장에서는 지도에서 가까운 카페를 다시 찾을 수 있습니다…’이고, 뒤는 Google 지역 검색 기준 설명이다. 고객이 현장에서 스마트폰을 확인한다는 설명→여행자 모습→카페 검색 정보의 흐름이다.

기존 승인 GIF 4.26초/768×432/51프레임/3,867,984바이트를 수정 없이 사용했다. SHA256 81e1b7a99362f493a6a70cf7fbd4a291ef287e33ad918831e8c7b5e7b3853c76. 포스터JPG도 기존파일 그대로다. 본문에는 ‘스마트폰으로 위치를 확인하고 주변을 살피는 여행자의 모습입니다.’와 작은 AI 예시 표시를 붙였다. 정면/휴대폰화면 숨김 구도·원본영상은 변경하지 않았고 추가 생성·크레딧 사용0.

BlogCafeTravelerFigure 컴포넌트에 44px 재생/정지 버튼·움직임줄이기에서 포스터 표시를 구현했다. BlogContentWithMedia의 해당 한국어 글에만 정확한 원문 앵커1개 추가, 기존 다중삽입 함수/다른글 등록은 그대로다. 상수 원문·제목·날짜·메타·키워드·추적 설정 변경0.

## 코드·실행

happyhappy82/blinkad erp/cafe-traveler-20261130 **1f6e355** 코드4파일 커밋/push. 구성요소는 components/BlogCafeTravelerFigure.tsx, components/BlogContentWithMedia.tsx, public/media/insights/cafe-traveler-front.gif와 .jpg다. 기존 제작자료 커밋1ca323c 위에 분리해 커밋했으며, 후속 운영 반영 시에는 최신main에서 이 코드 커밋만 가져오면 된다.

작업폴더 ~/Documents/Claude Code/worktrees/blinkad-cafe-traveler-20261130. 기존 branch pull 후 작업, 기존 node_modules symlink 재사용·새 패키지 설치0. Next dev 127.0.0.1:18959에서 실제 컴포넌트를 렌더링하고 scripts/export-cafe-article-preview.py로 같은 HTML/CSS를 제한 정적 검토 서버18958로 내보냈다. 내보내기에서 Next/GTM/폼/프레임 제거·noindex·모션용 스크립트만 추가, 본문 figure 제외 텍스트 동일 확인.

기존 Cloudflare 터널 URL을 유지하며 18958 정적서버 허용목록을 본문/목록/CSS에만 확장했다. serve.py가 허용목록JSON을 매번 읽도록 개선하고 해당 정적서버만 재시작했다. 터널·기존단독GIF/매체 경로는 유지했다. 공유 루트 밖 코드·환경변수·API는 제공하지 않는다.

## 검증

- npx tsc --noEmit 성공(exit0). 이번은 로컬검토 요청으로 전체 운영빌드·운영배포는 하지 않았다.
- 실제 local SSR과 정적 검토HTML의 figure1개/삽입 위치/본문 텍스트 일치. 현재 공식 글과도 figure 제외 article 텍스트 완전일치, constants/index.ts 전체 바이트가 main ecdddd2와 동일.
- 외부HTTPS 본문/목록/스타일2개/매체 응답200, GIF/JPG 원본바이트 일치·robots noindex,nofollow·GTM없음 확인.
- PC1280·모바일390/320 가로넘침없음, 버튼·고정메뉴44px. 여행자 GIF 정지/재생·움직임줄이기 전환 확인. 모바일390 스크린샷에서 문단/GIF/메뉴 전체 표시 확인. PC1280은 규격/DOM과 이미지·텍스트를 확인했으나 캡처 일부에 그리기 불완전이 남아 완전한 합성 스크린샷으로 판정하지 않았다. 관측 시 폰트 loaded·문장색상/불투명도 정상.
- 같은 Ego4에서 외부 페이지 캡처/비동기 평가와 뒤로가기 클릭 일부가 timeout. 현재 문서/상태를 관찰하고 같은 페이지에서 동기식 캡처로 모바일 확인, 동일파일을 제공하는 로컬18958에서 목록→글→뒤로가기 및 직접진입→목록까지 성공. 외부 브라우저 뒤로클릭의 정확한 timeout 원인은 미확인, 외부 HTTP/매체 검증은 성공했다. 새 브라우저/새 작업공간으로 우회하지 않았다.
- 실제 스마트폰5G/CWV/검색·문의성과는 측정하지 않았다. 원고 내용의 재조사·윤문 범위가 아니라 승인된 매체 삽입만 수행했다.

증거 docs/research/cafe-traveler-body-20261130/ 의 export/HTTPS/layout/interaction JSON과 PC/모바일 스크린샷. 로컬 SSR 원본은 같은 폴더 local-source.html에만 보관하고 Git에는 검증자료와 내보내기 코드를 저장한다.

**본문 로컬 반영·검토 제공 완료. main 병합·공식 배포0.** 기존 공식1·2번은 유지,4번은 미착수다. Next18959·정적18958·터널을 검토용으로 유지한다. 다음은 형님 본문 배치 검토이며 운영 배포는 후속 지시 범위에서 진행한다.
