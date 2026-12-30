/* ═══════════════════════════════════════════════════════════════
   새벽출조 v3 · 낚시 가이드 20편 + 채비 도해 7종 + 도구 데이터
   ═══════════════════════════════════════════════════════════════ */
(function(){
'use strict';
var F = window.DAWN_CONFIG && window.DAWN_CONFIG.FONT ? window.DAWN_CONFIG.FONT : "-apple-system,BlinkMacSystemFont,'Noto Sans KR','Apple SD Gothic Neo','Malgun Gothic',sans-serif";
var GUIDES_DB = [
  {
    "id": 1,
    "cats": [
      "winter",
      "species"
    ],
    "title": "겨울 볼락",
    "sub": "방파제 가로등 빛과 어둠의 경계, 가벼운 지그헤드로 상층→중층 탐색",
    "badges": [
      {
        "t": "금지체장 15cm 이하",
        "c": "danger"
      }
    ],
    "season": "겨울 밤",
    "recordSpecies": "볼락",
    "video": {
      "href": "https://youtube.com/shorts/f4R5xipeKcc",
      "label": "유튜브 쇼츠 1편 보기"
    },
    "diagram": "d-light",
    "diagramCap": "가로등 빛이 닿는 곳보다 빛과 어둠이 만나는 경계에 볼락이 숨어 위를 봅니다.",
    "kw": "볼락 지그헤드 웜 청갯지렁이 방파제 겨울 야간 가로등 빛 어둠 경계 15cm",
    "points": [
      "볼락은 큰 눈 덕분에 어두운 물속에서도 먹이를 잘 찾습니다. 가로등 불빛 한가운데보다 <b>빛과 그림자가 만나는 경계</b>에 숨어 위를 노립니다.",
      "포인트: 밤 방파제·항내 가로등·집어등 아래, 테트라포드·석축 틈.",
      "가벼운 채비로 가까운 수면부터 시작해 <b>상층 → 중층</b> 순서로 수심층을 탐색합니다.",
      "릴을 아주 천천히 일정하게 감고, 반응이 없으면 3초·6초씩 더 가라앉혀 수심층을 바꿉니다."
    ],
    "tackle": [
      "<b>1~2g 지그헤드 + 1.5인치 웜</b> — 가벼운 채비일수록 자연스럽게 가라앉습니다.",
      "생미끼: 청갯지렁이",
      "합사 등 가는 원줄 + 짧은 목줄로 입질을 놓치지 않게.",
      "헤드랜턴·여분 지그헤드·웜을 작은 케이스에."
    ],
    "bite": [
      "입질은 <b>톡톡</b> 가볍게 옵니다. 세게 채면 입이 약해 찢어지므로 <b>손목만 가볍게 세워</b> 겁니다.",
      "입질이 없으면 한 번 더 멈춰 세우는 스테이(정지)를 넣어 보세요."
    ],
    "legal": [
      "금지체장: <b>15cm 이하</b> 볼락은 포획·채취 금지 — 꼭 방생 (수산자원관리법 시행령 별표 2).",
      "금어기 없음 · 지역 고시·낚시통제구역은 별도 확인.",
      "밤 방파제는 미끄러운 곳이 많습니다 — 스파이크 신발·헤드랜턴·구명조끼."
    ],
    "note": "유튜브 쇼츠 1편 「겨울 볼락 잡는 법」에서 정리한 내용입니다. (2026-12-22 공개 확인)"
  },
  {
    "id": 2,
    "cats": [
      "winter",
      "species"
    ],
    "title": "갯바위 감성돔",
    "sub": "포말 이는 곳 수중여 주변 ‘바닥층’ · 반유동 구멍찌와 미끼 4종",
    "badges": [
      {
        "t": "금지체장 25cm 이하",
        "c": "danger"
      },
      {
        "t": "금어기 5/1~31",
        "c": "warn"
      }
    ],
    "season": "겨울·봄 갯바위",
    "recordSpecies": "감성돔",
    "video": {
      "href": "https://youtube.com/shorts/sxGxGocdvt4",
      "label": "유튜브 쇼츠 2편 보기"
    },
    "diagram": "d-gamsung",
    "diagramCap": "반유동 구멍찌 채비 순서 — 면사매듭으로 찌 위치를 고정합니다.",
    "kw": "감성돔 갯바위 찌낚시 반유동 구멍찌 수중여 바닥층 미끼 크릴 옥수수 깐새우 참갯지렁이 25cm 금어기",
    "points": [
      "포인트: 파도가 부서져 하얀 <b>포말</b>이 이는 곳, 그 아래 <b>수중여 주변 바닥층</b>. 특정 수심 숫자 대신 ‘바닥층’으로 기억하세요.",
      "흐름이 살아 있고 지형이 바뀌는 여밭 끝·수중여 가장자리를 집중 공략.",
      "크릴 밑밥으로 바닥층에 집어 띠를 깐 뒤 채비를 그 흐름에 태웁니다.",
      "안전: 미끄러운 갯바위 — 스파이크 신발과 구명조끼가 필수입니다."
    ],
    "tackle": [
      "<b>0.8~1.5호 구멍찌 반유동</b> 채비",
      "채비 순서: 원줄 → 면사매듭·반달구슬 → 구멍찌 → 쿠션고무 → 수중찌 → 도래 → 목줄 → 좁쌀봉돌 → 바늘+미끼",
      "미끼 4종: <b>크릴 · 옥수수 · 깐새우 · 참갯지렁이</b>",
      "밑밥: 크릴"
    ],
    "bite": [
      "찌가 살짝 <b>멈칫</b>하다 시원하게 <b>쑥</b> 잠길 때 강하게 한 번 챔질합니다.",
      "살짝 잠겼다 올라오기만 하면 미끼만 뺏기니 성급하게 채지 않습니다."
    ],
    "legal": [
      "금지체장: <b>25cm 이하</b> 감성돔 포획·채취 금지 (별표 2).",
      "금어기: <b>5월 1일~31일</b> (별표 1) — 이 기간에는 크기와 관계없이 포획·채취 금지.",
      "갯바위 고립·파도 주의: 단독 조행을 피하고 구명조끼·스파이크를 착용하세요."
    ],
    "note": "유튜브 쇼츠 2편 「갯바위 감성돔」에서 정리한 내용입니다. (2026-12-24 공개 확인)"
  },
  {
    "id": 3,
    "cats": [
      "winter",
      "species"
    ],
    "title": "겨울 밤 호래기",
    "sub": "가로등 빛과 어둠의 경계 · 2단 채비에 케미는 1개만",
    "badges": [
      {
        "t": "법정 금어기·금지체장 없음",
        "c": "muted"
      }
    ],
    "season": "겨울 밤",
    "recordSpecies": "호래기",
    "diagram": "d-horaegi",
    "diagramCap": "위에는 가벼운 옵빠이스테 1.2호, 맨 아래에는 무거운 에기 1.5~2호. 케미컬라이트는 하나만 답니다.",
    "kw": "호래기 꼴뚜기 2단 채비 옵빠이스테 에기 케미 민물새우 하이브리드 내항 석축 가로등 집어등 빛 어둠 경계",
    "points": [
      "포인트: 가로등·집어등 불빛이 끝나는 <b>빛과 어둠의 경계</b>, 조류가 약한 내항·석축 주변.",
      "천천히 가라앉히다 멈춰 세운 <b>스테이</b> 구간에서 입질이 옵니다.",
      "여러 마리가 몰려오면 같은 수심을 반복해서 노립니다."
    ],
    "tackle": [
      "<b>2단 채비</b>: 위에는 가벼운 옵빠이스테 1.2호, 맨 아래에는 무거운 에기 1.5~2호",
      "케미컬라이트는 <b>1개만</b> 답니다.",
      "입질이 약한 날: 맨 아래를 민물새우를 끼운 <b>하이브리드</b> 바늘로 교체."
    ],
    "bite": [
      "초릿대가 톡톡 치거나 케미 불빛이 멈추면 세게 채지 말고 <b>부드럽게 천천히</b> 올려 다리가 떨어지지 않게 합니다."
    ],
    "legal": [
      "수산자원관리법 시행령 별표 1·2 기준 <b>법정 금어기·금지체장 없음</b> — 지역 고시는 확인하세요.",
      "밤 석축·방파제는 미끄럽습니다 — 헤드랜턴과 미끄럼 방지 신발.",
      "다른 낚시인·조업과의 거리를 지키고, 집어등은 주변에 피해가 없게."
    ],
    "video": {
      "href": "https://youtube.com/shorts/9RzZnjj_M6c",
      "label": "유튜브 쇼츠 「겨울 밤 호래기」 보기"
    },
    "note": "유튜브 쇼츠 4편 「겨울 밤 호래기」에서 정리한 내용입니다. (2026-12-25 공개 확인)"
  },
  {
    "id": 4,
    "cats": [
      "species"
    ],
    "title": "우럭(조피볼락) 방파제·루어",
    "sub": "테트라포드·석축 구멍을 지그헤드로 훑는 어스름~밤 루어",
    "badges": [
      {
        "t": "금지체장 23cm 이하",
        "c": "danger"
      }
    ],
    "art": "sc-lure",
    "season": "봄~가을 · 야간",
    "recordSpecies": "우럭",
    "kw": "우럭 조피볼락 방파제 테트라포드 석축 루어 지그헤드 웜 텍사스 다운샷 청갯지렁이 새우살 23cm",
    "points": [
      "우럭(조피볼락)은 낮에는 구멍·그늘에 숨어 있다가 어스름~밤과 이른 새벽에 활발해집니다.",
      "포인트: 방파제 테트라포드 사이, 석축 돌 틈, 항내 수초·부착 조류가 있는 곳.",
      "바닥 가까이 붙어 있으므로 웜을 바닥에서 재우듯 천천히 끌고 멈춰 세웁니다.",
      "입질 후 구멍에 파고들기 전에 바로 띄워야 합니다."
    ],
    "tackle": [
      "<b>3~7g 지그헤드 + 웜</b>(새우·게 계열 그럽/크로우)",
      "바닥 걸림이 심하면 텍사스리그·다운샷으로 바꿔요.",
      "생미끼: 청갯지렁이, 새우살"
    ],
    "bite": [
      "‘두둑’ 하고 무겁게 내려앉거나 라인이 당겨지는 느낌 — 여유를 두지 말고 <b>강하게 챔질</b>해 구멍에서 띄웁니다."
    ],
    "legal": [
      "금지체장: <b>23cm 이하</b> (별표 2, 조피볼락). 별칭 ‘우럭’ — 볼락(15cm 이하)과 다른 어종입니다.",
      "금어기 없음.",
      "테트라포드 위는 미끄럽고 틈이 있습니다 — 스파이크 신발·구명조끼, 발디딜 곳을 먼저 확인하세요."
    ],
    "video": {
      "href": "https://youtube.com/shorts/ejkTXJREk2E",
      "label": "유튜브 쇼츠 「겨울 우럭 잡는 법」 보기"
    },
    "note": "유튜브 쇼츠 9편 「겨울 우럭 잡는 법」에서 정리한 내용입니다. (2026-12-27 공개 확인)"
  },
  {
    "id": 5,
    "cats": [
      "species"
    ],
    "title": "광어(넙치) 루어·원투",
    "sub": "모래·자갈 바닥을 긁는 바닥층 루어와 원투낚시",
    "badges": [
      {
        "t": "금지체장 35cm 이하",
        "c": "danger"
      }
    ],
    "art": "sc-sinker",
    "season": "사계절 · 방파제·갯바위",
    "recordSpecies": "광어",
    "kw": "광어 넙치 루어 원투 지그헤드 메탈지그 모래 자갈 바닥 유동채비 청갯지렁이 35cm",
    "points": [
      "광어(넙치)는 모래·자갈·펄 바닥에 납작하게 붙어 매복합니다. 포인트는 방파제·갯바위 앞 모래밭, 하구 주변.",
      "루어: 지그헤드를 바닥에 닿게 두고 들어 올렸다 내리며(<b>리프트&폴</b>) 바닥을 훑습니다.",
      "원투: 유동채비나 2단 채비로 갯지렁이를 던져 바닥을 끌어옵니다.",
      "‘탁’ 하는 바닥 감각이 살아 있는 채비가 유리합니다."
    ],
    "tackle": [
      "<b>7~20g 지그헤드 + 웜</b>, 메탈지그",
      "원투: 1~3냥 봉돌 유동채비 + 청갯지렁이·붉은갯지렁이",
      "바닥 감각이 잘 전달되는 원줄"
    ],
    "bite": [
      "‘묵직’하게 눌리는 입질 — 바닥에 갇히지 않게 <b>빠르고 강하게</b> 챔질해 띄웁니다."
    ],
    "legal": [
      "금지체장: <b>35cm 이하</b> (별표 2, 넙치). 별칭 ‘광어’.",
      "금어기 없음.",
      "원투할 때 뒤·옆 사람과 낚싯대 안전거리를 꼭 확인하세요."
    ]
  },
  {
    "id": 6,
    "cats": [
      "species"
    ],
    "title": "참돔 갯바위·찌낚시",
    "sub": "갯바위 바닥층을 노리는 구멍찌와 밑밥 전략",
    "badges": [
      {
        "t": "금지체장 24cm 이하",
        "c": "danger"
      }
    ],
    "art": "sc-float",
    "season": "어스름·밤 갯바위",
    "recordSpecies": "참돔",
    "kw": "참돔 갯바위 찌낚시 구멍찌 반유동 밑밥 크릴 갯지렁이 문어살 수중여 여밭 24cm",
    "points": [
      "참돔은 갯바위 주변 수중여·여밭, 모래와 암반이 만나는 지형을 따라 다닙니다.",
      "포인트: 여밭 끝, 수중여 주변, 파도가 간간이 밀리는 곳.",
      "밑밥(크릴 계열)으로 바닥층에 집어 띠를 만들고 채비를 그 흐름에 태웁니다.",
      "낮보다 어스름·밤과 이른 새벽에 갯바위 쪽으로 붙는 경우가 많습니다."
    ],
    "tackle": [
      "<b>0.8~1.5호 구멍찌 반유동</b> — 물살이 강하면 더 무거운 호수로.",
      "미끼: 크릴, 갯지렁이, 문어살 조각",
      "보조 수단: 메탈지그·타이라바"
    ],
    "bite": [
      "찌가 천천히 끌려가 사라지거나, 밑밥을 뿌린 자리에서 찌가 갑자기 쑥 들어갈 때 강하게 챔질합니다."
    ],
    "legal": [
      "금지체장: <b>24cm 이하</b> (별표 2).",
      "금어기 없음.",
      "갯바위는 스파이크 신발·구명조끼를 착용하고 혼자 가지 않습니다."
    ]
  },
  {
    "id": 7,
    "cats": [
      "species"
    ],
    "title": "농어 루어·생미끼",
    "sub": "하구·방파제 조류 흐르는 곳, 미노 플러그와 생미끼",
    "badges": [
      {
        "t": "금지체장 30cm 이하",
        "c": "danger"
      }
    ],
    "art": "sc-lure",
    "season": "어스름~밤 · 사계절",
    "recordSpecies": "농어",
    "kw": "농어 루어 미노 플러그 바이브레이션 메탈지그 생미끼 새우 갯지렁이 하구 방파제 조류 30cm",
    "points": [
      "농어는 강 하구·방파제·조류가 흐르는 곳을 회유합니다. 수면을 ‘툭’ 튀는 소리나 새떼가 뭉치는 곳이 단서.",
      "어스름~밤, 물흐름이 살아 있을 때 입질이 잦습니다.",
      "루어: 9~13cm 미노 플러그, 바이브레이션, 메탈지그.",
      "생미끼: 새우·갯지렁이를 반유동 구멍찌나 봉돌 유동채비로."
    ],
    "tackle": [
      "<b>미노 플러그·바이브레이션(10~30g)</b>, 메탈지그",
      "생미끼 채비: 반유동 구멍찌 또는 봉돌 유동채비",
      "은색·화이트 계열이 기본, 밤에는 어두운 계열도 챙기세요."
    ],
    "bite": [
      "‘툭!’ 하고 수면이 터지거나 낚싯줄이 갑자기 팽팽해지면 <b>여유 없이 강하게</b> 챔질합니다."
    ],
    "legal": [
      "금지체장: <b>30cm 이하</b> (별표 2).",
      "금어기 없음.",
      "하구·방파제는 조류·파도 변화가 빠릅니다 — 구명조끼 착용, 만조 때 발밑 확인."
    ]
  },
  {
    "id": 8,
    "cats": [
      "warm",
      "species"
    ],
    "title": "벵에돔 찌낚시",
    "sub": "여름~가을 갯바위, 수중찌와 밥으로 노리는 반유동 찌낚시",
    "badges": [
      {
        "t": "법정 금어기·금지체장 없음",
        "c": "muted"
      }
    ],
    "art": "sc-float",
    "season": "늦봄~가을 갯바위",
    "recordSpecies": "벵에돔",
    "kw": "벵에돔 찌낚시 갯바위 여름 가을 수중찌 반유동 구멍찌 크릴 밥 조류",
    "points": [
      "벵에돔은 수온이 오르는 늦봄~가을 갯바위·방파제 주변에서 활발합니다.",
      "포인트: 조류가 흐르는 갯바위 여밭, 수중여 주변.",
      "조류가 아래로 누르는 곳에서는 <b>수중찌</b>를 달아 채비를 바닥층 가까이 보냅니다.",
      "크릴 베이스의 밥으로 집어 띠를 만듭니다."
    ],
    "tackle": [
      "<b>0.8~1.2호 반유동 구멍찌 + 수중찌</b>",
      "미끼: 크릴(생크릴·자숙), 갯지렁이",
      "조류에 따라 목줄을 가늘게"
    ],
    "bite": [
      "찌가 스르륵 잠기며 쑥 빠질 때 챔질 — 찌가 흔들리기만 하면 성급하게 채지 않습니다."
    ],
    "legal": [
      "수산자원관리법 시행령 별표 1·2 기준 <b>법정 금어기·금지체장 없음</b> — 지역 고시 확인.",
      "갯바위 안전용품(스파이크 신발·구명조끼) 착용."
    ]
  },
  {
    "id": 9,
    "cats": [
      "warm",
      "species"
    ],
    "title": "고등어·전갱이 카드채비",
    "sub": "집어등 아래 사비키(카드) 채비로 수면층을 훑기",
    "badges": [
      {
        "t": "고등어 금어기 4/1~30 (2027~)",
        "c": "warn"
      },
      {
        "t": "고등어 21cm 이하",
        "c": "danger"
      }
    ],
    "art": "sc-sabiki",
    "season": "봄~가을 · 야간",
    "recordSpecies": "고등어",
    "kw": "고등어 전갱이 카드채비 사비키 집어등 방파제 크릴 생새우 메탈지그 21cm 금어기 4월",
    "points": [
      "고등어·전갱이는 방파제·선착장의 집어등·가로등 불빛 아래 수면 가까이 몰려듭니다.",
      "카드채비(사비키): 1~2호 바늘 5~7본에 야광·반짝이 비늘이 달린 것이 기본.",
      "미끼: 크릴·생새우를 바늘에 끼우면 입질이 확 늘어납니다.",
      "가벼운 메탈지그(10~30g)를 섞어 던져 아래층을 탐색."
    ],
    "tackle": [
      "<b>카드채비 5~7본 + 10~30g 봉돌</b>(조류에 따라)",
      "메탈지그 10~30g",
      "미끼: 크릴·생새우"
    ],
    "bite": [
      "손맛이 ‘톡톡’ 오면 천천히 감아 올리며, 여러 마리가 동시에 걸리면 한 번 더 묶어 올립니다."
    ],
    "legal": [
      "<b>고등어 금어기: 2027년부터 매년 양력 4월 1일~30일</b> (해양수산부고시 제2026-145호). 낚시인 등 일반 국민 포함, 대형 선망어업은 음력 기준 유지(2027년 4/21~5/20).",
      "고등어 금지체장: <b>21cm 이하</b> (별표 2). ‘어획량 중 20% 미만’ 단서는 선박 어업 기준으로, 낚시인은 금지체장 이하는 즉시 방류합니다.",
      "전갱이: 법정 금어기·금지체장 없음 — 지역 고시 확인."
    ],
    "note": "2026년에는 기존 고시 기간이 적용되고, 2027년부터 양력 4/1~30으로 통일됩니다."
  },
  {
    "id": 10,
    "cats": [
      "warm",
      "species"
    ],
    "title": "숭어(가숭어·참숭어) 훌치기·찌낚시",
    "sub": "수면을 튀는 숭어를 루어로 훌치기, 밑밥으로 만드는 입질",
    "badges": [
      {
        "t": "법정 금어기·금지체장 없음",
        "c": "muted"
      }
    ],
    "art": "sc-lure",
    "season": "봄~가을 · 하구·방파제",
    "recordSpecies": "숭어",
    "kw": "숭어 가숭어 참숭어 훌치기 루어 미노 스푼 떡밥 찌낚시 하구 방파제",
    "points": [
      "숭어는 봄~가을 하구·방파제 안쪽·항내에서 무리 지어 표수층을 헤엄칩니다.",
      "수면을 콕콕 튀는 숭어가 보이면 루어(미노·메탈 스푼)를 그 앞을 지나가게 해 <b>훌치기</b>.",
      "찌낚시: 떡밥·밑밥으로 표층~중층을 흘리며 입질을 이끌어냅니다.",
      "포인트: 하구, 방파제 안쪽, 물이 유입되는 곳."
    ],
    "tackle": [
      "루어: 5~9cm 미노, 메탈 스푼",
      "찌낚시: 떡밥·새우·갯지렁이, 가벼운 구멍찌",
      "훌치기 바늘"
    ],
    "bite": [
      "훌치기는 체중을 느끼는 순간 곧바로 힘 있게 챔질 — 입에 채워진 것이 아니므로 느슨하면 빠집니다."
    ],
    "legal": [
      "수산자원관리법 시행령 별표 1·2 기준 <b>법정 금어기·금지체장 없음</b> — 지역 고시 확인.",
      "사람이 많은 방파제에서 훌치기할 때는 주변을 먼저 확인하세요."
    ]
  },
  {
    "id": 11,
    "cats": [
      "warm",
      "species"
    ],
    "title": "주꾸미 에깅·다운샷",
    "sub": "봄·가을 갯바위·방파제, 에기와 다운샷으로 노리는 주꾸미",
    "badges": [
      {
        "t": "금어기 5/11~8/31",
        "c": "warn"
      }
    ],
    "art": "sc-egi",
    "season": "봄(4~5월)·가을(9~11월)",
    "recordSpecies": "주꾸미",
    "kw": "주꾸미 에깅 다운샷 에기 갯바위 방파제 돌틈 수초 봄 가을 금어기 5월 11일 8월 31일",
    "points": [
      "주꾸미는 봄(4~5월)과 가을(9~11월)에 갯바위·방파제 수초·돌 주변에서 활발합니다.",
      "포인트: 방파제 돌 틈, 해조류가 있는 바닥, 갯바위 가장자리.",
      "에깅: 주꾸미 전용 에기를 바닥에 가깝게 두고 두세 번 톡톡 튀긴 뒤 멈춥니다.",
      "다운샷: 바늘 2~3개를 달아 바닥을 천천히 끕니다."
    ],
    "tackle": [
      "주꾸미 전용 에기 1.5~2.5호",
      "다운샷 채비(2~3단) + 웜",
      "가벼운 낚싯대 + 바닥 감각이 좋은 원줄"
    ],
    "bite": [
      "에기를 당길 때 ‘무겁게 뭉클’해지면 바로 챔질하지 말고 가볍게 한 번 당긴 뒤 <b>천천히</b> 올립니다."
    ],
    "legal": [
      "<b>금어기: 5월 11일~8월 31일</b> (수산자원관리법 시행령 별표 1).",
      "금지체장 없음.",
      "지역별 추가 규정이 있을 수 있으니 확인하세요."
    ]
  },
  {
    "id": 12,
    "cats": [
      "warm",
      "species"
    ],
    "title": "갑오징어 에깅",
    "sub": "모래·자갈 바닥을 훑는 갑오징어 전용 에기",
    "badges": [
      {
        "t": "법정 금어기·금지체장 없음",
        "c": "muted"
      }
    ],
    "art": "sc-egi",
    "season": "봄~초여름 · 서해·남해",
    "recordSpecies": "갑오징어",
    "kw": "갑오징어 에깅 에기 수평에기 모래 자갈 방파제 선착장 봄 초여름 살오징어 별개",
    "points": [
      "갑오징어는 서해·남해 연안의 모래·자갈 바닥과 방파제·선착장 주변에 붙습니다.",
      "봄~초여름에 활발하며, 해가 길어지는 시기 저녁~밤에 노리기 좋습니다.",
      "에기: 갑오징어 전용 <b>수평 에기 2.5~3.5호</b>를 바닥 가까이 두고 천천히 끌며 톡톡.",
      "포인트: 바닥이 모래·자갈이고 조류가 완만한 곳, 집어등이 있는 방파제."
    ],
    "tackle": [
      "갑오징어 전용 에기 2.5~3.5호",
      "에기 아래에 봉돌을 달아 바닥층을 유지",
      "밤에는 집어등이 있는 자리"
    ],
    "bite": [
      "‘두둑’하고 무겁게 걸리면 바로 챔질 — 갑오징어는 물을 뿜으며 놓으려 하니 이탈되기 전에 올립니다."
    ],
    "legal": [
      "수산자원관리법 시행령 별표 1·2 기준 <b>법정 금어기·금지체장 없음</b> — 지역 고시 확인.",
      "<b>살오징어(오징어)와 다릅니다</b>: 살오징어는 금어기 4/1~5/31·외투장 15cm 이하 규정이 별도로 있습니다."
    ]
  },
  {
    "id": 13,
    "cats": [
      "warm",
      "species"
    ],
    "title": "무늬오징어(흰오징어) 에깅",
    "sub": "가을~초겨울, 집어등 아래 3~4호 에기로 노리는 무늬오징어",
    "badges": [
      {
        "t": "법정 금어기·금지체장 없음",
        "c": "muted"
      }
    ],
    "art": "sc-egi",
    "season": "가을~초겨울 · 밤",
    "recordSpecies": "무늬오징어",
    "kw": "무늬오징어 흰오징어 에깅 에기 3호 4호 집어등 방파제 갯바위 가을 겨울 밤 살오징어 별개",
    "points": [
      "무늬오징어(흰오징어)는 가을~초겨울에 주로 잡히며, 남해·동해·제주 방파제·갯바위에서 노립니다.",
      "포인트: 집어등·가로등 불빛이 닿는 방파제 끝, 조류가 살아 있는 곳.",
      "에기 3.0~4.0호를 아래로 가라앉혔다가 2~3번 크게 짓는 동작으로 유인합니다.",
      "밤에 표층~중층을 수평으로 끌면 멀리서 붙는 경우가 있습니다."
    ],
    "tackle": [
      "무늬오징어 전용 에기 3.0~4.0호 (자연색·야광)",
      "8~9ft 에깅대 + 가벼운 합사 원줄",
      "랜딩훅 — 손으로 올릴 때 분사 주의"
    ],
    "bite": [
      "에기를 짓는 순간 ‘묵직’하게 걸리거나 뒤로 쫙 쏠리면 강하게 한 번 챔질합니다."
    ],
    "legal": [
      "수산자원관리법 시행령 별표 1·2 기준 <b>법정 금어기·금지체장 없음</b> — 지역 고시 확인.",
      "살오징어(오징어) 규정과 별개 품종입니다."
    ]
  },
  {
    "id": 14,
    "cats": [
      "warm",
      "species"
    ],
    "title": "돌문어·피문어 문어낚시",
    "sub": "갯바위·테트라포드 구멍을 노리는 문어 에기와 생미끼",
    "badges": [
      {
        "t": "돌문어 금어기 5/16~6/30",
        "c": "warn"
      },
      {
        "t": "피문어 600g 이하 금지",
        "c": "danger"
      }
    ],
    "art": "sc-octo",
    "season": "여름~가을 · 갯바위",
    "recordSpecies": "돌문어",
    "kw": "돌문어 참문어 피문어 대문어 문어낚시 문어 에기 삼봉바늘 금어기 5월 16일 6월 30일 600g",
    "points": [
      "<b>돌문어(참문어)</b>는 갯바위·방파제 돌 틈, 자기 집(굴) 주변에서 먹이를 잡습니다.",
      "<b>피문어(대문어)</b>는 더 깊은 여밭·테트라포드 외곽에 자리합니다.",
      "문어 에기를 바닥에 붙여 끌다가 구멍 앞에서 멈춰 세우고 톡톡.",
      "문어가 에기를 감으면 ‘묵직’하게 끌려옵니다 — 서두르지 말고 일정한 힘으로 올립니다."
    ],
    "tackle": [
      "문어 전용 에기(삼봉 바늘 달린 것) + 봉돌",
      "생미끼 하이브리드: 갯지렁이·게를 끼움",
      "굵은 목줄, 어두운 곳은 야광 소재"
    ],
    "bite": [
      "무겁게 붙어 따라오면 <b>한 번 더 단단히 챔질</b>해 바늘을 박고 천천히 권상합니다."
    ],
    "legal": [
      "<b>돌문어(참문어): 금어기 5월 16일~6월 30일</b> (별표 1). 시·도지사가 5월 1일~9월 15일 중 46일 이상 지역별 고시할 수 있습니다.",
      "<b>피문어(대문어): 금지체장 600g 이하</b> (별표 2, 체중 기준).",
      "갯바위·테트라포드는 습기와 파도에 주의하세요."
    ]
  },
  {
    "id": 15,
    "cats": [
      "warm",
      "species"
    ],
    "title": "보리멸·도다리 원투낚시",
    "sub": "모래·뻘 바닥을 노리는 원투, 도다리는 겨울~봄",
    "badges": [
      {
        "t": "도다리 20cm 이하",
        "c": "danger"
      },
      {
        "t": "도다리 금어기 12/1~1/31",
        "c": "warn"
      }
    ],
    "art": "sc-sinker",
    "season": "보리멸 봄~여름 · 도다리 겨울~봄",
    "recordSpecies": "도다리",
    "kw": "보리멸 도다리 문치가자미 원투 모래 뻘 유동채비 갯지렁이 청갯지렁이 20cm 금어기 12월 1월",
    "points": [
      "<b>보리멸</b>: 모래·자갈 바닥에 무리 지어 다니며 봄~초여름에 활발합니다. 원투로 갯지렁이를 던져 바닥을 끌어 옵니다.",
      "<b>도다리(문치가자미)</b>: 겨울~봄 모래·뻘 바닥, 2~3단 유동채비로 바닥을 천천히 끕니다.",
      "둘 다 ‘바닥을 따라 끌듯이’ 감아야 합니다.",
      "포인트: 하구 주변 모래밭, 방파제 앞 모래·자갈 바닥."
    ],
    "tackle": [
      "원투대 + 1~3냥 봉돌 유동채비(2~3단)",
      "미끼: 청갯지렁이, 붉은갯지렁이",
      "보리멸은 가벼운 원투대 + 쌍바늘 채비"
    ],
    "bite": [
      "보리멸은 ‘톡톡톡’ 잔손질 후 찌를 끌 때, 도다리는 찌가 가만히 끌려 들어갈 때 챔질합니다."
    ],
    "legal": [
      "<b>도다리(= 문치가자미): 금지체장 20cm 이하, 금어기 12월 1일~다음 해 1월 31일</b> (별표 1·2).",
      "보리멸: 법정 금어기·금지체장 없음 — 지역 고시 확인.",
      "원투할 때 뒤쪽 안전을 확인하세요."
    ]
  },
  {
    "id": 16,
    "cats": [
      "winter",
      "species"
    ],
    "title": "쏨뱅이·놀래미 구멍치기",
    "sub": "테트라포드·암반 구멍에 지그헤드를 넣는 구멍치기",
    "badges": [
      {
        "t": "놀래미 20cm 이하",
        "c": "danger"
      },
      {
        "t": "놀래미 금어기 11/1~12/31",
        "c": "warn"
      }
    ],
    "art": "sc-tunnel",
    "season": "쏨뱅이 봄~초여름 · 놀래미 겨울",
    "recordSpecies": "놀래미",
    "kw": "쏨뱅이 놀래미 쥐노래미 구멍치기 테트라포드 암반 구멍 지그헤드 웜 새우살 갯지렁이 20cm 금어기 11월 12월",
    "points": [
      "구멍치기는 테트라포드·암반 사이 구멍과 틈에 채비를 넣어 숨어 있는 어류를 노리는 방식입니다.",
      "<b>쏨뱅이</b>는 봄~초여름 갯바위·테트라포드 틈에서 활발하고, <b>놀래미(쥐노래미)</b>는 겨울에 방파제·갯바위로 들어옵니다.",
      "루어: 1~3g 지그헤드 + 짧은 웜을 구멍에 툭툭 떨어뜨리듯.",
      "생미끼: 새우살·갯지렁이 한 점이면 충분."
    ],
    "tackle": [
      "1~3g 지그헤드 + 1.5~2인치 웜",
      "짧은 목줄·굵은 바늘 — 구멍에 걸려도 버틸 수 있게",
      "구멍에 끼면 잃기 쉬우니 여분을 준비"
    ],
    "bite": [
      "구멍 안에서 ‘톡’ 하고 힘이 실리면 구멍에 파고들기 전에 <b>바로 강하게</b> 챔질해 띄웁니다."
    ],
    "legal": [
      "<b>놀래미(쥐노래미): 금지체장 20cm 이하, 금어기 11월 1일~12월 31일</b> (별표 1·2). 백령도 해역은 11/15~12/14.",
      "쏨뱅이: 법정 금어기·금지체장 없음 — 지역 고시 확인.",
      "테트라포드 위는 미끄럽습니다 — 아이젠·헤드랜턴·구명조끼."
    ]
  },
  {
    "id": 17,
    "cats": [
      "basics"
    ],
    "title": "기초 채비: 반유동 vs 전유동 구멍찌",
    "sub": "찌가 어디에 고정되는지로 이해하는 두 가지 구멍찌 채비",
    "badges": [
      {
        "t": "채비 기초",
        "c": "muted"
      }
    ],
    "art": "sc-floats",
    "season": "채비 기초",
    "diagram": "d-float",
    "diagramCap": "왼쪽 반유동은 면사매듭으로 찌 위치를 고정하고, 오른쪽 전유동은 찌가 원줄을 자유롭게 통과합니다.",
    "kw": "구멍찌 반유동 전유동 면사매듭 수중찌 봉돌 채비 기초 입문",
    "points": [
      "<b>전유동</b>: 구멍찌가 원줄에 고정되지 않고 자유롭게 통과합니다. 찌가 표류하다가 수중찌나 봉돌이 무게를 받으면 멈춥니다. 원하는 수심을 자유롭게 탐색할 수 있지만 수심 맞추기가 어렵고 바람·조류에 약합니다.",
      "<b>반유동</b>: 면사매듭(또는 잠금 고무)으로 구멍찌의 위치가 일정하게 잡혀 있습니다. 수심 설정이 쉽고 안정적이라 초보자에게 권합니다. 다만 수심을 크게 바꾸려면 다시 조절해야 합니다.",
      "둘 다 중통형 구멍찌를 원줄에 꿰어 쓰는 채비입니다.",
      "조류가 빠르거나 수심 변화가 큰 곳은 전유동, 잔잔하고 수심이 일정한 갯바위는 반유동부터."
    ],
    "tackle": [
      "반유동 순서: 원줄 → 면사매듭·반달구슬 → 구멍찌 → 쿠션고무 → 수중찌 → 도래 → 목줄 → 좁쌀봉돌 → 바늘",
      "전유동 순서: 원줄 → 구멍찌(자유) → 수중찌 → 도래 → 목줄 → 봉돌 → 바늘",
      "구멍찌 호수와 봉돌은 물살·바람에 맞춰"
    ],
    "bite": [
      "전유동에서는 찌가 누워 흐르다가 서는 순간을 놓치지 말고, 반유동에서는 찌가 스며들 때 챔질합니다."
    ],
    "legal": [
      "수심을 숫자로 단정하지 말고 어종의 활동 층(바닥층 등)을 기준으로 잡으세요.",
      "조류·바람이 강한 날은 갯바위 출입을 다시 판단하세요."
    ],
    "recordMemo": "구멍찌 채비: 반유동 vs 전유동"
  },
  {
    "id": 18,
    "cats": [
      "basics"
    ],
    "title": "기초 채비: 직결·유니·팔로마 매듭 3대장",
    "sub": "도래와 바늘을 묶는 가장 많이 쓰이는 매듭 세 가지",
    "badges": [
      {
        "t": "채비 기초",
        "c": "muted"
      }
    ],
    "art": "sc-knot",
    "season": "채비 기초",
    "diagram": "d-knots",
    "diagramCap": "직결은 빠른 연결, 유니는 도래·바늘·목줄 잇기, 팔로마는 두 가닥으로 강하게 묶습니다.",
    "kw": "매듭 직결매듭 유니매듭 팔로마매듭 도래 바늘 목줄 채비 기초 입문",
    "points": [
      "<b>직결매듭</b>: 목줄을 원줄에 직접 묶는 가장 빠른 방법. 간단하지만 강도가 다소 떨어지고 풀리기 쉬움.",
      "<b>유니매듭</b>: 도래·바늘·훅 등에 많이 쓰며, 유니-유니로 목줄을 이어 붙일 수 있습니다.",
      "<b>팔로마매듭</b>: 두 가닥으로 묶어 마찰력이 커 강도가 높습니다. 도래·바늘에 주로 사용.",
      "어떤 매듭이든 묶은 뒤 물이나 침으로 적셔 조이고, 남은 줄을 꼭 잘라냅니다."
    ],
    "tackle": [
      "필수: 도래, 바늘, 목줄, 리더",
      "도구: 니퍼(줄 정리)",
      "연습은 굵은 줄로 손에 익히면 좋습니다"
    ],
    "bite": [
      "직결 — 빠르게 채비를 바꿀 때",
      "유니 — 도래·목줄을 이어 줄 때",
      "팔로마 — 강하게 걸리는 바늘·도래에"
    ],
    "legal": [
      "매듭 강도는 조이는 방식에 따라 크게 달라집니다 — 다 조인 뒤 당겨 확인하세요.",
      "바늘을 다룰 때는 손을 보호하고, 남은 줄은 주워 가세요."
    ],
    "recordMemo": "매듭: 직결·유니·팔로마"
  },
  {
    "id": 19,
    "cats": [
      "basics"
    ],
    "title": "시즌·실전: 물때(조금·사리·들물·날물) 읽는 법",
    "sub": "하루 두 번 들고 나는 조수를 읽어야 포인트가 보입니다",
    "badges": [
      {
        "t": "실전 기초",
        "c": "muted"
      }
    ],
    "art": "sc-tide",
    "season": "실전 · 물때",
    "diagram": "d-tide",
    "diagramCap": "하루 두 번 만조와 간조가 오가고, 들물·날물과 사리·조금에 따라 물살이 달라집니다.",
    "kw": "물때 조금 사리 들물 날물 만조 간조 조석 물때표 조류 시즌 실전",
    "points": [
      "바닷물은 하루에 두 번 만조(가장 높게)와 간조(가장 낮게)를 오갑니다 — 주기 약 12시간 25분.",
      "<b>들물</b>: 간조에서 만조로 물이 차오르는 시간. <b>날물</b>: 만조에서 간조로 빠지는 시간.",
      "<b>사리</b>: 보름·그믐 전후로 물이 크게 드나들며 조류가 셉니다. <b>조금</b>: 상현·하현 전후로 조차가 작고 물살이 약합니다.",
      "방파제 낚시는 사리처럼 물살이 셀 때 봉돌·구멍찌를 무겁게, 조금에는 가벼운 채비로.",
      "물때표(조석표)를 확인하고 조류가 살아나는 들물 초반·날물 초반을 노립니다."
    ],
    "tackle": [
      "들물·날물 시간은 지역마다 다릅니다 — 조석 예보 확인",
      "만조·간조 전후로 출조 시간을 계획",
      "바람·파고·기온도 함께 확인"
    ],
    "bite": [
      "조류가 움직이기 시작하는 타이밍에 입질이 몰리는 경우가 많습니다."
    ],
    "legal": [
      "만조 때 방파제 발밑이 물에 잠기거나 파도가 넘는 곳이 있습니다 — 물때와 기상을 확인한 뒤 출조하세요."
    ],
    "recordMemo": "물때: 조금·사리·들물·날물"
  },
  {
    "id": 20,
    "cats": [
      "winter",
      "species"
    ],
    "title": "갈치 텐빈·지그헤드 야간 방파제",
    "sub": "가을~겨울 밤 방파제 집어등 아래, 텐빈 지그와 생미끼로 노리는 갈치",
    "badges": [
      {
        "t": "금지체장 항문장 18cm 이하",
        "c": "danger"
      },
      {
        "t": "금어기 7/1~7/31",
        "c": "warn"
      }
    ],
    "art": "sc-jig",
    "season": "가을~겨울 · 밤",
    "recordSpecies": "갈치",
    "diagram": "d-galchi",
    "diagramCap": "갈치는 이빨이 날카로워 스틸와이어 목줄이 필수입니다. 텐빈 지그에 꽁치·고등어 살을 끼워 씁니다.",
    "kw": "갈치 텐빈 지그헤드 생미끼 꽁치 고등어살 스틸와이어 야간 방파제 집어등 가을 겨울 항문장 18cm 금어기 7월",
    "points": [
      "갈치는 가을~겨울 밤 방파제·선착장의 집어등·가로등 불빛 아래로 몰려듭니다.",
      "<b>텐빈</b>(짧은 금속 지그)을 던져 가라앉힌 뒤, 불빛이 닿는 수면 아래를 빠르게 꺼내며 유인합니다.",
      "지그헤드 + 긴 웜(또는 은색 리본)도 기본 루어.",
      "<b>생미끼</b>: 꽁치·고등어 살 토막을 텐빈 바늘에 끼워 떨어뜨립니다.",
      "포인트: 방파제 끝, 불빛이 끝나는 어둠 경계, 바람을 등진 곳."
    ],
    "tackle": [
      "<b>텐빈 지그(30~60g)</b> 또는 지그헤드 3~5g + 웜",
      "생미끼: 꽁치·고등어 살 토막",
      "<b>스틸와이어(강철 목줄) 필수</b> — 갈치 이빨로 목줄이 잘립니다.",
      "랜딩훅 또는 긴 집게"
    ],
    "bite": [
      "‘퉁퉁’ 입질이 오거나 갑자기 무거워지면 <b>가볍게 한 번</b> 챔질 — 이빨이 날카로워 목줄을 물고 놓치는 경우가 많습니다. 천천히 일정하게 올립니다."
    ],
    "legal": [
      "<b>갈치 금지체장: 항문장 18cm 이하</b> (별표 2). 계측은 주둥이부터 항문까지이며, ‘어획량 중 20% 미만’ 단서는 선박 어업 기준입니다.",
      "<b>갈치 금어기: 7월 1일~31일</b> (별표 1) — 북위 33도 이북 해역 한정(근해채낚기어업·연안복합어업 제외).",
      "밤 방파제는 미끄럼·파도·집어등 과열 주의 — 구명조끼, 헤드랜턴, 스파이크 신발."
    ],
    "note": "수산자원관리법 시행령 개정안(입법예고)은 집어등 사용 금지를 포함하므로 확정되면 확인이 필요합니다."
  }
];
var DIAGRAMS = {
  "d-light": "<svg viewBox=\"0 0 360 212\" role=\"img\" aria-label=\"방파제 가로등 빛과 어둠의 경계 도해\"><rect width=\"360\" height=\"212\" rx=\"10\" fill=\"#EAF6FB\"/><rect y=\"122\" width=\"360\" height=\"90\" fill=\"#8FD8E4\" opacity=\".85\"/><path d=\"M0 122H360\" stroke=\"#2E8FA5\" stroke-opacity=\".6\" stroke-width=\"2\"/><path d=\"M258 122H360V212H244Z\" fill=\"#EADFB8\"/><path d=\"M258 122H360\" stroke=\"#33495C\" stroke-width=\"3\"/><path d=\"M308 122V44H276\" stroke=\"#33495C\" stroke-width=\"3\" fill=\"none\" stroke-linecap=\"round\"/><rect x=\"258\" y=\"37\" width=\"26\" height=\"10\" rx=\"4\" fill=\"#F5A300\"/><circle cx=\"270\" cy=\"50\" r=\"30\" fill=\"url(#glowAmber)\"/><path d=\"M268 52L96 212H258Z\" fill=\"#F5A300\" opacity=\".14\"/><path d=\"M130 18V196\" stroke=\"#1B2A38\" stroke-width=\"2\" stroke-dasharray=\"5 5\"/><text x=\"16\" y=\"28\" fill=\"#1B2A38\" font-size=\"12\" font-weight=\"700\" font-family=\"-apple-system,BlinkMacSystemFont,'Noto Sans KR','Apple SD Gothic Neo','Malgun Gothic',sans-serif\">빛과 어둠의 경계</text><text x=\"346\" y=\"28\" fill=\"#1B2A38\" font-size=\"12\" font-weight=\"700\" font-family=\"-apple-system,BlinkMacSystemFont,'Noto Sans KR','Apple SD Gothic Neo','Malgun Gothic',sans-serif\" text-anchor=\"end\">가로등</text><g fill=\"#F5A300\"><ellipse cx=\"176\" cy=\"150\" rx=\"15\" ry=\"6.5\"/><path d=\"M191 150l10-6.5v13z\"/><circle cx=\"167\" cy=\"148\" r=\"1.5\" fill=\"#EAF6FB\"/></g><g fill=\"#F5A300\" opacity=\".8\"><ellipse cx=\"72\" cy=\"172\" rx=\"13\" ry=\"5.5\"/><path d=\"M85 172l9-5.5v11z\"/></g><g fill=\"#2E8FA5\" opacity=\".75\"><ellipse cx=\"150\" cy=\"184\" rx=\"11\" ry=\"4.8\"/><path d=\"M161 184l8-4.8v9.6z\"/></g><path d=\"M214 138q12 8 2 22\" fill=\"none\" stroke=\"#1B2A38\" stroke-width=\"2\" stroke-linecap=\"round\"/><text x=\"286\" y=\"166\" fill=\"#33495C\" font-size=\"11\" font-family=\"-apple-system,BlinkMacSystemFont,'Noto Sans KR','Apple SD Gothic Neo','Malgun Gothic',sans-serif\" text-anchor=\"end\">가벼운 지그헤드로</text><text x=\"286\" y=\"182\" fill=\"#33495C\" font-size=\"11\" font-family=\"-apple-system,BlinkMacSystemFont,'Noto Sans KR','Apple SD Gothic Neo','Malgun Gothic',sans-serif\" text-anchor=\"end\">상층 → 중층 탐색</text></svg>",
  "d-gamsung": "<svg viewBox=\"0 0 360 424\" role=\"img\" aria-label=\"반유동 구멍찌 채비 순서 도해\"><rect width=\"360\" height=\"424\" rx=\"10\" fill=\"#EAF6FB\"/><rect y=\"20\" width=\"360\" height=\"14\" fill=\"#BFE5F4\" opacity=\".7\"/><path d=\"M0 27H360\" stroke=\"#2E8FA5\" stroke-opacity=\".6\" stroke-width=\"2\"/><text x=\"14\" y=\"18\" fill=\"#2E8FA5\" font-size=\"11\" font-family=\"-apple-system,BlinkMacSystemFont,'Noto Sans KR','Apple SD Gothic Neo','Malgun Gothic',sans-serif\">수면</text><path d=\"M34 364H330\" stroke=\"#F5A300\" stroke-opacity=\".35\" stroke-width=\"2\" stroke-dasharray=\"6 5\"/><text x=\"330\" y=\"380\" fill=\"#1B2A38\" font-size=\"11\" font-family=\"-apple-system,BlinkMacSystemFont,'Noto Sans KR','Apple SD Gothic Neo','Malgun Gothic',sans-serif\" text-anchor=\"end\">바닥층 (포인트)</text><path d=\"M92 27V300\" stroke=\"#1B2A38\" stroke-width=\"1.8\" stroke-opacity=\".8\"/><rect x=\"78\" y=\"44\" width=\"28\" height=\"7\" rx=\"3\" fill=\"#F5A300\"/><circle cx=\"120\" cy=\"47\" r=\"5\" fill=\"#1B2A38\"/><text x=\"138\" y=\"51\" fill=\"#1B2A38\" font-size=\"12.5\" font-weight=\"700\" font-family=\"-apple-system,BlinkMacSystemFont,'Noto Sans KR','Apple SD Gothic Neo','Malgun Gothic',sans-serif\">① 면사매듭 · 반달구슬</text><rect x=\"77\" y=\"84\" width=\"30\" height=\"44\" rx=\"14\" fill=\"#1B2A38\" stroke=\"#F5A300\" stroke-width=\"2.2\"/><rect x=\"79\" y=\"84\" width=\"26\" height=\"20\" rx=\"10\" fill=\"#F5A300\"/><text x=\"138\" y=\"104\" fill=\"#1B2A38\" font-size=\"12.5\" font-weight=\"700\" font-family=\"-apple-system,BlinkMacSystemFont,'Noto Sans KR','Apple SD Gothic Neo','Malgun Gothic',sans-serif\">② 구멍찌 (0.8~1.5호)</text><text x=\"138\" y=\"119\" fill=\"#33495C\" font-size=\"11\" font-family=\"-apple-system,BlinkMacSystemFont,'Noto Sans KR','Apple SD Gothic Neo','Malgun Gothic',sans-serif\">면사매듭에 위치 고정</text><rect x=\"82\" y=\"134\" width=\"20\" height=\"8\" rx=\"4\" fill=\"#2E8FA5\"/><text x=\"138\" y=\"143\" fill=\"#1B2A38\" font-size=\"12.5\" font-weight=\"700\" font-family=\"-apple-system,BlinkMacSystemFont,'Noto Sans KR','Apple SD Gothic Neo','Malgun Gothic',sans-serif\">③ 쿠션고무</text><ellipse cx=\"92\" cy=\"176\" rx=\"10\" ry=\"18\" fill=\"#2E8FA5\"/><text x=\"138\" y=\"174\" fill=\"#1B2A38\" font-size=\"12.5\" font-weight=\"700\" font-family=\"-apple-system,BlinkMacSystemFont,'Noto Sans KR','Apple SD Gothic Neo','Malgun Gothic',sans-serif\">④ 수중찌</text><text x=\"138\" y=\"189\" fill=\"#33495C\" font-size=\"11\" font-family=\"-apple-system,BlinkMacSystemFont,'Noto Sans KR','Apple SD Gothic Neo','Malgun Gothic',sans-serif\">바닥층까지 천천히 내려가게</text><circle cx=\"92\" cy=\"210\" r=\"6\" fill=\"none\" stroke=\"#1B2A38\" stroke-width=\"2.4\"/><text x=\"138\" y=\"214\" fill=\"#1B2A38\" font-size=\"12.5\" font-weight=\"700\" font-family=\"-apple-system,BlinkMacSystemFont,'Noto Sans KR','Apple SD Gothic Neo','Malgun Gothic',sans-serif\">⑤ 도래</text><path d=\"M92 216V288\" stroke=\"#1B2A38\" stroke-width=\"1.4\" stroke-dasharray=\"3 3\" stroke-opacity=\".8\"/><text x=\"138\" y=\"254\" fill=\"#1B2A38\" font-size=\"12.5\" font-weight=\"700\" font-family=\"-apple-system,BlinkMacSystemFont,'Noto Sans KR','Apple SD Gothic Neo','Malgun Gothic',sans-serif\">⑥ 목줄</text><circle cx=\"92\" cy=\"262\" r=\"2.6\" fill=\"#1B2A38\"/><circle cx=\"92\" cy=\"272\" r=\"2.6\" fill=\"#1B2A38\"/><circle cx=\"92\" cy=\"282\" r=\"2.6\" fill=\"#1B2A38\"/><text x=\"138\" y=\"281\" fill=\"#1B2A38\" font-size=\"12.5\" font-weight=\"700\" font-family=\"-apple-system,BlinkMacSystemFont,'Noto Sans KR','Apple SD Gothic Neo','Malgun Gothic',sans-serif\">⑦ 좁쌀봉돌</text><path d=\"M92 292q8 12 0 22q-8-6 0-22\" fill=\"none\" stroke=\"#1B2A38\" stroke-width=\"2.4\"/><ellipse cx=\"110\" cy=\"306\" rx=\"12\" ry=\"7\" fill=\"#EE6C8A\"/><text x=\"138\" y=\"312\" fill=\"#1B2A38\" font-size=\"12.5\" font-weight=\"700\" font-family=\"-apple-system,BlinkMacSystemFont,'Noto Sans KR','Apple SD Gothic Neo','Malgun Gothic',sans-serif\">⑧ 바늘 + 크릴</text><text x=\"16\" y=\"402\" fill=\"#33495C\" font-size=\"11.5\" font-family=\"-apple-system,BlinkMacSystemFont,'Noto Sans KR','Apple SD Gothic Neo','Malgun Gothic',sans-serif\">원줄 → ① → ② → ③ → ④ → ⑤ → ⑥ → ⑦ → ⑧ 순서</text></svg>",
  "d-horaegi": "<svg viewBox=\"0 0 360 262\" role=\"img\" aria-label=\"호래기 2단 채비 도해\"><rect width=\"360\" height=\"262\" rx=\"10\" fill=\"#EAF6FB\"/><circle cx=\"44\" cy=\"28\" r=\"72\" fill=\"url(#glowAmber)\"/><path d=\"M0 32H360\" stroke=\"#2E8FA5\" stroke-opacity=\".55\" stroke-width=\"2\"/><text x=\"12\" y=\"20\" fill=\"#1B2A38\" font-size=\"11\" font-family=\"-apple-system,BlinkMacSystemFont,'Noto Sans KR','Apple SD Gothic Neo','Malgun Gothic',sans-serif\">빛과 어둠의 경계</text><path d=\"M104 32V214\" stroke=\"#1B2A38\" stroke-width=\"1.6\" stroke-dasharray=\"5 5\" opacity=\".8\"/><path d=\"M196 0V118\" stroke=\"#1B2A38\" stroke-width=\"1.8\" stroke-opacity=\".8\"/><rect x=\"188\" y=\"54\" width=\"16\" height=\"26\" rx=\"6\" fill=\"#2E8FA5\"/><circle cx=\"196\" cy=\"67\" r=\"20\" fill=\"url(#glowMint)\"/><text x=\"216\" y=\"66\" fill=\"#2E8FA5\" font-size=\"12\" font-weight=\"700\" font-family=\"-apple-system,BlinkMacSystemFont,'Noto Sans KR','Apple SD Gothic Neo','Malgun Gothic',sans-serif\">케미 1개</text><circle cx=\"196\" cy=\"118\" r=\"6\" fill=\"none\" stroke=\"#F5A300\" stroke-width=\"2.4\"/><path d=\"M196 124V214\" stroke=\"#1B2A38\" stroke-width=\"1.6\" stroke-opacity=\".8\"/><path d=\"M196 126q34-14 62 4\" fill=\"none\" stroke=\"#1B2A38\" stroke-width=\"1.6\" stroke-opacity=\".8\"/><path d=\"M258 132V170\" stroke=\"#1B2A38\" stroke-width=\"1.6\" stroke-opacity=\".8\"/><ellipse cx=\"196\" cy=\"196\" rx=\"11\" ry=\"30\" fill=\"#EE6C8A\"/><path d=\"M196 226l-6 12M196 226v14M196 226l6 12\" stroke=\"#EE6C8A\" stroke-width=\"2\" fill=\"none\" stroke-linecap=\"round\"/><ellipse cx=\"258\" cy=\"182\" rx=\"6\" ry=\"15\" fill=\"#2E8FA5\"/><path d=\"M258 197l-4 10M258 197v11M258 197l4 10\" stroke=\"#2E8FA5\" stroke-width=\"1.8\" fill=\"none\" stroke-linecap=\"round\"/><text x=\"350\" y=\"238\" fill=\"#2E8FA5\" font-size=\"12\" font-weight=\"700\" font-family=\"-apple-system,BlinkMacSystemFont,'Noto Sans KR','Apple SD Gothic Neo','Malgun Gothic',sans-serif\" text-anchor=\"end\">위 옵빠이스테 1.2호</text><text x=\"132\" y=\"252\" fill=\"#1B2A38\" font-size=\"12\" font-weight=\"700\" font-family=\"-apple-system,BlinkMacSystemFont,'Noto Sans KR','Apple SD Gothic Neo','Malgun Gothic',sans-serif\" text-anchor=\"middle\">아래 에기 1.5~2호</text></svg>",
  "d-float": "<svg viewBox=\"0 0 360 258\" role=\"img\" aria-label=\"반유동과 전유동 구멍찌 비교 도해\"><rect width=\"360\" height=\"258\" rx=\"10\" fill=\"#EAF6FB\"/><path d=\"M180 12V246\" stroke=\"#1B2A38\" stroke-width=\"1.6\"/><path d=\"M0 62H360\" stroke=\"#2E8FA5\" stroke-opacity=\".55\" stroke-width=\"2\"/><text x=\"18\" y=\"26\" fill=\"#1B2A38\" font-size=\"12.5\" font-weight=\"800\" font-family=\"-apple-system,BlinkMacSystemFont,'Noto Sans KR','Apple SD Gothic Neo','Malgun Gothic',sans-serif\">반유동</text><text x=\"198\" y=\"26\" fill=\"#2E8FA5\" font-size=\"12.5\" font-weight=\"800\" font-family=\"-apple-system,BlinkMacSystemFont,'Noto Sans KR','Apple SD Gothic Neo','Malgun Gothic',sans-serif\">전유동</text><path d=\"M84 0V62\" stroke=\"#1B2A38\" stroke-width=\"1.8\" stroke-opacity=\".8\"/><rect x=\"70\" y=\"52\" width=\"28\" height=\"8\" rx=\"3\" fill=\"#F5A300\"/><ellipse cx=\"84\" cy=\"90\" rx=\"12\" ry=\"26\" fill=\"#1B2A38\" stroke=\"#F5A300\" stroke-width=\"2.2\"/><ellipse cx=\"84\" cy=\"74\" rx=\"12\" ry=\"12\" fill=\"#F5A300\"/><path d=\"M84 116C96 156 76 186 92 232\" fill=\"none\" stroke=\"#1B2A38\" stroke-width=\"1.8\" stroke-opacity=\".8\"/><circle cx=\"84\" cy=\"120\" r=\"4.6\" fill=\"#1B2A38\"/><rect x=\"80\" y=\"200\" width=\"10\" height=\"22\" rx=\"5\" fill=\"#2E8FA5\"/><text x=\"16\" y=\"248\" fill=\"#33495C\" font-size=\"11.5\" font-family=\"-apple-system,BlinkMacSystemFont,'Noto Sans KR','Apple SD Gothic Neo','Malgun Gothic',sans-serif\">면사매듭으로 위치 고정</text><path d=\"M270 0V96\" stroke=\"#1B2A38\" stroke-width=\"1.8\" stroke-opacity=\".8\"/><ellipse cx=\"270\" cy=\"96\" rx=\"12\" ry=\"24\" fill=\"#1B2A38\" stroke=\"#2E8FA5\" stroke-width=\"2.2\"/><ellipse cx=\"270\" cy=\"84\" rx=\"12\" ry=\"10\" fill=\"#2E8FA5\"/><path d=\"M270 120C256 160 282 188 264 224\" fill=\"none\" stroke=\"#1B2A38\" stroke-width=\"1.8\" stroke-opacity=\".8\"/><circle cx=\"270\" cy=\"132\" r=\"4.6\" fill=\"#1B2A38\"/><rect x=\"254\" y=\"216\" width=\"14\" height=\"24\" rx=\"6\" fill=\"#F5A300\"/><text x=\"198\" y=\"248\" fill=\"#33495C\" font-size=\"11.5\" font-family=\"-apple-system,BlinkMacSystemFont,'Noto Sans KR','Apple SD Gothic Neo','Malgun Gothic',sans-serif\">찌가 원줄을 자유롭게 통과</text><path d=\"M114 70q12-10 24 0\" fill=\"none\" stroke=\"#1B2A38\" stroke-width=\"1.8\" stroke-linecap=\"round\"/><path d=\"M236 70q12-10 24 0\" fill=\"none\" stroke=\"#2E8FA5\" stroke-width=\"1.8\" stroke-linecap=\"round\"/></svg>",
  "d-knots": "<svg viewBox=\"0 0 360 212\" role=\"img\" aria-label=\"직결·유니·팔로마 매듭 도해\"><rect width=\"360\" height=\"212\" rx=\"10\" fill=\"#EAF6FB\"/><path d=\"M120 14V198M240 14V198\" stroke=\"#1B2A38\" stroke-width=\"1.6\"/><text x=\"60\" y=\"34\" fill=\"#1B2A38\" font-size=\"12.5\" font-weight=\"800\" font-family=\"-apple-system,BlinkMacSystemFont,'Noto Sans KR','Apple SD Gothic Neo','Malgun Gothic',sans-serif\" text-anchor=\"middle\">직결매듭</text><text x=\"180\" y=\"34\" fill=\"#1B2A38\" font-size=\"12.5\" font-weight=\"800\" font-family=\"-apple-system,BlinkMacSystemFont,'Noto Sans KR','Apple SD Gothic Neo','Malgun Gothic',sans-serif\" text-anchor=\"middle\">유니매듭</text><text x=\"300\" y=\"34\" fill=\"#1B2A38\" font-size=\"12.5\" font-weight=\"800\" font-family=\"-apple-system,BlinkMacSystemFont,'Noto Sans KR','Apple SD Gothic Neo','Malgun Gothic',sans-serif\" text-anchor=\"middle\">팔로마매듭</text><path d=\"M60 48V96C36 104 84 116 60 128C40 138 78 150 60 162V182\" fill=\"none\" stroke=\"#1B2A38\" stroke-width=\"3.4\" stroke-linecap=\"round\"/><path d=\"M60 96C82 106 38 120 60 130\" fill=\"none\" stroke=\"#2E8FA5\" stroke-width=\"3.4\" stroke-linecap=\"round\"/><path d=\"M180 48V84\" stroke=\"#1B2A38\" stroke-width=\"3.4\" stroke-linecap=\"round\"/><g fill=\"none\" stroke=\"#2E8FA5\" stroke-width=\"3.2\" stroke-linecap=\"round\"><path d=\"M180 84q-24 6-24 18q0 12 24 18q24-6 24-18q0-12-24-18\"/><path d=\"M180 84q-16 10-16 34q0 10 16 16q16-6 16-16q0-24-16-34\"/><path d=\"M180 84q-8 16-8 52q0 8 8 12q8-4 8-12q0-36-8-52\"/></g><path d=\"M180 152V184\" stroke=\"#1B2A38\" stroke-width=\"3.4\" stroke-linecap=\"round\"/><circle cx=\"180\" cy=\"152\" r=\"6\" fill=\"none\" stroke=\"#1B2A38\" stroke-width=\"2.4\"/><path d=\"M300 48V74\" stroke=\"#1B2A38\" stroke-width=\"3.4\" stroke-linecap=\"round\"/><circle cx=\"300\" cy=\"84\" r=\"11\" fill=\"none\" stroke=\"#1B2A38\" stroke-width=\"2.6\"/><path d=\"M300 74C280 96 320 112 300 138C286 154 314 166 300 184\" fill=\"none\" stroke=\"#2E8FA5\" stroke-width=\"3.4\" stroke-linecap=\"round\"/><path d=\"M300 74C320 96 280 112 300 138\" fill=\"none\" stroke=\"#1B2A38\" stroke-width=\"3.4\" stroke-linecap=\"round\"/><text x=\"60\" y=\"204\" fill=\"#33495C\" font-size=\"10.5\" font-family=\"-apple-system,BlinkMacSystemFont,'Noto Sans KR','Apple SD Gothic Neo','Malgun Gothic',sans-serif\" text-anchor=\"middle\">빠른 연결</text><text x=\"180\" y=\"204\" fill=\"#33495C\" font-size=\"10.5\" font-family=\"-apple-system,BlinkMacSystemFont,'Noto Sans KR','Apple SD Gothic Neo','Malgun Gothic',sans-serif\" text-anchor=\"middle\">도래 · 바늘 · 잇기</text><text x=\"300\" y=\"204\" fill=\"#33495C\" font-size=\"10.5\" font-family=\"-apple-system,BlinkMacSystemFont,'Noto Sans KR','Apple SD Gothic Neo','Malgun Gothic',sans-serif\" text-anchor=\"middle\">두 가닥으로 강하게</text></svg>",
  "d-tide": "<svg viewBox=\"0 0 360 232\" role=\"img\" aria-label=\"물때(만조·간조·들물·날물·사리·조금) 도해\"><rect width=\"360\" height=\"232\" rx=\"10\" fill=\"#EAF6FB\"/><path d=\"M16 148C46 62 94 62 124 148C154 220 202 220 232 148C262 62 310 62 340 148\" fill=\"none\" stroke=\"#2E8FA5\" stroke-width=\"3.6\" stroke-linecap=\"round\"/><path d=\"M16 148C46 62 94 62 124 148C154 220 202 220 232 148C262 62 310 62 340 148V210H16Z\" fill=\"#2E8FA5\" opacity=\".12\"/><path d=\"M14 148H346\" stroke=\"#33495C\" stroke-opacity=\".3\" stroke-width=\"1.6\" stroke-dasharray=\"4 6\"/><text x=\"69\" y=\"50\" fill=\"#1B2A38\" font-size=\"11.5\" font-weight=\"700\" font-family=\"-apple-system,BlinkMacSystemFont,'Noto Sans KR','Apple SD Gothic Neo','Malgun Gothic',sans-serif\" text-anchor=\"middle\">만조</text><text x=\"178\" y=\"221\" fill=\"#2E8FA5\" font-size=\"11.5\" font-weight=\"700\" font-family=\"-apple-system,BlinkMacSystemFont,'Noto Sans KR','Apple SD Gothic Neo','Malgun Gothic',sans-serif\" text-anchor=\"middle\">간조</text><text x=\"69\" y=\"126\" fill=\"#33495C\" font-size=\"11\" font-family=\"-apple-system,BlinkMacSystemFont,'Noto Sans KR','Apple SD Gothic Neo','Malgun Gothic',sans-serif\" text-anchor=\"middle\">들물 ↑</text><text x=\"178\" y=\"130\" fill=\"#33495C\" font-size=\"11\" font-family=\"-apple-system,BlinkMacSystemFont,'Noto Sans KR','Apple SD Gothic Neo','Malgun Gothic',sans-serif\" text-anchor=\"middle\">날물 ↓</text><text x=\"286\" y=\"112\" fill=\"#1B2A38\" font-size=\"11\" font-weight=\"700\" font-family=\"-apple-system,BlinkMacSystemFont,'Noto Sans KR','Apple SD Gothic Neo','Malgun Gothic',sans-serif\" text-anchor=\"middle\">사리: 물살 셈</text><text x=\"286\" y=\"176\" fill=\"#1B2A38\" font-size=\"11\" font-weight=\"700\" font-family=\"-apple-system,BlinkMacSystemFont,'Noto Sans KR','Apple SD Gothic Neo','Malgun Gothic',sans-serif\" text-anchor=\"middle\">조금: 물살 약함</text><circle cx=\"69\" cy=\"76\" r=\"5\" fill=\"#F5A300\"/><circle cx=\"178\" cy=\"201\" r=\"5\" fill=\"#F5A300\"/><circle cx=\"294\" cy=\"76\" r=\"5\" fill=\"#F5A300\"/><circle cx=\"320\" cy=\"201\" r=\"5\" fill=\"#F5A300\"/></svg>",
  "d-galchi": "<svg viewBox=\"0 0 360 260\" role=\"img\" aria-label=\"갈치 텐빈 지그와 스틸와이어 채비 도해\"><rect width=\"360\" height=\"260\" rx=\"10\" fill=\"#EAF6FB\"/><circle cx=\"300\" cy=\"34\" r=\"74\" fill=\"url(#glowAmber)\"/><text x=\"344\" y=\"28\" fill=\"#1B2A38\" font-size=\"11\" font-weight=\"700\" font-family=\"-apple-system,BlinkMacSystemFont,'Noto Sans KR','Apple SD Gothic Neo','Malgun Gothic',sans-serif\" text-anchor=\"end\">집어등 불빛 아래</text><path d=\"M70 0V44\" stroke=\"#1B2A38\" stroke-width=\"1.8\" stroke-opacity=\".8\"/><path d=\"M70 44V96\" stroke=\"#33495C\" stroke-width=\"4\"/><path d=\"M70 44V96\" stroke=\"#2E8FA5\" stroke-width=\"1.4\" stroke-dasharray=\"4 4\"/><text x=\"86\" y=\"74\" fill=\"#2E8FA5\" font-size=\"12\" font-weight=\"700\" font-family=\"-apple-system,BlinkMacSystemFont,'Noto Sans KR','Apple SD Gothic Neo','Malgun Gothic',sans-serif\">스틸와이어 (필수)</text><path d=\"M70 96L56 164L70 214L84 164Z\" fill=\"#FFFFFF\" stroke=\"#2E8FA5\" stroke-width=\"2\"/><path d=\"M56 164L70 172L84 164\" fill=\"none\" stroke=\"#F5A300\" stroke-width=\"3\"/><g fill=\"none\" stroke=\"#1B2A38\" stroke-width=\"2.2\"><path d=\"M70 214q-13 13-22 5\"/><path d=\"M70 214q13 13 22 5\"/><path d=\"M70 214v20\"/></g><path d=\"M96 150q16-10 30 2q-12 12-30-2z\" fill=\"#EE6C8A\" opacity=\".9\"/><text x=\"132\" y=\"158\" fill=\"#1B2A38\" font-size=\"11.5\" font-family=\"-apple-system,BlinkMacSystemFont,'Noto Sans KR','Apple SD Gothic Neo','Malgun Gothic',sans-serif\">꽁치·고등어 살 생미끼</text><text x=\"86\" y=\"186\" fill=\"#33495C\" font-size=\"11\" font-family=\"-apple-system,BlinkMacSystemFont,'Noto Sans KR','Apple SD Gothic Neo','Malgun Gothic',sans-serif\">텐빈 지그 (30~60g)</text><text x=\"86\" y=\"202\" fill=\"#33495C\" font-size=\"10.5\" font-family=\"-apple-system,BlinkMacSystemFont,'Noto Sans KR','Apple SD Gothic Neo','Malgun Gothic',sans-serif\">또는 지그헤드 + 웜</text><path d=\"M232 196q40-26 84-12q-30 26-84 12z\" fill=\"#2E8FA5\" opacity=\".34\"/><path d=\"M232 196q22-12 44-8\" fill=\"none\" stroke=\"#2E8FA5\" stroke-opacity=\".7\" stroke-width=\"2\"/><text x=\"344\" y=\"228\" fill=\"#33495C\" font-size=\"11\" font-family=\"-apple-system,BlinkMacSystemFont,'Noto Sans KR','Apple SD Gothic Neo','Malgun Gothic',sans-serif\" text-anchor=\"end\">갈치는 이빨이 날카로워</text><text x=\"344\" y=\"244\" fill=\"#33495C\" font-size=\"11\" font-family=\"-apple-system,BlinkMacSystemFont,'Noto Sans KR','Apple SD Gothic Neo','Malgun Gothic',sans-serif\" text-anchor=\"end\">목줄을 잘라먹습니다</text></svg>"
};
var CATS = [
  { k:'all', label:'전체' },
  { k:'winter', label:'겨울' },
  { k:'warm', label:'봄·여름·가을' },
  { k:'species', label:'어종별' },
  { k:'basics', label:'채비·기초' }
];
var GUIDE_ART_FALLBACK = { 1:'sc-lure', 2:'sc-float', 3:'sc-egi' };
var TOOLDATA = {
  "checklists": {
    "float": {
      "name": "찌낚시",
      "icon": "🎣",
      "items": [
        "낚싯대 · 릴 (호수에 맞는 채비)",
        "구멍찌(막대찌) · 봉돌 · 좌대",
        "목줄(카본) · 바늘 여분",
        "미끼(청갯지렁이·크릴·생새우)",
        "집게 · 가위 · 라인커터",
        "장갑 · 타월 · 손수건",
        "구명조끼",
        "헤드랜턴 · 여분 배터리",
        "스파이크 신발(미끄럼 방지)",
        "물 · 간식 · 쓰레기 봉투",
        "방수 외투 · 방한 장갑",
        "보조 릴 · 스풀 여분"
      ]
    },
    "lure": {
      "name": "루어",
      "icon": "🐟",
      "items": [
        "루어대 · 스피닝 릴",
        "PE 원줄 · 카본 목줄",
        "지그헤드 · 웜 · 미노우 · 메탈",
        "루어박스 · 태클백",
        "펜치 · 라인커터 · 훅 리무버",
        "랜딩툴 · 네트(또는 고기 집게)",
        "구명조끼",
        "헤드랜턴 · 여분 배터리",
        "스파이크 신발",
        "물 · 간식 · 쓰레기 봉투",
        "장갑 · 기능성 의류",
        "미끼(생미끼) · 웜 여분"
      ]
    },
    "surf": {
      "name": "원투",
      "icon": "🌊",
      "items": [
        "원투대 · 원투 릴",
        "원투줄(나일론 4~8호) · 충격 목줄",
        "봉돌 · 도래 · 유동채비(2~3단)",
        "바늘 · 바늘 묶음 여분",
        "갯지렁이 · 미끼(새우·청갯지렁이)",
        "원투 받침대 · 삼각대",
        "집게 · 가위 · 바늘 빼는 도구",
        "구명조끼",
        "헤드랜턴 · 랜턴",
        "스파이크 신발",
        "물 · 간식 · 쓰레기 봉투",
        "방수 외투 · 방한 장갑"
      ]
    },
    "eging": {
      "name": "에깅",
      "icon": "🦑",
      "items": [
        "에깅대 (Eging 전용 로드)",
        "2500번 릴 · PE 0.6~0.8호",
        "카본 목줄 3~4호",
        "에기(2.5~3.5호) 여러 색",
        "채비집 · 에기 반사 스티커 여분",
        "랜딩툴 · 에기 제거 도구",
        "집어등(확정 전 허용 여부 확인)",
        "구명조끼",
        "헤드랜턴 · 여분 배터리",
        "스파이크 신발",
        "물 · 간식 · 쓰레기 봉투",
        "장갑 · 방수 외투"
      ]
    }
  },
  "knots": [
    {
      "name": "직결 매듭",
      "use": "원줄과 목줄을 도래 없이 한 번에",
      "strength": "약 85~90%",
      "steps": [
        "원줄과 목줄을 나란히 겹쳐 잡기",
        "겹친 부분 위로 목줄로 4~5번 감기",
        "원줄 쪽 고리로 목줄 끝을 통과시켜 조이기",
        "물을 묻혀 천천히 당겨 마무리"
      ],
      "tip": "감은 뒤 반드시 물이나 침을 묻혀 조이면 마찰열로 약해지는 걸 줄여요."
    },
    {
      "name": "유니 매듭",
      "use": "도래·바늘·스냅에 줄을 연결할 때",
      "strength": "약 80~85%",
      "steps": [
        "줄을 지시물에 통과시켜 고리 만들기",
        "줄 끝으로 고리 안쪽을 지시물 옆에서 5~6번 감기",
        "줄 끝을 처음 고리에 통과",
        "물을 묻혀 천천히 조이고 줄 끝을 정리"
      ],
      "tip": "감기는 횟수는 굵을수록 줄여요(굵은 줄 4회, 가는 줄 6회)."
    },
    {
      "name": "팔로마 매듭",
      "use": "바늘·스냅·도래를 빠르게 묶을 때",
      "strength": "약 90~95%",
      "steps": [
        "줄을 반으로 접어 지시물에 고리로 걸기",
        "접힌 줄로 지시물을 한 번 감아 되돌리기",
        "줄 끝 두 가닥을 고리 안에 넣기",
        "물을 묻혀 두 가닥을 함께 당기기"
      ],
      "tip": "두 가닥을 같이 당기면 1~2mm는 동시에 단단히 조여져 간단하고 튼튼해요."
    }
  ],
  "lines": {
    "note": "제조사·제품(K·kg 표기)에 따라 강도와 직경이 달라요. 아래는 일반적인 제품의 참고값이에요.",
    "waterRefraction": 1.33,
    "types": {
      "pe": {
        "name": "PE(합사)",
        "density": 0.97,
        "densityText": "부력 성향(물에 뜸)",
        "stretch": "0~5%",
        "stretchText": "신축 거의 없음 — 입질·바닥 느낌 예민",
        "refraction": 1.49,
        "visibility": "가장 잘 보임 (물과 굴절률 차 큼)",
        "use": "루어·에깅·지깅 원줄. 같은 호수에서 가장 가늘고 강해요.",
        "sizes": {
          "0.4": [
            0.104,
            2.2,
            2.8
          ],
          "0.6": [
            0.128,
            3.5,
            4.3
          ],
          "0.8": [
            0.148,
            5,
            6
          ],
          "1.0": [
            0.165,
            7,
            8.2
          ],
          "1.2": [
            0.185,
            8.8,
            10.2
          ],
          "1.5": [
            0.205,
            11,
            13
          ],
          "2.0": [
            0.235,
            15,
            17.5
          ],
          "2.5": [
            0.26,
            19,
            21.5
          ],
          "3.0": [
            0.285,
            22,
            25
          ]
        }
      },
      "carbon": {
        "name": "카본(플루오로카본)",
        "density": 1.78,
        "densityText": "침력 강함(물에 가라앉음)",
        "stretch": "10~15%",
        "stretchText": "신축 적음 — 예민하고 내마모성 좋음",
        "refraction": 1.42,
        "visibility": "가장 안 보임 (물과 굴절률 차 작음)",
        "use": "목줄(쇼크리더) 전용. 바닥·갯바위 마찰에 강해요.",
        "sizes": {
          "0.6": [
            0.128,
            2,
            2.5
          ],
          "0.8": [
            0.148,
            2.8,
            3.4
          ],
          "1.0": [
            0.165,
            3.8,
            4.6
          ],
          "1.5": [
            0.205,
            6,
            7.2
          ],
          "2.0": [
            0.235,
            8.5,
            10
          ],
          "2.5": [
            0.26,
            10.5,
            12
          ],
          "3.0": [
            0.285,
            12.5,
            14.5
          ],
          "4.0": [
            0.33,
            17,
            19
          ],
          "5.0": [
            0.37,
            21,
            23
          ]
        }
      },
      "nylon": {
        "name": "나일론",
        "density": 1.14,
        "densityText": "거의 중성(약하게 가라앉음)",
        "stretch": "20~30%",
        "stretchText": "신축 큼 — 충격 흡수·트러블 적음",
        "refraction": 1.53,
        "visibility": "잘 보임 (물과 굴절률 차 큼)",
        "use": "초보 입문·원투·찌낚시 원줄. 저렴하고 다루기 쉬워요.",
        "sizes": {
          "0.6": [
            0.128,
            1.2,
            1.7
          ],
          "0.8": [
            0.148,
            1.7,
            2.3
          ],
          "1.0": [
            0.165,
            2.3,
            3
          ],
          "1.5": [
            0.205,
            3.6,
            4.5
          ],
          "2.0": [
            0.235,
            5,
            6
          ],
          "2.5": [
            0.26,
            6.2,
            7.4
          ],
          "3.0": [
            0.285,
            8,
            9.2
          ],
          "4.0": [
            0.33,
            10.5,
            12
          ],
          "5.0": [
            0.37,
            13.5,
            15.5
          ],
          "6.0": [
            0.405,
            16,
            18.5
          ],
          "8.0": [
            0.47,
            22,
            24.5
          ]
        }
      }
    }
  }
};
window.DAWN_GUIDES = GUIDES_DB;
window.DAWN_DIAGRAMS = DIAGRAMS;
window.DAWN_CATS = CATS;
window.DAWN_GUIDE_ART_FALLBACK = GUIDE_ART_FALLBACK;
window.DAWN_TOOLDATA = TOOLDATA;
})();
