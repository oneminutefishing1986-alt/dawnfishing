/* ═══════════════════════════════════════════════════════════════
   새벽출조 v3 · 앱 설정 (버전 · 기준일 · 해역 · 최신 법안 · 커뮤니티 연동 자리)
   ═══════════════════════════════════════════════════════════════ */
(function(){
'use strict';

var CONFIG = {
  APP_NAME: '새벽출조',
  APP_SUB: 'DAWN FISHING',
  VERSION: 'v3.0.3',
  DATA_UPDATED: '2027-01-01',
  FONT: "-apple-system,BlinkMacSystemFont,'Noto Sans KR','Apple SD Gothic Neo','Malgun Gothic',sans-serif",
  YT_CHANNEL: { name: '새벽출조', handle: '@dawnfishingtrip-1986', url: 'https://www.youtube.com/@dawnfishingtrip-1986' },
  STORE_PREFIX: 'dawn.v3.',
  /* 최신 법령·법안 기준일과 원문 링크 */
  SOURCES: {
    species: '수산자원관리법 시행령 별표 1·2(시행 2026-07-01) · 해양수산부고시 제2026-145호',
    lawCenter: 'https://www.law.go.kr/',
    weather: 'https://www.weather.go.kr/w/index.do',
    ocean: 'https://www.khoa.go.kr/'
  },
  /* ── 커뮤니티 연동 자리 ─────────────────────────────────────────
     나중에 제보·조황 공유 서버를 붙일 때 endpoint만 채우면 돼요.
     비어 있으면(또는 enabled:false) 앱은 100% 로컬에서만 동작합니다. */
  COMMUNITY_HOOK: {
    enabled: false,
    endpoint: '',            // 예: 'https://example.com/api/community'
    apiKey: '',              // 필요할 때만 (공개하지 말 것)
    features: {
      catchShare: false,     // 조황 자랑 공유
      pointReport: false,    // 포인트 제보
      comment: false         // 댓글·대화
    },
    /* 지금은 로컬 저장만 하고, 연동되면 이 함수가 서버로 보내요. */
    submit: function(kind, payload){
      try {
        if (!CONFIG.COMMUNITY_HOOK.enabled || !CONFIG.COMMUNITY_HOOK.endpoint) {
          return { ok: false, offlineOnly: true, kind: kind, payload: payload };
        }
        var body = JSON.stringify({ kind: kind, payload: payload, at: Date.now() });
        fetch(CONFIG.COMMUNITY_HOOK.endpoint, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: body
        }).catch(function(){});
        return { ok: true, queued: true };
      } catch (e) { return { ok: false, error: String(e) }; }
    }
  }
};

/* 해역 예시 좌표 (Open-Meteo 무료 공개 API 조회용) · tideShift는 간이 조석 보정(시간) */
var REGIONS = [
  {
    "id": "sokcho",
    "name": "속초",
    "sea": "동해",
    "lat": 38.19,
    "lon": 128.6,
    "tideShift": 0.8,
    "note": "조차 작음"
  },
  {
    "id": "gangneung",
    "name": "강릉",
    "sea": "동해",
    "lat": 37.77,
    "lon": 128.95,
    "tideShift": 0.6,
    "note": "조차 작음"
  },
  {
    "id": "pohang",
    "name": "포항",
    "sea": "동해",
    "lat": 36.04,
    "lon": 129.38,
    "tideShift": 0.3,
    "note": "조차 작음"
  },
  {
    "id": "ulsan",
    "name": "울산",
    "sea": "동해",
    "lat": 35.5,
    "lon": 129.39,
    "tideShift": 0.2,
    "note": "조차 작음"
  },
  {
    "id": "tongyeong",
    "name": "통영",
    "sea": "남해",
    "lat": 34.84,
    "lon": 128.43,
    "tideShift": 0.4,
    "note": "사리·조금 차이 큼"
  },
  {
    "id": "yeosu",
    "name": "여수",
    "sea": "남해",
    "lat": 34.74,
    "lon": 127.73,
    "tideShift": 0.3,
    "note": "사리·조금 차이 큼"
  },
  {
    "id": "gunsan",
    "name": "군산",
    "sea": "서해",
    "lat": 35.97,
    "lon": 126.7,
    "tideShift": -0.2,
    "note": "조차 큼"
  },
  {
    "id": "mokpo",
    "name": "목포",
    "sea": "서해",
    "lat": 34.79,
    "lon": 126.39,
    "tideShift": 0,
    "note": "조차 큼"
  },
  {
    "id": "incheon",
    "name": "인천",
    "sea": "서해",
    "lat": 37.45,
    "lon": 126.6,
    "tideShift": 0.5,
    "note": "조차 큼"
  }
];

/* 최신 법안 브리핑 — status: warn(미확정) / ok(시행 중) / bad */
var LAW_UPDATES = [
  {
    "id": "mof20261230",
    "kind": "정부 발표 · 보도자료",
    "status": "warn",
    "statusText": "정부 개정 추진 발표 · 미확정",
    "title": "어촌·어항법 재개정 추진 (해양수산부)",
    "no": "해양수산부 보도자료 2026-12-30",
    "dateText": "2026-12-30 해양수산부 발표 · 법률안 발의 전",
    "headline": "모든 어항에서 낚시 허용, 어업 방해·안전사고 위험 구역만 예외 금지",
    "points": [
      "해양수산부가 2026-12-30 보도자료로 <b>모든 어항에서 낚시를 허용</b>하되, 어업 활동에 지장을 주거나 안전사고 위험이 큰 구역은 낚시를 금지하는 내용으로 「어촌·어항법」 개정을 추진하겠다고 밝혔습니다. 위험구역 출입통제 규정은 현행대로 시행됩니다.",
      "2027-04-22 시행 예정인 개정 법률은 어항구역에서 수산동식물 포획·채취를 금지해 법정 어항에서 원칙적으로 낚시가 금지될 예정이었습니다. 법이 적용되는 국가·지방어항 등 약 1천 곳과 적용되지 않는 소규모 항·포구 약 1천2백 곳을 국민이 구분하기 어려워 혼란을 줄이려는 것입니다.",
      "법률 개정이 2027-04-22 이전까지 완료되지 않을 경우를 대비해 <b>단속 유예기간 적용도 적극 검토</b>하기로 했습니다.",
      "해양수산부는 법률 개정을 조속히 추진하고 낚시금지구역 지정·운영 방안도 마련할 예정입니다. 아직 정부 개정 추진 방침을 밝힌 단계로 확정된 법률이 아닙니다."
    ],
    "facts": [
      [
        "발표",
        "2026-12-30 · 해양수산부 보도자료"
      ],
      [
        "진행",
        "정부 개정 추진 발표 · 법률안 발의 전 (미확정)"
      ],
      [
        "지금 유효한 시행일",
        "2027-04-22 (법률 제21571호)"
      ]
    ],
    "link": {
      "href": "https://www.mof.go.kr/doc/ko/selectDoc.do?bbsSeq=10&docSeq=70177&menuSeq=971",
      "label": "해양수산부 보도자료에서 보기"
    },
    "note": "정부가 개정을 추진하겠다고 발표한 단계라 확정되지 않았습니다. 국회 통과 전까지는 2027-04-22 시행 법률이 기준입니다."
  },
  {
    "id": "bill2224481",
    "kind": "법률안 · 국회 입법예고",
    "status": "warn",
    "statusText": "입법예고 중 · 미확정",
    "title": "어촌·어항법 일부개정법률안",
    "no": "의안번호 2224481",
    "dateText": "2026-12-28 발의 · 12-29 농해수위 회부 · 입법예고 2026-12-31 ~ 2027-01-09",
    "headline": "어항구역 낚시 금지에 ‘낚시’를 빼주는 예외 단서를 다는 개정안",
    "points": [
      "국회 <b>입법예고 2026-12-31 ~ 2027-01-09</b>가 진행 중입니다. 현재 농림축산식품해양수산위원회 회부 상태로 아직 상정·통과 전이며, 입법예고 기간에는 국회 입법예고 페이지에서 의견을 제출할 수 있습니다.",
      "<b>제45조 제9호에 단서 신설</b>: 「낚시 관리 및 육성법」 제2조 제1호에 따른 낚시 행위는 금지 대상에서 제외합니다. 다만 같은 법 제6조에 따라 지정·고시된 <b>낚시통제구역에서의 낚시는 제외</b>합니다.",
      "제안이유: 일반적인 레저·유어(낚시) 행위까지 일괄적으로 금지 대상에 포함될 수 있다는 해석상 혼선과 건전한 낚시 활동 위축, 어촌 지역 관광·경제 타격 우려.",
      "「낚시 관리 및 육성법」의 ‘낚시’는 낚싯대·낚싯줄·낚싯바늘 등 도구를 이용해 수산동물을 낚는 행위라, <b>손·호미로 캐는 해루질은 해당하지 않는다</b>는 해석이 나옵니다.",
      "현행 어촌·어항법(법률 제21571호)은 2026-03-31 국회 본회의 통과 · 04-21 공포 · <b>2027-04-22 시행</b>이며, 어항구역에서 정당한 사유 없이 수산동식물을 포획·채취하면 <b>과태료 200만 원 이하</b>(제62조 제2항 제4호)입니다."
    ],
    "facts": [
      [
        "발의",
        "2026-12-28 · 김승수 의원 등 10인"
      ],
      [
        "진행",
        "농해수위 회부 · 국회 입법예고 2026-12-31 ~ 2027-01-09 (통과·확정 아님)"
      ],
      [
        "지금 유효한 시행일",
        "2027-04-22 (법률 제21571호)"
      ]
    ],
    "link": {
      "href": "https://likms.assembly.go.kr/bill/billDetail.do?billId=PRC_BF9D37458A3B4D528F5BF27E1CDC4E",
      "label": "국회 의안정보시스템에서 보기"
    },
    "note": "통과·확정되지 않았습니다. 국회 입법예고는 심사 과정의 한 단계이며, 통과 시 시행일은 국회 심사 과정에서 정해집니다."
  },
  {
    "id": "decree20261486",
    "kind": "대통령령 · 입법예고",
    "status": "warn",
    "statusText": "입법예고 마감 · 미확정",
    "title": "수산자원관리법 시행령 일부개정령안",
    "no": "해양수산부 공고 제2026-1486호",
    "dateText": "입법예고 2026-11-19 ~ 12-29 (마감) · 공포 미정",
    "headline": "야간 채취 제한 · 1인 1일 5kg 제한, 외줄낚시(대낚시·손줄낚시)는 예외",
    "points": [
      "<b>시간</b>: 해진 후 30분부터 해뜨기 전 30분까지 비어업인 포획·채취 금지(시·도·시·군·구 조례로 달리 정할 수 있음).",
      "<b>수량</b>: 1인 1일 5kg 이하 · 소지 10kg 이하. 품종별 한도(어류 5마리, 문어류 3마리, 낙지·오징어류 10마리, 주꾸미 20마리 등)는 별표 11의2.",
      "<b>방법</b>: 전기·압축공기 등 동력 사용 금지, 집어등 사용 금지(야간 시야 확보용 휴대용 전등은 가능).",
      "<b>예외</b>: 제7조의2 제4항 — 외줄낚시(대낚시·손줄낚시)는 「낚시 관리 및 육성법」을 따르도록 예외. 릴낚시·루어낚시 포함 여부는 조문상 불명확하다는 지적이 있었습니다.",
      "<b>시행</b>: 부칙상 2027-04-01 시행 예정(상위법 수산자원관리법 개정 법률 제21516호). 입법예고 의견은 <b>25,453건</b>(2026-12-29 마감)이 접수됐고 공포 시행일은 아직 미정입니다."
    ],
    "facts": [
      [
        "입법예고",
        "2026-11-19 ~ 2026-12-29 (마감)"
      ],
      [
        "진행",
        "입법예고 마감 · 공포 미정 (확정 전)"
      ],
      [
        "시행 예정",
        "2027-04-01 (부칙 · 미확정)"
      ]
    ],
    "link": {
      "href": "https://opinion.lawmaking.go.kr/gcom/ogLmPp/89526",
      "label": "국민참여입법센터에서 보기"
    },
    "note": "입법예고안 기준이라 확정되지 않았습니다. 어촌·어항법과는 별개 규제입니다."
  },
  {
    "id": "bill2224462",
    "kind": "법률안 · 발의",
    "status": "warn",
    "statusText": "발의·회부 · 미확정",
    "title": "낚시 관리 및 육성법 일부개정법률안",
    "no": "의안번호 2224462",
    "dateText": "2026-12-28 발의 · 12-29 농림축산식품해양수산위원회 회부",
    "headline": "낚시터업·낚시어선업의 보험·공제 가입 정보 제공 의무",
    "points": [
      "낚시터업자·낚시어선업자가 보험·공제 가입 정보를 제공하도록 하는 내용(안 제48조의2 신설 등).",
      "위반 시 100만 원 이하 과태료를 두는 내용을 담고 있습니다.",
      "엄태영 의원 등 10인 발의 · 2026-12-29 소관위원회 회부 · 아직 확정 전입니다."
    ],
    "facts": [
      [
        "발의",
        "2026-12-28 · 엄태영 의원 등 10인"
      ],
      [
        "진행",
        "소관위 회부 · 상정 전 (통과·확정 아님)"
      ]
    ],
    "link": {
      "href": "https://likms.assembly.go.kr/bill/billDetail.do?billId=PRC_D87A048341044B9B9C145021EA9975",
      "label": "국회 의안정보시스템에서 보기"
    },
    "note": "참고용 법안 브리핑입니다. 확정되지 않았습니다."
  }
];

window.DAWN_CONFIG = CONFIG;
window.DAWN_REGIONS = REGIONS;
window.DAWN_LAW = LAW_UPDATES;
})();
