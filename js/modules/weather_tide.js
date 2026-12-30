/* ═══════════════════════════════════════════════════════════════
   새벽출조 v3 · 날씨·물때 모듈 (weather_tide.js)
   - Open-Meteo Forecast + Marine API 실시간 7일·시간별 (바람/돌풍/파고/기온/강수)
   - 자체 음력 물때(사리·조금·만조·간조 간이 예보)
   - Canvas 24시간 / 7일 그래프
   - 0~100 새벽출조 지수 + 이유 보기
   - 15분 캐시 / 오프라인 폴백
   ═══════════════════════════════════════════════════════════════ */
window.DawnWeather = (function(){
'use strict';

var CFG = window.DAWN_CONFIG, DU = window.DU, REGIONS = window.DAWN_REGIONS || [];
var $ = DU.$, $$ = DU.$$, esc = DU.esc, fmtNum = DU.fmtNum, pad2 = DU.pad2;

var WX_KEY_PREFIX = 'dawn.wx.v3.';
var REGION_KEY = 'dawn.region.v3';
var SPOT_KEY = 'dawn.spot.v3';
var WX_TTL = 15 * 60 * 1000;

var state = {
  active: null, spotMode: false,
  regionId: 'sokcho',
  fc: null, marine: null, fetchedAt: 0,
  loading: false, loaded: false, err: null, stale: false,
  tide: null, calc: null,
  reqSeq: 0
};

/* ═══════════ 달 · 물때 (자체 간이 계산, 오프라인 OK) ═══════════ */
var SYNODIC = 29.530588853;
/* 음력 초하루(음력 1일)의 양력 날짜 — 한국천문연구원(KASI) 월력요항 2026·2027년 음력표 기준(KST) */
var LUNAR_MONTH_STARTS = [
  '2025-12-20', /* 음 2025-11-01 */
  '2026-01-19', /* 음 2025-12-01 */
  '2026-02-17', /* 음 2026-01-01 */
  '2026-03-19',
  '2026-04-17',
  '2026-05-17',
  '2026-06-15',
  '2026-07-14',
  '2026-08-13',
  '2026-09-11',
  '2026-10-11',
  '2026-11-09',
  '2026-12-09', /* 음 2026-11-01 → 12-30 = 음 11/22 */
  '2027-01-08',
  '2027-02-07',
  '2027-03-08',
  '2027-04-07',
  '2027-05-06',
  '2027-06-05',
  '2027-07-04',
  '2027-08-02',
  '2027-09-01',
  '2027-09-30',
  '2027-10-29',
  '2027-11-28',
  '2027-12-28',
  '2028-01-27'  /* 음 2028-01-01 (표 끝 기준점) */
];
var LUNAR_START_DAYS = LUNAR_MONTH_STARTS.map(function(iso){
  var p = iso.split('-');
  return Math.floor(Date.UTC(+p[0], +p[1] - 1, +p[2]) / 86400000);
});
function lunarDayForDate(dateObj){
  var day = Math.floor(Date.UTC(dateObj.getFullYear(), dateObj.getMonth(), dateObj.getDate()) / 86400000);
  var idx = -1;
  for (var i = 0; i < LUNAR_START_DAYS.length; i++){
    if (LUNAR_START_DAYS[i] <= day) idx = i; else break;
  }
  if (idx < 0) return 0;
  var ld = day - LUNAR_START_DAYS[idx] + 1;
  return (ld >= 1 && ld <= 30) ? ld : 0;
}
function tideTypeOfLunarDay(ld){
  if (ld <= 2 || (ld >= 14 && ld <= 17) || ld >= 29) return '사리';
  if ((ld >= 6 && ld <= 9) || (ld >= 21 && ld <= 24)) return '조금';
  return '중물때';
}
function phaseOfFrac(frac){
  if (frac < 0.025 || frac > 0.975) return '삭(신월)';
  if (frac < 0.21) return '초승달';
  if (frac < 0.29) return '상현달';
  if (frac < 0.46) return '차오르는 달';
  if (frac < 0.54) return '보름달(망)';
  if (frac < 0.71) return '기우는 달';
  if (frac < 0.79) return '하현달';
  return '그믐달';
}
function moonInfo(nowMs){
  var syn = SYNODIC;
  var ref = Date.UTC(2000, 0, 6, 18, 14, 0);
  var age = ((((nowMs - ref) / 86400000) % syn) + syn) % syn;
  var frac = age / syn;
  var illum = Math.round((1 - Math.cos(2 * Math.PI * frac)) / 2 * 100);
  var phase = phaseOfFrac(frac);
  var tide;
  if (frac < 0.07 || frac > 0.93 || Math.abs(frac - 0.5) < 0.07) tide = '사리';
  else if (Math.abs(frac - 0.25) < 0.07 || Math.abs(frac - 0.75) < 0.07) tide = '조금';
  else tide = '중물때';
  var lunarDay = Math.floor(age) + 1;
  if (lunarDay > 30) lunarDay = 30;
  return { age: age, frac: frac, illum: illum, phase: phase, tide: tide, lunarDay: lunarDay };
}
/* 그 날짜(KST) 기준 달·물때 — 홈 카드와 물때 계산기가 함께 쓰는 유일한 기준 */
function moonInfoForDate(dateObj){
  var ms = Date.UTC(dateObj.getFullYear(), dateObj.getMonth(), dateObj.getDate(), 3, 0, 0); /* KST 정오 */
  var m = moonInfo(ms);
  var ld = lunarDayForDate(dateObj);
  if (ld > 0){
    m.lunarDay = ld;
    m.tide = tideTypeOfLunarDay(ld);
    m.frac = ((ld - 1) + 0.5) / SYNODIC;
    m.illum = Math.round((1 - Math.cos(2 * Math.PI * m.frac)) / 2 * 100);
    m.phase = phaseOfFrac(m.frac);
  }
  return m;
}
function tideTimes(lunarDay, shift){
  var period = 12.42;
  var base = (((lunarDay * 0.8 + (shift || 0)) % period) + period) % period;
  function fmt(h){
    h = ((h % 24) + 24) % 24;
    var hh = Math.floor(h), mm = Math.round((h - hh) * 60);
    if (mm === 60){ hh = (hh + 1) % 24; mm = 0; }
    return pad2(hh) + ':' + pad2(mm);
  }
  return {
    high: [fmt(base), fmt(base + period)],
    low: [fmt(base + period / 2), fmt(base + period * 1.5)]
  };
}
function tideForDate(iso, shift){
  var d = DU.isoToDate(iso) || DU.kstDateObj();
  var m = moonInfoForDate(d);
  var tt = tideTimes(m.lunarDay, shift || 0);
  return { date: iso, lunarDay: m.lunarDay, tide: m.tide, phase: m.phase, illum: m.illum, frac: m.frac, high: tt.high, low: tt.low };
}
function moonSvgHTML(frac){
  var r = 15, cx = 22, cy = 22;
  var waning = frac > 0.5;
  var f = waning ? (1 - frac) : frac;
  var inner = '<path d="M' + cx + ' ' + (cy - r) + ' A ' + r + ' ' + r + ' 0 0 1 ' + cx + ' ' + (cy + r) + ' Z" fill="#FFD43B"/>';
  var rx = Math.min(r - 2.5, Math.abs(r * Math.cos(2 * Math.PI * f))).toFixed(1);
  if (f <= 0.25) inner += '<ellipse cx="' + cx + '" cy="' + cy + '" rx="' + rx + '" ry="' + r + '" fill="#DCEBF2"/>';
  else inner += '<ellipse cx="' + cx + '" cy="' + cy + '" rx="' + rx + '" ry="' + r + '" fill="#FFD43B"/>';
  var tr = waning ? ' transform="translate(44,0) scale(-1,1)"' : '';
  var s = '<circle cx="' + cx + '" cy="' + cy + '" r="' + (r + 3) + '" fill="#EAF6FB" stroke="#1B2A38" stroke-width="1.6"/>';
  s += '<circle cx="' + cx + '" cy="' + cy + '" r="' + r + '" fill="#DCEBF2"/>';
  s += '<g' + tr + '>' + inner + '</g>';
  s += '<circle cx="' + cx + '" cy="' + cy + '" r="' + r + '" fill="none" stroke="#1B2A38" stroke-width="1.5"/>';
  return s;
}

/* ═══════════ 새벽출조 지수 ═══════════ */
function wcInfo(code){
  code = +code;
  if (code === 0) return { t:'맑음', e:'☀️' };
  if (code === 1 || code === 2) return { t:'구름 조금', e:'🌤️' };
  if (code === 3) return { t:'흐림', e:'☁️' };
  if (code === 45 || code === 48) return { t:'안개', e:'🌫️' };
  if (code >= 51 && code <= 57) return { t:'이슬비', e:'🌦️' };
  if (code >= 61 && code <= 67) return { t:'비', e:'🌧️' };
  if (code >= 71 && code <= 77) return { t:'눈', e:'🌨️' };
  if (code >= 80 && code <= 82) return { t:'소나기', e:'🌦️' };
  if (code === 85 || code === 86) return { t:'눈 소나기', e:'🌨️' };
  if (code >= 95) return { t:'뇌우', e:'⛈️' };
  return { t:'날씨', e:'🌤️' };
}
function scoreWx(w, tideType, sea){
  var parts = [];
  var wind = w.wind, gust = w.gust, precip = w.precip, temp = w.temp, wave = w.wave;
  var pts, note;
  /* 풍속 25 */
  if (wind <= 2){ pts = 25; note = '거의 잔잔해요 — 채비 운영이 편해요'; }
  else if (wind <= 3.5){ pts = 21; note = '던지기 좋은 바람이에요'; }
  else if (wind <= 5){ pts = 16; note = '약간 부는 편 — 가벼운 채비는 날림 주의'; }
  else if (wind <= 7){ pts = 10; note = '바람이 꽤 붑니다 — 무거운 채비·바람을 등진 자리'; }
  else if (wind <= 9){ pts = 5; note = '강풍 주의 — 갯바위·테트라포드는 위험해요'; }
  else { pts = 1; note = '매우 강한 바람 — 출조를 미루는 게 좋아요'; }
  parts.push({ k:'풍속', v: fmtNum(wind) + ' m/s', pts: pts, max: 25, note: note });
  /* 돌풍 12 */
  if (gust == null || isNaN(gust)){ pts = 8; note = '돌풍 정보 없음'; }
  else if (gust <= 4){ pts = 12; note = '돌풍 걱정 없어요'; }
  else if (gust <= 6){ pts = 10; note = '가끔 살짝 부는 정도'; }
  else if (gust <= 9){ pts = 7; note = '돌풍에 채비가 날릴 수 있어요'; }
  else if (gust <= 12){ pts = 4; note = '돌풍이 강해요 — 안전거리 확보'; }
  else { pts = 1; note = '돌풍 매우 강함 — 출조 중단 검토'; }
  parts.push({ k:'돌풍', v: (gust == null || isNaN(gust)) ? '—' : fmtNum(gust) + ' m/s', pts: pts, max: 12, note: note });
  /* 강수 20 */
  if (precip <= 0.05){ pts = 20; note = '비 소식 없어요'; }
  else if (precip <= 0.5){ pts = 15; note = '아주 약한 비/눈 가능 — 방수 외투'; }
  else if (precip <= 2){ pts = 9; note = '비·눈이 제법 옵니다 — 미끄럼 주의'; }
  else if (precip <= 5){ pts = 4; note = '강수량이 많아요 — 우천 출조는 피하세요'; }
  else { pts = 1; note = '강한 비·눈 — 출조를 미루세요'; }
  parts.push({ k:'강수', v: fmtNum(precip) + ' mm', pts: pts, max: 20, note: note });
  /* 파고 15 */
  if (wave == null || isNaN(wave)){ pts = 10; note = '파고 정보를 받지 못했어요 — 해상 예보를 직접 확인하세요'; }
  else if (wave <= 0.3){ pts = 15; note = '바다가 잔잔해요'; }
  else if (wave <= 0.6){ pts = 13; note = '파고가 낮아요'; }
  else if (wave <= 1.0){ pts = 10; note = '파고 보통 — 방파제 끝·갯바위는 주의'; }
  else if (wave <= 1.5){ pts = 6; note = '파도가 높아요 — 갯바위 출조는 신중히'; }
  else if (wave <= 2.0){ pts = 3; note = '높은 파도 — 안전한 곳만'; }
  else { pts = 0; note = '매우 높은 파도 — 출조하지 마세요'; }
  parts.push({ k:'파고', v: (wave == null || isNaN(wave)) ? '—' : fmtNum(wave) + ' m', pts: pts, max: 15, note: note });
  /* 기온 12 */
  if (temp >= 10 && temp <= 22){ pts = 12; note = '입고 조작하기 딱 좋은 기온'; }
  else if ((temp >= 5 && temp < 10) || (temp > 22 && temp <= 26)){ pts = 10; note = '조끼·얇은 외투면 괜찮아요'; }
  else if ((temp >= 0 && temp < 5) || (temp > 26 && temp <= 30)){ pts = 7; note = temp < 5 ? '손이 시릴 수 있어요 — 장갑 필수' : '더워요 — 물·모자 챙기세요'; }
  else if ((temp >= -3 && temp < 0) || (temp > 30)){ pts = 4; note = temp < 0 ? '영하 — 방한 장비 필수' : '무더위 — 체력 관리'; }
  else { pts = 2; note = '매우 추워요 — 무리한 출조는 금물'; }
  parts.push({ k:'기온', v: fmtNum(temp) + ' °C', pts: pts, max: 12, note: note });
  /* 물때 8 */
  if (tideType === '사리'){ pts = sea === '동해' ? 6 : 8; note = '사리 — 물살이 셉니다. 봉돌·구멍찌를 무겁게' + (sea === '동해' ? ' (동해는 조차가 작아 영향 적음)' : ''); }
  else if (tideType === '조금'){ pts = 5; note = '조금 — 물살이 약합니다. 가벼운 채비로' + (sea === '동해' ? ' (동해는 조차가 작아 영향 적음)' : ''); }
  else { pts = sea === '동해' ? 6 : 7; note = '중물때 — 무난한 물살'; }
  parts.push({ k:'물때', v: tideType, pts: pts, max: 8, note: note });
  var total = 0, max = 0;
  parts.forEach(function(p){ total += p.pts; max += p.max; });
  var score = Math.max(0, Math.min(100, Math.round(total / max * 100)));
  return { parts: parts, total: total, max: max, score: score };
}
function gradeOf(score){
  if (score >= 80) return { t:'출조 호조', s:'호조', c:'#1F9D6B', msg:'지금 조건이면 새벽출조 좋아요!' };
  if (score >= 65) return { t:'출조 무난', s:'무난', c:'#2E8FA5', msg:'무난해요. 바람만 한 번 더 확인하세요.' };
  if (score >= 50) return { t:'조건 보통', s:'보통', c:'#F2B700', msg:'할 수는 있지만 바람·파도를 꼭 확인하세요.' };
  if (score >= 35) return { t:'신중 검토', s:'주의', c:'#C77700', msg:'조건이 좋지 않아요. 안전한 포인트만 고려하세요.' };
  return { t:'오늘은 쉬어가기', s:'쉼', c:'#D64545', msg:'바다가 험해요. 오늘은 쉬어가는 것도 좋아요.' };
}
function barColor(score){
  if (score >= 80) return '#1F9D6B';
  if (score >= 65) return '#2E8FA5';
  if (score >= 50) return '#F2B700';
  if (score >= 35) return '#C77700';
  return '#D64545';
}
function hourlyValue(fc, marine, key){
  if (!fc || !fc.hourly || !fc.hourly.time) return null;
  var idx = fc.hourly.time.indexOf(key);
  if (idx < 0) return null;
  var h = fc.hourly;
  var w = {
    wind: h.wind_speed_10m ? h.wind_speed_10m[idx] : null,
    gust: h.wind_gusts_10m ? h.wind_gusts_10m[idx] : null,
    precip: h.precipitation ? h.precipitation[idx] : null,
    temp: h.temperature_2m ? h.temperature_2m[idx] : null,
    code: h.weather_code ? h.weather_code[idx] : null,
    wave: null
  };
  if (marine && marine.hourly && marine.hourly.time && marine.hourly.wave_height){
    var mi = marine.hourly.time.indexOf(key);
    if (mi >= 0) w.wave = marine.hourly.wave_height[mi];
  }
  return w;
}
function startIdxOf(fc, nowKey){
  var t = fc.hourly.time, i;
  var idx = t.indexOf(nowKey);
  if (idx >= 0) return idx;
  for (i = 0; i < t.length; i++){ if (t[i] >= nowKey) return i; }
  return -1;
}
function buildWindows(fc, marine, act, tideType){
  var out = [];
  if (!fc || !fc.hourly || !fc.hourly.time) return out;
  var nowKey = DU.kstHourKey();
  var start = startIdxOf(fc, nowKey);
  if (start < 0) return out;
  var hours = [], i;
  for (i = start; i < Math.min(start + 30, fc.hourly.time.length); i++){
    var w = hourlyValue(fc, marine, fc.hourly.time[i]);
    if (!w || w.wind == null) continue;
    hours.push({ key: fc.hourly.time[i], sc: scoreWx(w, tideType, act.sea).score });
  }
  for (var j = 0; j + 2 < hours.length; j++){
    var avg = Math.round((hours[j].sc + hours[j + 1].sc + hours[j + 2].sc) / 3);
    out.push({ idx: j, start: hours[j].key, end: hours[j + 2].key, score: avg });
  }
  out.sort(function(a, b){ return b.score - a.score; });
  var picked = [];
  for (var k = 0; k < out.length && picked.length < 2; k++){
    var cand = out[k], clash = false;
    for (var p = 0; p < picked.length; p++){
      if (Math.abs(cand.idx - picked[p].idx) < 3){ clash = true; break; }
    }
    if (!clash) picked.push(cand);
  }
  picked.sort(function(a, b){ return a.idx - b.idx; });
  return picked.map(function(x){
    var sh = String(x.start).split('T')[0].slice(5).replace('-', '/');
    var eh = String(x.end).split('T')[1];
    return { label: sh + ' ' + String(x.start).split('T')[1] + '~' + eh, score: x.score, start: x.start };
  });
}
function build24(fc, marine, act, tideType){
  var out = [];
  if (!fc || !fc.hourly || !fc.hourly.time) return out;
  var start = startIdxOf(fc, DU.kstHourKey());
  if (start < 0) return out;
  var todayIso = DU.kstISO();
  var lastWave = null;
  for (var i = start; i < Math.min(start + 24, fc.hourly.time.length); i++){
    var key = fc.hourly.time[i];
    var w = hourlyValue(fc, marine, key);
    if (!w) continue;
    if (w.wave == null) w.wave = lastWave; else lastWave = w.wave;
    var dateIso = key.slice(0, 10);
    var tt = dateIso === todayIso ? tideType : moonInfoForDate(DU.isoToDate(dateIso)).tide;
    var sc = scoreWx(w, tt, act.sea);
    out.push({ key: key, hour: key.slice(11, 13), date: dateIso, score: sc.score, wind: w.wind, wave: w.wave, temp: w.temp, precip: w.precip });
  }
  return out;
}
function build7(fc, marine, act){
  var out = [];
  if (!fc || !fc.hourly || !fc.hourly.time) return out;
  var dates = [], seen = {};
  fc.hourly.time.forEach(function(k){
    var d = k.slice(0, 10);
    if (!seen[d]){ seen[d] = 1; dates.push(d); }
  });
  dates = dates.slice(0, 7);
  dates.forEach(function(dateIso){
    var maxWind = null, maxGust = null, maxWave = null, minT = null, maxT = null, sumP = 0, code = null, codeScore = -1;
    var scoreSum = 0, scoreN = 0;
    var tt = moonInfoForDate(DU.isoToDate(dateIso));
    for (var i = 0; i < fc.hourly.time.length; i++){
      var key = fc.hourly.time[i];
      if (key.slice(0, 10) !== dateIso) continue;
      var w = hourlyValue(fc, marine, key);
      if (!w) continue;
      if (w.wind != null) maxWind = maxWind == null ? w.wind : Math.max(maxWind, w.wind);
      if (w.gust != null) maxGust = maxGust == null ? w.gust : Math.max(maxGust, w.gust);
      if (w.wave != null) maxWave = maxWave == null ? w.wave : Math.max(maxWave, w.wave);
      if (w.temp != null){ minT = minT == null ? w.temp : Math.min(minT, w.temp); maxT = maxT == null ? w.temp : Math.max(maxT, w.temp); }
      if (w.precip != null) sumP += w.precip;
      var hr = +key.slice(11, 13);
      if (hr >= 4 && hr <= 19 && w.wind != null){
        scoreSum += scoreWx(w, tt.tide, act.sea).score; scoreN++;
      }
      var mid = Math.abs(hr - 12);
      if (w.code != null && codeScore < 0 || (w.code != null && mid < codeScore)){ code = w.code; codeScore = mid; }
    }
    var avg = scoreN ? Math.round(scoreSum / scoreN) : 0;
    var d = DU.isoToDate(dateIso);
    out.push({
      date: dateIso, wd: d ? DU.WEEK[d.getDay()] : '', tide: tt.tide,
      maxWind: maxWind, maxGust: maxGust, maxWave: maxWave, minT: minT, maxT: maxT,
      precip: sumP, code: code, score: avg, grade: gradeOf(avg)
    });
  });
  return out;
}

/* ═══════════ 캐시 · 불러오기 ═══════════ */
function wxCacheGet(id){
  try {
    var raw = localStorage.getItem(WX_KEY_PREFIX + id);
    if (!raw) return null;
    var o = JSON.parse(raw);
    if (!o || !o.fc) return null;
    return o;
  } catch (e) { return null; }
}
function wxCacheSet(id, fc, marine, at){
  try { localStorage.setItem(WX_KEY_PREFIX + id, JSON.stringify({ t: at, fc: fc, marine: marine || null })); }
  catch (e) { /* 용량 초과 등은 조용히 무시 */ }
}
function regionById(id){
  return REGIONS.filter(function(r){ return r.id === id; })[0] || REGIONS[0];
}
function regionToActive(r){
  return { id: r.id, name: r.name, sea: r.sea, lat: r.lat, lon: r.lon, tideShift: r.tideShift, note: r.note || '', isPoint: false };
}
function spotToActive(p){
  return { id: p.id, name: p.name, sea: p.sea, lat: p.lat, lon: p.lon, tideShift: p.tideShift || 0, note: p.region || '', isPoint: true };
}

function load(force){
  var act = state.active;
  if (!act) return;
  var seq = ++state.reqSeq;
  state.loading = true;
  state.err = null;
  var cached = wxCacheGet(act.id);
  if (cached && !force && (Date.now() - cached.t) < WX_TTL){
    state.fc = cached.fc; state.marine = cached.marine; state.fetchedAt = cached.t;
    state.stale = false; state.loading = false; state.loaded = true;
    compute(); render();
    return;
  }
  render(); /* 로딩 표시 */
  var lat = act.lat, lon = act.lon;
  var u = 'https://api.open-meteo.com/v1/forecast?latitude=' + lat + '&longitude=' + lon +
    '&current=temperature_2m,precipitation,weather_code,wind_speed_10m,wind_gusts_10m' +
    '&hourly=temperature_2m,precipitation,weather_code,wind_speed_10m,wind_gusts_10m' +
    '&timezone=Asia%2FSeoul&forecast_days=7&wind_speed_unit=ms';
  var m = 'https://marine-api.open-meteo.com/v1/marine?latitude=' + lat + '&longitude=' + lon +
    '&hourly=wave_height,wave_period&timezone=Asia%2FSeoul&forecast_days=7';
  var pFc = DU.fetchJson(u, 9000);
  var pMar = DU.fetchJson(m, 9000).catch(function(){ return null; });
  Promise.all([pFc, pMar]).then(function(res){
    if (seq !== state.reqSeq) return; /* 그 사이 다른 해역·포인트 선택 */
    state.fc = res[0]; state.marine = res[1] || null;
    state.fetchedAt = Date.now(); state.stale = false; state.loading = false; state.loaded = true; state.err = null;
    wxCacheSet(act.id, state.fc, state.marine, state.fetchedAt);
    compute(); render();
  }).catch(function(){
    if (seq !== state.reqSeq) return;
    state.loading = false; state.loaded = true;
    if (cached){
      state.fc = cached.fc; state.marine = cached.marine; state.fetchedAt = cached.t; state.stale = true; state.err = 'offline-cache';
    } else {
      state.fc = null; state.marine = null; state.stale = true; state.err = 'offline';
    }
    compute(); render();
  });
}

function compute(){
  var act = state.active;
  var tide = moonInfoForDate(DU.kstDateObj());
  state.tide = tide;
  if (!state.fc){ state.calc = null; return; }
  var fc = state.fc, marine = state.marine;
  var cur = fc.current || {};
  var hv = hourlyValue(fc, marine, DU.kstHourKey()) || {};
  var wave = hv.wave;
  if (cur.wave_height != null) wave = cur.wave_height;
  var w = {
    wind: cur.wind_speed_10m != null ? cur.wind_speed_10m : hv.wind,
    gust: cur.wind_gusts_10m != null ? cur.wind_gusts_10m : hv.gust,
    precip: cur.precipitation != null ? cur.precipitation : hv.precip,
    temp: cur.temperature_2m != null ? cur.temperature_2m : hv.temp,
    wave: wave
  };
  if (w.wind == null) w.wind = 0;
  if (w.precip == null) w.precip = 0;
  if (w.temp == null) w.temp = 0;
  var sc = scoreWx(w, tide.tide, act.sea);
  sc.grade = gradeOf(sc.score);
  sc.w = w;
  sc.wc = wcInfo(cur.weather_code != null ? cur.weather_code : (hv.code != null ? hv.code : 1));
  sc.windows = buildWindows(fc, marine, act, tide.tide);
  sc.h24 = build24(fc, marine, act, tide.tide);
  sc.d7 = build7(fc, marine, act);
  state.calc = sc;
}

/* ═══════════ 렌더 ═══════════ */
function renderTide(){
  var act = state.active;
  var tide = moonInfoForDate(DU.kstDateObj());
  state.tide = tide;
  var tt = tideTimes(tide.lunarDay, act.tideShift);
  var moon = $('#moonSvg');
  if (moon) moon.innerHTML = moonSvgHTML(tide.frac);
  var title = $('#tideTitle');
  if (title) title.textContent = '음력 ' + tide.lunarDay + '일차 · ' + tide.tide + ' (' + tide.phase + ')';
  var sub = $('#tideSub');
  if (sub){
    sub.innerHTML = '달 ' + tide.illum + '% · 만조 약 <b>' + tt.high[0] + ' / ' + tt.high[1] + '</b> · 간조 약 <b>' + tt.low[0] + ' / ' + tt.low[1] + '</b>' +
      '<br>간이 조석 계산(지역 보정 ' + (act.tideShift >= 0 ? '+' : '') + act.tideShift + 'h) · 실제 조석표와 다를 수 있어요' +
      (act.sea === '동해' ? ' · 동해는 조차가 작아요' : '');
  }
}
function renderMain(){
  var act = state.active;
  var nameEl = $('#wxRegionName'); if (nameEl) nameEl.textContent = act.name;
  var seaEl = $('#wxSea'); if (seaEl) seaEl.textContent = act.sea + (act.note ? ' · ' + act.note : '');
  var noteEl = $('#wxSpotNote');
  if (noteEl){
    if (act.isPoint){
      noteEl.hidden = false;
      noteEl.innerHTML = '📍 지도에서 고른 포인트 기준 · <button type="button" class="linklike" id="wxSpotClear">기본 해역으로</button>';
      var clr = $('#wxSpotClear');
      if (clr) clr.addEventListener('click', function(){ clearSpot(); });
    } else noteEl.hidden = true;
  }
  renderTide();
  var ring = $('#wxRing'), scoreEl = $('#wxScore'), gsEl = $('#wxGradeShort');
  var nowEl = $('#wxNow'), statusEl = $('#wxStatus'), offEl = $('#wxOffline'), timesEl = $('#wxTimes');
  var windEl = $('#wxWind'), gustEl = $('#wxGust'), waveEl = $('#wxWave'), tempEl = $('#wxTemp');
  if (!ring || !scoreEl) return;

  if (state.loading && !state.fc){
    nowEl.textContent = '날씨 불러오는 중…';
    scoreEl.textContent = '…'; gsEl.textContent = '계산 중';
    ring.style.setProperty('--pct', 0); ring.style.setProperty('--col', '#E3EFF4');
    windEl.textContent = '–'; gustEl.textContent = '–'; waveEl.textContent = '–'; tempEl.textContent = '–';
    statusEl.textContent = '무료 공개 API(Open-Meteo)에서 7일 예보를 받고 있어요.';
    offEl.hidden = true; timesEl.hidden = true;
    return;
  }
  if (!state.calc){
    nowEl.textContent = '날씨 정보를 불러오지 못했어요';
    scoreEl.textContent = '–'; gsEl.textContent = '오프라인';
    ring.style.setProperty('--pct', 0); ring.style.setProperty('--col', '#E3EFF4');
    windEl.textContent = '–'; gustEl.textContent = '–'; waveEl.textContent = '–'; tempEl.textContent = '–';
    statusEl.textContent = '';
    offEl.hidden = false;
    offEl.innerHTML = '📡 인터넷에 연결할 수 없어 실시간 날씨를 못 불러왔어요. 아래 <b>물때(음력)는 오프라인에서도</b> 계산돼요.<br>' +
      '<button type="button" class="btn btn--soft btn--sm" id="wxRetry" style="margin-top:8px">다시 불러오기</button>';
    var rt = $('#wxRetry');
    if (rt) rt.addEventListener('click', function(){ load(true); });
    timesEl.hidden = true;
    return;
  }
  var sc = state.calc, g = sc.grade, w = sc.w;
  scoreEl.textContent = sc.score;
  gsEl.textContent = g.s;
  ring.style.setProperty('--pct', sc.score);
  ring.style.setProperty('--col', g.c);
  ring.setAttribute('aria-label', '새벽출조 지수 ' + sc.score + '점, ' + g.t);
  var wc = sc.wc;
  nowEl.textContent = wc.e + ' ' + wc.t + ' · ' + g.t + ' — ' + g.msg;
  windEl.innerHTML = fmtNum(w.wind) + ' <small>m/s</small>';
  gustEl.innerHTML = (w.gust == null ? '–' : fmtNum(w.gust) + ' <small>m/s</small>');
  waveEl.innerHTML = (w.wave == null ? '–' : fmtNum(w.wave) + ' <small>m</small>');
  tempEl.innerHTML = fmtNum(w.temp) + ' <small>°C</small>';
  if (state.stale) statusEl.textContent = '⚠️ 저장된 예보 (' + DU.kstHM(state.fetchedAt) + ' 기준) · 새로고침 실패';
  else statusEl.textContent = '기준 ' + DU.kstHM(state.fetchedAt) + ' KST · Open-Meteo 예보 · 15분마다 자동 갱신';
  if (state.stale){
    offEl.hidden = false;
    offEl.innerHTML = '📡 새 예보를 받지 못해 <b>마지막으로 받은 예보(' + DU.kstHM(state.fetchedAt) + ')</b>로 보여 드려요. 인터넷이 연결되면 새로고침해 주세요.' +
      '<br><button type="button" class="btn btn--soft btn--sm" id="wxRetry" style="margin-top:8px">다시 불러오기</button>';
    var rt2 = $('#wxRetry');
    if (rt2) rt2.addEventListener('click', function(){ load(true); });
  } else {
    offEl.hidden = true;
  }
  if (sc.windows && sc.windows.length){
    timesEl.hidden = false;
    timesEl.innerHTML = sc.windows.map(function(x){
      return '<span class="time-pill"><b>추천 시간</b> ' + esc(x.label) + ' · ' + x.score + '점</span>';
    }).join('');
  } else {
    timesEl.hidden = true;
  }
}
function renderDaily(){
  var wrap = $('#wxDaily');
  if (!wrap) return;
  var sc = state.calc;
  if (!sc || !sc.d7 || !sc.d7.length){
    wrap.innerHTML = '<p class="sub-note" style="grid-column:1/-1">7일 예보는 인터넷 연결 후 표시돼요.</p>';
    return;
  }
  var todayIso = DU.kstISO();
  wrap.innerHTML = sc.d7.map(function(d){
    var wc = wcInfo(d.code == null ? 1 : d.code);
    var dd = d.date.slice(5).replace('-', '/');
    var tmin = d.minT == null ? '–' : fmtNum(d.minT);
    var tmax = d.maxT == null ? '–' : fmtNum(d.maxT);
    return '<div class="day-row' + (d.date === todayIso ? ' today' : '') + '">' +
      '<span class="day-date">' + dd + '<small>' + d.wd + (d.date === todayIso ? ' · 오늘' : '') + '</small></span>' +
      '<span class="day-ic" aria-hidden="true">' + wc.e + '</span>' +
      '<span class="day-meta"><b>' + wc.t + '</b> · ' + esc(d.tide) + '<br>바람 <b>' + (d.maxWind == null ? '–' : fmtNum(d.maxWind)) + '</b>m/s · 파고 <b>' + (d.maxWave == null ? '–' : fmtNum(d.maxWave)) + '</b>m<br>기온 ' + tmin + '~' + tmax + '°C · 강수 ' + fmtNum(d.precip || 0) + 'mm</span>' +
      '<span class="day-score" style="background:' + d.grade.c + ';color:#fff">' + d.score + '</span>' +
    '</div>';
  }).join('');
}

/* ── Canvas 그래프 ── */
function fitCanvas(cv){
  var w = cv.clientWidth;
  if (!w){ var p = cv.parentElement; w = p ? p.clientWidth : 0; }
  if (!w || w < 40) return null;
  var h = cv.clientHeight || 170;
  var dpr = Math.min(window.devicePixelRatio || 1, 2);
  var pw = Math.round(w * dpr), ph = Math.round(h * dpr);
  if (cv.width !== pw) cv.width = pw;
  if (cv.height !== ph) cv.height = ph;
  var ctx = cv.getContext('2d');
  ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  return { ctx: ctx, w: w, h: h };
}
function drawEmpty(ctx, w, h, msg){
  ctx.clearRect(0, 0, w, h);
  ctx.fillStyle = '#8AA0AE';
  ctx.font = '700 12px ' + CFG.FONT;
  ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
  ctx.fillText(msg, w / 2, h / 2);
}
function drawGraph24(cv, items){
  if (!cv) return;
  var f = fitCanvas(cv);
  if (!f) return;
  var ctx = f.ctx, w = f.w, h = f.h;
  if (!items || !items.length){ drawEmpty(ctx, w, h, '인터넷 연결 후 24시간 그래프가 그려져요'); return; }
  ctx.clearRect(0, 0, w, h);
  var L = 30, R = 10, T = 12, B = 24;
  var pw = w - L - R, ph = h - T - B;
  var n = items.length, i;
  /* grid */
  ctx.font = '700 9px ' + CFG.FONT;
  ctx.textBaseline = 'middle';
  [0, 25, 50, 75, 100].forEach(function(v){
    var y = T + ph * (1 - v / 100);
    ctx.strokeStyle = '#E3EFF4'; ctx.lineWidth = 1;
    ctx.beginPath(); ctx.moveTo(L, y); ctx.lineTo(L + pw, y); ctx.stroke();
    ctx.fillStyle = '#8AA0AE'; ctx.textAlign = 'right';
    ctx.fillText(String(v), L - 5, y);
  });
  /* bars */
  var step = pw / n;
  var bw = Math.max(3, step * 0.64);
  var bestIdx = 0;
  items.forEach(function(it, k){ if (it.score > items[bestIdx].score) bestIdx = k; });
  for (i = 0; i < n; i++){
    var it = items[i];
    var bh = Math.max(2, ph * it.score / 100);
    var x = L + step * i + (step - bw) / 2;
    var y = T + ph - bh;
    ctx.fillStyle = barColor(it.score);
    ctx.globalAlpha = 0.9;
    ctx.fillRect(x, y, bw, bh);
    ctx.globalAlpha = 1;
    if (i === bestIdx){
      ctx.strokeStyle = '#1B2A38'; ctx.lineWidth = 1.6;
      ctx.strokeRect(x - 1, y - 1, bw + 2, bh + 2);
    }
  }
  /* wind line (0~15 m/s) */
  ctx.strokeStyle = '#F5A300'; ctx.lineWidth = 2; ctx.lineJoin = 'round';
  ctx.beginPath();
  var started = false;
  for (i = 0; i < n; i++){
    if (items[i].wind == null) continue;
    var wx = L + step * i + step / 2;
    var wy = T + ph * (1 - Math.min(15, items[i].wind) / 15);
    if (!started){ ctx.moveTo(wx, wy); started = true; } else ctx.lineTo(wx, wy);
  }
  ctx.stroke();
  /* wave line (0~3 m, dashed) */
  ctx.strokeStyle = '#4FBCC9'; ctx.lineWidth = 2; ctx.setLineDash([4, 3]);
  ctx.beginPath();
  started = false;
  for (i = 0; i < n; i++){
    if (items[i].wave == null) continue;
    var wvx = L + step * i + step / 2;
    var wvy = T + ph * (1 - Math.min(3, items[i].wave) / 3);
    if (!started){ ctx.moveTo(wvx, wvy); started = true; } else ctx.lineTo(wvx, wvy);
  }
  ctx.stroke(); ctx.setLineDash([]);
  /* x labels */
  ctx.fillStyle = '#5B7385'; ctx.font = '700 9px ' + CFG.FONT; ctx.textAlign = 'center'; ctx.textBaseline = 'top';
  var prevDate = '';
  for (i = 0; i < n; i++){
    var it2 = items[i];
    var dSh = it2.date.slice(5).replace('-', '/');
    var isMid = dSh !== prevDate;
    if (i % 3 === 0 || (isMid && i > 0 && n - i > 1)){
      ctx.fillText(it2.hour + '시', L + step * i + step / 2, T + ph + 4);
      if (isMid){ ctx.fillStyle = '#2E8FA5'; ctx.fillText(dSh, L + step * i + step / 2, T + ph + 14); ctx.fillStyle = '#5B7385'; }
    }
    prevDate = dSh;
  }
}
function drawGraph7(cv, days){
  if (!cv) return;
  var f = fitCanvas(cv);
  if (!f) return;
  var ctx = f.ctx, w = f.w, h = f.h;
  if (!days || !days.length){ drawEmpty(ctx, w, h, '인터넷 연결 후 7일 전망 그래프가 그려져요'); return; }
  ctx.clearRect(0, 0, w, h);
  var L = 30, R = 10, T = 12, B = 28;
  var pw = w - L - R, ph = h - T - B;
  var n = days.length, i;
  ctx.font = '700 9px ' + CFG.FONT; ctx.textBaseline = 'middle';
  [0, 25, 50, 75, 100].forEach(function(v){
    var y = T + ph * (1 - v / 100);
    ctx.strokeStyle = '#E3EFF4'; ctx.lineWidth = 1;
    ctx.beginPath(); ctx.moveTo(L, y); ctx.lineTo(L + pw, y); ctx.stroke();
    ctx.fillStyle = '#8AA0AE'; ctx.textAlign = 'right';
    ctx.fillText(String(v), L - 5, y);
  });
  var step = pw / n;
  var bw = Math.min(34, Math.max(8, step * 0.5));
  for (i = 0; i < n; i++){
    var d = days[i];
    var bh = Math.max(2, ph * d.score / 100);
    var x = L + step * i + (step - bw) / 2;
    var y = T + ph - bh;
    ctx.fillStyle = barColor(d.score);
    ctx.globalAlpha = 0.9; ctx.fillRect(x, y, bw, bh); ctx.globalAlpha = 1;
    if (i === 0){
      ctx.strokeStyle = '#1B2A38'; ctx.lineWidth = 1.6;
      ctx.strokeRect(x - 1, y - 1, bw + 2, bh + 2);
    }
    ctx.fillStyle = '#1B2A38'; ctx.font = '900 10px ' + CFG.FONT; ctx.textAlign = 'center'; ctx.textBaseline = 'bottom';
    ctx.fillText(String(d.score), x + bw / 2, y - 2);
  }
  /* wind line */
  ctx.strokeStyle = '#F5A300'; ctx.lineWidth = 2; ctx.lineJoin = 'round';
  ctx.beginPath();
  var started = false;
  for (i = 0; i < n; i++){
    if (days[i].maxWind == null) continue;
    var wx = L + step * i + step / 2;
    var wy = T + ph * (1 - Math.min(15, days[i].maxWind) / 15);
    if (!started){ ctx.moveTo(wx, wy); started = true; } else ctx.lineTo(wx, wy);
  }
  ctx.stroke();
  /* wave line */
  ctx.strokeStyle = '#4FBCC9'; ctx.lineWidth = 2; ctx.setLineDash([4, 3]);
  ctx.beginPath();
  started = false;
  for (i = 0; i < n; i++){
    if (days[i].maxWave == null) continue;
    var wvx = L + step * i + step / 2;
    var wvy = T + ph * (1 - Math.min(3, days[i].maxWave) / 3);
    if (!started){ ctx.moveTo(wvx, wvy); started = true; } else ctx.lineTo(wvx, wvy);
  }
  ctx.stroke(); ctx.setLineDash([]);
  /* x labels */
  ctx.fillStyle = '#5B7385'; ctx.font = '700 9px ' + CFG.FONT; ctx.textAlign = 'center'; ctx.textBaseline = 'top';
  for (i = 0; i < n; i++){
    var d2 = days[i];
    var cx = L + step * i + step / 2;
    ctx.fillText(d2.date.slice(5).replace('-', '/'), cx, T + ph + 5);
    ctx.fillStyle = '#2E8FA5';
    ctx.fillText('(' + d2.wd + ')', cx, T + ph + 15);
    ctx.fillStyle = '#5B7385';
  }
}
function drawGraphs(){
  var sc = state.calc;
  drawGraph24($('#wxGraph24'), sc && sc.h24 ? sc.h24 : null);
  drawGraph7($('#wxGraph7'), sc && sc.d7 ? sc.d7 : null);
  var note = $('#wxGraph24Note');
  if (note && sc && sc.h24 && sc.h24.length){
    var best = sc.h24.reduce(function(a, b){ return b.score > a.score ? b : a; }, sc.h24[0]);
    note.textContent = '가장 좋은 시간: ' + best.date.slice(5).replace('-', '/') + ' ' + best.hour + '시 (' + best.score + '점) · 막대 = 출조 지수(0~100), 선 = 풍속(0~15 m/s)·파고(0~3 m)';
  }
}
function render(){
  renderMain();
  renderDaily();
  drawGraphs();
}

/* ═══════════ 이유 보기 ═══════════ */
function openReason(){
  var act = state.active;
  var sc = state.calc;
  var body = $('#rsnBody');
  var chips = $('#rsnChips');
  if (!body) return;
  if (!sc){
    if (chips) chips.innerHTML = '';
    body.innerHTML = '<p class="s-lead">아직 날씨 예보가 없어요. 인터넷에 연결한 뒤 다시 불러와 주세요.</p>' +
      '<p class="s-note">물때는 인터넷 없이도 계산돼요. 메인 화면의 ‘오늘 바다 컨디션’에서 확인하세요.</p>';
    DU.openDialog($('#reasonSheet'));
    return;
  }
  var g = sc.grade, tide = state.tide;
  if (chips){
    chips.innerHTML = '<span class="badge badge--sea">' + esc(act.name) + ' · ' + esc(act.sea) + '</span>' +
      '<span class="badge badge--ink">' + sc.score + '점 · ' + esc(g.t) + '</span>' +
      (state.stale ? '<span class="badge badge--warn">저장된 예보</span>' : '');
  }
  var h = '<p class="s-lead">새벽출조 지수는 <b>풍속·돌풍·강수·파고·기온·물때</b> 6가지에 점수를 매겨 0~100으로 환산한 참고값이에요.</p>';
  h += '<dl class="s-facts">';
  sc.parts.forEach(function(p){
    h += '<div><dt>' + esc(p.k) + '</dt><dd>' + esc(p.v) + ' <span class="badge badge--muted">' + p.pts + ' / ' + p.max + '점</span><br><span style="font-weight:600;color:var(--ink2);font-size:12px">' + esc(p.note) + '</span></dd></div>';
  });
  h += '<div><dt>합계</dt><dd><b>' + sc.total + ' / ' + sc.max + '점</b> → <b>' + sc.score + '점</b> (' + esc(g.t) + ')</dd></div>';
  h += '</dl>';
  h += '<p class="s-lead" style="font-size:13px">' + esc(g.msg) + '</p>';
  if (sc.windows && sc.windows.length){
    h += '<div class="s-group"><h3>추천 시간대 (앞으로 30시간)</h3><ul>' +
      sc.windows.map(function(x){ return '<li><b>' + esc(x.label) + '</b> — ' + x.score + '점</li>'; }).join('') +
      '</ul></div>';
  }
  h += '<div class="s-group"><h3>물때 (자체 간이 계산)</h3><ul>' +
    '<li>음력 <b>' + tide.lunarDay + '일차</b> · ' + esc(tide.tide) + ' · ' + esc(tide.phase) + ' (달 ' + tide.illum + '%)</li>' +
    '<li>만조 약 <b>' + tideTimes(tide.lunarDay, act.tideShift).high.join(' / ') + '</b> · 간조 약 <b>' + tideTimes(tide.lunarDay, act.tideShift).low.join(' / ') + '</b></li>' +
    '<li>지역·계절에 따라 실제 조석과 차이가 있어요. 출조 전 조석표를 확인하세요.</li>' +
    '</ul></div>';
  h += '<p class="s-note">⚠️ 날씨는 Open-Meteo 예보 모델 값이고 물때는 음력 기반 간이 계산이에요. 실제 현장의 바람·파도·너울·조위는 기상청·해양수산부 해상예보와 현장에서 꼭 확인하세요.</p>';
  body.innerHTML = h;
  body.scrollTop = 0;
  DU.openDialog($('#reasonSheet'));
}

/* ═══════════ 포인트 지정 · 초기화 ═══════════ */
function setSpot(point){
  if (!point) return;
  state.active = spotToActive(point);
  state.spotMode = true;
  try { localStorage.setItem(SPOT_KEY, JSON.stringify(point)); } catch (e) {}
  state.fc = null; state.marine = null; state.calc = null; state.loaded = false; state.err = null;
  load(false);
}
function clearSpot(){
  state.spotMode = false;
  try { localStorage.removeItem(SPOT_KEY); } catch (e) {}
  state.active = regionToActive(regionById(state.regionId));
  var sel = $('#regionSel'); if (sel) sel.value = state.regionId;
  state.fc = null; state.marine = null; state.calc = null; state.loaded = false; state.err = null;
  load(false);
}
function currentSpot(){ return state.active; }
function currentCalc(){ return state.calc; }
function currentScore(){ return state.calc ? state.calc.score : null; }
function isSpotMode(){ return state.spotMode; }
function getActive(){ return state.active; }

/* 게임용 간단 지수: 캐시가 있으면 재사용, 없으면 현재값만 가볍게 조회 */
function quickScore(spot){
  return new Promise(function(resolve){
    try {
      var cached = wxCacheGet(spot.id);
      if (cached && cached.fc && Date.now() - cached.t < 3 * 3600 * 1000){
        var hv = hourlyValue(cached.fc, cached.marine, DU.kstHourKey()) || {};
        var cur = cached.fc.current || {};
        var w = {
          wind: cur.wind_speed_10m != null ? cur.wind_speed_10m : hv.wind,
          gust: cur.wind_gusts_10m != null ? cur.wind_gusts_10m : hv.gust,
          precip: cur.precipitation != null ? cur.precipitation : hv.precip,
          temp: cur.temperature_2m != null ? cur.temperature_2m : hv.temp,
          wave: hv.wave
        };
        if (w.wind == null) w.wind = 0;
        if (w.precip == null) w.precip = 0;
        if (w.temp == null) w.temp = 0;
        var sc = scoreWx(w, moonInfoForDate(DU.kstDateObj()).tide, spot.sea);
        resolve({ score: sc.score, source: 'cache' });
        return;
      }
    } catch (e) {}
    var u = 'https://api.open-meteo.com/v1/forecast?latitude=' + spot.lat + '&longitude=' + spot.lon +
      '&current=temperature_2m,precipitation,wind_speed_10m,wind_gusts_10m&timezone=Asia%2FSeoul&wind_speed_unit=ms';
    var m = 'https://marine-api.open-meteo.com/v1/marine?latitude=' + spot.lat + '&longitude=' + spot.lon +
      '&hourly=wave_height&timezone=Asia%2FSeoul&forecast_days=1';
    var pFc = DU.fetchJson(u, 7000);
    var pMar = DU.fetchJson(m, 7000).catch(function(){ return null; });
    Promise.all([pFc, pMar]).then(function(res){
      var fc = res[0], mar = res[1];
      var cur = fc.current || {};
      var wave = null;
      if (mar && mar.hourly && mar.hourly.time && mar.hourly.wave_height){
        var idx = mar.hourly.time.indexOf(DU.kstHourKey());
        if (idx < 0) idx = 0;
        wave = mar.hourly.wave_height[idx];
      }
      var w = {
        wind: cur.wind_speed_10m != null ? cur.wind_speed_10m : 0,
        gust: cur.wind_gusts_10m != null ? cur.wind_gusts_10m : null,
        precip: cur.precipitation != null ? cur.precipitation : 0,
        temp: cur.temperature_2m != null ? cur.temperature_2m : 0,
        wave: wave
      };
      var sc = scoreWx(w, moonInfoForDate(DU.kstDateObj()).tide, spot.sea);
      resolve({ score: sc.score, source: 'live' });
    }).catch(function(){ resolve(null); });
  });
}

/* ═══════════ 초기화 ═══════════ */
function initRegionSelect(){
  var sel = $('#regionSel');
  if (!sel) return;
  var seas = ['동해', '남해', '서해'];
  var html = '';
  seas.forEach(function(sea){
    html += '<optgroup label="' + sea + '">';
    REGIONS.filter(function(r){ return r.sea === sea; }).forEach(function(r){
      html += '<option value="' + r.id + '">' + esc(r.name) + ' · ' + esc(r.sea) + ' · ' + esc(r.note || '') + '</option>';
    });
    html += '</optgroup>';
  });
  sel.innerHTML = html;
  var saved = 'sokcho';
  try { saved = localStorage.getItem(REGION_KEY) || 'sokcho'; } catch (e) {}
  if (!REGIONS.some(function(r){ return r.id === saved; })) saved = 'sokcho';
  state.regionId = saved;
  sel.value = saved;
  sel.addEventListener('change', function(){
    state.regionId = sel.value;
    try { localStorage.setItem(REGION_KEY, state.regionId); } catch (e) {}
    state.spotMode = false;
    try { localStorage.removeItem(SPOT_KEY); } catch (e) {}
    state.active = regionToActive(regionById(state.regionId));
    state.fc = null; state.marine = null; state.calc = null; state.loaded = false; state.err = null;
    load(false);
    /* 물때 계산기 등 다른 화면도 같은 해역으로 따라오게 알림 */
    try { window.dispatchEvent(new CustomEvent('dawn:regionchange', { detail: { regionId: state.regionId } })); } catch (e) {}
  });
}
function init(){
  initRegionSelect();
  var savedSpot = null;
  try { savedSpot = JSON.parse(localStorage.getItem(SPOT_KEY) || 'null'); } catch (e) {}
  if (savedSpot && savedSpot.id && savedSpot.lat != null){
    state.active = spotToActive(savedSpot);
    state.spotMode = true;
  } else {
    state.active = regionToActive(regionById(state.regionId));
  }
  var refresh = $('#wxRefresh');
  if (refresh) refresh.addEventListener('click', function(){ load(true); });
  var reason = $('#wxReasonBtn');
  if (reason) reason.addEventListener('click', openReason);
  renderTide();
  load(false);
  /* 15분마다 자동 갱신 */
  setInterval(function(){
    var p = document.getElementById('panel-home');
    if (p && !p.hidden && !state.loading && state.active && (Date.now() - state.fetchedAt) > WX_TTL) load(false);
  }, 60000);
  var rt = null;
  window.addEventListener('resize', function(){
    clearTimeout(rt);
    rt = setTimeout(function(){ drawGraphs(); }, 180);
  });
  window.addEventListener('online', function(){
    if (state.err) load(true);
  });
}
function onShow(){
  /* 홈 탭이 보일 때 그래프 크기를 다시 잡아 그림 */
  drawGraphs();
  if (!state.loading && state.active && state.fetchedAt && (Date.now() - state.fetchedAt) > WX_TTL) load(false);
}

return {
  init: init, load: load, onShow: onShow, redraw: drawGraphs,
  setSpot: setSpot, clearSpot: clearSpot, getActive: getActive,
  currentSpot: currentSpot, currentCalc: currentCalc, currentScore: currentScore, isSpotMode: isSpotMode,
  tideForDate: tideForDate, moonInfo: moonInfo, moonInfoForDate: moonInfoForDate, tideTimes: tideTimes, scoreWx: scoreWx, gradeOf: gradeOf,
  barColor: barColor, quickScore: quickScore, openReason: openReason
};
})();
