# 카페 글 여행자 GIF 커밋·공식 배포 — 2026-11-30

형님 ‘커밋하고 배포해줘’ 지시로 승인된 본문 반영 코드를 최신main에 적용했다. 기존 검토 자료 전체를 병합하지 않고 운영에 필요한4파일 커밋1f6e355만 별도 릴리스 작업폴더에서 가져왔다.

공식 글: https://www.blinkad.kr/blog/how-foreign-tourists-find-and-visit-korean-cafes

배치: 첫H2 ‘외국인 관광객은 카페를 어디에서 발견할까?’의 첫 설명 문단 뒤. 문장과 키워드·제목·날짜·canonical·추적 설정은 유지하며 승인된 정면 여행자 GIF와 포스터/재생정지/움직임줄이기를 반영했다. 본문에는 작은 AI 예시 표시를 유지했다. 새 생성/추가크레딧0.

## 코드·빌드

- happyhappy82/blinkad main **d18c031f42a3c2f82dcf05010654d94d83b30166** commit/push. 기존main ecdddd2를 pull한 후 별도 erp/cafe-traveler-release-20261130에1f6e355를 cherry-pick하고 전체빌드 검증 뒤main fast-forward/push했다. Co-Authored-By: Codex 포함.
- 릴리스 폴더 ~/Documents/Claude Code/worktrees/blinkad-cafe-traveler-release-20261130. 변경은 BlogCafeTravelerFigure.tsx, BlogContentWithMedia.tsx, public/media/insights/cafe-traveler-front.gif 및 .jpg4개뿐. 기존 제작·검토 브랜치의 연구자료/임시뷰어/내보내기 코드는 운영main에 포함하지 않았다.
- npm run build exit0·타입/린트·정적689/689 통과. 기존포스트점수 경고·ERP libheif/Browserslist 경고는 기존 범위로 기록, 이번에 수정하지 않았다.
- 빌드된 실제 한국어HTML에서 figure1개·지정 위치·앞뒤 문단·원문article텍스트/제목/canonical 보존 확인.
- GIF4.26초/768×432/51프레임/3,867,984바이트/SHA256 81e1b7a99362f493a6a70cf7fbd4a291ef287e33ad918831e8c7b5e7b3853c76. 승인파일과동일, JPG127481바이트동일. 매체 재편집/재생성0.

## 공식 배포 확인

main push에 따른 기존 Vercel Git 자동배포 사용. erp/* 자동배포 제외·ERP 프로젝트/설정 유지, 수동 중복배포0.

**Vercel production dpl_CgdG3nWrS7LnFQvTHbrtbvBm6cWu READY** · https://blinkad-i7qmrhfxv-aijeonginsight-1976s-projects.vercel.app . www.blinkad.kr 등 운영별칭 연결과 빌드로그 Branch main / Commit d18c031·689/689·BuildCompleted 확인.

공식 HTTPS 글에서 지정 위치 figure1개·앞뒤 문단·원문article텍스트/제목/canonical 동일, GIF/JPG HTTP200·승인파일 바이트/SHA 동일 확인. 실제 운영 브라우저에서 GIF 자동재생 로드→정지→재생·움직임줄이기에서 포스터 전환 통과. 모바일320/390 가로넘침없음·버튼44px 확인. 마지막 이미지 캡처는 Ego API가 timeout하여 완전한 운영 스크린샷 검증으로 간주하지 않았으며, 현재페이지 상태를 재조회해 GIF로드/버튼/figure 정상과 위 기능 검증을 별도로 보존했다. 실제폰5G/CWV/검색·문의성과는 측정하지 않았다.

**요청한 커밋·공식배포 완료.** 기존 제작/로컬미배포 표기는 당시 이력이고 현재는 이 결과로 대체한다. 기존1·2번 배포 및4번 미착수 상태 유지. 추가 생성·광고/외부채널 발행0.

증거: docs/research/cafe-traveler-release-20261130/ 의 source/build/운영검증 JSON·빌드/배포 정보·브라우저 확인 자료. 제작/로컬검토 기록은 BLINKAD_CAFE_TRAVELER_GIF_20261130.md 및 BLINKAD_CAFE_TRAVELER_BODY_PREVIEW_20261130.md에 이력 보존한다.
