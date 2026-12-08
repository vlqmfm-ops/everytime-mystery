// ===================================================================
// Day N 데이터 골격 — 복사해서 data/dayN.js 로 저장한 뒤 채우세요.
// index.html 에 <script src="data/dayN.js"></script> 가 있어야 불러옵니다.
// ===================================================================
window.GAME_DATA.days.push({
  day: 0,                       // 일차 번호 (내부용, 화면에 안 보임)
  date: "24.04.08",             // 화면에 보이는 날짜
  dayTitle: "",                 // 비우면 안내 상자 제목에 날짜 표시
  intro: "",                    // 1페이지 상단 안내 상자: 세계관 설명만
  dayExplanation: "",           // 결과 화면 상단: 세계관 설명만

  // 그날 글·댓글을 쓴 닉네임 계정 전부 + 그날 anonId로 등장한 익명 A~D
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
          anonId: null,         // 익명 글의 실제 작성자 (예: "anonB"). 없으면 평범한 인간
          timestamp: "MM/DD HH:mm",
          likes: 0,
          comments: [
            { id: "dN-p1-01-c1", authorId: null, author: "익명1", content: "", timestamp: "MM/DD HH:mm", likes: 0 },
            // 익명 A~D가 쓴 익명 댓글이면 anonId 지정 (화면엔 author 그대로 표시)
            { id: "dN-p1-01-c1b", authorId: null, anonId: "anonA", author: "익명2", content: "", timestamp: "MM/DD HH:mm", likes: 0 },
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
