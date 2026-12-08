// ===================================================================
// Day 1 데이터 — 기획표: docs/plan/day1.md
// 작성 규칙: docs/templates/post-template.md / 계정 설정: docs/setting/accounts.md
// ===================================================================
window.GAME_DATA.days.push({
  day: 1,
  date: "24.04.08",            // 화면에 보이는 날짜
  dayTitle: "",                 // 비워 두면 상단 안내 상자 제목에 날짜가 표시됨
  intro: "정체불명의 괴물, 통칭 '그것'이 나타난 뒤로 캠퍼스는 바깥과 끊겼다.\n전기와 통신은 아직 살아 있다. 살아남은 학생들은 각자의 거점에 숨어 에브리타임으로 소식을 주고받는다.",
  dayExplanation: "그것들은 인간보다 크고 힘이 세며, 인간을 찾아다닌다. 보고 듣는 것은 사람과 같다.\n그것들도 에타를 읽는다. 사건 이전의 글로 말을 배우고, 죽은 사람의 계정을 쓰는 것으로 추정된다.\n사건 이전에 만들어진 공산품이 아닌 물, 빗물과 수돗물은 마시면 해롭다.",

  answers: [
    { accountId: "acc01", isHuman: true,
      explanation: "요점만 깔끔하게 정리하는 글투. 연결통로 같은 캠퍼스 지리를 알려 주면서도 '호수·층수는 절대 쓰지 말라'고 거듭 당부한다. 겁먹은 새내기에게 위치가 드러나지 않게 쓰는 법까지 짚어 줬다." },
    { accountId: "acc02", isHuman: true,
      explanation: "ㅋㅋ, ㅇㅇ 같은 초성체와 털털한 말투. 컵라면으로 교환을 제안하면서 '만나지 말고 두고 가는 걸로', '생수는 나도 빠듯하다'고 한다. 물자를 아끼고 직접 만남을 피하는 생존자의 거래 방식이다." },
    { accountId: "acc03", isHuman: true,
      explanation: "자조 개그를 섞어 전기·통신이 살아 있는 이유를 공학적으로 추측한다. 전공책팝니다가 자기 문장을 뒤섞어 따라 하자 곧바로 '내 문장 갈아서 쓰지 마셈'이라고 반응했다." },
    { accountId: "acc04", isHuman: true,
      explanation: "오타와 물음표·느낌표가 많은 겁먹은 말투. 창밖에서 본 것을 제보하고, 선배들에게 지리를 묻고, 지적을 받자 바로 커튼을 쳤다. '엄마 보고 싶다', '미팅도 못 해 봤다'는 뻘글도 1학년다운 감정이다." },
    { accountId: "acc05", isHuman: true,
      explanation: "건조한 팩트 위주. 공산품이 아닌 물은 끓여도 소용없다는 관찰을 공유하고, 괴물의 시력·청각·완력을 짚는다. 전공책팝니다의 글을 보고 '문장 구조가 깨져 있고 질문을 그대로 따라 한다'고 정확히 지적했다." },
    { accountId: "acc06", isHuman: true,
      explanation: "짧은 단문. 밖의 소리가 들리지 않아 문을 열 때가 제일 무섭다며 소리 안 나게 여는 법을 묻는다. 위치는 말하지 않고, 진통제를 쪽지로 건네겠다고 했다." },
    { accountId: "acc07", isHuman: true,
      explanation: "함정 계정. 괴물을 '키 큰 교수님'으로, 다른 생존자를 '이미 죽은 사람'으로 착각하는 망상에 빠져 있지만, 문법과 어순은 멀쩡한 한국어다. 수돗물을 '교수님이 준 물'이라며 마셨다고 하고, 망상 속에서도 그 교수님에게 문은 열어 주지 않았다. 무너졌지만 살아 있는 인간이다." },
    { accountId: "acc08", isHuman: false,
      explanation: "주어·목적어·서술어가 뒤엉킨 어순, 족보·학식·휴강·직거래 같은 사건 이전 에타 단어의 무작위 조합. 다른 사람이 단 말을 깨진 어순으로 그대로 따라 하고, 모든 글이 '위치', '정문 직거래'로 끝난다." },
  ],

  pages: [
    // ======================= 1페이지 =======================
    {
      page: 1,
      posts: [
        {
          id: "d1-p1-01",
          title: "다들 살아있음?",
          content: "오늘 글 올라오는 거 보니까 아직 사람 있긴 한가 봄\n출석체크 하고 가자\n위치는 말하지 말고",
          authorId: null,
          timestamp: "04/08 23:41",
          likes: 21,
          comments: [
            { id: "d1-p1-01-c1", authorId: "acc02", content: "ㅇㅇ 살아있음ㅋㅋ", timestamp: "04/08 23:42", likes: 4 },
            { id: "d1-p1-01-c2", authorId: "acc04", content: "저 살아있어요!!ㅠㅠ 어제 밤에 무서워서 한숨도 못잤어여", timestamp: "04/08 23:43", likes: 6 },
            { id: "d1-p1-01-c3", authorId: "acc08", content: "살아있음 출석 팝니다 다들 위치 어디인가요", timestamp: "04/08 23:45", likes: 0 },
            { id: "d1-p1-01-c4", authorId: null, author: "익명(글쓴이)", content: "?? 뭐라는 거야", timestamp: "04/08 23:46", likes: 11 },
            { id: "d1-p1-01-c5", authorId: "acc07", content: "출석 부르는 거야? 늦으면 F인데. 근데 너네 이름은 출석부에 없던데.", timestamp: "04/08 23:48", likes: 0 },
            { id: "d1-p1-01-c6", authorId: "acc06", content: "있음.", timestamp: "04/08 23:52", likes: 3 },
          ],
        },
        {
          id: "d1-p1-02",
          title: "캠퍼스 이동할 때 주의사항 정리",
          content: "질문이 많아서 한 번에 정리합니다.\n\n1. 글에 건물 호수나 층수는 절대 쓰지 마세요. 그것들도 에타를 읽습니다.\n2. 정문 광장, 대운동장처럼 트인 곳은 지나가지 마세요.\n3. 건물 사이를 옮길 때는 지하나 연결통로를 쓰세요.\n4. 물은 밀봉된 생수나 캔·팩 음료만 드세요.\n5. 모르는 길은 댓글로 물어보세요. 아는 데까지는 답하겠습니다. 단, 지금 어디로 가려는지는 쓰지 마세요.",
          authorId: "acc01",
          timestamp: "04/08 22:58",
          likes: 64,
          comments: [
            { id: "d1-p1-02-c1", authorId: "acc04", content: "선배님 연결통로가 어디어디 있어여?? 저 1학년이라 아직 잘 몰라서ㅠㅠ", timestamp: "04/08 23:01", likes: 2 },
            { id: "d1-p1-02-c2", authorId: "acc01", content: "학생회관과 중앙도서관 사이 지하 통로, 제1·제2공학관 사이 구름다리가 있어요. 어느 쪽으로 갈지는 쓰지 마시고요.", timestamp: "04/08 23:04", likes: 17 },
            { id: "d1-p1-02-c3", authorId: "acc08", content: "연결통로 팝니다 깨끗함 1학년 어디인가요 정문 직거래", timestamp: "04/08 23:06", likes: 0 },
            { id: "d1-p1-02-c4", authorId: "acc04", content: "넹!!! 감사해요 선배님ㅠㅠ", timestamp: "04/08 23:07", likes: 1 },
          ],
        },
        {
          id: "d1-p1-03",
          title: "팝니다 전공책 족보 학식",
          content: "팝니다 오늘 학식 교수님 휴강인가요?\n족보 구합니다 깨끗함 직거래 정문.\n배고프다 어디인가요 위치.",
          authorId: "acc08",
          timestamp: "04/08 21:30",
          likes: 0,
          comments: [
            { id: "d1-p1-03-c1", authorId: "acc02", content: "?? 뭔 소리임ㅋㅋ 번역기 돌렸냐", timestamp: "04/08 21:32", likes: 9 },
            { id: "d1-p1-03-c2", authorId: "acc08", content: "번역기 돌렸냐 팝니다 학식 뭔 소리임 위치", timestamp: "04/08 21:33", likes: 0 },
            { id: "d1-p1-03-c3", authorId: "acc05", content: "다들 답하지 마세요. 문장 구조가 깨져 있고, 질문을 받으면 그 말을 섞어서 따라 합니다.", timestamp: "04/08 21:36", likes: 28 },
            { id: "d1-p1-03-c4", authorId: null, author: "익명1", content: "정문 광장 근처에서 직거래하자는 거 자체가 미친 거임", timestamp: "04/08 21:40", likes: 14 },
          ],
        },
        {
          id: "d1-p1-04",
          title: "보조배터리나 진통제 구함 (컵라면 드림)",
          content: "컵라면 좀 있음ㅋㅋ\n보조배터리나 진통제 있는 사람? 컵라면 2~3개 쳐줌 ㅇㅇ\n생수는 나도 빠듯해서 못 줌ㅠ\n장소는 쪽지로. 만나는 거 말고 두고 가는 걸로",
          authorId: "acc02",
          timestamp: "04/08 20:12",
          likes: 18,
          comments: [
            { id: "d1-p1-04-c1", authorId: "acc03", content: "컵라면 3개면 제 영혼도 팝니다 근데 보조배터리는 제가 써야 돼서… ㅠ", timestamp: "04/08 20:14", likes: 7 },
            { id: "d1-p1-04-c2", authorId: "acc02", content: "ㅋㅋㅋ 영혼은 안 받음", timestamp: "04/08 20:15", likes: 5 },
            { id: "d1-p1-04-c3", authorId: "acc06", content: "진통제 조금 있음. 쪽지 드림.", timestamp: "04/08 20:19", likes: 4 },
            { id: "d1-p1-04-c4", authorId: "acc08", content: "컵라면 팝니다 보조배터리 영혼 정문 직거래 쪽지 위치", timestamp: "04/08 20:20", likes: 0 },
            { id: "d1-p1-04-c5", authorId: "acc02", content: "↑ 얘 차단 어케함", timestamp: "04/08 20:21", likes: 12 },
          ],
        },
        {
          id: "d1-p1-05",
          title: "다들 왜 숨어있어?",
          content: "야 다들 왜 숨어있어? 출석 안 부르면 F야.\n아까 복도에서 키 엄청 큰 교수님이 문 두드리더라. 나만 문 안 열어줬어.\n이번 학기는 출석 세 번 빠지면 F라고 했잖아.\n너네도 다 죽었으면서 왜 자꾸 댓글 달아?",
          authorId: "acc07",
          timestamp: "04/08 18:44",
          likes: 3,
          comments: [
            { id: "d1-p1-05-c1", authorId: "acc04", content: "무섭게 왜 그러세여ㅠㅠ 저 안 죽었어요!!", timestamp: "04/08 18:46", likes: 5 },
            { id: "d1-p1-05-c2", authorId: "acc05", content: "문 안 열어 준 건 잘하신 겁니다. 앞으로도 열지 마세요. 혹시 수돗물 드셨어요?", timestamp: "04/08 18:49", likes: 19 },
            { id: "d1-p1-05-c3", authorId: "acc07", content: "그 물은 교수님이 주신 거야. 시험 전에 물 많이 마시라고 하셨어. 근데 너는 출석부에 이름이 없던데.", timestamp: "04/08 18:52", likes: 0 },
            { id: "d1-p1-05-c4", authorId: null, author: "익명1", content: "말은 멀쩡하게 하는데 내용이 너무 이상함…", timestamp: "04/08 18:55", likes: 8 },
            { id: "d1-p1-05-c5", authorId: "acc08", content: "교수님 휴강 출석 F 문 열어줬어 어디인가요", timestamp: "04/08 18:57", likes: 0 },
          ],
        },
        {
          id: "d1-p1-06",
          title: "방금 창밖으로 뭐 지나갔어요!!!",
          content: "방금 창문 밖으로 뭐가 지나갔는데 2층 높이보다 컸어요??\n쿵 쿵 하는 소리 나면서 엄청 천천히 갔어여ㅠㅠ\n이거 이쪽으로 오는 건가요?? 어떡해요??",
          authorId: "acc04",
          timestamp: "04/08 16:20",
          likes: 37,
          comments: [
            { id: "d1-p1-06-c1", authorId: "acc05", content: "그 크기면 문은 쉽게 부숩니다. 창가에서 떨어지세요. 눈은 사람이랑 같아서, 이쪽에서 보이면 저쪽에서도 보입니다.", timestamp: "04/08 16:23", likes: 31 },
            { id: "d1-p1-06-c2", authorId: "acc01", content: "알려 주셔서 고마워요. 다만 창문에서 어느 쪽이 보이는지는 쓰지 마세요. 그것만으로도 위치가 좁혀집니다.", timestamp: "04/08 16:25", likes: 22 },
            { id: "d1-p1-06-c3", authorId: "acc04", content: "헉 넹ㅠㅠ 알겠어여!! 커튼 쳤어요", timestamp: "04/08 16:27", likes: 6 },
            { id: "d1-p1-06-c4", authorId: null, author: "익명1", content: "크기가 다 다르더라. 어제 본 건 사람보다 조금 큰 정도였음", timestamp: "04/08 16:31", likes: 9 },
          ],
        },
      ],
    },

    // ======================= 2페이지 =======================
    {
      page: 2,
      posts: [
        {
          id: "d1-p2-01",
          title: "물 관련 정리. 공산품 아니면 마시지 마세요",
          content: "직접 본 것만 씁니다.\n\n- 빗물이나 수돗물을 마신 사람은 하루 안에 미열이 나고, 말이 횡설수설해졌습니다.\n- 끓여서 마신 경우도 똑같았습니다. 끓여도 소용없습니다.\n- 밀봉된 생수, 캔·팩 음료처럼 사건 이전에 만든 것만 드세요.\n- 그것들은 보고 듣는 건 사람과 같고, 힘은 훨씬 셉니다. 소리를 내지 않는 게 제일 중요합니다.",
          authorId: "acc05",
          timestamp: "04/08 14:05",
          likes: 71,
          comments: [
            { id: "d1-p2-01-c1", authorId: "acc02", content: "ㄷㄷ 끓여도 안 되는 거였구나", timestamp: "04/08 14:08", likes: 6 },
            { id: "d1-p2-01-c2", authorId: null, author: "익명1", content: "그럼 물 잘못 마시면 정신이 나가는 거임?", timestamp: "04/08 14:10", likes: 15 },
            { id: "d1-p2-01-c3", authorId: "acc05", content: "제가 본 사례는 그랬습니다. 사람을 못 알아보더군요.", timestamp: "04/08 14:12", likes: 13 },
            { id: "d1-p2-01-c4", authorId: "acc06", content: "알겠음.", timestamp: "04/08 14:20", likes: 1 },
          ],
        },
        {
          id: "d1-p2-02",
          title: "전기랑 통신 왜 아직 안 끊겼는지 공대생 뇌피셜",
          content: "학교 변전설비는 자동이라 사람이 없어도 한동안은 돌아감\n기지국도 비상전원이 있어서 바로는 안 끊김\n\n근데 그것들도 에타를 쓰려면 통신이 필요하잖아?\n그래서 일부러 안 끊는 거 아님? ㅋㅋ\n농담으로 썼는데 쓰고 나니까 무서움\n\n오늘도 문 앞에 책상 쌓아 놓고 에타 함\n책상이 내 전공 성적보다 튼튼함",
          authorId: "acc03",
          timestamp: "04/08 12:40",
          likes: 45,
          comments: [
            { id: "d1-p2-02-c1", authorId: "acc01", content: "변전설비 얘기는 맞는 것 같아요. 다만 비상전원은 길어야 며칠입니다.", timestamp: "04/08 12:44", likes: 10 },
            { id: "d1-p2-02-c2", authorId: "acc04", content: "며칠이요?? ㅠㅠㅠ 그럼 그 다음엔 어떡해여??", timestamp: "04/08 12:45", likes: 3 },
            { id: "d1-p2-02-c3", authorId: "acc08", content: "통신 책상 팝니다 전공 성적 튼튼함 끊는 거 아님 위치", timestamp: "04/08 12:47", likes: 0 },
            { id: "d1-p2-02-c4", authorId: "acc03", content: "?? 내 문장 갈아서 쓰지 마셈 기분 나쁨", timestamp: "04/08 12:48", likes: 21 },
          ],
        },
        {
          id: "d1-p2-03",
          title: "문 소리 안 나게 여는 법",
          content: "여기 조용함.\n밖 소리 거의 안 들림.\n그래서 문 열 때가 제일 무서움.\n소리 안 나게 여는 법 아시는 분.",
          authorId: "acc06",
          timestamp: "04/08 11:18",
          likes: 22,
          comments: [
            { id: "d1-p2-03-c1", authorId: "acc03", content: "경첩에 립밤이나 바셀린 바르면 끼익 소리 많이 줄어요. 저는 공구함에 있던 그리스로 함", timestamp: "04/08 11:21", likes: 8 },
            { id: "d1-p2-03-c2", authorId: "acc02", content: "손잡이 끝까지 돌린 채로 밀고, 닫을 때도 돌린 채로 닫으면 딸깍 소리 안 남 ㅇㅇ", timestamp: "04/08 11:23", likes: 11 },
            { id: "d1-p2-03-c3", authorId: "acc01", content: "열기 전에 문에 귀를 대고 1분은 기다리세요. 저쪽도 우리랑 똑같이 듣고 있습니다.", timestamp: "04/08 11:26", likes: 19 },
            { id: "d1-p2-03-c4", authorId: "acc06", content: "감사.", timestamp: "04/08 11:30", likes: 2 },
          ],
        },
        {
          id: "d1-p2-04",
          title: "인간이 쓴 글 구분하는 법",
          content: "그것들도 에타 본다는 얘기 들었음\n예전 글 보면서 말 배우는 중인 듯\n지금까지 본 거 정리함\n\n- 문장이 뒤죽박죽임. 어순이 이상함\n- 족보, 수강신청, 직거래 같은 예전 에타 단어를 막 섞음\n- 남이 쓴 말을 섞어서 그대로 따라 함\n- 꼭 위치를 물어봄\n\n근데 말이 이상하다고 다 그것들은 아님\n버티다가 무너진 사람도 있음. 문장이 멀쩡한지 봐라",
          authorId: null,
          timestamp: "04/08 10:02",
          likes: 88,
          comments: [
            { id: "d1-p2-04-c1", authorId: null, author: "익명1", content: "죽은 사람 계정도 쓴다던데 그럼 닉네임 있는 계정도 못 믿는 거 아님?", timestamp: "04/08 10:06", likes: 31 },
            { id: "d1-p2-04-c2", authorId: null, author: "익명(글쓴이)", content: "ㅇㅇ 그래서 원래 그 사람 말투를 기억해 두는 게 좋음", timestamp: "04/08 10:08", likes: 27 },
            { id: "d1-p2-04-c3", authorId: "acc01", content: "좋은 정리입니다. 저도 이 기준으로 봅니다.", timestamp: "04/08 10:15", likes: 9 },
          ],
        },
        {
          id: "d1-p2-05",
          title: "오늘 학식 돈까스 나오는 날이었음",
          content: "오늘 학식 돈까스 나오는 날이었는데 아쉽다ㅋㅋ\n사태 끝나면 바로 국밥 먹으러 감 ㅇㅇ\n같이 갈 사람 미리 모집함",
          authorId: "acc02",
          timestamp: "04/08 09:30",
          likes: 52,
          comments: [
            { id: "d1-p2-05-c1", authorId: "acc04", content: "저요!!! 저 아직 학식도 몇 번 못 먹어봤어요ㅠㅠ", timestamp: "04/08 09:33", likes: 7 },
            { id: "d1-p2-05-c2", authorId: "acc07", content: "학식은 시험 끝나면 교수님이 사 주신대. 너네는 못 먹어. 이미 죽었으니까.", timestamp: "04/08 09:36", likes: 0 },
            { id: "d1-p2-05-c3", authorId: "acc08", content: "국밥 돈까스 학식 팝니다 같이 갈 사람 위치 어디인가요", timestamp: "04/08 09:37", likes: 0 },
            { id: "d1-p2-05-c4", authorId: "acc03", content: "국밥 먹으려면 일단 살아야 함ㅋㅋ 살자 다들", timestamp: "04/08 09:40", likes: 16 },
          ],
        },
        {
          id: "d1-p2-06",
          title: "졸업논문 마감일 생각남",
          content: "이 와중에 졸업논문 마감일 생각나서 소름 돋네.\n교수님도 살아계시려나.",
          authorId: "acc01",
          timestamp: "04/08 08:12",
          likes: 40,
          comments: [
            { id: "d1-p2-06-c1", authorId: "acc03", content: "괴물한테 잡아먹히는 거랑 내일 9시 전공시험 보는 거 중에 뭐가 더 나음? 진지하게 고민 중", timestamp: "04/08 08:15", likes: 23 },
            { id: "d1-p2-06-c2", authorId: "acc04", content: "엄마 보고 싶다... 나 아직 미팅도 못 해봤는데 여기서 죽기 싫어 진짜ㅠㅠ", timestamp: "04/08 08:18", likes: 30 },
            { id: "d1-p2-06-c3", authorId: "acc05", content: "실험실에 있던 쥐들은 다 도망갔나 보네요. 저보다 생존 본능이 뛰어난 듯.", timestamp: "04/08 08:21", likes: 12 },
            { id: "d1-p2-06-c4", authorId: "acc01", content: "다 같이 나가서 졸업합시다. 미팅도 하시고요.", timestamp: "04/08 08:25", likes: 26 },
          ],
        },
      ],
    },
  ],
});
