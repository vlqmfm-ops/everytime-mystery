// ===================================================================
// Day 2 데이터 (정답은 answers, 게시글은 pages)
// 이 파일의 텍스트만 바꾸면 게임에 바로 반영됩니다. (스키마: README.md 참고)
// ===================================================================
window.GAME_DATA.days.push({
  "day": 2,
  "date": "24.04.09",
  "dayTitle": "",
  "intro": "세계관 설명 더미 텍스트",
  "dayExplanation": "세계관 설명 더미 텍스트 (결과 화면)",
  "answers": [
    {
      "accountId": "acc01",
      "isHuman": true,
      "explanation": "[해설] Day 2 계정01_닉네임: 진짜 생존자인 근거를 여기에 작성합니다."
    },
    {
      "accountId": "acc02",
      "isHuman": false,
      "explanation": "[해설] Day 2 계정02_닉네임: 괴물인 근거를 여기에 작성합니다."
    },
    {
      "accountId": "acc03",
      "isHuman": true,
      "explanation": "[해설] Day 2 계정03_닉네임: 진짜 생존자인 근거를 여기에 작성합니다."
    },
    {
      "accountId": "acc04",
      "isHuman": false,
      "explanation": "[해설] Day 2 계정04_닉네임: 괴물인 근거를 여기에 작성합니다."
    },
    {
      "accountId": "acc05",
      "isHuman": true,
      "explanation": "[해설] Day 2 계정05_닉네임: 진짜 생존자인 근거를 여기에 작성합니다."
    },
    {
      "accountId": "acc06",
      "isHuman": true,
      "explanation": "[해설] Day 2 계정06_닉네임: 진짜 생존자인 근거를 여기에 작성합니다."
    },
    {
      "accountId": "acc07",
      "isHuman": false,
      "explanation": "[해설] Day 2 계정07_닉네임: 괴물인 근거를 여기에 작성합니다."
    },
    {
      "accountId": "acc08",
      "isHuman": false,
      "explanation": "[해설] Day 2 계정08_닉네임: 괴물인 근거를 여기에 작성합니다."
    }
  ],
  "pages": [
    {
      "page": 1,
      "posts": [
        {
          "id": "d2-p1-01",
          "title": "2일차 1페이지 게시글 1 제목 더미",
          "content": "2일차 1페이지 게시글 1 본문 더미 텍스트입니다.\n여기에 실제 괴담 게시글 본문이 들어갑니다.\n\n(본문 세 번째 줄 더미)",
          "authorId": "acc07",
          "timestamp": "12/02 10:14",
          "likes": 15,
          "comments": [
            {
              "id": "d2-p1-01-c1",
              "authorId": null,
              "author": "익명1",
              "content": "2일차 1페이지 게시글 1 댓글 1 더미 (익명 댓글)",
              "timestamp": "12/02 11:07",
              "likes": 4
            },
            {
              "id": "d2-p1-01-c2",
              "authorId": null,
              "author": "익명2",
              "content": "2일차 1페이지 게시글 1 댓글 2 더미 (익명 댓글)",
              "timestamp": "12/02 11:14",
              "likes": 4
            },
            {
              "id": "d2-p1-01-c3",
              "authorId": "acc02",
              "content": "2일차 1페이지 게시글 1 댓글 3 더미 (계정 댓글)",
              "timestamp": "12/02 11:21",
              "likes": 1
            }
          ]
        },
        {
          "id": "d2-p1-02",
          "title": "2일차 1페이지 게시글 2 제목 더미",
          "content": "2일차 1페이지 게시글 2 본문 더미 텍스트입니다.\n여기에 실제 괴담 게시글 본문이 들어갑니다.\n\n(본문 세 번째 줄 더미)",
          "authorId": "acc02",
          "timestamp": "12/02 11:02",
          "likes": 5,
          "comments": [
            {
              "id": "d2-p1-02-c1",
              "authorId": "acc04",
              "content": "2일차 1페이지 게시글 2 댓글 1 더미 (계정 댓글)",
              "timestamp": "12/02 12:07",
              "likes": 5
            },
            {
              "id": "d2-p1-02-c2",
              "authorId": "acc05",
              "content": "2일차 1페이지 게시글 2 댓글 2 더미 (계정 댓글)",
              "timestamp": "12/02 12:14",
              "likes": 3
            },
            {
              "id": "d2-p1-02-c3",
              "authorId": null,
              "author": "익명3",
              "content": "2일차 1페이지 게시글 2 댓글 3 더미 (익명 댓글)",
              "timestamp": "12/02 12:21",
              "likes": 0
            }
          ]
        },
        {
          "id": "d2-p1-03",
          "title": "2일차 1페이지 게시글 3 제목 더미",
          "content": "2일차 1페이지 게시글 3 본문 더미 텍스트입니다.\n여기에 실제 괴담 게시글 본문이 들어갑니다.\n\n(본문 세 번째 줄 더미)",
          "authorId": "acc03",
          "timestamp": "12/02 12:33",
          "likes": 18,
          "comments": [
            {
              "id": "d2-p1-03-c1",
              "authorId": "acc08",
              "content": "2일차 1페이지 게시글 3 댓글 1 더미 (계정 댓글)",
              "timestamp": "12/02 13:07",
              "likes": 2
            },
            {
              "id": "d2-p1-03-c2",
              "authorId": null,
              "author": "익명2",
              "content": "2일차 1페이지 게시글 3 댓글 2 더미 (익명 댓글)",
              "timestamp": "12/02 13:14",
              "likes": 5
            }
          ]
        },
        {
          "id": "d2-p1-04",
          "title": "2일차 1페이지 게시글 4 제목 더미",
          "content": "2일차 1페이지 게시글 4 본문 더미 텍스트입니다.\n여기에 실제 괴담 게시글 본문이 들어갑니다.\n\n(본문 세 번째 줄 더미)",
          "authorId": "acc01",
          "timestamp": "12/02 13:01",
          "likes": 19,
          "comments": [
            {
              "id": "d2-p1-04-c1",
              "authorId": null,
              "author": "익명1",
              "content": "2일차 1페이지 게시글 4 댓글 1 더미 (익명 댓글)",
              "timestamp": "12/02 14:07",
              "likes": 2
            },
            {
              "id": "d2-p1-04-c2",
              "authorId": null,
              "author": "익명2",
              "content": "2일차 1페이지 게시글 4 댓글 2 더미 (익명 댓글)",
              "timestamp": "12/02 14:14",
              "likes": 0
            }
          ]
        },
        {
          "id": "d2-p1-05",
          "title": "2일차 1페이지 게시글 5 제목 더미",
          "content": "2일차 1페이지 게시글 5 본문 더미 텍스트입니다.\n여기에 실제 괴담 게시글 본문이 들어갑니다.\n\n(본문 세 번째 줄 더미)",
          "authorId": "acc08",
          "timestamp": "12/02 14:28",
          "likes": 17,
          "comments": [
            {
              "id": "d2-p1-05-c1",
              "authorId": null,
              "author": "익명1",
              "content": "2일차 1페이지 게시글 5 댓글 1 더미 (익명 댓글)",
              "timestamp": "12/02 15:07",
              "likes": 2
            },
            {
              "id": "d2-p1-05-c2",
              "authorId": "acc02",
              "content": "2일차 1페이지 게시글 5 댓글 2 더미 (계정 댓글)",
              "timestamp": "12/02 15:14",
              "likes": 0
            }
          ]
        },
        {
          "id": "d2-p1-06",
          "title": "2일차 1페이지 게시글 6 제목 더미",
          "content": "2일차 1페이지 게시글 6 본문 더미 텍스트입니다.\n여기에 실제 괴담 게시글 본문이 들어갑니다.\n\n(본문 세 번째 줄 더미)",
          "authorId": "acc01",
          "timestamp": "12/02 15:50",
          "likes": 0,
          "comments": [
            {
              "id": "d2-p1-06-c1",
              "authorId": null,
              "author": "익명1",
              "content": "2일차 1페이지 게시글 6 댓글 1 더미 (익명 댓글)",
              "timestamp": "12/02 16:07",
              "likes": 1
            },
            {
              "id": "d2-p1-06-c2",
              "authorId": null,
              "author": "익명2",
              "content": "2일차 1페이지 게시글 6 댓글 2 더미 (익명 댓글)",
              "timestamp": "12/02 16:14",
              "likes": 2
            },
            {
              "id": "d2-p1-06-c3",
              "authorId": "acc08",
              "content": "2일차 1페이지 게시글 6 댓글 3 더미 (계정 댓글)",
              "timestamp": "12/02 16:21",
              "likes": 0
            },
            {
              "id": "d2-p1-06-c4",
              "authorId": null,
              "author": "익명4",
              "content": "2일차 1페이지 게시글 6 댓글 4 더미 (익명 댓글)",
              "timestamp": "12/02 16:28",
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
          "id": "d2-p2-01",
          "title": "2일차 2페이지 게시글 1 제목 더미",
          "content": "2일차 2페이지 게시글 1 본문 더미 텍스트입니다.\n여기에 실제 괴담 게시글 본문이 들어갑니다.\n\n(본문 세 번째 줄 더미)",
          "authorId": "acc01",
          "timestamp": "12/02 10:46",
          "likes": 10,
          "comments": [
            {
              "id": "d2-p2-01-c1",
              "authorId": null,
              "author": "익명1",
              "content": "2일차 2페이지 게시글 1 댓글 1 더미 (익명 댓글)",
              "timestamp": "12/02 11:07",
              "likes": 3
            },
            {
              "id": "d2-p2-01-c2",
              "authorId": null,
              "author": "익명2",
              "content": "2일차 2페이지 게시글 1 댓글 2 더미 (익명 댓글)",
              "timestamp": "12/02 11:14",
              "likes": 4
            },
            {
              "id": "d2-p2-01-c3",
              "authorId": "acc02",
              "content": "2일차 2페이지 게시글 1 댓글 3 더미 (계정 댓글)",
              "timestamp": "12/02 11:21",
              "likes": 5
            },
            {
              "id": "d2-p2-01-c4",
              "authorId": "acc05",
              "content": "2일차 2페이지 게시글 1 댓글 4 더미 (계정 댓글)",
              "timestamp": "12/02 11:28",
              "likes": 3
            }
          ]
        },
        {
          "id": "d2-p2-02",
          "title": "2일차 2페이지 게시글 2 제목 더미",
          "content": "2일차 2페이지 게시글 2 본문 더미 텍스트입니다.\n여기에 실제 괴담 게시글 본문이 들어갑니다.\n\n(본문 세 번째 줄 더미)",
          "authorId": "acc08",
          "timestamp": "12/02 11:01",
          "likes": 7,
          "comments": [
            {
              "id": "d2-p2-02-c1",
              "authorId": null,
              "author": "익명1",
              "content": "2일차 2페이지 게시글 2 댓글 1 더미 (익명 댓글)",
              "timestamp": "12/02 12:07",
              "likes": 4
            },
            {
              "id": "d2-p2-02-c2",
              "authorId": "acc01",
              "content": "2일차 2페이지 게시글 2 댓글 2 더미 (계정 댓글)",
              "timestamp": "12/02 12:14",
              "likes": 2
            },
            {
              "id": "d2-p2-02-c3",
              "authorId": null,
              "author": "익명3",
              "content": "2일차 2페이지 게시글 2 댓글 3 더미 (익명 댓글)",
              "timestamp": "12/02 12:21",
              "likes": 3
            }
          ]
        },
        {
          "id": "d2-p2-03",
          "title": "2일차 2페이지 게시글 3 제목 더미",
          "content": "2일차 2페이지 게시글 3 본문 더미 텍스트입니다.\n여기에 실제 괴담 게시글 본문이 들어갑니다.\n\n(본문 세 번째 줄 더미)",
          "authorId": "acc02",
          "timestamp": "12/02 12:19",
          "likes": 4,
          "comments": [
            {
              "id": "d2-p2-03-c1",
              "authorId": null,
              "author": "익명1",
              "content": "2일차 2페이지 게시글 3 댓글 1 더미 (익명 댓글)",
              "timestamp": "12/02 13:07",
              "likes": 5
            },
            {
              "id": "d2-p2-03-c2",
              "authorId": null,
              "author": "익명2",
              "content": "2일차 2페이지 게시글 3 댓글 2 더미 (익명 댓글)",
              "timestamp": "12/02 13:14",
              "likes": 2
            },
            {
              "id": "d2-p2-03-c3",
              "authorId": null,
              "author": "익명3",
              "content": "2일차 2페이지 게시글 3 댓글 3 더미 (익명 댓글)",
              "timestamp": "12/02 13:21",
              "likes": 2
            }
          ]
        },
        {
          "id": "d2-p2-04",
          "title": "2일차 2페이지 게시글 4 제목 더미",
          "content": "2일차 2페이지 게시글 4 본문 더미 텍스트입니다.\n여기에 실제 괴담 게시글 본문이 들어갑니다.\n\n(본문 세 번째 줄 더미)",
          "authorId": "acc04",
          "timestamp": "12/02 13:12",
          "likes": 20,
          "comments": [
            {
              "id": "d2-p2-04-c1",
              "authorId": "acc06",
              "content": "2일차 2페이지 게시글 4 댓글 1 더미 (계정 댓글)",
              "timestamp": "12/02 14:07",
              "likes": 5
            },
            {
              "id": "d2-p2-04-c2",
              "authorId": null,
              "author": "익명2",
              "content": "2일차 2페이지 게시글 4 댓글 2 더미 (익명 댓글)",
              "timestamp": "12/02 14:14",
              "likes": 3
            },
            {
              "id": "d2-p2-04-c3",
              "authorId": null,
              "author": "익명3",
              "content": "2일차 2페이지 게시글 4 댓글 3 더미 (익명 댓글)",
              "timestamp": "12/02 14:21",
              "likes": 2
            },
            {
              "id": "d2-p2-04-c4",
              "authorId": null,
              "author": "익명4",
              "content": "2일차 2페이지 게시글 4 댓글 4 더미 (익명 댓글)",
              "timestamp": "12/02 14:28",
              "likes": 2
            }
          ]
        },
        {
          "id": "d2-p2-05",
          "title": "2일차 2페이지 게시글 5 제목 더미",
          "content": "2일차 2페이지 게시글 5 본문 더미 텍스트입니다.\n여기에 실제 괴담 게시글 본문이 들어갑니다.\n\n(본문 세 번째 줄 더미)",
          "authorId": "acc04",
          "timestamp": "12/02 14:53",
          "likes": 28,
          "comments": [
            {
              "id": "d2-p2-05-c1",
              "authorId": "acc06",
              "content": "2일차 2페이지 게시글 5 댓글 1 더미 (계정 댓글)",
              "timestamp": "12/02 15:07",
              "likes": 1
            },
            {
              "id": "d2-p2-05-c2",
              "authorId": "acc08",
              "content": "2일차 2페이지 게시글 5 댓글 2 더미 (계정 댓글)",
              "timestamp": "12/02 15:14",
              "likes": 2
            }
          ]
        },
        {
          "id": "d2-p2-06",
          "title": "2일차 2페이지 게시글 6 제목 더미",
          "content": "2일차 2페이지 게시글 6 본문 더미 텍스트입니다.\n여기에 실제 괴담 게시글 본문이 들어갑니다.\n\n(본문 세 번째 줄 더미)",
          "authorId": "acc02",
          "timestamp": "12/02 15:24",
          "likes": 20,
          "comments": [
            {
              "id": "d2-p2-06-c1",
              "authorId": null,
              "author": "익명1",
              "content": "2일차 2페이지 게시글 6 댓글 1 더미 (익명 댓글)",
              "timestamp": "12/02 16:07",
              "likes": 0
            },
            {
              "id": "d2-p2-06-c2",
              "authorId": null,
              "author": "익명2",
              "content": "2일차 2페이지 게시글 6 댓글 2 더미 (익명 댓글)",
              "timestamp": "12/02 16:14",
              "likes": 2
            },
            {
              "id": "d2-p2-06-c3",
              "authorId": null,
              "author": "익명3",
              "content": "2일차 2페이지 게시글 6 댓글 3 더미 (익명 댓글)",
              "timestamp": "12/02 16:21",
              "likes": 3
            }
          ]
        }
      ]
    },
    {
      "page": 3,
      "posts": [
        {
          "id": "d2-p3-01",
          "title": "2일차 3페이지 게시글 1 제목 더미",
          "content": "3페이지 본문 더미 텍스트입니다.",
          "authorId": null,
          "timestamp": "04/09 01:00",
          "likes": 0,
          "comments": [
            {
              "id": "d2-p3-01-c1",
              "authorId": null,
              "author": "익명1",
              "content": "댓글 더미",
              "timestamp": "04/09 01:10",
              "likes": 0
            }
          ]
        },
        {
          "id": "d2-p3-02",
          "title": "2일차 3페이지 게시글 2 제목 더미",
          "content": "3페이지 본문 더미 텍스트입니다.",
          "authorId": null,
          "timestamp": "04/09 02:00",
          "likes": 0,
          "comments": [
            {
              "id": "d2-p3-02-c1",
              "authorId": null,
              "author": "익명1",
              "content": "댓글 더미",
              "timestamp": "04/09 02:10",
              "likes": 0
            }
          ]
        },
        {
          "id": "d2-p3-03",
          "title": "2일차 3페이지 게시글 3 제목 더미",
          "content": "3페이지 본문 더미 텍스트입니다.",
          "authorId": null,
          "timestamp": "04/09 03:00",
          "likes": 0,
          "comments": [
            {
              "id": "d2-p3-03-c1",
              "authorId": null,
              "author": "익명1",
              "content": "댓글 더미",
              "timestamp": "04/09 03:10",
              "likes": 0
            }
          ]
        },
        {
          "id": "d2-p3-04",
          "title": "2일차 3페이지 게시글 4 제목 더미",
          "content": "3페이지 본문 더미 텍스트입니다.",
          "authorId": null,
          "timestamp": "04/09 04:00",
          "likes": 0,
          "comments": [
            {
              "id": "d2-p3-04-c1",
              "authorId": null,
              "author": "익명1",
              "content": "댓글 더미",
              "timestamp": "04/09 04:10",
              "likes": 0
            }
          ]
        },
        {
          "id": "d2-p3-05",
          "title": "2일차 3페이지 게시글 5 제목 더미",
          "content": "3페이지 본문 더미 텍스트입니다.",
          "authorId": null,
          "timestamp": "04/09 05:00",
          "likes": 0,
          "comments": [
            {
              "id": "d2-p3-05-c1",
              "authorId": null,
              "author": "익명1",
              "content": "댓글 더미",
              "timestamp": "04/09 05:10",
              "likes": 0
            }
          ]
        },
        {
          "id": "d2-p3-06",
          "title": "2일차 3페이지 게시글 6 제목 더미",
          "content": "3페이지 본문 더미 텍스트입니다.",
          "authorId": null,
          "timestamp": "04/09 06:00",
          "likes": 0,
          "comments": [
            {
              "id": "d2-p3-06-c1",
              "authorId": null,
              "author": "익명1",
              "content": "댓글 더미",
              "timestamp": "04/09 06:10",
              "likes": 0
            }
          ]
        },
        {
          "id": "d2-p3-07",
          "title": "2일차 3페이지 게시글 7 제목 더미",
          "content": "3페이지 본문 더미 텍스트입니다.",
          "authorId": null,
          "timestamp": "04/09 07:00",
          "likes": 0,
          "comments": [
            {
              "id": "d2-p3-07-c1",
              "authorId": null,
              "author": "익명1",
              "content": "댓글 더미",
              "timestamp": "04/09 07:10",
              "likes": 0
            }
          ]
        }
      ]
    }
  ]
});
