/* ═══════════════════════════════════════════════════════════════
   새벽출조 v3 · 어종 법정 기준 DB (금지체장·금어기 34종)
   출처: 수산자원관리법 시행령 별표 1·2, 해양수산부고시 제2026-145호
   ═══════════════════════════════════════════════════════════════ */
(function(){
'use strict';
var SPECIES = [
  {
    "key": "bollak",
    "name": "볼락",
    "alias": [
      "볼락"
    ],
    "limit": 15,
    "unit": "cm",
    "measure": "전장",
    "season": null,
    "featured": true,
    "note": ""
  },
  {
    "key": "gamsungdom",
    "name": "감성돔",
    "alias": [
      "감성돔"
    ],
    "limit": 25,
    "unit": "cm",
    "measure": "전장",
    "season": [
      501,
      531
    ],
    "seasonText": "5월 1일~31일",
    "featured": true,
    "note": ""
  },
  {
    "key": "horaegi",
    "name": "호래기",
    "alias": [
      "호래기",
      "꼴뚜기"
    ],
    "limit": null,
    "unit": "cm",
    "measure": null,
    "season": null,
    "featured": true,
    "note": "법정 금어기·금지체장 없음 — 지역 고시 확인"
  },
  {
    "key": "ureok",
    "name": "우럭(조피볼락)",
    "alias": [
      "우럭",
      "조피볼락"
    ],
    "limit": 23,
    "unit": "cm",
    "measure": "전장",
    "season": null,
    "featured": true,
    "note": ""
  },
  {
    "key": "gwangeo",
    "name": "광어(넙치)",
    "alias": [
      "광어",
      "넙치"
    ],
    "limit": 35,
    "unit": "cm",
    "measure": "전장",
    "season": null,
    "featured": true,
    "note": ""
  },
  {
    "key": "chamdom",
    "name": "참돔",
    "alias": [
      "참돔"
    ],
    "limit": 24,
    "unit": "cm",
    "measure": "전장",
    "season": null,
    "featured": true,
    "note": ""
  },
  {
    "key": "nongeo",
    "name": "농어",
    "alias": [
      "농어"
    ],
    "limit": 30,
    "unit": "cm",
    "measure": "전장",
    "season": null,
    "featured": true,
    "note": ""
  },
  {
    "key": "bengeodom",
    "name": "벵에돔",
    "alias": [
      "벵에돔"
    ],
    "limit": null,
    "unit": "cm",
    "measure": null,
    "season": null,
    "featured": true,
    "note": "법정 금어기·금지체장 없음 — 지역 고시 확인"
  },
  {
    "key": "godeungeo",
    "name": "고등어",
    "alias": [
      "고등어"
    ],
    "limit": 21,
    "unit": "cm",
    "measure": "전장",
    "season": [
      401,
      430
    ],
    "seasonText": "4월 1일~30일 (2027년부터)",
    "seasonFrom": 2027,
    "featured": true,
    "note": "금어기 예외: 대형 선망(음력 3/15~4/15, 2027년 4/21~5/20)"
  },
  {
    "key": "sungeo",
    "name": "숭어",
    "alias": [
      "숭어",
      "가숭어",
      "참숭어"
    ],
    "limit": null,
    "unit": "cm",
    "measure": null,
    "season": null,
    "featured": true,
    "note": "법정 금어기·금지체장 없음 — 지역 고시 확인"
  },
  {
    "key": "jukkumi",
    "name": "주꾸미",
    "alias": [
      "주꾸미"
    ],
    "limit": null,
    "unit": "cm",
    "measure": null,
    "season": [
      511,
      831
    ],
    "seasonText": "5월 11일~8월 31일",
    "featured": true,
    "note": "금지체장 없음 · 금어기 5/11~8/31"
  },
  {
    "key": "gapojingeo",
    "name": "갑오징어",
    "alias": [
      "갑오징어"
    ],
    "limit": null,
    "unit": "cm",
    "measure": null,
    "season": null,
    "featured": true,
    "note": "법정 금어기·금지체장 없음 — 지역 고시 확인 (살오징어와 별개)"
  },
  {
    "key": "munuiojingeo",
    "name": "무늬오징어(흰오징어)",
    "alias": [
      "무늬오징어",
      "흰오징어"
    ],
    "limit": null,
    "unit": "cm",
    "measure": null,
    "season": null,
    "featured": true,
    "note": "법정 금어기·금지체장 없음 — 지역 고시 확인 (살오징어와 별개)"
  },
  {
    "key": "dolmuneo",
    "name": "돌문어(참문어)",
    "alias": [
      "돌문어",
      "참문어",
      "왜문어"
    ],
    "limit": null,
    "unit": "cm",
    "measure": null,
    "season": [
      516,
      630
    ],
    "seasonText": "5월 16일~6월 30일",
    "featured": true,
    "note": "금지체장 없음 · 시·도지사가 5/1~9/15 중 46일 이상 지역별 고시 가능"
  },
  {
    "key": "pimuneo",
    "name": "피문어(대문어)",
    "alias": [
      "피문어",
      "대문어"
    ],
    "limit": 600,
    "unit": "g",
    "measure": "체중",
    "season": null,
    "featured": true,
    "note": "체중 기준"
  },
  {
    "key": "dodari",
    "name": "문치가자미(도다리)",
    "alias": [
      "도다리",
      "문치가자미",
      "문치"
    ],
    "limit": 20,
    "unit": "cm",
    "measure": "전장",
    "season": [
      1201,
      131
    ],
    "seasonText": "12월 1일~다음 해 1월 31일",
    "featured": true,
    "note": "보통 도다리라 부르는 가자미가 문치가자미 — 금어기에는 크기와 관계없이 포획·채취 금지",
    "group": "가자미류",
    "winterFlat": true
  },
  {
    "key": "gangdodari",
    "name": "강도다리",
    "alias": [
      "강도다리"
    ],
    "limit": null,
    "unit": "cm",
    "measure": null,
    "season": null,
    "featured": false,
    "group": "가자미류",
    "winterFlat": true,
    "note": "수산자원관리법 시행령 별표에 금지체장·금어기 없음 — 지역 조례·고시 확인"
  },
  {
    "key": "dolgajami",
    "name": "돌가자미",
    "alias": [
      "돌가자미"
    ],
    "limit": null,
    "unit": "cm",
    "measure": null,
    "season": null,
    "featured": false,
    "group": "가자미류",
    "winterFlat": true,
    "note": "수산자원관리법 시행령 별표에 금지체장·금어기 없음 — 지역 조례·고시 확인"
  },
  {
    "key": "borimyeol",
    "name": "보리멸",
    "alias": [
      "보리멸"
    ],
    "limit": null,
    "unit": "cm",
    "measure": null,
    "season": null,
    "featured": true,
    "note": "법정 금어기·금지체장 없음 — 지역 고시 확인"
  },
  {
    "key": "ssombaengi",
    "name": "쏨뱅이",
    "alias": [
      "쏨뱅이"
    ],
    "limit": null,
    "unit": "cm",
    "measure": null,
    "season": null,
    "featured": true,
    "note": "법정 금어기·금지체장 없음 — 지역 고시 확인"
  },
  {
    "key": "nollaemi",
    "name": "놀래미(쥐노래미)",
    "alias": [
      "놀래미",
      "쥐노래미"
    ],
    "limit": 20,
    "unit": "cm",
    "measure": "전장",
    "season": [
      1101,
      1231
    ],
    "seasonText": "11월 1일~12월 31일",
    "featured": true,
    "note": "백령도 해역은 11월 15일~12월 14일"
  },
  {
    "key": "galchi",
    "name": "갈치",
    "alias": [
      "갈치"
    ],
    "limit": 18,
    "unit": "cm",
    "measure": "항문장",
    "season": [
      701,
      731
    ],
    "seasonText": "7월 1일~31일",
    "featured": true,
    "note": "금어기: 북위 33도 이북 해역 한정(근해채낚기·연안복합어업 제외) · 어획량 20% 미만 단서는 선박 어업 기준"
  },
  {
    "key": "jeongaengi",
    "name": "전갱이",
    "alias": [
      "전갱이"
    ],
    "limit": null,
    "unit": "cm",
    "measure": null,
    "season": null,
    "featured": true,
    "note": "법정 금어기·금지체장 없음 — 지역 고시 확인"
  },
  {
    "key": "doldom",
    "name": "돌돔",
    "alias": [
      "돌돔"
    ],
    "limit": 24,
    "unit": "cm",
    "measure": "전장",
    "season": null,
    "featured": false,
    "note": ""
  },
  {
    "key": "chamgajami",
    "name": "참가자미",
    "alias": [
      "참가자미"
    ],
    "limit": 20,
    "unit": "cm",
    "measure": "전장",
    "season": null,
    "featured": false,
    "note": "금지체장 20cm · 별도 금어기 없음",
    "group": "가자미류",
    "winterFlat": true
  },
  {
    "key": "daegu",
    "name": "대구",
    "alias": [
      "대구"
    ],
    "limit": 35,
    "unit": "cm",
    "measure": "전장",
    "season": [
      116,
      215
    ],
    "seasonText": "1월 16일~2월 15일",
    "featured": false,
    "note": ""
  },
  {
    "key": "bangeo",
    "name": "방어",
    "alias": [
      "방어"
    ],
    "limit": 30,
    "unit": "cm",
    "measure": "전장",
    "season": null,
    "featured": false,
    "note": ""
  },
  {
    "key": "bungjangeo",
    "name": "붕장어",
    "alias": [
      "붕장어"
    ],
    "limit": 35,
    "unit": "cm",
    "measure": "전장",
    "season": null,
    "featured": false,
    "note": ""
  },
  {
    "key": "chamhongeo",
    "name": "참홍어",
    "alias": [
      "참홍어"
    ],
    "limit": 42,
    "unit": "cm",
    "measure": "체반폭",
    "season": [
      601,
      715
    ],
    "seasonText": "6월 1일~7월 15일",
    "featured": false,
    "note": "체반폭 기준"
  },
  {
    "key": "dorukmuk",
    "name": "도루묵",
    "alias": [
      "도루묵"
    ],
    "limit": 11,
    "unit": "cm",
    "measure": "전장",
    "season": null,
    "featured": false,
    "note": ""
  },
  {
    "key": "mineo",
    "name": "민어",
    "alias": [
      "민어"
    ],
    "limit": 33,
    "unit": "cm",
    "measure": "전장",
    "season": null,
    "featured": false,
    "note": ""
  },
  {
    "key": "maljwichi",
    "name": "말쥐치",
    "alias": [
      "말쥐치",
      "쥐치"
    ],
    "limit": 18,
    "unit": "cm",
    "measure": "전장",
    "season": [
      501,
      731
    ],
    "seasonText": "5월 1일~7월 31일",
    "featured": false,
    "note": "정치망·연안어업·구획어업은 6/1~7/31"
  },
  {
    "key": "salojingeo",
    "name": "살오징어(오징어)",
    "alias": [
      "살오징어",
      "오징어"
    ],
    "limit": 15,
    "unit": "cm",
    "measure": "외투장",
    "season": [
      401,
      531
    ],
    "seasonText": "4월 1일~5월 31일",
    "featured": false,
    "note": "근해채낚기·연안복합·정치망은 4/1~4/30 · 어획량 20% 미만 단서는 선박 어업 기준"
  },
  {
    "key": "nakji",
    "name": "낙지",
    "alias": [
      "낙지"
    ],
    "limit": null,
    "unit": "cm",
    "measure": null,
    "season": [
      601,
      630
    ],
    "seasonText": "6월 1일~30일",
    "featured": false,
    "note": "시·도지사가 4/1~9/30 중 1개월 이상 지역별 고시 가능"
  }
];
var FLATFISH = {
  "title": "겨울 가자미류 구분",
  "sub": "방파제·갯바위 원투에서 도다리와 헷갈리기 쉬운 가자미류를 정리했어요.",
  "rows": [
    {
      "name": "문치가자미(도다리)",
      "limit": "20cm 이하 금지",
      "season": "금어기 12월 1일~다음 해 1월 31일",
      "cls": "bad",
      "note": "크기와 관계없이 금어기에는 포획·채취 금지"
    },
    {
      "name": "참가자미",
      "limit": "20cm 이하 금지",
      "season": "금어기 없음",
      "cls": "warn",
      "note": ""
    },
    {
      "name": "강도다리",
      "limit": "법정 금지체장 없음",
      "season": "금어기 없음",
      "cls": "ok",
      "note": "지역 조례·고시 확인"
    },
    {
      "name": "돌가자미",
      "limit": "법정 금지체장 없음",
      "season": "금어기 없음",
      "cls": "ok",
      "note": "지역 조례·고시 확인"
    }
  ],
  "note": "가자미류는 눈 위치·입 모양으로 구분해요. 애매하면 사진을 남기고 지역 고시를 확인하세요."
};
window.DAWN_SPECIES = SPECIES;
window.DAWN_FLATFISH = FLATFISH;
})();
