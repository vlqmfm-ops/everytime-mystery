// ===================================================================
// 계정 목록. 게시글·댓글의 authorId(닉네임 계정) 또는 anonId(익명 계정)가 여기의 id를 가리킵니다.
// anonymous: true 인 계정은 화면에 '익명'으로만 보이고, 결과 화면에서만 revealName이 공개됩니다.
// 인물 설정·말투·정체는 docs/setting/accounts.md 참고
// ===================================================================
window.GAME_DATA = window.GAME_DATA || { days: [] };
window.GAME_DATA.accounts = [
  {
    "id": "acc01",
    "nickname": "졸업시켜줘제발"
  },
  {
    "id": "acc02",
    "nickname": "학식충"
  },
  {
    "id": "acc03",
    "nickname": "공대생의눈물"
  },
  {
    "id": "acc04",
    "nickname": "새내기탈출"
  },
  {
    "id": "acc05",
    "nickname": "생물학도"
  },
  {
    "id": "acc06",
    "nickname": "음대연습벌레"
  },
  {
    "id": "acc07",
    "nickname": "F학점수집가"
  },
  {
    "id": "acc08",
    "nickname": "전공책팝니다"
  },
  {
    "id": "anonA",
    "nickname": "익명",
    "anonymous": true,
    "revealName": "익명 A (경계심 강한 생존자)"
  },
  {
    "id": "anonB",
    "nickname": "익명",
    "anonymous": true,
    "revealName": "익명 B (분탕러)"
  },
  {
    "id": "anonC",
    "nickname": "익명",
    "anonymous": true,
    "revealName": "익명 C (물자 비축가)"
  },
  {
    "id": "anonD",
    "nickname": "익명",
    "anonymous": true,
    "revealName": "익명 D (고층 관찰자)"
  },
  {
    "id": "anonM1",
    "nickname": "익명",
    "anonymous": true,
    "revealName": "익명 괴물 1"
  },
  {
    "id": "anonM2",
    "nickname": "익명",
    "anonymous": true,
    "revealName": "익명 괴물 2"
  },
  {
    "id": "anonM3",
    "nickname": "익명",
    "anonymous": true,
    "revealName": "익명 괴물 3 (껍질을 쓴 것)"
  },
  {
    "id": "anonV",
    "nickname": "익명",
    "anonymous": true,
    "revealName": "익명 (중도 2층에 숨어 있던 사람)"
  },
  {
    "id": "anonVM",
    "nickname": "익명",
    "anonymous": true,
    "revealName": "익명 (그 사람의 껍질을 쓴 것)"
  },
  {
    "id": "anonE",
    "nickname": "익명",
    "anonymous": true,
    "revealName": "익명 E (괴상한 방법으로 살아남는 사람)"
  }
];
