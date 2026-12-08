# 에타 괴담: 생존자를 찾아라 (프로토타입)

에브리타임 '자유게시판' UI를 차용한 커뮤니티 게시글 분석형 추리 게임입니다.
5일 동안 매일 올라오는 게시글을 읽고, 괴물이 아닌 **진짜 생존자(인간)의 계정**을 찾아 지목합니다.
괴물은 죽은 사람의 계정을 쓰기 때문에, 같은 계정이라도 날에 따라 인간에서 괴물로 바뀔 수 있습니다.

## 실행

`index.html`을 브라우저로 열면 바로 실행됩니다. (빌드·서버 불필요)

## 폴더 구조

```
index.html              게임 엔진 + UI (스토리 작업 시 수정 불필요)
data/
  config.js             게시판 이름, 총 일수, 엔딩 설정
  accounts.js           닉네임 계정 목록
  day1.js ~ day5.js     일차별 게시글·댓글·정답·해설  ← 여기만 채우면 됩니다 (Day 1 작성 완료, Day 2~5 더미)
docs/setting/
  설정_원본.txt          세계관 설정 원문
  world.md              세계관 설정 정리본
  계정_설정안_1.txt      등장 계정 설정 원문
  accounts.md           등장 계정 설정 정리본
  archive/              사용 중지된 이전 안
docs/reference/         게시판 톤·구성 참고용 예시 이미지
docs/templates/
  post-template.md      게시글 작성 템플릿 (기획표·게시글 카드·체크리스트)
  day-template.js       빈 dayN.js 골격
docs/plan/
  day1.md               Day 1 기획표 (템플릿 작성 예시)
prototype/
  everytime_mystery_prototype.html   최초 시안 (게시글 단위 지목, 데이터 내장 단일 파일)
docs/                   스크린샷
CLAUDE.md               Claude 작업용 안내 (설정 요약)
```

## 게임 방식

- 헤더의 **‹ ›** 로 날짜를 자유롭게 오갈 수 있습니다. 표시(인간/의심)는 날짜별로 따로 남습니다.
- **[종료]**를 누르면 확인 창이 뜨고, [결과 보기]를 누르면 **모든 날짜의 정답과 해설이 한 번에** 공개됩니다(날짜 탭으로 전환). 그 전에는 정답이 보이지 않습니다.
- 플레이할 날짜 수는 `data/config.js`의 `totalDays`로 정합니다. 새 날짜를 완성할 때마다 1씩 올리세요.

- **지목 단위는 계정**입니다. 게시글·댓글의 닉네임 옆 [인간] / [의심] 버튼, 또는 상세 화면의 큰 버튼으로 그 글을 쓴 계정을 지목합니다.
- **익명 글·댓글도 하나씩 [인간] / [의심]으로 표시할 수 있습니다.** 익명은 같은 사람인지 알 수 없으므로 표시가 다른 글로 번지지 않고, **표시한 것만 채점**됩니다.
- 익명 글·댓글의 실제 작성자는 데이터의 `anonId`로 정합니다 (익명 A~D 등). 결과 화면에서만 공개됩니다.
- **괴물이 쓴 댓글은 게시글의 댓글 수(💬)에 세지 않습니다.** 표시된 숫자보다 댓글이 많으면 그만큼 괴물 댓글이 섞여 있다는 단서입니다. 그날 `answers`에서 `isHuman: false`인 계정(익명 댓글은 `anonId`)이 쓴 댓글이 자동으로 빠집니다.
- 계정은 매일 나올 필요가 없습니다. 안 나온 날은 그날 `answers`에 넣지 않습니다.
- 닉네임을 누르면 **계정 프로필**이 열립니다. 그 계정의 오늘 글·댓글과 지난 일차의 활동(그날 정답 포함)을 비교할 수 있습니다.
- 지목은 **매일 초기화**됩니다. 정답도 일차마다 따로 정합니다.

## 데이터 스키마

### `data/accounts.js`

```js
window.GAME_DATA.accounts = [
  { id: "acc01", nickname: "닉네임" },
  // ...
];
```

### `data/dayN.js`

```js
window.GAME_DATA.days.push({
  day: 1,
  date: "24.04.08",           // 화면에 보이는 날짜 (헤더·결과·프로필)
  dayTitle: "",               // 안내 상자 제목. 비우면 날짜가 표시됨
  intro: "1페이지 상단 안내 상자: 세계관 설명",
  dayExplanation: "결과 화면 상단: 세계관 설명",

  // 그날의 정답: 채점 대상 계정 목록
  answers: [
    { accountId: "acc01", isHuman: true,  explanation: "생존자인 근거" },
    { accountId: "acc03", isHuman: false, explanation: "이 날부터 괴물이 계정을 쓰는 근거" }
  ],

  pages: [
    {
      page: 1,
      posts: [
        {
          id: "d1-p1-01",            // 고유 ID
          title: "제목",
          content: "본문\n줄바꿈 지원",
          authorId: "acc01",         // accounts.js의 id, 익명 글이면 null
          timestamp: "12/01 10:23",  // 자유 문자열 ("3분 전" 등)
          likes: 4,
          comments: [
            { id: "d1-p1-01-c1", authorId: "acc05", content: "계정 댓글", timestamp: "12/01 10:30", likes: 0 },
            { id: "d1-p1-01-c2", authorId: null, author: "익명1", content: "익명 댓글", timestamp: "12/01 10:31", likes: 0 },
            { id: "d1-p1-01-c3", authorId: null, anonId: "anonB", author: "익명2", content: "익명 B가 쓴 댓글 (화면엔 익명2)", timestamp: "12/01 10:32", likes: 0 }
            // 댓글 authorId가 게시글 authorId와 같으면 '글쓴이' 배지가 붙습니다
            // deleted: true 를 넣으면 '삭제된 댓글입니다.'로만 표시됩니다 (판단·채점 대상에서 제외)
          ]
        }
      ]
    },
    { page: 2, posts: [ /* ... */ ] }
  ]
});
```

- 화면에는 "Day N"이나 "첫날" 같은 일차 표기 대신 `date`의 날짜만 보입니다. 하루를 끝내는 버튼은 [종료]입니다.
- 그날 글이나 댓글을 쓴 계정은 모두 `answers`에 넣어 주세요. 빠지면 채점에서 제외되고, 브라우저 콘솔에 경고가 뜹니다.
- 페이지 수와 페이지당 게시글 수는 배열 길이를 따라갑니다.
- Day를 늘리려면 `data/day6.js`를 만들고 `index.html`에 `<script src="data/day6.js"></script>`를 추가한 뒤 `config.js`의 `totalDays`를 바꾸세요.

## 채점 규칙 (계정 단위, 일차별)

| 실제 정답 | 플레이어 판단 | 결과 |
|---|---|---|
| 인간 | 인간 지목 | 정답 |
| 인간 | 지목 안 함 | 놓침 |
| 괴물 | 인간 지목 | 오답 (괴물 오지목) |
| 괴물 | 지목 안 함 / 의심 | 정답 |

**익명 글·댓글 (표시한 것만)**

| 실제 작성자 | 플레이어 표시 | 결과 |
|---|---|---|
| 인간 | 인간 | 정답 |
| 인간 | 의심 | 오판 |
| 괴물 | 의심 | 정답 |
| 괴물 | 인간 | 오판 |

- `anonId`가 없는 익명은 평범한 인간으로 채점됩니다. 괴물이 익명으로 쓴 글은 `anonId`에 괴물 계정 id를 넣습니다.

`의심` 표시는 플레이어 메모용이며 점수에 영향을 주지 않습니다.
최종 엔딩은 `config.endings`의 `minRate`(누적 정답률) 기준으로 분기됩니다.

## 스크린샷

| 목록 | 계정 프로필 | 결과 |
|---|---|---|
| ![](docs/screenshot-list.png) | ![](docs/screenshot-profile.png) | ![](docs/screenshot-result.png) |
