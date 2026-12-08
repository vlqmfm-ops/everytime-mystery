// ===================================================================
// Day 1 데이터 (정답은 answers, 게시글은 pages)
// 이 파일의 텍스트만 바꾸면 게임에 바로 반영됩니다. (스키마: README.md 참고)
// ===================================================================
window.GAME_DATA.days.push({
  "day": 1,
  "dayTitle": "Day 1 부제 더미",
  "intro": "1일차 시작 시 표시되는 도입 문구 더미 텍스트",
  "dayExplanation": "1일차 전체 해설(결과 모달 상단) 더미 텍스트",
  "answers": [
    {
      "accountId": "acc01",
      "isHuman": true,
      "explanation": "[해설] Day 1 계정01_닉네임: 진짜 생존자인 근거를 여기에 작성합니다."
    },
    {
      "accountId": "acc02",
      "isHuman": false,
      "explanation": "[해설] Day 1 계정02_닉네임: 괴물인 근거를 여기에 작성합니다."
    },
    {
      "accountId": "acc03",
      "isHuman": true,
      "explanation": "[해설] Day 1 계정03_닉네임: 진짜 생존자인 근거를 여기에 작성합니다."
    },
    {
      "accountId": "acc04",
      "isHuman": false,
      "explanation": "[해설] Day 1 계정04_닉네임: 괴물인 근거를 여기에 작성합니다."
    },
    {
      "accountId": "acc05",
      "isHuman": true,
      "explanation": "[해설] Day 1 계정05_닉네임: 진짜 생존자인 근거를 여기에 작성합니다."
    },
    {
      "accountId": "acc06",
      "isHuman": true,
      "explanation": "[해설] Day 1 계정06_닉네임: 진짜 생존자인 근거를 여기에 작성합니다."
    },
    {
      "accountId": "acc07",
      "isHuman": false,
      "explanation": "[해설] Day 1 계정07_닉네임: 괴물인 근거를 여기에 작성합니다."
    },
    {
      "accountId": "acc08",
      "isHuman": false,
      "explanation": "[해설] Day 1 계정08_닉네임: 괴물인 근거를 여기에 작성합니다."
    }
  ],
  "pages": [
    {
      "page": 1,
      "posts": [
        {
          "id": "d1-p1-01",
          "title": "1일차 1페이지 게시글 1 제목 더미",
          "content": "1일차 1페이지 게시글 1 본문 더미 텍스트입니다.\n여기에 실제 괴담 게시글 본문이 들어갑니다.\n\n(본문 세 번째 줄 더미)",
          "authorId": "acc08",
          "timestamp": "12/01 10:06",
          "likes": 14,
          "comments": [
            {
              "id": "d1-p1-01-c1",
              "authorId": null,
              "author": "익명1",
              "content": "1일차 1페이지 게시글 1 댓글 1 더미 (익명 댓글)",
              "timestamp": "12/01 11:07",
              "likes": 4
            },
            {
              "id": "d1-p1-01-c2",
              "authorId": "acc08",
              "content": "1일차 1페이지 게시글 1 댓글 2 더미 (계정 댓글)",
              "timestamp": "12/01 11:14",
              "likes": 5
            },
            {
              "id": "d1-p1-01-c3",
              "authorId": null,
              "author": "익명3",
              "content": "1일차 1페이지 게시글 1 댓글 3 더미 (익명 댓글)",
              "timestamp": "12/01 11:21",
              "likes": 1
            }
          ]
        },
        {
          "id": "d1-p1-02",
          "title": "1일차 1페이지 게시글 2 제목 더미",
          "content": "1일차 1페이지 게시글 2 본문 더미 텍스트입니다.\n여기에 실제 괴담 게시글 본문이 들어갑니다.\n\n(본문 세 번째 줄 더미)",
          "authorId": "acc02",
          "timestamp": "12/01 11:41",
          "likes": 5,
          "comments": [
            {
              "id": "d1-p1-02-c1",
              "authorId": null,
              "author": "익명1",
              "content": "1일차 1페이지 게시글 2 댓글 1 더미 (익명 댓글)",
              "timestamp": "12/01 12:07",
              "likes": 5
            },
            {
              "id": "d1-p1-02-c2",
              "authorId": null,
              "author": "익명2",
              "content": "1일차 1페이지 게시글 2 댓글 2 더미 (익명 댓글)",
              "timestamp": "12/01 12:14",
              "likes": 4
            },
            {
              "id": "d1-p1-02-c3",
              "authorId": null,
              "author": "익명3",
              "content": "1일차 1페이지 게시글 2 댓글 3 더미 (익명 댓글)",
              "timestamp": "12/01 12:21",
              "likes": 3
            },
            {
              "id": "d1-p1-02-c4",
              "authorId": null,
              "author": "익명4",
              "content": "1일차 1페이지 게시글 2 댓글 4 더미 (익명 댓글)",
              "timestamp": "12/01 12:28",
              "likes": 4
            }
          ]
        },
        {
          "id": "d1-p1-03",
          "title": "1일차 1페이지 게시글 3 제목 더미",
          "content": "1일차 1페이지 게시글 3 본문 더미 텍스트입니다.\n여기에 실제 괴담 게시글 본문이 들어갑니다.\n\n(본문 세 번째 줄 더미)",
          "authorId": "acc02",
          "timestamp": "12/01 12:28",
          "likes": 18,
          "comments": [
            {
              "id": "d1-p1-03-c1",
              "authorId": "acc04",
              "content": "1일차 1페이지 게시글 3 댓글 1 더미 (계정 댓글)",
              "timestamp": "12/01 13:07",
              "likes": 4
            },
            {
              "id": "d1-p1-03-c2",
              "authorId": "acc08",
              "content": "1일차 1페이지 게시글 3 댓글 2 더미 (계정 댓글)",
              "timestamp": "12/01 13:14",
              "likes": 2
            }
          ]
        },
        {
          "id": "d1-p1-04",
          "title": "1일차 1페이지 게시글 4 제목 더미",
          "content": "1일차 1페이지 게시글 4 본문 더미 텍스트입니다.\n여기에 실제 괴담 게시글 본문이 들어갑니다.\n\n(본문 세 번째 줄 더미)",
          "authorId": "acc04",
          "timestamp": "12/01 13:48",
          "likes": 7,
          "comments": [
            {
              "id": "d1-p1-04-c1",
              "authorId": "acc01",
              "content": "1일차 1페이지 게시글 4 댓글 1 더미 (계정 댓글)",
              "timestamp": "12/01 14:07",
              "likes": 5
            },
            {
              "id": "d1-p1-04-c2",
              "authorId": "acc05",
              "content": "1일차 1페이지 게시글 4 댓글 2 더미 (계정 댓글)",
              "timestamp": "12/01 14:14",
              "likes": 3
            },
            {
              "id": "d1-p1-04-c3",
              "authorId": null,
              "author": "익명3",
              "content": "1일차 1페이지 게시글 4 댓글 3 더미 (익명 댓글)",
              "timestamp": "12/01 14:21",
              "likes": 0
            },
            {
              "id": "d1-p1-04-c4",
              "authorId": null,
              "author": "익명4",
              "content": "1일차 1페이지 게시글 4 댓글 4 더미 (익명 댓글)",
              "timestamp": "12/01 14:28",
              "likes": 2
            }
          ]
        },
        {
          "id": "d1-p1-05",
          "title": "1일차 1페이지 게시글 5 제목 더미",
          "content": "1일차 1페이지 게시글 5 본문 더미 텍스트입니다.\n여기에 실제 괴담 게시글 본문이 들어갑니다.\n\n(본문 세 번째 줄 더미)",
          "authorId": "acc01",
          "timestamp": "12/01 14:24",
          "likes": 2,
          "comments": [
            {
              "id": "d1-p1-05-c1",
              "authorId": null,
              "author": "익명1",
              "content": "1일차 1페이지 게시글 5 댓글 1 더미 (익명 댓글)",
              "timestamp": "12/01 15:07",
              "likes": 0
            },
            {
              "id": "d1-p1-05-c2",
              "authorId": null,
              "author": "익명2",
              "content": "1일차 1페이지 게시글 5 댓글 2 더미 (익명 댓글)",
              "timestamp": "12/01 15:14",
              "likes": 2
            }
          ]
        },
        {
          "id": "d1-p1-06",
          "title": "1일차 1페이지 게시글 6 제목 더미",
          "content": "1일차 1페이지 게시글 6 본문 더미 텍스트입니다.\n여기에 실제 괴담 게시글 본문이 들어갑니다.\n\n(본문 세 번째 줄 더미)",
          "authorId": "acc01",
          "timestamp": "12/01 15:04",
          "likes": 18,
          "comments": [
            {
              "id": "d1-p1-06-c1",
              "authorId": "acc01",
              "content": "1일차 1페이지 게시글 6 댓글 1 더미 (계정 댓글)",
              "timestamp": "12/01 16:07",
              "likes": 3
            },
            {
              "id": "d1-p1-06-c2",
              "authorId": "acc07",
              "content": "1일차 1페이지 게시글 6 댓글 2 더미 (계정 댓글)",
              "timestamp": "12/01 16:14",
              "likes": 3
            }
          ]
        }
      ]
    },
    {
      "page": 2,
      "posts": [
        {
          "id": "d1-p2-01",
          "title": "1일차 2페이지 게시글 1 제목 더미",
          "content": "1일차 2페이지 게시글 1 본문 더미 텍스트입니다.\n여기에 실제 괴담 게시글 본문이 들어갑니다.\n\n(본문 세 번째 줄 더미)",
          "authorId": "acc05",
          "timestamp": "12/01 10:03",
          "likes": 14,
          "comments": [
            {
              "id": "d1-p2-01-c1",
              "authorId": "acc06",
              "content": "1일차 2페이지 게시글 1 댓글 1 더미 (계정 댓글)",
              "timestamp": "12/01 11:07",
              "likes": 0
            },
            {
              "id": "d1-p2-01-c2",
              "authorId": null,
              "author": "익명2",
              "content": "1일차 2페이지 게시글 1 댓글 2 더미 (익명 댓글)",
              "timestamp": "12/01 11:14",
              "likes": 0
            },
            {
              "id": "d1-p2-01-c3",
              "authorId": "acc02",
              "content": "1일차 2페이지 게시글 1 댓글 3 더미 (계정 댓글)",
              "timestamp": "12/01 11:21",
              "likes": 0
            }
          ]
        },
        {
          "id": "d1-p2-02",
          "title": "1일차 2페이지 게시글 2 제목 더미",
          "content": "1일차 2페이지 게시글 2 본문 더미 텍스트입니다.\n여기에 실제 괴담 게시글 본문이 들어갑니다.\n\n(본문 세 번째 줄 더미)",
          "authorId": "acc03",
          "timestamp": "12/01 11:25",
          "likes": 13,
          "comments": [
            {
              "id": "d1-p2-02-c1",
              "authorId": null,
              "author": "익명1",
              "content": "1일차 2페이지 게시글 2 댓글 1 더미 (익명 댓글)",
              "timestamp": "12/01 12:07",
              "likes": 3
            },
            {
              "id": "d1-p2-02-c2",
              "authorId": null,
              "author": "익명2",
              "content": "1일차 2페이지 게시글 2 댓글 2 더미 (익명 댓글)",
              "timestamp": "12/01 12:14",
              "likes": 5
            },
            {
              "id": "d1-p2-02-c3",
              "authorId": null,
              "author": "익명3",
              "content": "1일차 2페이지 게시글 2 댓글 3 더미 (익명 댓글)",
              "timestamp": "12/01 12:21",
              "likes": 3
            },
            {
              "id": "d1-p2-02-c4",
              "authorId": null,
              "author": "익명4",
              "content": "1일차 2페이지 게시글 2 댓글 4 더미 (익명 댓글)",
              "timestamp": "12/01 12:28",
              "likes": 0
            }
          ]
        },
        {
          "id": "d1-p2-03",
          "title": "1일차 2페이지 게시글 3 제목 더미",
          "content": "1일차 2페이지 게시글 3 본문 더미 텍스트입니다.\n여기에 실제 괴담 게시글 본문이 들어갑니다.\n\n(본문 세 번째 줄 더미)",
          "authorId": "acc01",
          "timestamp": "12/01 12:09",
          "likes": 6,
          "comments": [
            {
              "id": "d1-p2-03-c1",
              "authorId": null,
              "author": "익명1",
              "content": "1일차 2페이지 게시글 3 댓글 1 더미 (익명 댓글)",
              "timestamp": "12/01 13:07",
              "likes": 4
            },
            {
              "id": "d1-p2-03-c2",
              "authorId": "acc01",
              "content": "1일차 2페이지 게시글 3 댓글 2 더미 (계정 댓글)",
              "timestamp": "12/01 13:14",
              "likes": 1
            },
            {
              "id": "d1-p2-03-c3",
              "authorId": "acc02",
              "content": "1일차 2페이지 게시글 3 댓글 3 더미 (계정 댓글)",
              "timestamp": "12/01 13:21",
              "likes": 0
            }
          ]
        },
        {
          "id": "d1-p2-04",
          "title": "1일차 2페이지 게시글 4 제목 더미",
          "content": "1일차 2페이지 게시글 4 본문 더미 텍스트입니다.\n여기에 실제 괴담 게시글 본문이 들어갑니다.\n\n(본문 세 번째 줄 더미)",
          "authorId": "acc01",
          "timestamp": "12/01 13:39",
          "likes": 14,
          "comments": [
            {
              "id": "d1-p2-04-c1",
              "authorId": "acc05",
              "content": "1일차 2페이지 게시글 4 댓글 1 더미 (계정 댓글)",
              "timestamp": "12/01 14:07",
              "likes": 3
            },
            {
              "id": "d1-p2-04-c2",
              "authorId": "acc02",
              "content": "1일차 2페이지 게시글 4 댓글 2 더미 (계정 댓글)",
              "timestamp": "12/01 14:14",
              "likes": 1
            },
            {
              "id": "d1-p2-04-c3",
              "authorId": null,
              "author": "익명3",
              "content": "1일차 2페이지 게시글 4 댓글 3 더미 (익명 댓글)",
              "timestamp": "12/01 14:21",
              "likes": 1
            },
            {
              "id": "d1-p2-04-c4",
              "authorId": "acc06",
              "content": "1일차 2페이지 게시글 4 댓글 4 더미 (계정 댓글)",
              "timestamp": "12/01 14:28",
              "likes": 2
            }
          ]
        },
        {
          "id": "d1-p2-05",
          "title": "1일차 2페이지 게시글 5 제목 더미",
          "content": "1일차 2페이지 게시글 5 본문 더미 텍스트입니다.\n여기에 실제 괴담 게시글 본문이 들어갑니다.\n\n(본문 세 번째 줄 더미)",
          "authorId": null,
          "timestamp": "12/01 14:15",
          "likes": 23,
          "comments": [
            {
              "id": "d1-p2-05-c1",
              "authorId": null,
              "author": "익명1",
              "content": "1일차 2페이지 게시글 5 댓글 1 더미 (익명 댓글)",
              "timestamp": "12/01 15:07",
              "likes": 4
            },
            {
              "id": "d1-p2-05-c2",
              "authorId": "acc07",
              "content": "1일차 2페이지 게시글 5 댓글 2 더미 (계정 댓글)",
              "timestamp": "12/01 15:14",
              "likes": 1
            },
            {
              "id": "d1-p2-05-c3",
              "authorId": null,
              "author": "익명3",
              "content": "1일차 2페이지 게시글 5 댓글 3 더미 (익명 댓글)",
              "timestamp": "12/01 15:21",
              "likes": 2
            },
            {
              "id": "d1-p2-05-c4",
              "authorId": null,
              "author": "익명4",
              "content": "1일차 2페이지 게시글 5 댓글 4 더미 (익명 댓글)",
              "timestamp": "12/01 15:28",
              "likes": 4
            }
          ]
        },
        {
          "id": "d1-p2-06",
          "title": "1일차 2페이지 게시글 6 제목 더미",
          "content": "1일차 2페이지 게시글 6 본문 더미 텍스트입니다.\n여기에 실제 괴담 게시글 본문이 들어갑니다.\n\n(본문 세 번째 줄 더미)",
          "authorId": null,
          "timestamp": "12/01 15:32",
          "likes": 30,
          "comments": [
            {
              "id": "d1-p2-06-c1",
              "authorId": null,
              "author": "익명1",
              "content": "1일차 2페이지 게시글 6 댓글 1 더미 (익명 댓글)",
              "timestamp": "12/01 16:07",
              "likes": 4
            },
            {
              "id": "d1-p2-06-c2",
              "authorId": "acc07",
              "content": "1일차 2페이지 게시글 6 댓글 2 더미 (계정 댓글)",
              "timestamp": "12/01 16:14",
              "likes": 3
            },
            {
              "id": "d1-p2-06-c3",
              "authorId": null,
              "author": "익명3",
              "content": "1일차 2페이지 게시글 6 댓글 3 더미 (익명 댓글)",
              "timestamp": "12/01 16:21",
              "likes": 3
            },
            {
              "id": "d1-p2-06-c4",
              "authorId": "acc02",
              "content": "1일차 2페이지 게시글 6 댓글 4 더미 (계정 댓글)",
              "timestamp": "12/01 16:28",
              "likes": 0
            }
          ]
        }
      ]
    }
  ]
});
