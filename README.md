# 에타 괴담: 생존자를 찾아라 (프로토타입)

에브리타임 '자유게시판' UI를 차용한 커뮤니티 게시글 분석형 추리 게임입니다.
5일 동안 매일 올라오는 게시글을 읽고, 괴물이 아닌 **진짜 생존자(인간)** 의 글을 찾아 지목합니다.

## 실행

`index.html`을 브라우저로 열면 바로 실행됩니다. (빌드·서버 불필요)

## 폴더 구조

```
index.html              게임 엔진 + UI (스토리 작업 시 수정 불필요)
data/
  config.js             게시판 이름, 총 일수, 엔딩 설정
  day1.js ~ day5.js     일차별 게시글·댓글·정답·해설  ← 여기만 채우면 됩니다
docs/setting/
  설정_원본.txt          세계관 설정 원문
  world.md              세계관 설정 정리본
prototype/
  everytime_mystery_prototype.html   최초 시안 (데이터 내장 단일 파일)
docs/                   스크린샷
CLAUDE.md               Claude 작업용 안내 (설정 요약)
```

## 게시글 데이터 스키마 (`data/dayN.js`)

```js
window.GAME_DATA.days.push({
  day: 1,
  dayTitle: "그날의 부제",
  intro: "1페이지 상단 도입 문구",
  dayExplanation: "결과 모달 상단의 그날 전체 해설",
  pages: [
    {
      page: 1,
      posts: [
        {
          id: "d1-p1-01",            // 고유 ID
          title: "제목",
          content: "본문\n줄바꿈 지원",
          author: "익명",            // 또는 닉네임
          timestamp: "12/01 10:23",  // 자유 문자열 ("3분 전" 등)
          likes: 4,
          comments: [
            { id: "d1-p1-01-c1", author: "익명1", content: "댓글", timestamp: "12/01 10:30", likes: 0 }
            // author가 "익명(글쓴이)"이면 글쓴이 스타일로 표시
          ],
          isHuman: true,             // 정답: true = 생존자, false = 괴물
          explanation: "결과 화면 해설"
        }
      ]
    },
    { page: 2, posts: [ /* ... */ ] }
  ]
});
```

- 페이지 수와 페이지당 게시글 수는 배열 길이를 따라갑니다.
- Day를 늘리려면 `data/day6.js`를 만들고 `index.html`에 `<script src="data/day6.js"></script>`를 추가한 뒤 `config.js`의 `totalDays`를 바꾸세요.

## 채점 규칙

| 실제 정답 | 플레이어 판단 | 결과 |
|---|---|---|
| 인간 | 인간 지목 | 정답 |
| 인간 | 지목 안 함 | 놓침 |
| 괴물 | 인간 지목 | 오답 (괴물 오지목) |
| 괴물 | 지목 안 함 / 의심 | 정답 |

`의심` 표시는 플레이어 메모용이며 점수에 영향을 주지 않습니다.
최종 엔딩은 `config.endings`의 `minRate`(누적 정답률) 기준으로 분기됩니다.

## 스크린샷

| 목록 | 결과 |
|---|---|
| ![](docs/screenshot-list.png) | ![](docs/screenshot-result.png) |
