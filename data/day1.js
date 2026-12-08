// ===================================================================
// Day 1 데이터 — 기획표: docs/plan/day1.md
// 작성 규칙: docs/templates/post-template.md
// ===================================================================
window.GAME_DATA.days.push({
  day: 1,
  date: "24.04.08",            // 화면에 보이는 날짜
  dayTitle: "",                 // 비워 두면 상단 안내 상자 제목에 날짜가 표시됨
  intro: "정체불명의 괴물, 통칭 '그것'이 나타난 뒤로 캠퍼스는 바깥과 끊겼다.\n전기와 통신은 아직 살아 있다. 살아남은 학생들은 각자의 거점에 숨어 에브리타임으로 소식을 주고받는다.",
  dayExplanation: "그것들은 인간보다 크고 힘이 세며, 인간을 찾아다닌다. 보고 듣는 것은 사람과 같다.\n그것들도 에타를 읽는다. 사건 이전의 글로 말을 배우고, 죽은 사람의 계정을 쓰는 것으로 추정된다.\n사건 이전에 만들어진 공산품이 아닌 물, 빗물과 수돗물은 마시면 해롭다.",

  answers: [
    { accountId: "acc01", isHuman: true,
      explanation: "배터리 절약법을 번호로 정리하면서 '위치가 드러나는 사진·글은 올리지 말라'고 당부한다. 빗물 판매 글에도 마시면 안 된다고 경고했다. 사람을 지키려는 쪽의 정보다." },
    { accountId: "acc02", isHuman: true,
      explanation: "장터 수칙 1번이 '위치 공개 금지'다. 위치를 캐묻는 계정을 경계하라고 하고, 실제로 중도지박령의 모임 글에 가지 말라는 댓글을 남겼다." },
    { accountId: "acc03", isHuman: true,
      explanation: "해열제를 구하면서도 위치는 쪽지로 돌린다. 미온수 찜질, 탈수 주의 같은 응급처치 조언이 정확하다. '!!', 'ㅠㅠ', 그리고 글 끝의 '다들 꼭 살아요!!'를 기억해 두자." },
    { accountId: "acc04", isHuman: false,
      explanation: "'중도 3층 열람실'이라는 정확한 장소를 공개하고 사람들을 모은다. 말투는 사건 이전의 열람실 자리 양도 글과 똑같고, 댓글마다 '어디 계세요?'만 반복한다. 다른 글에도 '어디서 자요?'를 묻고 다녔다." },
    { accountId: "acc05", isHuman: true,
      explanation: "체육관 쪽에서 직접 본 것을 짧게 경고하지만, 자기가 지금 어디 있는지는 끝까지 말하지 않는다. 물을 아끼라는 말도 했다." },
    { accountId: "acc06", isHuman: true,
      explanation: "정전 중에 룸메와 숨소리까지 줄였다는 생활 디테일, 소리를 내면 안 된다는 판단이 살아 있는 사람의 것이다. 음슴체와 '룸메' 이야기를 기억해 두자." },
    { accountId: "acc07", isHuman: false,
      explanation: "사건 이후의 빗물은 마시면 해롭다. 생존자라면 모두 아는 사실을 모르고 '깨끗하다'며 팔고 있다. 직거래 장소를 먼저 물어보는 것도 수상하다." },
    { accountId: "acc08", isHuman: false,
      explanation: "지금 캠퍼스에 치킨이 있을 리 없다. 사건 이전의 중고거래 글 형식을 그대로 베꼈고, '정문 앞 직거래'를 요구한다. 질문에 같은 문장만 되풀이한다." },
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
            { id: "d1-p1-01-c1", authorId: null, author: "익명1", content: "ㅇㅇ 살아있음", timestamp: "04/08 23:43", likes: 3 },
            { id: "d1-p1-01-c2", authorId: "acc05", content: "ㅇㅇ", timestamp: "04/08 23:44", likes: 2 },
            { id: "d1-p1-01-c3", authorId: "acc03", content: "저도 있어요!! 다들 밥은 드셨어요?ㅠㅠ", timestamp: "04/08 23:46", likes: 6 },
            { id: "d1-p1-01-c4", authorId: "acc04", content: "저도 살아있어요 다들 어디 계세요?", timestamp: "04/08 23:47", likes: 0 },
            { id: "d1-p1-01-c5", authorId: null, author: "익명(글쓴이)", content: "위치 말하지 말라니까", timestamp: "04/08 23:49", likes: 9 },
          ],
        },
        {
          id: "d1-p1-02",
          title: "[공지] 장터 이용 수칙 다시 올립니다",
          content: "다들 장터 글 올리기 전에 한 번만 읽어 주세요.\n\n1. 자기 위치(건물, 층, 호수) 절대 쓰지 마세요.\n2. 교환은 서로 아는 장소에 두고 가는 방식으로. 직접 만나지 마세요.\n3. 장소는 쪽지로만. 쪽지도 건물 이름 대신 둘만 아는 표현으로.\n4. 위치부터 캐묻는 계정은 거래하지 마세요.\n5. 빗물, 수돗물은 거래 금지입니다. 마시면 안 되는 거 다 아시죠.\n\n초반처럼 다 같이 모여서 바꾸던 때는 끝났습니다. 다들 버팁시다.",
          authorId: "acc02",
          timestamp: "04/08 22:58",
          likes: 47,
          comments: [
            { id: "d1-p1-02-c1", authorId: "acc01", content: "4번 중요합니다. 공지 감사합니다.", timestamp: "04/08 23:02", likes: 8 },
            { id: "d1-p1-02-c2", authorId: null, author: "익명1", content: "초반엔 학관 앞에서 다 같이 바꿨는데 벌써 옛날 같네", timestamp: "04/08 23:05", likes: 12 },
            { id: "d1-p1-02-c3", authorId: "acc02", content: "그때 같이 바꾸던 분들 중에 연락 끊긴 분이 많아요. 그래서 이 규칙 만든 겁니다.", timestamp: "04/08 23:07", likes: 15 },
          ],
        },
        {
          id: "d1-p1-03",
          title: "어제 담은 빗물 2L 팝니다",
          content: "어제 담은 빗물 2L 팝니다\n깨끗해요 새 상품이에요\n통조림이나 라면이랑 교환해요\n직거래 원해요 어디서 만날까요?",
          authorId: "acc07",
          timestamp: "04/08 21:30",
          likes: 0,
          comments: [
            { id: "d1-p1-03-c1", authorId: null, author: "익명1", content: "빗물 마시면 안 되는 거 모름?? 그거 먹은 사람들 다 앓았잖아", timestamp: "04/08 21:33", likes: 18 },
            { id: "d1-p1-03-c2", authorId: "acc07", content: "깨끗해요 많이 드세요", timestamp: "04/08 21:34", likes: 0 },
            { id: "d1-p1-03-c3", authorId: "acc01", content: "다른 분들 절대 드시지 마세요. 사건 이후에 받은 물은 끓여도 안 됩니다.", timestamp: "04/08 21:36", likes: 21 },
            { id: "d1-p1-03-c4", authorId: "acc07", content: "새 상품이에요 어디서 만날까요?", timestamp: "04/08 21:37", likes: 0 },
            { id: "d1-p1-03-c5", authorId: null, author: "익명2", content: "아 소름", timestamp: "04/08 21:40", likes: 5 },
          ],
        },
        {
          id: "d1-p1-04",
          title: "해열제 있으신 분 계세요ㅠㅠ",
          content: "같이 있는 분이 어제부터 열이 너무 나요ㅠㅠ\n타이레놀이나 이부프로펜 계열 있으신 분 계시면 꼭 부탁드려요!!\n저는 붕대랑 소독약 조금 있어서 그걸로 바꿔 드릴 수 있어요\n장소는 쪽지로 맞춰요!!\n\n다들 꼭 살아요!!",
          authorId: "acc03",
          timestamp: "04/08 20:12",
          likes: 14,
          comments: [
            { id: "d1-p1-04-c1", authorId: null, author: "익명1", content: "약은 진짜 귀한데ㅠ 있으면 드리고 싶다", timestamp: "04/08 20:15", likes: 2 },
            { id: "d1-p1-04-c2", authorId: "acc04", content: "약 있어요 중도 3층으로 오세요", timestamp: "04/08 20:16", likes: 0 },
            { id: "d1-p1-04-c3", authorId: "acc03", content: "앗 감사해요!! 근데 직접 가는 건 좀 무서워서ㅠㅠ 쪽지로 놓고 갈 곳 정해도 될까요?", timestamp: "04/08 20:18", likes: 3 },
            { id: "d1-p1-04-c4", authorId: "acc04", content: "중도 3층으로 오세요 어디 계세요?", timestamp: "04/08 20:19", likes: 0 },
            { id: "d1-p1-04-c5", authorId: "acc03", content: "약 구하기 전까지는 미지근한 물수건으로 겨드랑이랑 목 닦아 주고 있어요!! 찬물은 오히려 떨려서 안 좋대요. 탈수 안 오게 물 조금씩 계속 먹이는 중이에요ㅠㅠ (물은 당연히 원래 있던 생수!!)", timestamp: "04/08 20:25", likes: 11 },
          ],
        },
        {
          id: "d1-p1-05",
          title: "중도 3층에 사람들 모여 있어요",
          content: "중도 3층 열람실에 사람들 모여 있어요\n자리 많아요 같이 있으면 안전해요\n자리 맡아드립니다\n오시면 쪽지 주세요 어디 계세요?",
          authorId: "acc04",
          timestamp: "04/08 18:44",
          likes: 2,
          comments: [
            { id: "d1-p1-05-c1", authorId: null, author: "익명1", content: "자리 맡아드립니다 ㅋㅋ 시험기간 글이냐", timestamp: "04/08 18:47", likes: 9 },
            { id: "d1-p1-05-c2", authorId: "acc02", content: "다들 가지 마세요. 장소를 이렇게 공개하는 사람은 없습니다.", timestamp: "04/08 18:50", likes: 24 },
            { id: "d1-p1-05-c3", authorId: "acc04", content: "같이 있으면 안전해요 어디 계세요?", timestamp: "04/08 18:51", likes: 0 },
            { id: "d1-p1-05-c4", authorId: "acc06", content: "중도는 첫날 다 털렸다고 들었음. 거기 사람 없음", timestamp: "04/08 18:55", likes: 13 },
          ],
        },
        {
          id: "d1-p1-06",
          title: "어젯밤에 문 긁는 소리 들은 사람",
          content: "새벽 3시쯤 복도에서 뭐 끄는 소리 나다가\n문 앞에서 한참 멈춰 있었음\n숨 참고 있으니까 다시 갔는데\n발소리가 사람 발소리가 아니었어",
          authorId: null,
          timestamp: "04/08 16:20",
          likes: 33,
          comments: [
            { id: "d1-p1-06-c1", authorId: null, author: "익명1", content: "소리 들으면 절대 대답하지 마셈. 걔들 귀 우리랑 똑같음", timestamp: "04/08 16:24", likes: 20 },
            { id: "d1-p1-06-c2", authorId: "acc06", content: "우리도 그럼. 룸메랑 이불 뒤집어쓰고 숨소리도 줄였음", timestamp: "04/08 16:27", likes: 7 },
            { id: "d1-p1-06-c3", authorId: null, author: "익명2", content: "문 앞에서 멈춘 게 제일 무섭다", timestamp: "04/08 16:31", likes: 4 },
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
          title: "폰 배터리 오래 쓰는 법 정리",
          content: "전기가 언제 끊길지 몰라서 정리해 둡니다.\n\n1. 화면 밝기 최저, 다크모드.\n2. 와이파이·블루투스·위치 서비스 끄기. 위치 서비스는 특히 꼭 끄세요.\n3. 에타는 하루 두세 번만 들어오기. 계속 켜 두면 금방 닳습니다.\n4. 충전은 80%까지만 하고 바로 뽑기. 콘센트 근처에 오래 있지 마세요.\n5. 사진은 올리지 마세요. 창밖 풍경만 찍혀도 위치가 나옵니다.\n\n궁금한 거 댓글 주세요.",
          authorId: "acc01",
          timestamp: "04/08 14:05",
          likes: 52,
          comments: [
            { id: "d1-p2-01-c1", authorId: null, author: "익명1", content: "5번 생각도 못 했다 감사", timestamp: "04/08 14:09", likes: 6 },
            { id: "d1-p2-01-c2", authorId: "acc05", content: "ㄳ", timestamp: "04/08 14:12", likes: 1 },
            { id: "d1-p2-01-c3", authorId: "acc08", content: "보조배터리 있어요? 정문 앞에서 직거래 가능해요", timestamp: "04/08 14:15", likes: 0 },
            { id: "d1-p2-01-c4", authorId: "acc01", content: "거래는 안 합니다. 다른 분들도 직거래는 하지 마세요.", timestamp: "04/08 14:18", likes: 14 },
          ],
        },
        {
          id: "d1-p2-02",
          title: "황금올리브 치킨 + 1.25L 콜라 팔아요",
          content: "황금올리브 치킨 + 1.25L 콜라 팔아요\n시켰는데 친구가 못 와서 팝니다\n미개봉 따끈따끈해요\n정문 앞에서 직거래 원해요 오늘 저녁 7시",
          authorId: "acc08",
          timestamp: "04/08 12:40",
          likes: 1,
          comments: [
            { id: "d1-p2-02-c1", authorId: null, author: "익명1", content: "?? 지금 배달이 된다고?", timestamp: "04/08 12:42", likes: 15 },
            { id: "d1-p2-02-c2", authorId: "acc08", content: "시켰는데 친구가 못 와서 팝니다", timestamp: "04/08 12:43", likes: 0 },
            { id: "d1-p2-02-c3", authorId: null, author: "익명2", content: "이거 작년에 똑같은 글 본 것 같은데", timestamp: "04/08 12:47", likes: 19 },
            { id: "d1-p2-02-c4", authorId: "acc05", content: "가지마라", timestamp: "04/08 12:50", likes: 11 },
            { id: "d1-p2-02-c5", authorId: "acc08", content: "정문 앞에서 직거래 원해요", timestamp: "04/08 12:51", likes: 0 },
          ],
        },
        {
          id: "d1-p2-03",
          title: "B동 전기 또 나갔다 들어옴",
          content: "방금 10분 정도 정전됐다가 들어옴\n룸메랑 둘 다 깜짝 놀라서 아무 소리도 못 냄\n불 들어오자마자 룸메가 하는 말이 \"아 냉장고 안 꺼져서 다행이다\" 였음\n냉장고에 든 것도 없는데\n그냥 웃겼음",
          authorId: "acc06",
          timestamp: "04/08 11:18",
          likes: 26,
          comments: [
            { id: "d1-p2-03-c1", authorId: null, author: "익명1", content: "ㅋㅋㅋㅋ 룸메 귀엽네", timestamp: "04/08 11:21", likes: 5 },
            { id: "d1-p2-03-c2", authorId: "acc03", content: "그래도 두 분이 같이 계셔서 다행이에요!! 다들 꼭 살아요!!", timestamp: "04/08 11:24", likes: 4 },
            { id: "d1-p2-03-c3", authorId: "acc06", content: "ㅇㅇ 룸메 없었으면 진작 멘탈 나갔을 듯함", timestamp: "04/08 11:26", likes: 6 },
          ],
        },
        {
          id: "d1-p2-04",
          title: "인간이 쓴 글 구분하는 법",
          content: "그것들도 에타 본다는 얘기 들었음\n예전 글 보면서 말 배우는 중인 듯\n지금까지 본 거 정리함\n\n- 위치 묻는 계정은 거의 그것들\n- 옛날 거래글이나 공지 말투를 그대로 씀\n- 대화가 안 이어지고 같은 말 반복함\n- 빗물이나 수돗물 괜찮다고 함\n\n근데 걔들 점점 똑똑해진다고 함. 며칠 뒤엔 이것도 안 통할 수도 있음",
          authorId: null,
          timestamp: "04/08 10:02",
          likes: 88,
          comments: [
            { id: "d1-p2-04-c1", authorId: null, author: "익명1", content: "죽은 사람 계정도 쓴다던데 그럼 닉네임 있는 계정도 못 믿는 거 아님?", timestamp: "04/08 10:06", likes: 31 },
            { id: "d1-p2-04-c2", authorId: null, author: "익명(글쓴이)", content: "ㅇㅇ 그래서 원래 그 사람 말투 기억해 두는 게 좋음", timestamp: "04/08 10:08", likes: 27 },
            { id: "d1-p2-04-c3", authorId: "acc02", content: "좋은 정리네요. 공지에도 링크 걸어 둘게요.", timestamp: "04/08 10:15", likes: 9 },
          ],
        },
        {
          id: "d1-p2-05",
          title: "체육관 쪽 가지 마라",
          content: "어제 체육관 뒤에서 봤음\n두 층 높이였음\n소리 안 내고 지나가서 살았다\n그쪽 길로 물자 구하러 가지 마라\n물 아껴라",
          authorId: "acc05",
          timestamp: "04/08 09:30",
          likes: 61,
          comments: [
            { id: "d1-p2-05-c1", authorId: null, author: "익명1", content: "두 층이요?? 저번에 본 건 사람 키 조금 넘었는데", timestamp: "04/08 09:33", likes: 8 },
            { id: "d1-p2-05-c2", authorId: "acc05", content: "크기 다 다름", timestamp: "04/08 09:35", likes: 6 },
            { id: "d1-p2-05-c3", authorId: "acc04", content: "어디서 보셨어요? 지금 어디 계세요?", timestamp: "04/08 09:37", likes: 0 },
            { id: "d1-p2-05-c4", authorId: "acc05", content: "말 안함", timestamp: "04/08 09:38", likes: 22 },
          ],
        },
        {
          id: "d1-p2-06",
          title: "수강신청 망하는 꿈 꿨다",
          content: "자다가 수강신청 망하는 꿈 꿈\n전공필수 다 놓치고 교양만 남아서 우는 꿈\n깼는데 차라리 그게 현실이었으면 좋겠더라\n학식 제육 먹고 싶다",
          authorId: null,
          timestamp: "04/08 08:12",
          likes: 40,
          comments: [
            { id: "d1-p2-06-c1", authorId: null, author: "익명1", content: "학식 제육 그립다 진짜", timestamp: "04/08 08:15", likes: 12 },
            { id: "d1-p2-06-c2", authorId: "acc06", content: "룸메가 맨날 학식 맛없다고 욕했는데 지금은 학식 얘기만 함", timestamp: "04/08 08:20", likes: 9 },
            { id: "d1-p2-06-c3", authorId: "acc04", content: "어디서 자요?", timestamp: "04/08 08:22", likes: 0 },
            { id: "d1-p2-06-c4", authorId: null, author: "익명2", content: "↑ 얘 오늘 글마다 이러네", timestamp: "04/08 08:25", likes: 26 },
          ],
        },
      ],
    },
  ],
});
