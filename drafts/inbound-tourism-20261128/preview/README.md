# 월간 트렌드 초안 검토

정본은 상위 `T02-october-trend-openads-v1.md`다. Python 3과 `markdown` 패키지를 사용하는 정적 내보내기이며 공식 홈페이지 배포와 분리했다.

```sh
python3 preview/build_preview.py --output /absolute/path/to/scoped-public-directory
```

출력은 `index.html`, `article.html` 두 파일뿐이다. 검토 서버는 그 디렉터리만 제공한다. 로그와 상태 파일은 public 디렉터리 밖에 보관한다. 페이지에는 noindex,nofollow를 넣고 하단 뒤로가기·전체 원고 링크를 제공한다. 직접 진입 및 JavaScript 미실행 시에도 실제 목록 href로 이동한다.

현재 검토 주소·검증은 상위 manifest와 T02-monthly-trend-review-20261130.json에 기록했다. 임시 HTTPS 주소는 맥의 서버·터널이 실행되는 동안 사용한다. 실제 휴대폰 5G 테스트는 하지 않았다.
