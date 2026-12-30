/* ═══════════════════════════════════════════════════════════════
   새벽출조 v3 · 전국 바다낚시 대표 포인트 54곳
   공개적으로 널리 알려진 해안 포인트의 대략 좌표(참고용)입니다.
   실제 입장 가능 여부·주차·금지구역은 현장 안내판과 지자체 고시를 확인하세요.
   ═══════════════════════════════════════════════════════════════ */
(function(){
'use strict';
var POINTS = [
  {
    "id": "sokcho-cheongcho",
    "name": "속초 청초호 방파제",
    "region": "강원 속초",
    "sea": "동해",
    "lat": 38.196,
    "lon": 128.597,
    "type": "방파제",
    "target": [
      "볼락",
      "우럭",
      "고등어",
      "가자미"
    ],
    "genre": [
      "찌낚시",
      "루어"
    ],
    "park": true,
    "parkNote": "주차장 인접",
    "night": true,
    "fac": [
      "화장실",
      "편의점",
      "낚시점"
    ],
    "tideShift": 0.6,
    "caution": true,
    "warn": "항내 어항구역 — 어항법 시행 후 낚시 규제 여부 안내판 확인"
  },
  {
    "id": "sokcho-yeonggeumjeong",
    "name": "속초 영금정 갯바위",
    "region": "강원 속초",
    "sea": "동해",
    "lat": 38.211,
    "lon": 128.601,
    "type": "갯바위",
    "target": [
      "감성돔",
      "벵에돔",
      "놀래미",
      "볼락"
    ],
    "genre": [
      "찌낚시"
    ],
    "park": true,
    "parkNote": "공영주차장 도보 5분",
    "night": false,
    "fac": [
      "화장실",
      "주차장"
    ],
    "tideShift": 0.6,
    "caution": true,
    "warn": "갯바위 출입통제구역·너울 주의 — 야간 출입 자제"
  },
  {
    "id": "gangneung-sacheonjin",
    "name": "강릉 사천진항 방파제",
    "region": "강원 강릉",
    "sea": "동해",
    "lat": 37.839,
    "lon": 128.889,
    "type": "방파제",
    "target": [
      "볼락",
      "우럭",
      "고등어",
      "전갱이"
    ],
    "genre": [
      "찌낚시",
      "루어",
      "에깅"
    ],
    "park": true,
    "parkNote": "항내 주차 가능",
    "night": true,
    "fac": [
      "화장실",
      "편의점"
    ],
    "tideShift": 0.5,
    "caution": false,
    "warn": "어항구역·낚시통제구역·출입통제구역은 현장 안내판과 지자체 고시를 확인하세요. (어촌·어항법 2027-04-22 시행 예정)"
  },
  {
    "id": "gangneung-aninjin",
    "name": "강릉 안인진항 방파제",
    "region": "강원 강릉",
    "sea": "동해",
    "lat": 37.733,
    "lon": 128.992,
    "type": "방파제",
    "target": [
      "볼락",
      "우럭",
      "광어"
    ],
    "genre": [
      "루어",
      "찌낚시"
    ],
    "park": true,
    "parkNote": "항내 주차 가능",
    "night": true,
    "fac": [
      "화장실",
      "편의점"
    ],
    "tideShift": 0.5,
    "caution": false,
    "warn": "어항구역·낚시통제구역·출입통제구역은 현장 안내판과 지자체 고시를 확인하세요. (어촌·어항법 2027-04-22 시행 예정)"
  },
  {
    "id": "gangneung-jeongdongjin",
    "name": "강릉 정동진 방파제",
    "region": "강원 강릉",
    "sea": "동해",
    "lat": 37.691,
    "lon": 129.034,
    "type": "방파제",
    "target": [
      "고등어",
      "전갱이",
      "볼락"
    ],
    "genre": [
      "찌낚시",
      "루어"
    ],
    "park": true,
    "parkNote": "공영주차장",
    "night": true,
    "fac": [
      "화장실",
      "편의점",
      "카페"
    ],
    "tideShift": 0.5,
    "caution": false,
    "warn": "어항구역·낚시통제구역·출입통제구역은 현장 안내판과 지자체 고시를 확인하세요. (어촌·어항법 2027-04-22 시행 예정)"
  },
  {
    "id": "donghae-mukho",
    "name": "동해 묵호항 방파제",
    "region": "강원 동해",
    "sea": "동해",
    "lat": 37.555,
    "lon": 129.117,
    "type": "방파제",
    "target": [
      "볼락",
      "우럭",
      "고등어",
      "오징어"
    ],
    "genre": [
      "찌낚시",
      "루어",
      "에깅"
    ],
    "park": true,
    "parkNote": "항내 주차 가능",
    "night": true,
    "fac": [
      "화장실",
      "편의점",
      "낚시점"
    ],
    "tideShift": 0.5,
    "caution": false,
    "warn": "어항구역·낚시통제구역·출입통제구역은 현장 안내판과 지자체 고시를 확인하세요. (어촌·어항법 2027-04-22 시행 예정)"
  },
  {
    "id": "samcheok-imwon",
    "name": "삼척 임원항 방파제",
    "region": "강원 삼척",
    "sea": "동해",
    "lat": 37.234,
    "lon": 129.357,
    "type": "방파제",
    "target": [
      "볼락",
      "우럭",
      "전갱이"
    ],
    "genre": [
      "찌낚시",
      "루어"
    ],
    "park": true,
    "parkNote": "항내 주차 가능",
    "night": true,
    "fac": [
      "화장실",
      "편의점"
    ],
    "tideShift": 0.4,
    "caution": false,
    "warn": "어항구역·낚시통제구역·출입통제구역은 현장 안내판과 지자체 고시를 확인하세요. (어촌·어항법 2027-04-22 시행 예정)"
  },
  {
    "id": "samcheok-jangho",
    "name": "삼척 장호항 방파제",
    "region": "강원 삼척",
    "sea": "동해",
    "lat": 37.289,
    "lon": 129.321,
    "type": "방파제",
    "target": [
      "볼락",
      "우럭",
      "전갱이"
    ],
    "genre": [
      "찌낚시",
      "루어"
    ],
    "park": true,
    "parkNote": "유료주차장",
    "night": true,
    "fac": [
      "화장실",
      "식당"
    ],
    "tideShift": 0.4,
    "caution": false,
    "warn": "어항구역·낚시통제구역·출입통제구역은 현장 안내판과 지자체 고시를 확인하세요. (어촌·어항법 2027-04-22 시행 예정)"
  },
  {
    "id": "uljin-hupo",
    "name": "울진 후포항 방파제",
    "region": "경북 울진",
    "sea": "동해",
    "lat": 36.68,
    "lon": 129.453,
    "type": "방파제",
    "target": [
      "고등어",
      "볼락",
      "우럭",
      "오징어"
    ],
    "genre": [
      "찌낚시",
      "루어",
      "에깅"
    ],
    "park": true,
    "parkNote": "항내 주차 가능",
    "night": true,
    "fac": [
      "화장실",
      "편의점"
    ],
    "tideShift": 0.3,
    "caution": false,
    "warn": "어항구역·낚시통제구역·출입통제구역은 현장 안내판과 지자체 고시를 확인하세요. (어촌·어항법 2027-04-22 시행 예정)"
  },
  {
    "id": "yeongdeok-ganggu",
    "name": "영덕 강구항 방파제",
    "region": "경북 영덕",
    "sea": "동해",
    "lat": 36.374,
    "lon": 129.404,
    "type": "방파제",
    "target": [
      "볼락",
      "우럭",
      "고등어"
    ],
    "genre": [
      "찌낚시",
      "루어"
    ],
    "park": true,
    "parkNote": "항내 주차 가능",
    "night": true,
    "fac": [
      "화장실",
      "편의점"
    ],
    "tideShift": 0.3,
    "caution": false,
    "warn": "어항구역·낚시통제구역·출입통제구역은 현장 안내판과 지자체 고시를 확인하세요. (어촌·어항법 2027-04-22 시행 예정)"
  },
  {
    "id": "yeongdeok-chuksan",
    "name": "영덕 축산항 방파제",
    "region": "경북 영덕",
    "sea": "동해",
    "lat": 36.523,
    "lon": 129.446,
    "type": "방파제",
    "target": [
      "고등어",
      "전갱이",
      "볼락"
    ],
    "genre": [
      "찌낚시",
      "루어"
    ],
    "park": true,
    "parkNote": "항내 주차 가능",
    "night": true,
    "fac": [
      "화장실",
      "식당"
    ],
    "tideShift": 0.3,
    "caution": false,
    "warn": "어항구역·낚시통제구역·출입통제구역은 현장 안내판과 지자체 고시를 확인하세요. (어촌·어항법 2027-04-22 시행 예정)"
  },
  {
    "id": "pohang-guryongpo",
    "name": "포항 구룡포항 방파제",
    "region": "경북 포항",
    "sea": "동해",
    "lat": 35.993,
    "lon": 129.563,
    "type": "방파제",
    "target": [
      "볼락",
      "우럭",
      "고등어",
      "광어"
    ],
    "genre": [
      "찌낚시",
      "루어"
    ],
    "park": true,
    "parkNote": "항내 주차 가능",
    "night": true,
    "fac": [
      "화장실",
      "편의점",
      "낚시점"
    ],
    "tideShift": 0.3,
    "caution": false,
    "warn": "어항구역·낚시통제구역·출입통제구역은 현장 안내판과 지자체 고시를 확인하세요. (어촌·어항법 2027-04-22 시행 예정)"
  },
  {
    "id": "pohang-homigot",
    "name": "포항 호미곶 방파제",
    "region": "경북 포항",
    "sea": "동해",
    "lat": 36.078,
    "lon": 129.568,
    "type": "방파제",
    "target": [
      "볼락",
      "우럭",
      "광어"
    ],
    "genre": [
      "루어",
      "찌낚시"
    ],
    "park": true,
    "parkNote": "공영주차장",
    "night": true,
    "fac": [
      "화장실",
      "식당"
    ],
    "tideShift": 0.2,
    "caution": false,
    "warn": "어항구역·낚시통제구역·출입통제구역은 현장 안내판과 지자체 고시를 확인하세요. (어촌·어항법 2027-04-22 시행 예정)"
  },
  {
    "id": "pohang-yeongil",
    "name": "포항 영일대 방파제",
    "region": "경북 포항",
    "sea": "동해",
    "lat": 35.997,
    "lon": 129.394,
    "type": "방파제",
    "target": [
      "광어",
      "우럭",
      "농어"
    ],
    "genre": [
      "루어",
      "원투"
    ],
    "park": true,
    "parkNote": "주차장 인접",
    "night": true,
    "fac": [
      "화장실",
      "편의점",
      "카페"
    ],
    "tideShift": 0.2,
    "caution": false,
    "warn": "어항구역·낚시통제구역·출입통제구역은 현장 안내판과 지자체 고시를 확인하세요. (어촌·어항법 2027-04-22 시행 예정)"
  },
  {
    "id": "ulsan-seuldo",
    "name": "울산 슬도 방파제",
    "region": "울산 동구",
    "sea": "동해",
    "lat": 35.487,
    "lon": 129.383,
    "type": "방파제",
    "target": [
      "볼락",
      "우럭",
      "고등어",
      "돌돔"
    ],
    "genre": [
      "찌낚시",
      "루어"
    ],
    "park": true,
    "parkNote": "주차장 인접",
    "night": true,
    "fac": [
      "화장실",
      "편의점"
    ],
    "tideShift": 0.2,
    "caution": false,
    "warn": "어항구역·낚시통제구역·출입통제구역은 현장 안내판과 지자체 고시를 확인하세요. (어촌·어항법 2027-04-22 시행 예정)"
  },
  {
    "id": "namhae-mijo",
    "name": "남해 미조항 방파제",
    "region": "경남 남해",
    "sea": "남해",
    "lat": 34.717,
    "lon": 127.921,
    "type": "방파제",
    "target": [
      "감성돔",
      "벵에돔",
      "고등어",
      "전갱이"
    ],
    "genre": [
      "찌낚시",
      "루어"
    ],
    "park": true,
    "parkNote": "항내 주차 가능",
    "night": true,
    "fac": [
      "화장실",
      "편의점"
    ],
    "tideShift": 0.4,
    "caution": false,
    "warn": "어항구역·낚시통제구역·출입통제구역은 현장 안내판과 지자체 고시를 확인하세요. (어촌·어항법 2027-04-22 시행 예정)"
  },
  {
    "id": "namhae-sangju",
    "name": "남해 상주 은모래비치",
    "region": "경남 남해",
    "sea": "남해",
    "lat": 34.723,
    "lon": 127.991,
    "type": "해변",
    "target": [
      "감성돔",
      "농어",
      "보리멸"
    ],
    "genre": [
      "원투",
      "찌낚시"
    ],
    "park": true,
    "parkNote": "공영주차장",
    "night": true,
    "fac": [
      "화장실",
      "편의점"
    ],
    "tideShift": 0.4,
    "caution": false,
    "warn": "어항구역·낚시통제구역·출입통제구역은 현장 안내판과 지자체 고시를 확인하세요. (어촌·어항법 2027-04-22 시행 예정)"
  },
  {
    "id": "tongyeong-donam",
    "name": "통영 도남항 방파제",
    "region": "경남 통영",
    "sea": "남해",
    "lat": 34.846,
    "lon": 128.397,
    "type": "방파제",
    "target": [
      "감성돔",
      "벵에돔",
      "우럭",
      "전갱이"
    ],
    "genre": [
      "찌낚시",
      "루어"
    ],
    "park": true,
    "parkNote": "항내 주차 가능",
    "night": true,
    "fac": [
      "화장실",
      "편의점",
      "낚시점"
    ],
    "tideShift": 0.4,
    "caution": false,
    "warn": "어항구역·낚시통제구역·출입통제구역은 현장 안내판과 지자체 고시를 확인하세요. (어촌·어항법 2027-04-22 시행 예정)"
  },
  {
    "id": "tongyeong-leesunshin",
    "name": "통영 이순신공원 갯바위",
    "region": "경남 통영",
    "sea": "남해",
    "lat": 34.836,
    "lon": 128.437,
    "type": "갯바위",
    "target": [
      "감성돔",
      "벵에돔",
      "돌돔",
      "보리멸"
    ],
    "genre": [
      "찌낚시"
    ],
    "park": false,
    "parkNote": "주차 협소(도보)",
    "night": false,
    "fac": [
      "화장실"
    ],
    "tideShift": 0.4,
    "caution": true,
    "warn": "갯바위 출입통제·너울 주의"
  },
  {
    "id": "geoje-gujora",
    "name": "거제 구조라 방파제",
    "region": "경남 거제",
    "sea": "남해",
    "lat": 34.79,
    "lon": 128.665,
    "type": "방파제",
    "target": [
      "감성돔",
      "벵에돔",
      "우럭"
    ],
    "genre": [
      "찌낚시",
      "루어"
    ],
    "park": true,
    "parkNote": "주차장 인접",
    "night": true,
    "fac": [
      "화장실",
      "편의점"
    ],
    "tideShift": 0.4,
    "caution": false,
    "warn": "어항구역·낚시통제구역·출입통제구역은 현장 안내판과 지자체 고시를 확인하세요. (어촌·어항법 2027-04-22 시행 예정)"
  },
  {
    "id": "geoje-jangseungpo",
    "name": "거제 장승포항 방파제",
    "region": "경남 거제",
    "sea": "남해",
    "lat": 34.872,
    "lon": 128.712,
    "type": "방파제",
    "target": [
      "고등어",
      "전갱이",
      "삼치",
      "감성돔"
    ],
    "genre": [
      "찌낚시",
      "루어",
      "에깅"
    ],
    "park": true,
    "parkNote": "항내 주차 가능",
    "night": true,
    "fac": [
      "화장실",
      "편의점",
      "낚시점"
    ],
    "tideShift": 0.4,
    "caution": false,
    "warn": "어항구역·낚시통제구역·출입통제구역은 현장 안내판과 지자체 고시를 확인하세요. (어촌·어항법 2027-04-22 시행 예정)"
  },
  {
    "id": "geoje-hakdong",
    "name": "거제 학동 갯바위",
    "region": "경남 거제",
    "sea": "남해",
    "lat": 34.755,
    "lon": 128.655,
    "type": "갯바위",
    "target": [
      "감성돔",
      "벵에돔",
      "돌돔",
      "놀래미"
    ],
    "genre": [
      "찌낚시"
    ],
    "park": true,
    "parkNote": "공영주차장",
    "night": false,
    "fac": [
      "화장실",
      "식당"
    ],
    "tideShift": 0.4,
    "caution": true,
    "warn": "갯바위 출입통제구역·너울 주의 — 야간 출입 자제"
  },
  {
    "id": "sacheon-samcheonpo",
    "name": "사천 삼천포항 방파제",
    "region": "경남 사천",
    "sea": "남해",
    "lat": 34.945,
    "lon": 128.072,
    "type": "방파제",
    "target": [
      "감성돔",
      "우럭",
      "고등어"
    ],
    "genre": [
      "찌낚시",
      "루어"
    ],
    "park": true,
    "parkNote": "항내 주차 가능",
    "night": true,
    "fac": [
      "화장실",
      "편의점"
    ],
    "tideShift": 0.4,
    "caution": false,
    "warn": "어항구역·낚시통제구역·출입통제구역은 현장 안내판과 지자체 고시를 확인하세요. (어촌·어항법 2027-04-22 시행 예정)"
  },
  {
    "id": "busan-songdo",
    "name": "부산 송도 방파제",
    "region": "부산 서구",
    "sea": "남해",
    "lat": 35.066,
    "lon": 129.017,
    "type": "방파제",
    "target": [
      "우럭",
      "감성돔",
      "농어",
      "광어"
    ],
    "genre": [
      "찌낚시",
      "루어"
    ],
    "park": false,
    "parkNote": "주차 협소(인근 유료)",
    "night": true,
    "fac": [
      "화장실",
      "편의점"
    ],
    "tideShift": 0.4,
    "caution": true,
    "warn": "어항구역·해변 구역 — 안내판 확인"
  },
  {
    "id": "busan-dadaepo",
    "name": "부산 다대포 방파제",
    "region": "부산 사하",
    "sea": "남해",
    "lat": 35.04,
    "lon": 128.965,
    "type": "방파제",
    "target": [
      "광어",
      "우럭",
      "농어",
      "보리멸"
    ],
    "genre": [
      "원투",
      "루어",
      "찌낚시"
    ],
    "park": true,
    "parkNote": "공영주차장",
    "night": true,
    "fac": [
      "화장실",
      "편의점"
    ],
    "tideShift": 0.4,
    "caution": false,
    "warn": "어항구역·낚시통제구역·출입통제구역은 현장 안내판과 지자체 고시를 확인하세요. (어촌·어항법 2027-04-22 시행 예정)"
  },
  {
    "id": "busan-taejongdae",
    "name": "부산 태종대 갯바위",
    "region": "부산 영도",
    "sea": "남해",
    "lat": 35.052,
    "lon": 129.087,
    "type": "갯바위",
    "target": [
      "감성돔",
      "벵에돔",
      "돌돔",
      "놀래미"
    ],
    "genre": [
      "찌낚시"
    ],
    "park": true,
    "parkNote": "공영주차장",
    "night": false,
    "fac": [
      "화장실",
      "매점"
    ],
    "tideShift": 0.4,
    "caution": true,
    "warn": "공원 출입시간·갯바위 출입통제구역 주의 — 야간 출입 자제"
  },
  {
    "id": "busan-igidae",
    "name": "부산 이기대 갯바위",
    "region": "부산 남구",
    "sea": "남해",
    "lat": 35.119,
    "lon": 129.118,
    "type": "갯바위",
    "target": [
      "감성돔",
      "벵에돔",
      "우럭"
    ],
    "genre": [
      "찌낚시",
      "루어"
    ],
    "park": true,
    "parkNote": "공영주차장",
    "night": false,
    "fac": [
      "화장실"
    ],
    "tideShift": 0.4,
    "caution": true,
    "warn": "갯바위 출입통제구역·너울 주의 — 야간 출입 자제"
  },
  {
    "id": "busan-cheongsapo",
    "name": "부산 청사포 방파제",
    "region": "부산 해운대",
    "sea": "남해",
    "lat": 35.154,
    "lon": 129.187,
    "type": "방파제",
    "target": [
      "우럭",
      "광어",
      "고등어",
      "전갱이"
    ],
    "genre": [
      "찌낚시",
      "루어",
      "에깅"
    ],
    "park": true,
    "parkNote": "주차장 인접",
    "night": true,
    "fac": [
      "화장실",
      "편의점"
    ],
    "tideShift": 0.4,
    "caution": false,
    "warn": "어항구역·낚시통제구역·출입통제구역은 현장 안내판과 지자체 고시를 확인하세요. (어촌·어항법 2027-04-22 시행 예정)"
  },
  {
    "id": "busan-daebyeon",
    "name": "부산 대변항 방파제",
    "region": "부산 기장",
    "sea": "남해",
    "lat": 35.229,
    "lon": 129.226,
    "type": "방파제",
    "target": [
      "우럭",
      "광어",
      "전갱이",
      "고등어"
    ],
    "genre": [
      "찌낚시",
      "루어"
    ],
    "park": true,
    "parkNote": "항내 주차 가능",
    "night": true,
    "fac": [
      "화장실",
      "편의점"
    ],
    "tideShift": 0.4,
    "caution": false,
    "warn": "어항구역·낚시통제구역·출입통제구역은 현장 안내판과 지자체 고시를 확인하세요. (어촌·어항법 2027-04-22 시행 예정)"
  },
  {
    "id": "yeosu-gukdong",
    "name": "여수 국동항 방파제",
    "region": "전남 여수",
    "sea": "남해",
    "lat": 34.73,
    "lon": 127.73,
    "type": "방파제",
    "target": [
      "감성돔",
      "벵에돔",
      "고등어",
      "전갱이"
    ],
    "genre": [
      "찌낚시",
      "루어"
    ],
    "park": true,
    "parkNote": "항내 주차 가능",
    "night": true,
    "fac": [
      "화장실",
      "편의점"
    ],
    "tideShift": 0.3,
    "caution": false,
    "warn": "어항구역·낚시통제구역·출입통제구역은 현장 안내판과 지자체 고시를 확인하세요. (어촌·어항법 2027-04-22 시행 예정)"
  },
  {
    "id": "yeosu-odongdo",
    "name": "여수 오동도 방파제",
    "region": "전남 여수",
    "sea": "남해",
    "lat": 34.744,
    "lon": 127.766,
    "type": "방파제",
    "target": [
      "감성돔",
      "벵에돔",
      "보리멸"
    ],
    "genre": [
      "찌낚시"
    ],
    "park": true,
    "parkNote": "공영주차장",
    "night": false,
    "fac": [
      "화장실",
      "카페"
    ],
    "tideShift": 0.3,
    "caution": true,
    "warn": "관광지 출입시간·어항구역 안내판 확인"
  },
  {
    "id": "wando-hang",
    "name": "완도항 방파제",
    "region": "전남 완도",
    "sea": "남해",
    "lat": 34.313,
    "lon": 126.755,
    "type": "방파제",
    "target": [
      "감성돔",
      "우럭",
      "고등어",
      "전갱이"
    ],
    "genre": [
      "찌낚시",
      "루어"
    ],
    "park": true,
    "parkNote": "항내 주차 가능",
    "night": true,
    "fac": [
      "화장실",
      "편의점"
    ],
    "tideShift": 0.2,
    "caution": false,
    "warn": "어항구역·낚시통제구역·출입통제구역은 현장 안내판과 지자체 고시를 확인하세요. (어촌·어항법 2027-04-22 시행 예정)"
  },
  {
    "id": "haenam-ttangkkeut",
    "name": "해남 땅끝항 방파제",
    "region": "전남 해남",
    "sea": "남해",
    "lat": 34.285,
    "lon": 126.456,
    "type": "방파제",
    "target": [
      "감성돔",
      "벵에돔",
      "돌돔"
    ],
    "genre": [
      "찌낚시"
    ],
    "park": true,
    "parkNote": "공영주차장",
    "night": true,
    "fac": [
      "화장실",
      "식당"
    ],
    "tideShift": 0.1,
    "caution": false,
    "warn": "어항구역·낚시통제구역·출입통제구역은 현장 안내판과 지자체 고시를 확인하세요. (어촌·어항법 2027-04-22 시행 예정)"
  },
  {
    "id": "buan-gyeokpo",
    "name": "부안 격포항 방파제",
    "region": "전북 부안",
    "sea": "서해",
    "lat": 35.622,
    "lon": 126.475,
    "type": "방파제",
    "target": [
      "우럭",
      "광어",
      "농어",
      "가자미"
    ],
    "genre": [
      "찌낚시",
      "루어",
      "원투"
    ],
    "park": true,
    "parkNote": "항내 주차 가능",
    "night": true,
    "fac": [
      "화장실",
      "편의점"
    ],
    "tideShift": 0.1,
    "caution": false,
    "warn": "어항구역·낚시통제구역·출입통제구역은 현장 안내판과 지자체 고시를 확인하세요. (어촌·어항법 2027-04-22 시행 예정)"
  },
  {
    "id": "buan-chaeseokgang",
    "name": "부안 변산 채석강 갯바위",
    "region": "전북 부안",
    "sea": "서해",
    "lat": 35.634,
    "lon": 126.47,
    "type": "갯바위",
    "target": [
      "우럭",
      "놀래미",
      "감성돔"
    ],
    "genre": [
      "찌낚시",
      "루어"
    ],
    "park": true,
    "parkNote": "공영주차장",
    "night": false,
    "fac": [
      "화장실"
    ],
    "tideShift": 0.1,
    "caution": true,
    "warn": "국립공원 출입시간·갯바위 출입통제구역 주의 — 야간 출입 자제"
  },
  {
    "id": "gochang-gusipo",
    "name": "고창 구시포 해변",
    "region": "전북 고창",
    "sea": "서해",
    "lat": 35.47,
    "lon": 126.448,
    "type": "해변",
    "target": [
      "광어",
      "농어",
      "가자미",
      "보리멸"
    ],
    "genre": [
      "원투",
      "루어"
    ],
    "park": true,
    "parkNote": "공영주차장",
    "night": true,
    "fac": [
      "화장실",
      "편의점"
    ],
    "tideShift": 0.1,
    "caution": false,
    "warn": "어항구역·낚시통제구역·출입통제구역은 현장 안내판과 지자체 고시를 확인하세요. (어촌·어항법 2027-04-22 시행 예정)"
  },
  {
    "id": "gunsan-bieung",
    "name": "군산 비응항 방파제",
    "region": "전북 군산",
    "sea": "서해",
    "lat": 35.963,
    "lon": 126.632,
    "type": "방파제",
    "target": [
      "우럭",
      "광어",
      "농어",
      "주꾸미"
    ],
    "genre": [
      "찌낚시",
      "루어",
      "에깅"
    ],
    "park": true,
    "parkNote": "항내 주차 가능",
    "night": true,
    "fac": [
      "화장실",
      "편의점"
    ],
    "tideShift": -0.1,
    "caution": false,
    "warn": "어항구역·낚시통제구역·출입통제구역은 현장 안내판과 지자체 고시를 확인하세요. (어촌·어항법 2027-04-22 시행 예정)"
  },
  {
    "id": "gunsan-osikdo",
    "name": "군산 오식도 방파제",
    "region": "전북 군산",
    "sea": "서해",
    "lat": 35.95,
    "lon": 126.594,
    "type": "방파제",
    "target": [
      "우럭",
      "광어",
      "농어"
    ],
    "genre": [
      "루어",
      "찌낚시"
    ],
    "park": true,
    "parkNote": "주차장 인접",
    "night": true,
    "fac": [
      "화장실",
      "편의점"
    ],
    "tideShift": -0.1,
    "caution": false,
    "warn": "어항구역·낚시통제구역·출입통제구역은 현장 안내판과 지자체 고시를 확인하세요. (어촌·어항법 2027-04-22 시행 예정)"
  },
  {
    "id": "seocheon-hongwon",
    "name": "서천 홍원항 방파제",
    "region": "충남 서천",
    "sea": "서해",
    "lat": 36.054,
    "lon": 126.51,
    "type": "방파제",
    "target": [
      "우럭",
      "농어",
      "주꾸미",
      "광어"
    ],
    "genre": [
      "찌낚시",
      "에깅",
      "루어"
    ],
    "park": true,
    "parkNote": "항내 주차 가능",
    "night": true,
    "fac": [
      "화장실",
      "편의점"
    ],
    "tideShift": 0.0,
    "caution": false,
    "warn": "어항구역·낚시통제구역·출입통제구역은 현장 안내판과 지자체 고시를 확인하세요. (어촌·어항법 2027-04-22 시행 예정)"
  },
  {
    "id": "boryeong-daecheon",
    "name": "보령 대천항 방파제",
    "region": "충남 보령",
    "sea": "서해",
    "lat": 36.31,
    "lon": 126.51,
    "type": "방파제",
    "target": [
      "우럭",
      "광어",
      "농어",
      "가자미"
    ],
    "genre": [
      "찌낚시",
      "원투",
      "루어"
    ],
    "park": true,
    "parkNote": "항내 주차 가능",
    "night": true,
    "fac": [
      "화장실",
      "편의점"
    ],
    "tideShift": 0.1,
    "caution": false,
    "warn": "어항구역·낚시통제구역·출입통제구역은 현장 안내판과 지자체 고시를 확인하세요. (어촌·어항법 2027-04-22 시행 예정)"
  },
  {
    "id": "taean-anheung",
    "name": "태안 안흥항 방파제",
    "region": "충남 태안",
    "sea": "서해",
    "lat": 36.653,
    "lon": 126.15,
    "type": "방파제",
    "target": [
      "우럭",
      "광어",
      "농어",
      "가자미"
    ],
    "genre": [
      "찌낚시",
      "원투",
      "루어"
    ],
    "park": true,
    "parkNote": "항내 주차 가능",
    "night": true,
    "fac": [
      "화장실",
      "편의점"
    ],
    "tideShift": 0.2,
    "caution": false,
    "warn": "어항구역·낚시통제구역·출입통제구역은 현장 안내판과 지자체 고시를 확인하세요. (어촌·어항법 2027-04-22 시행 예정)"
  },
  {
    "id": "taean-mallipo",
    "name": "태안 만리포 해변",
    "region": "충남 태안",
    "sea": "서해",
    "lat": 36.79,
    "lon": 126.145,
    "type": "해변",
    "target": [
      "광어",
      "농어",
      "보리멸",
      "가자미"
    ],
    "genre": [
      "원투",
      "루어"
    ],
    "park": true,
    "parkNote": "공영주차장",
    "night": true,
    "fac": [
      "화장실",
      "편의점"
    ],
    "tideShift": 0.2,
    "caution": false,
    "warn": "어항구역·낚시통제구역·출입통제구역은 현장 안내판과 지자체 고시를 확인하세요. (어촌·어항법 2027-04-22 시행 예정)"
  },
  {
    "id": "seosan-samgilpo",
    "name": "서산 삼길포항 방파제",
    "region": "충남 서산",
    "sea": "서해",
    "lat": 36.885,
    "lon": 126.315,
    "type": "방파제",
    "target": [
      "우럭",
      "광어",
      "농어"
    ],
    "genre": [
      "찌낚시",
      "루어"
    ],
    "park": true,
    "parkNote": "항내 주차 가능",
    "night": true,
    "fac": [
      "화장실",
      "식당"
    ],
    "tideShift": 0.2,
    "caution": false,
    "warn": "어항구역·낚시통제구역·출입통제구역은 현장 안내판과 지자체 고시를 확인하세요. (어촌·어항법 2027-04-22 시행 예정)"
  },
  {
    "id": "incheon-yeongheung",
    "name": "인천 영흥도 십리포 해변",
    "region": "인천 옹진",
    "sea": "서해",
    "lat": 37.255,
    "lon": 126.45,
    "type": "해변",
    "target": [
      "광어",
      "우럭",
      "농어"
    ],
    "genre": [
      "원투",
      "루어"
    ],
    "park": true,
    "parkNote": "공영주차장",
    "night": true,
    "fac": [
      "화장실",
      "편의점"
    ],
    "tideShift": 0.4,
    "caution": false,
    "warn": "어항구역·낚시통제구역·출입통제구역은 현장 안내판과 지자체 고시를 확인하세요. (어촌·어항법 2027-04-22 시행 예정)"
  },
  {
    "id": "hwaseong-jebudo",
    "name": "화성 제부도 방파제",
    "region": "경기 화성",
    "sea": "서해",
    "lat": 37.21,
    "lon": 126.625,
    "type": "방파제",
    "target": [
      "우럭",
      "광어",
      "농어",
      "가자미"
    ],
    "genre": [
      "찌낚시",
      "원투",
      "루어"
    ],
    "park": true,
    "parkNote": "공영주차장",
    "night": true,
    "fac": [
      "화장실",
      "편의점"
    ],
    "tideShift": 0.4,
    "caution": true,
    "warn": "갯벌 조위 시간대 확인 · 어항구역 안내판 확인"
  },
  {
    "id": "incheon-wolmido",
    "name": "인천 월미도 방파제",
    "region": "인천 중구",
    "sea": "서해",
    "lat": 37.472,
    "lon": 126.597,
    "type": "방파제",
    "target": [
      "우럭",
      "광어",
      "농어"
    ],
    "genre": [
      "찌낚시",
      "루어"
    ],
    "park": true,
    "parkNote": "주차장 인접",
    "night": true,
    "fac": [
      "화장실",
      "편의점"
    ],
    "tideShift": 0.4,
    "caution": true,
    "warn": "어항구역·해양공원 구역 안내판 확인"
  },
  {
    "id": "ganghwa-dongmak",
    "name": "강화 동막해변",
    "region": "인천 강화",
    "sea": "서해",
    "lat": 37.668,
    "lon": 126.49,
    "type": "해변",
    "target": [
      "광어",
      "농어",
      "가자미"
    ],
    "genre": [
      "원투"
    ],
    "park": true,
    "parkNote": "공영주차장",
    "night": true,
    "fac": [
      "화장실",
      "편의점"
    ],
    "tideShift": 0.4,
    "caution": false,
    "warn": "어항구역·낚시통제구역·출입통제구역은 현장 안내판과 지자체 고시를 확인하세요. (어촌·어항법 2027-04-22 시행 예정)"
  },
  {
    "id": "incheon-eulwang",
    "name": "인천 을왕리 해변",
    "region": "인천 중구",
    "sea": "서해",
    "lat": 37.445,
    "lon": 126.36,
    "type": "해변",
    "target": [
      "광어",
      "농어",
      "보리멸"
    ],
    "genre": [
      "원투",
      "루어"
    ],
    "park": true,
    "parkNote": "공영주차장",
    "night": true,
    "fac": [
      "화장실",
      "편의점"
    ],
    "tideShift": 0.4,
    "caution": false,
    "warn": "어항구역·낚시통제구역·출입통제구역은 현장 안내판과 지자체 고시를 확인하세요. (어촌·어항법 2027-04-22 시행 예정)"
  },
  {
    "id": "jeju-yongdam",
    "name": "제주 용담해안도로 방파제",
    "region": "제주 제주시",
    "sea": "제주",
    "lat": 33.517,
    "lon": 126.517,
    "type": "방파제",
    "target": [
      "볼락",
      "우럭",
      "전갱이",
      "고등어"
    ],
    "genre": [
      "찌낚시",
      "루어"
    ],
    "park": true,
    "parkNote": "주차장 인접",
    "night": true,
    "fac": [
      "화장실",
      "편의점"
    ],
    "tideShift": 0.2,
    "caution": false,
    "warn": "어항구역·낚시통제구역·출입통제구역은 현장 안내판과 지자체 고시를 확인하세요. (어촌·어항법 2027-04-22 시행 예정)"
  },
  {
    "id": "jeju-gimnyeong",
    "name": "제주 김녕항 방파제",
    "region": "제주 제주시",
    "sea": "제주",
    "lat": 33.557,
    "lon": 126.758,
    "type": "방파제",
    "target": [
      "우럭",
      "볼락",
      "돌돔"
    ],
    "genre": [
      "찌낚시",
      "루어"
    ],
    "park": true,
    "parkNote": "항내 주차 가능",
    "night": true,
    "fac": [
      "화장실",
      "식당"
    ],
    "tideShift": 0.2,
    "caution": false,
    "warn": "어항구역·낚시통제구역·출입통제구역은 현장 안내판과 지자체 고시를 확인하세요. (어촌·어항법 2027-04-22 시행 예정)"
  },
  {
    "id": "jeju-seongsanpo",
    "name": "제주 성산포항 방파제",
    "region": "제주 서귀포시",
    "sea": "제주",
    "lat": 33.475,
    "lon": 126.927,
    "type": "방파제",
    "target": [
      "고등어",
      "전갱이",
      "우럭",
      "삼치"
    ],
    "genre": [
      "찌낚시",
      "루어"
    ],
    "park": true,
    "parkNote": "항내 주차 가능",
    "night": true,
    "fac": [
      "화장실",
      "편의점"
    ],
    "tideShift": 0.2,
    "caution": false,
    "warn": "어항구역·낚시통제구역·출입통제구역은 현장 안내판과 지자체 고시를 확인하세요. (어촌·어항법 2027-04-22 시행 예정)"
  },
  {
    "id": "jeju-sagye",
    "name": "서귀포 사계포구",
    "region": "제주 서귀포시",
    "sea": "제주",
    "lat": 33.232,
    "lon": 126.315,
    "type": "포구",
    "target": [
      "돌돔",
      "감성돔",
      "보리멸",
      "우럭"
    ],
    "genre": [
      "찌낚시",
      "원투"
    ],
    "park": true,
    "parkNote": "주차장 인접",
    "night": true,
    "fac": [
      "화장실",
      "편의점"
    ],
    "tideShift": 0.1,
    "caution": true,
    "warn": "포구 어항구역 — 안내판 확인"
  },
  {
    "id": "jeju-moseulpo",
    "name": "서귀포 모슬포항 방파제",
    "region": "제주 서귀포시",
    "sea": "제주",
    "lat": 33.235,
    "lon": 126.247,
    "type": "방파제",
    "target": [
      "우럭",
      "볼락",
      "고등어",
      "전갱이"
    ],
    "genre": [
      "찌낚시",
      "루어"
    ],
    "park": true,
    "parkNote": "항내 주차 가능",
    "night": true,
    "fac": [
      "화장실",
      "편의점"
    ],
    "tideShift": 0.1,
    "caution": false,
    "warn": "어항구역·낚시통제구역·출입통제구역은 현장 안내판과 지자체 고시를 확인하세요. (어촌·어항법 2027-04-22 시행 예정)"
  },
  {
    "id": "jeju-wimi",
    "name": "서귀포 위미항 방파제",
    "region": "제주 서귀포시",
    "sea": "제주",
    "lat": 33.266,
    "lon": 126.67,
    "type": "방파제",
    "target": [
      "감성돔",
      "돌돔",
      "보리멸"
    ],
    "genre": [
      "찌낚시"
    ],
    "park": true,
    "parkNote": "항내 주차 가능",
    "night": true,
    "fac": [
      "화장실",
      "편의점"
    ],
    "tideShift": 0.2,
    "caution": false,
    "warn": "어항구역·낚시통제구역·출입통제구역은 현장 안내판과 지자체 고시를 확인하세요. (어촌·어항법 2027-04-22 시행 예정)"
  }
];
window.DAWN_POINTS = POINTS;
})();
