# GEO 글 사진·설치교육 GIF 본문 반영 — 2026-11-29

형님이 ‘반영한 것을 보여달라’고 재지시해 커피머신 사진과 새 설치·교육 안내 GIF를 실제 GEO 글에 적용했다. 코드 검증·main 커밋/push·공식 배포 완료. 실제 공식 페이지의 사진/GIF 배치와 원본 파일 바이트를 재확인했다.

대상: https://www.blinkad.kr/blog/geo-marketing-brand-description

## 반영 내용

- 첫 H2 ‘소개가 달라지면 고객이 기대하는 것도 달라집니다’ 바로 아래·첫 본문 앞에 기존 승인 위치의 커피머신 사진. 1600×1088 원본 바이트 유지, Ali Aziz/Unsplash 출처·예시 사진 표시.
- 두 번째 H2 ‘전문 업체’라는 말 뒤에 실제 하는 일을 적어주세요 절의 첫 문단 뒤에 새 GIF. 사진 있는 가상 커피머신 업체 홈페이지에서 설치·교육 메뉴를 누르고 ‘현장 설치·초기 설정’, ‘기본 조작·세척’ 안내를 보여준다.
- 실제 작동하는 HTML과 링크 클릭 검증 후, 같은 DOM 클릭을 재현하면서 줌·커서 움직임을 합성하고 Ego 스크린샷을 FFmpeg로 인코딩했다. 실시간 녹화·실제 고객 홈페이지·실제 AI 답변/성과로 표시하지 않는다. 가상 업체 화면 예시를 화면과 캡션에 명시.
- 새 GIF 960×600/4.5초/20fps/90프레임/2,494,412바이트/무한 반복. GIF SHA256 ae461f80cb4eec4512b635dca147b20c48b7d5dbc78ddb7976321849b1447c6e. 재생/정지 44px 버튼과 움직임 줄이기 설정에서 최종 안내 정지 화면 제공. 무음 MP4 334,630바이트는 제작 자료로 별도 보관, 공식 본문은 GIF 사용.
- 이전 추상적인 판매·설치·교육 체크박스 GIF는 기존 검토 자료로 보존, 공식 본문에 사용하지 않았다. Higgsfield 등 생성 요청·추가 크레딧·Screen Studio MCP 설치0.

사진 출처: https://unsplash.com/photos/espresso-machine-and-grinder-in-cafe-RuJWgkv0Shg · https://unsplash.com/license . 해당 사진은 11/25 원문·공식 라이선스 확인 후 확보한 동일 파일이며 이번에 새 사진을 생성하거나 재편집하지 않았다.

## 코드·검증

production happyhappy82/blinkad main **ecdddd2c09517b9e5935c61504fe88c763e40998**. 격리 작업 /tmp/blinkad-geo-media-release-20261129, branch erp/geo-media-release-20261129. 최신 main a079083 pull 후 6파일만 작업해 main으로 fast-forward/push. 기존 erp/* 자동배포 제외 설정 유지, main push에 따른 기존 Vercel Git 자동배포 사용.

BlogContentWithMedia가 같은 글의 여러 위치에 삽입할 수 있도록 정확한 원문 앵커를 찾아 순서대로 나누었다. 상수 본문·제목·날짜·URL·메타·추적 및 기존 3개 GIF 파일/컴포넌트는 수정하지 않았다. 새 컴포넌트2개와 매체3개만 추가.

- npm run build 통과·타입/린트·정적689/689 생성. 기존 포스트 점수 경고, ERP libheif dynamic require 경고와 Browserslist 경고는 별도 기존 경고로 남음.
- 로컬 실제 페이지: 사진/GIF 각1개·지정 순서·figure 제거 후 전체 article 텍스트 동일·canonical 동일, 매체3개 HTTP 원본 바이트 일치.
- 기존 병원 정보 구성/다국어/Google 지도 문의 글의 각각 기존 figure1개 보존 확인.
- Ego PC1280/모바일390·320: 가로 넘침 없음, 사진/GIF 로드, 버튼44px, 정지→재생·움직임 줄이기에서 포스터 전환 확인. lazy/async 이미지의 완료/디코드/그리기를 기다리지 않은 초기 검사 실패는 대기 조건 보완 후 정상 통과, 사이트 코드 추가 변경 없음.
- 실제 휴대폰5G·검색 노출·독자 주목도·문의/전환 성과는 측정하지 않았다.

자료: docs/research/geo-install-training-20261129/ 의 sample.html·capture-frames.ego.mjs·encode-media.py·metadata.json·검증JSON·스크린샷. GIF/사진/포스터 정본은 production public/media/insights/, MP4는 연구 폴더. 읽기/제작 원본은 ~/Documents/Claude Code/outputs/coffee-install-training-guide-20261129/.

## 공식 배포

Vercel blinkad production **dpl_5XosQdvicBpfP4c6QhMdyqiSbFNa READY** / https://blinkad-agyx7mqu0-aijeonginsight-1976s-projects.vercel.app . www.blinkad.kr 등 운영 별칭 연결 확인. 빌드 로그에서 Branch main / Commit ecdddd2와 정적689/689·Build Completed 확인.

공식 HTTPS 글과 매체3개 HTTP200/원본바이트 일치, figure2개·지정 위치·기존 article 텍스트/canonical 동일 확인. 기존3개 GIF 글도 기존figure 각각1개 보존. 공식 PC1280/모바일390 재생·정지·움직임줄이기 및 이미지 로드/넘침없음 결과는 production-verification.json·production-browser.json에 보존한다.

공식 GIF 원본: https://www.blinkad.kr/media/insights/coffee-install-training-guide.gif . 본문 공유 주소에는 fragment를 붙이지 않는다. 후보3·4 제작은 이번 범위에서 시작하지 않았다.
