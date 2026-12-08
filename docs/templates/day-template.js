// ===================================================================
// Day N 데이터 골격 — 복사해서 data/dayN.js 로 저장한 뒤 채우세요.
// index.html 에 <script src="data/dayN.js"></script> 가 있어야 불러옵니다.
// ===================================================================
window.GAME_DATA.days.push({
  day: 0,                       // 일차 번호
  dayTitle: "",                 // 부제
  intro: "",                    // 1페이지 상단 도입 문구
  dayExplanation: "",           // 결과 화면 상단 해설

  // 그날 글·댓글을 쓴 계정 전부
  answers: [
    { accountId: "acc01", isHuman: true, explanation: "" },
  ],

  pages: [
    {
      page: 1,
      posts: [
        {
          id: "dN-p1-01",
          title: "",
          content: "",
          authorId: null,       // 계정이면 "acc01", 익명이면 null
          timestamp: "MM/DD HH:mm",
          likes: 0,
          comments: [
            { id: "dN-p1-01-c1", authorId: null, author: "익명1", content: "", timestamp: "MM/DD HH:mm", likes: 0 },
            { id: "dN-p1-01-c2", authorId: "acc01", content: "", timestamp: "MM/DD HH:mm", likes: 0 },
          ],
        },
      ],
    },
    {
      page: 2,
      posts: [],
    },
  ],
});
