# 계란 테마 (eggshell)

Claude Code 데스크톱·모바일 앱용 테마와 계기판이에요.

- **테마:** 라이트 모드는 크림색, 다크 모드는 브라운. 각진 말풍선과 옛 윈도우 느낌의 그림자.
- **계기판 창:** 요일·날짜·시계, 안성 죽산면·서울 쌍문동 현재 날씨(기상청 날씨누리 관측값)와 5일 예보(Open-Meteo), 이번 주 날씨 경고
  (영하·한파·비·눈·일교차·폭염·뇌우와 할 일), 오늘 할 일 체크리스트, 메모장, 남은 사용량(5시간·주간).
- 날씨는 15분마다 받아와요. 현재 기온·체감·습도·바람은 기상청 날씨누리(www.weather.go.kr), 날씨 그림·예보는 Open-Meteo(api.open-meteo.com). 키는 필요 없어요.
- 창을 닫았다면 `/gauge`로 다시 열 수 있어요.

## 설치

```bash
claude plugin marketplace add pjk-216/gp-egg-theme
```

```bash
claude plugin install eggshell@gp-egg --scope user
```

클라우드 세션에서는 환경의 시작 스크립트가 이 저장소를 내려받아 자동으로 설치해요.
날씨를 받으려면 환경 네트워크에 `api.open-meteo.com`과 `www.weather.go.kr`이 허용돼 있어야 해요.
