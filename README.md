# 디스코 개구리

같은 색 블록을 한 붓으로 이어 터뜨리는 디스코 퍼즐 게임. 파일 하나(`index.html`)로 돌아가요.

**플레이:** https://nadoha.github.io/disco-frog/

- 스테이지 15개: 움직임 안에 목표 채우기 (색 블록, 점수, 점선 바닥 켜기, 미러볼, 무지개)
- 6개 이상 이으면 미러볼 블록(주변 3×3 폭발), 10개 이상이면 무지개 블록(이은 색 전부)
- 116BPM 디스코 노래, 박자에 맞춰 손을 떼면 ON BEAT / GROOVE 보너스
- 게이지를 채우면 FEVER, 60초 챌린지 모드
- 코인으로 개구리 모자·안경 꾸미기

이펙트는 [pixelfx](https://github.com/patch-gg/pixelfx)(MIT)로 그렸어요: 블록 터짐, 미러볼 플라스마 폭발, 무지개 마나 버스트, PERFECT·GROOVE·FEVER 콤보 글자, 피버 때 미러볼 햇살, 클리어 폭죽·꽃가루. `fx/entry.js`를 esbuild로 묶은 게 `fx/pfx.min.js`예요.

아이폰은 무음 스위치가 켜져 있으면 소리가 안 날 수 있어요.
- 글꼴: [갈무리(Galmuri)](https://github.com/quiple/galmuri) by Minseo Lee, SIL Open Font License 1.1 — 게임에 쓰는 글자만 남긴 부분 글꼴 (`fonts/`, 라이선스 `fonts/OFL-Galmuri.md`)
