# 본문 시각 자료

- 통계표·그래프: `japan-october-comparison-v1.png` (1800×1476). 공식 원본의 2025·2026년 10월 일본인 방한객을 비교한다. 숫자 원장은 같은 이름의 JSON, 재생성은 `../preview/build_statistics.py`(Python 3, Matplotlib)다. 막대 기준은 0이며 1~10월 누적 자료와 구분한다.
- 방문 예시: `japanese-visitors-restaurant-example-v1.png` (1536×1024). 내장 image_gen 도구로 생성한 가상 장면이다. 실제 매장·고객 사례가 아니며 본문 캡션에 AI 생성을 표시한다.
- 실제 원고 배치: 통계 설명 첫 문단 뒤 / 주요 국가 비교 절 끝. 원고 v1의 제목·본문 문장은 보존했다.

## 생성 프롬프트

방문 예시 1건에 내장 image_gen 모드를 사용했다. 통계 이미지는 숫자 정확성을 위해 Matplotlib로 렌더링했다.

```text
Use case: photorealistic-natural
Asset type: horizontal editorial image embedded midway in a Korean business article about Japanese inbound visitors to Korea.
Primary request: A fictional, candid editorial-style scene of two adult Japanese tourists visiting a small neighborhood Korean restaurant in Seoul, looking together at a menu and speaking with the Korean shop owner at the entrance. The scene should communicate choosing a local shop and understanding its menu.
Scene/backdrop: a modest contemporary Seoul street-front restaurant in autumn, warm interior visible through the open door, understated wood and glass, ordinary everyday details.
Subject: two adult travelers in casual autumn clothes with small day bags, and one adult owner welcoming them; natural gestures and facial expressions, plausible hands.
Style/medium: realistic lifestyle photograph, natural light and realistic skin texture, restrained documentary feel, not an advertisement or a posed handshake.
Composition/framing: wide landscape approximately 3:2, eye level, medium-wide view showing the travelers, menu and restaurant entrance, clean readable arrangement, suitable for a full-width article illustration.
Lighting/mood: soft daylight with gentle warm light indoors, calm and welcoming.
Text: no added titles, subtitles, labels, or visible legible menu text.
Constraints: entirely fictional people and fictional unbranded store; no recognizable real business, logos, watermarks, flags, stereotypical national costumes, passports, exaggerated crowds, or claims of an actual client result. A separate HTML caption will identify this as an AI-created example.
```

