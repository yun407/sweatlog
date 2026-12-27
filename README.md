# 스웻로그 · SweatLog

크로스핏 WOD 기록장 웹앱입니다. **v1.2**에서는 오늘의 WOD(컨디션 1~5·와드 내용·3분류 종목 선택·동작별 무게), 종목·와드 검색, 월간 부위 밸런스, PR 보드 8종 · Benchmark/Hero WOD 9종, 타이머(AMRAP / For Time / EMOM / Tabata), 캘린더를 한 화면에서 쓸 수 있고, 기록은 브라우저(localStorage, `sweatlog.v1`)에만 저장됩니다. JSON 백업·불러오기도 지원합니다.

- 앱 주소: https://yun407.github.io/sweatlog/
- 별도 서버나 로그인이 필요 없는 설치형 PWA(Progressive Web App)입니다. 홈 화면에 설치하면 주소창 없는 전체 화면 앱으로 열립니다.
- 구성: `index.html`, `manifest.webmanifest`, `sw.js`, 아이콘 4종(`icon-192.png`, `icon-512.png`, `icon-512-maskable.png`, `apple-touch-icon.png`)

## 홈 화면에 설치하기

### Galaxy (Chrome / Samsung Internet)

1. Chrome에서 https://yun407.github.io/sweatlog/ 을 엽니다. 주소창 오른쪽의 **설치** 아이콘(또는 ⋮ 메뉴 → **앱 설치**)을 누릅니다.
2. Samsung Internet에서는 메뉴(☰) → **앱 설치**(또는 **홈 화면에 추가**)를 누릅니다.
3. **설치**를 누르면 홈 화면·앱 목록에 **스웻로그** 아이콘이 생기고, 주소창 없는 앱으로 열립니다.

### iPhone (Safari)

1. iPhone의 **Safari**에서 https://yun407.github.io/sweatlog/ 을 엽니다.
2. 하단의 **공유** 버튼을 누릅니다.
3. **홈 화면에 추가**를 선택하고 **추가**를 누릅니다.
4. 홈 화면에 생긴 **스웻로그** 아이콘으로 앱처럼(전체 화면) 열 수 있습니다.

> 예전에 만든 바로가기가 있다면, 새 아이콘으로 다시 설치하기 전에 기존 아이콘을 삭제하고 브라우저에서 페이지를 한 번 새로고침하세요.
> 기록은 기기와 브라우저마다 따로 저장됩니다. 기기를 바꾸거나 Safari 데이터를 지우기 전에 앱의 **히스토리 → 내보내기**로 JSON 백업을 받아 두세요.
