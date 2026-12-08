// ===================================================================
// Day 3 데이터 (정답은 answers, 게시글은 pages)
// 이 파일의 텍스트만 바꾸면 게임에 바로 반영됩니다. (스키마: README.md 참고)
// ===================================================================
window.GAME_DATA.days.push({
  "day": 3,
  "date": "24.04.14 (미정)",
  "dayTitle": "",
  "intro": "세계관 설명 더미 텍스트",
  "dayExplanation": "세계관 설명 더미 텍스트 (결과 화면)",
  "answers": [
    {
      "accountId": "acc01",
      "isHuman": true,
      "explanation": "[해설] Day 3 계정01_닉네임: 진짜 생존자인 근거를 여기에 작성합니다."
    },
    {
      "accountId": "acc03",
      "isHuman": false,
      "explanation": "[해설] Day 3 계정03_닉네임: 괴물인 근거를 여기에 작성합니다."
    },
    {
      "accountId": "acc04",
      "isHuman": false,
      "explanation": "[해설] Day 3 계정04_닉네임: 괴물인 근거를 여기에 작성합니다."
    },
    {
      "accountId": "acc05",
      "isHuman": true,
      "explanation": "[해설] Day 3 계정05_닉네임: 진짜 생존자인 근거를 여기에 작성합니다."
    },
    {
      "accountId": "acc06",
      "isHuman": true,
      "explanation": "[해설] Day 3 계정06_닉네임: 진짜 생존자인 근거를 여기에 작성합니다."
    },
    {
      "accountId": "acc08",
      "isHuman": false,
      "explanation": "[해설] Day 3 계정08_닉네임: 괴물인 근거를 여기에 작성합니다."
    }
  ],
  "pages": [
    {
      "page": 1,
      "posts": [
        {
          "id": "d3-p1-01",
          "title": "3일차 1페이지 게시글 1 제목 더미",
          "content": "3일차 1페이지 게시글 1 본문 더미 텍스트입니다.\n여기에 실제 괴담 게시글 본문이 들어갑니다.\n\n(본문 세 번째 줄 더미)",
          "authorId": "acc06",
          "timestamp": "12/03 10:43",
          "likes": 14,
          "comments": [
            {
              "id": "d3-p1-01-c1",
              "authorId": null,
              "author": "익명1",
              "content": "3일차 1페이지 게시글 1 댓글 1 더미 (익명 댓글)",
              "timestamp": "12/03 11:07",
              "likes": 3
            },
            {
              "id": "d3-p1-01-c2",
              "authorId": null,
              "author": "익명2",
              "content": "3일차 1페이지 게시글 1 댓글 2 더미 (익명 댓글)",
              "timestamp": "12/03 11:14",
              "likes": 0
            },
            {
              "id": "d3-p1-01-c3",
              "authorId": null,
              "author": "익명3",
              "content": "3일차 1페이지 게시글 1 댓글 3 더미 (익명 댓글)",
              "timestamp": "12/03 11:21",
              "likes": 1
            },
            {
              "id": "d3-p1-01-c4",
              "authorId": null,
              "author": "익명4",
              "content": "3일차 1페이지 게시글 1 댓글 4 더미 (익명 댓글)",
              "timestamp": "12/03 11:28",
              "likes": 0
            }
          ]
        },
        {
          "id": "d3-p1-02",
          "title": "3일차 1페이지 게시글 2 제목 더미",
          "content": "3일차 1페이지 게시글 2 본문 더미 텍스트입니다.\n여기에 실제 괴담 게시글 본문이 들어갑니다.\n\n(본문 세 번째 줄 더미)",
          "authorId": "acc06",
          "timestamp": "12/03 11:49",
          "likes": 17,
          "comments": [
            {
              "id": "d3-p1-02-c1",
              "authorId": null,
              "author": "익명1",
              "content": "3일차 1페이지 게시글 2 댓글 1 더미 (익명 댓글)",
              "timestamp": "12/03 12:07",
              "likes": 3
            },
            {
              "id": "d3-p1-02-c2",
              "authorId": "acc03",
              "content": "3일차 1페이지 게시글 2 댓글 2 더미 (계정 댓글)",
              "timestamp": "12/03 12:14",
              "likes": 2
            },
            {
              "id": "d3-p1-02-c3",
              "authorId": null,
              "author": "익명3",
              "content": "3일차 1페이지 게시글 2 댓글 3 더미 (익명 댓글)",
              "timestamp": "12/03 12:21",
              "likes": 0
            }
          ]
        },
        {
          "id": "d3-p1-03",
          "title": "3일차 1페이지 게시글 3 제목 더미",
          "content": "3일차 1페이지 게시글 3 본문 더미 텍스트입니다.\n여기에 실제 괴담 게시글 본문이 들어갑니다.\n\n(본문 세 번째 줄 더미)",
          "authorId": "acc03",
          "timestamp": "12/03 12:34",
          "likes": 13,
          "comments": [
            {
              "id": "d3-p1-03-c1",
              "authorId": null,
              "author": "익명1",
              "content": "3일차 1페이지 게시글 3 댓글 1 더미 (익명 댓글)",
              "timestamp": "12/03 13:07",
              "likes": 0
            },
            {
              "id": "d3-p1-03-c2",
              "authorId": null,
              "author": "익명2",
              "content": "3일차 1페이지 게시글 3 댓글 2 더미 (익명 댓글)",
              "timestamp": "12/03 13:14",
              "likes": 3
            }
          ]
        },
        {
          "id": "d3-p1-04",
          "title": "3일차 1페이지 게시글 4 제목 더미",
          "content": "3일차 1페이지 게시글 4 본문 더미 텍스트입니다.\n여기에 실제 괴담 게시글 본문이 들어갑니다.\n\n(본문 세 번째 줄 더미)",
          "authorId": "acc06",
          "timestamp": "12/03 13:11",
          "likes": 14,
          "comments": [
            {
              "id": "d3-p1-04-c1",
              "authorId": null,
              "author": "익명1",
              "content": "3일차 1페이지 게시글 4 댓글 1 더미 (익명 댓글)",
              "timestamp": "12/03 14:07",
              "likes": 1
            },
            {
              "id": "d3-p1-04-c2",
              "authorId": null,
              "author": "익명2",
              "content": "3일차 1페이지 게시글 4 댓글 2 더미 (익명 댓글)",
              "timestamp": "12/03 14:14",
              "likes": 1
            }
          ]
        },
        {
          "id": "d3-p1-05",
          "title": "3일차 1페이지 게시글 5 제목 더미",
          "content": "3일차 1페이지 게시글 5 본문 더미 텍스트입니다.\n여기에 실제 괴담 게시글 본문이 들어갑니다.\n\n(본문 세 번째 줄 더미)",
          "authorId": null,
          "timestamp": "12/03 14:32",
          "likes": 12,
          "comments": [
            {
              "id": "d3-p1-05-c1",
              "authorId": null,
              "author": "익명1",
              "content": "3일차 1페이지 게시글 5 댓글 1 더미 (익명 댓글)",
              "timestamp": "12/03 15:07",
              "likes": 0
            },
            {
              "id": "d3-p1-05-c2",
              "authorId": "acc05",
              "content": "3일차 1페이지 게시글 5 댓글 2 더미 (계정 댓글)",
              "timestamp": "12/03 15:14",
              "likes": 1
            },
            {
              "id": "d3-p1-05-c3",
              "authorId": null,
              "author": "익명3",
              "content": "3일차 1페이지 게시글 5 댓글 3 더미 (익명 댓글)",
              "timestamp": "12/03 15:21",
              "likes": 3
            }
          ]
        },
        {
          "id": "d3-p1-06",
          "title": "3일차 1페이지 게시글 6 제목 더미",
          "content": "3일차 1페이지 게시글 6 본문 더미 텍스트입니다.\n여기에 실제 괴담 게시글 본문이 들어갑니다.\n\n(본문 세 번째 줄 더미)",
          "authorId": "acc03",
          "timestamp": "12/03 15:24",
          "likes": 3,
          "comments": [
            {
              "id": "d3-p1-06-c1",
              "authorId": null,
              "author": "익명1",
              "content": "3일차 1페이지 게시글 6 댓글 1 더미 (익명 댓글)",
              "timestamp": "12/03 16:07",
              "likes": 3
            },
            {
              "id": "d3-p1-06-c2",
              "authorId": null,
              "author": "익명2",
              "content": "3일차 1페이지 게시글 6 댓글 2 더미 (익명 댓글)",
              "timestamp": "12/03 16:14",
              "likes": 0
            },
            {
              "id": "d3-p1-06-c3",
              "authorId": null,
              "author": "익명3",
              "content": "3일차 1페이지 게시글 6 댓글 3 더미 (익명 댓글)",
              "timestamp": "12/03 16:21",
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
          "id": "d3-p2-01",
          "title": "3일차 2페이지 게시글 1 제목 더미",
          "content": "3일차 2페이지 게시글 1 본문 더미 텍스트입니다.\n여기에 실제 괴담 게시글 본문이 들어갑니다.\n\n(본문 세 번째 줄 더미)",
          "authorId": "acc04",
          "timestamp": "12/03 10:59",
          "likes": 14,
          "comments": [
            {
              "id": "d3-p2-01-c1",
              "authorId": null,
              "author": "익명1",
              "content": "3일차 2페이지 게시글 1 댓글 1 더미 (익명 댓글)",
              "timestamp": "12/03 11:07",
              "likes": 0
            },
            {
              "id": "d3-p2-01-c2",
              "authorId": "acc06",
              "content": "3일차 2페이지 게시글 1 댓글 2 더미 (계정 댓글)",
              "timestamp": "12/03 11:14",
              "likes": 2
            },
            {
              "id": "d3-p2-01-c3",
              "authorId": "acc04",
              "content": "3일차 2페이지 게시글 1 댓글 3 더미 (계정 댓글)",
              "timestamp": "12/03 11:21",
              "likes": 0
            },
            {
              "id": "d3-p2-01-c4",
              "authorId": null,
              "author": "익명4",
              "content": "3일차 2페이지 게시글 1 댓글 4 더미 (익명 댓글)",
              "timestamp": "12/03 11:28",
              "likes": 3
            }
          ]
        },
        {
          "id": "d3-p2-02",
          "title": "3일차 2페이지 게시글 2 제목 더미",
          "content": "3일차 2페이지 게시글 2 본문 더미 텍스트입니다.\n여기에 실제 괴담 게시글 본문이 들어갑니다.\n\n(본문 세 번째 줄 더미)",
          "authorId": null,
          "timestamp": "12/03 11:50",
          "likes": 19,
          "comments": [
            {
              "id": "d3-p2-02-c1",
              "authorId": null,
              "author": "익명1",
              "content": "3일차 2페이지 게시글 2 댓글 1 더미 (익명 댓글)",
              "timestamp": "12/03 12:07",
              "likes": 0
            },
            {
              "id": "d3-p2-02-c2",
              "authorId": null,
              "author": "익명2",
              "content": "3일차 2페이지 게시글 2 댓글 2 더미 (익명 댓글)",
              "timestamp": "12/03 12:14",
              "likes": 3
            }
          ]
        },
        {
          "id": "d3-p2-03",
          "title": "3일차 2페이지 게시글 3 제목 더미",
          "content": "3일차 2페이지 게시글 3 본문 더미 텍스트입니다.\n여기에 실제 괴담 게시글 본문이 들어갑니다.\n\n(본문 세 번째 줄 더미)",
          "authorId": "acc01",
          "timestamp": "12/03 12:31",
          "likes": 19,
          "comments": [
            {
              "id": "d3-p2-03-c1",
              "authorId": null,
              "author": "익명1",
              "content": "3일차 2페이지 게시글 3 댓글 1 더미 (익명 댓글)",
              "timestamp": "12/03 13:07",
              "likes": 0
            },
            {
              "id": "d3-p2-03-c2",
              "authorId": null,
              "author": "익명2",
              "content": "3일차 2페이지 게시글 3 댓글 2 더미 (익명 댓글)",
              "timestamp": "12/03 13:14",
              "likes": 3
            },
            {
              "id": "d3-p2-03-c3",
              "authorId": null,
              "author": "익명3",
              "content": "3일차 2페이지 게시글 3 댓글 3 더미 (익명 댓글)",
              "timestamp": "12/03 13:21",
              "likes": 1
            }
          ]
        },
        {
          "id": "d3-p2-04",
          "title": "3일차 2페이지 게시글 4 제목 더미",
          "content": "3일차 2페이지 게시글 4 본문 더미 텍스트입니다.\n여기에 실제 괴담 게시글 본문이 들어갑니다.\n\n(본문 세 번째 줄 더미)",
          "authorId": null,
          "timestamp": "12/03 13:50",
          "likes": 19,
          "comments": [
            {
              "id": "d3-p2-04-c1",
              "authorId": null,
              "author": "익명1",
              "content": "3일차 2페이지 게시글 4 댓글 1 더미 (익명 댓글)",
              "timestamp": "12/03 14:07",
              "likes": 0
            },
            {
              "id": "d3-p2-04-c2",
              "authorId": "acc06",
              "content": "3일차 2페이지 게시글 4 댓글 2 더미 (계정 댓글)",
              "timestamp": "12/03 14:14",
              "likes": 3
            }
          ]
        },
        {
          "id": "d3-p2-05",
          "title": "3일차 2페이지 게시글 5 제목 더미",
          "content": "3일차 2페이지 게시글 5 본문 더미 텍스트입니다.\n여기에 실제 괴담 게시글 본문이 들어갑니다.\n\n(본문 세 번째 줄 더미)",
          "authorId": null,
          "timestamp": "12/03 14:44",
          "likes": 9,
          "comments": [
            {
              "id": "d3-p2-05-c1",
              "authorId": null,
              "author": "익명1",
              "content": "3일차 2페이지 게시글 5 댓글 1 더미 (익명 댓글)",
              "timestamp": "12/03 15:07",
              "likes": 3
            },
            {
              "id": "d3-p2-05-c2",
              "authorId": null,
              "author": "익명2",
              "content": "3일차 2페이지 게시글 5 댓글 2 더미 (익명 댓글)",
              "timestamp": "12/03 15:14",
              "likes": 3
            }
          ]
        },
        {
          "id": "d3-p2-06",
          "title": "3일차 2페이지 게시글 6 제목 더미",
          "content": "3일차 2페이지 게시글 6 본문 더미 텍스트입니다.\n여기에 실제 괴담 게시글 본문이 들어갑니다.\n\n(본문 세 번째 줄 더미)",
          "authorId": "acc08",
          "timestamp": "12/03 15:40",
          "likes": 3,
          "comments": [
            {
              "id": "d3-p2-06-c1",
              "authorId": null,
              "author": "익명1",
              "content": "3일차 2페이지 게시글 6 댓글 1 더미 (익명 댓글)",
              "timestamp": "12/03 16:07",
              "likes": 0
            },
            {
              "id": "d3-p2-06-c2",
              "authorId": null,
              "author": "익명2",
              "content": "3일차 2페이지 게시글 6 댓글 2 더미 (익명 댓글)",
              "timestamp": "12/03 16:14",
              "likes": 2
            },
            {
              "id": "d3-p2-06-c3",
              "authorId": null,
              "author": "익명3",
              "content": "3일차 2페이지 게시글 6 댓글 3 더미 (익명 댓글)",
              "timestamp": "12/03 16:21",
              "likes": 1
            },
            {
              "id": "d3-p2-06-c4",
              "authorId": null,
              "author": "익명4",
              "content": "3일차 2페이지 게시글 6 댓글 4 더미 (익명 댓글)",
              "timestamp": "12/03 16:28",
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
          "id": "d3-p3-01",
          "title": "3일차 3페이지 게시글 1 제목 더미",
          "content": "3페이지 본문 더미 텍스트입니다.",
          "authorId": null,
          "timestamp": "04/10 01:00",
          "likes": 0,
          "comments": [
            {
              "id": "d3-p3-01-c1",
              "authorId": null,
              "author": "익명1",
              "content": "댓글 더미",
              "timestamp": "04/10 01:10",
              "likes": 0
            }
          ]
        },
        {
          "id": "d3-p3-02",
          "title": "3일차 3페이지 게시글 2 제목 더미",
          "content": "3페이지 본문 더미 텍스트입니다.",
          "authorId": null,
          "timestamp": "04/10 02:00",
          "likes": 0,
          "comments": [
            {
              "id": "d3-p3-02-c1",
              "authorId": null,
              "author": "익명1",
              "content": "댓글 더미",
              "timestamp": "04/10 02:10",
              "likes": 0
            }
          ]
        },
        {
          "id": "d3-p3-03",
          "title": "3일차 3페이지 게시글 3 제목 더미",
          "content": "3페이지 본문 더미 텍스트입니다.",
          "authorId": null,
          "timestamp": "04/10 03:00",
          "likes": 0,
          "comments": [
            {
              "id": "d3-p3-03-c1",
              "authorId": null,
              "author": "익명1",
              "content": "댓글 더미",
              "timestamp": "04/10 03:10",
              "likes": 0
            }
          ]
        },
        {
          "id": "d3-p3-04",
          "title": "3일차 3페이지 게시글 4 제목 더미",
          "content": "3페이지 본문 더미 텍스트입니다.",
          "authorId": null,
          "timestamp": "04/10 04:00",
          "likes": 0,
          "comments": [
            {
              "id": "d3-p3-04-c1",
              "authorId": null,
              "author": "익명1",
              "content": "댓글 더미",
              "timestamp": "04/10 04:10",
              "likes": 0
            }
          ]
        },
        {
          "id": "d3-p3-05",
          "title": "3일차 3페이지 게시글 5 제목 더미",
          "content": "3페이지 본문 더미 텍스트입니다.",
          "authorId": null,
          "timestamp": "04/10 05:00",
          "likes": 0,
          "comments": [
            {
              "id": "d3-p3-05-c1",
              "authorId": null,
              "author": "익명1",
              "content": "댓글 더미",
              "timestamp": "04/10 05:10",
              "likes": 0
            }
          ]
        },
        {
          "id": "d3-p3-06",
          "title": "3일차 3페이지 게시글 6 제목 더미",
          "content": "3페이지 본문 더미 텍스트입니다.",
          "authorId": null,
          "timestamp": "04/10 06:00",
          "likes": 0,
          "comments": [
            {
              "id": "d3-p3-06-c1",
              "authorId": null,
              "author": "익명1",
              "content": "댓글 더미",
              "timestamp": "04/10 06:10",
              "likes": 0
            }
          ]
        },
        {
          "id": "d3-p3-07",
          "title": "3일차 3페이지 게시글 7 제목 더미",
          "content": "3페이지 본문 더미 텍스트입니다.",
          "authorId": null,
          "timestamp": "04/10 07:00",
          "likes": 0,
          "comments": [
            {
              "id": "d3-p3-07-c1",
              "authorId": null,
              "author": "익명1",
              "content": "댓글 더미",
              "timestamp": "04/10 07:10",
              "likes": 0
            }
          ]
        }
      ]
    }
  ]
});
