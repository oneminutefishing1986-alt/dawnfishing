/* ═══════════════════════════════════════════════════════════════
   새벽출조 v3 · 조황 일지 & 뱃지 모듈 (log_badges.js)
   - 기존 catch:<id> 로컬 저장 완전 호환
   - 사진 썸네일 로컬 첨부(리사이즈 DataURL 저장, 기기에만)
   - 월별 / 어종별 / 포인트별 통계 Canvas 막대 차트
   - CSV · TXT 백업, 출석 도장, 오리지널 뱃지 12종
   ═══════════════════════════════════════════════════════════════ */
window.DawnLog = (function(){
'use strict';

var DU = window.DU, $ = DU.$, $$ = DU.$$, esc = DU.esc, CFG = window.DAWN_CONFIG;
var KEY_PREFIX = 'catch:';
var ATT_KEY = 'dawn.attendance.v2';
var BADGE_KEY = 'dawn.badges.v2';

var records = [];
var recFilter = 'all';
var editingId = null;
var activeRecId = null;
var chartMode = 'month';
var formPhoto = null; /* 이번에 새로 고른 사진 DataURL */

/* ── 기록 읽기/쓰기 ── */
function newId(){ return 'c' + Date.now().toString(36) + Math.random().toString(36).slice(2, 6); }
function cleanPhoto(v){
  if (typeof v !== 'string') return '';
  if (v.indexOf('data:image/') !== 0) return '';
  if (v.length > 600000) return ''; /* 너무 큰 사진은 버림 */
  return v;
}
function normalizeRecord(r, id){
  var size = null;
  if (typeof r.size === 'number' && isFinite(r.size)) size = r.size;
  else if (r.size != null && r.size !== '' && isFinite(+r.size)) size = +r.size;
  var cnt = parseInt(r.count, 10);
  if (!cnt || cnt < 1) cnt = 1;
  return {
    id: id || r.id || '',
    date: (typeof r.date === 'string' && /^\d{4}-\d{2}-\d{2}$/.test(r.date)) ? r.date : '',
    time: (['새벽','오전','오후','밤'].indexOf(r.time) >= 0) ? r.time : '',
    place: String(r.place || ''),
    species: String(r.species || ''),
    size: size,
    count: cnt,
    bait: String(r.bait || ''),
    weather: String(r.weather || ''),
    memo: String(r.memo || ''),
    photo: cleanPhoto(r.photo),
    createdAt: +r.createdAt || 0,
    updatedAt: +r.updatedAt || 0
  };
}
function readRecords(){
  var out = [];
  try {
    var keys = [];
    for (var i = 0; i < localStorage.length; i++){
      var k = localStorage.key(i);
      if (k && k.indexOf(KEY_PREFIX) === 0) keys.push(k);
    }
    keys.forEach(function(k){
      var raw = null;
      try { raw = localStorage.getItem(k); } catch (e) {}
      if (!raw) return;
      var r = null;
      try { r = JSON.parse(raw); } catch (e) {}
      if (!r || typeof r !== 'object') return;
      out.push(normalizeRecord(r, k.slice(KEY_PREFIX.length)));
    });
  } catch (e) {}
  out.sort(function(a, b){
    if (a.date !== b.date) return a.date < b.date ? 1 : -1;
    return (b.createdAt || 0) - (a.createdAt || 0);
  });
  return out;
}
function saveRecord(rec){
  try { localStorage.setItem(KEY_PREFIX + rec.id, JSON.stringify(rec)); return { ok: true }; }
  catch (e) {
    if (rec.photo){
      try {
        var copy = Object.assign({}, rec); copy.photo = '';
        localStorage.setItem(KEY_PREFIX + rec.id, JSON.stringify(copy));
        return { ok: true, photoDropped: true };
      } catch (e2) { return { ok: false }; }
    }
    return { ok: false };
  }
}
function removeRecord(id){
  try { localStorage.removeItem(KEY_PREFIX + id); return true; }
  catch (e) { return false; }
}

/* ── 출석 도장 ── */
function readAttendance(){
  return DU.lsGet(ATT_KEY, []).filter(function(x){ return typeof x === 'string' && /^\d{4}-\d{2}-\d{2}$/.test(x); });
}
function saveAttendance(a){ DU.lsSet(ATT_KEY, a); }
function markAttendance(){
  var today = DU.kstISO();
  var a = readAttendance();
  if (a.indexOf(today) < 0){ a.push(today); a.sort(); saveAttendance(a); return true; }
  return false;
}
function streakOf(dates, todayIso){
  var set = {};
  dates.forEach(function(d){ set[d] = 1; });
  var cur = 0, c = todayIso;
  if (!set[c]) c = DU.dayShift(c, -1);
  while (set[c]){ cur++; c = DU.dayShift(c, -1); }
  var sorted = dates.slice().sort();
  var best = 0, run = 0, prev = null;
  sorted.forEach(function(iso){
    if (prev && DU.dayShift(prev, 1) === iso) run++;
    else run = 1;
    if (run > best) best = run;
    prev = iso;
  });
  return { cur: cur, best: best };
}
function renderStampRow(){
  var dates = readAttendance(), set = {};
  dates.forEach(function(d){ set[d] = 1; });
  var today = DU.kstISO();
  var html = '';
  for (var i = 6; i >= 0; i--){
    var iso = DU.dayShift(today, -i);
    var d = DU.isoToDate(iso);
    var on = !!set[iso];
    html += '<div class="stamp-cell' + (on ? ' on' : '') + (iso === today ? ' today' : '') + '" title="' + iso + '">' +
      '<span>' + DU.WEEK[d.getDay()] + '</span><b>' + (on ? '✓' : d.getDate()) + '</b></div>';
  }
  var sr = $('#stampRow'); if (sr) sr.innerHTML = html;
}

/* ── 오리지널 뱃지 12종 ── */
var BADGES = [
  { id:'first',  ic:'🎣', nm:'첫 출조',     ds:'조황 기록 1건',       test:function(c){ return c.records.length >= 1; } },
  { id:'s3',     ic:'🔥', nm:'연속 3일 출석', ds:'3일 연속 출석',      test:function(c){ return c.streakBest >= 3; } },
  { id:'s7',     ic:'🗓️', nm:'연속 7일 출석', ds:'7일 연속 출석',      test:function(c){ return c.streakBest >= 7; } },
  { id:'big',    ic:'👑', nm:'월척 기록',    ds:'30cm 이상 한 마리',   test:function(c){ return c.records.some(function(r){ return r.size != null && r.size >= 30; }); } },
  { id:'dex',    ic:'📚', nm:'도감 탐험가',  ds:'서로 다른 어종 5종',   test:function(c){ return c.speciesCount >= 5; } },
  { id:'king',   ic:'🐟', nm:'출조왕',      ds:'하루 10마리 기록',     test:function(c){ return c.records.some(function(r){ return r.count >= 10; }); } },
  { id:'ten',    ic:'📓', nm:'기록 수집가',  ds:'조황 기록 10건',       test:function(c){ return c.records.length >= 10; } },
  { id:'dawn',   ic:'🌅', nm:'새벽 사수',    ds:'새벽 시간대 기록',     test:function(c){ return c.records.some(function(r){ return r.time === '새벽'; }); } },
  { id:'bait',   ic:'🪝', nm:'채비 연구가',  ds:'미끼·채비 5종',       test:function(c){ return c.baitCount >= 5; } },
  { id:'photo',  ic:'📸', nm:'사진 기록가',  ds:'사진 붙인 기록 1건',   test:function(c){ return c.records.some(function(r){ return !!r.photo; }); } },
  { id:'winter', ic:'❄️', nm:'겨울 출조',    ds:'12~2월 기록 1건',     test:function(c){ return c.records.some(function(r){ var m = +String(r.date).slice(5, 7); return m === 12 || m === 1 || m === 2; }); } },
  { id:'spot3',  ic:'🧭', nm:'포인트 탐험가', ds:'서로 다른 장소 3곳',  test:function(c){ return c.placeCount >= 3; } }
];
function readBadgeStore(){ var o = DU.lsGet(BADGE_KEY, {}); return (o && typeof o === 'object') ? o : {}; }
function writeBadgeStore(o){ DU.lsSet(BADGE_KEY, o); }
function badgeCtx(){
  var spSet = {}, baitSet = {}, placeSet = {};
  records.forEach(function(r){
    var sp = DU.matchSpecies(r.species);
    spSet[sp ? sp.key : (r.species || '?')] = 1;
    if (r.bait && r.bait.trim()) baitSet[r.bait.trim()] = 1;
    if (r.place && r.place.trim()) placeSet[r.place.trim()] = 1;
  });
  var dates = readAttendance();
  var st = streakOf(dates, DU.kstISO());
  return {
    records: records,
    speciesCount: Object.keys(spSet).length,
    baitCount: Object.keys(baitSet).length,
    placeCount: Object.keys(placeSet).length,
    streakBest: st.best,
    streakCur: st.cur
  };
}
function renderBadges(){
  var store = readBadgeStore();
  var ctx = badgeCtx();
  var newly = [];
  BADGES.forEach(function(b){
    var on = false;
    try { on = !!b.test(ctx); } catch (e) {}
    if (on && !store[b.id]){ store[b.id] = DU.kstISO(); newly.push(b.nm); }
  });
  if (newly.length) writeBadgeStore(store);
  var grid = $('#badgeGrid');
  if (grid){
    grid.innerHTML = BADGES.map(function(b){
      var on = !!store[b.id];
      return '<div class="badge-tile' + (on ? ' on' : '') + '" title="' + esc(b.ds) + '">' +
        '<span class="ic">' + (on ? b.ic : '🔒') + '</span>' +
        '<span class="nm">' + esc(b.nm) + '</span>' +
        '<span class="ds">' + (on ? '달성!' : esc(b.ds)) + '</span></div>';
    }).join('');
  }
  return newly;
}

/* ── 통계 · 목록 ── */
function computeStats(list){
  var dates = {}, total = 0, maxRec = null, bySpecies = {};
  list.forEach(function(r){
    if (r.date) dates[r.date] = 1; else dates['_' + r.id] = 1;
    var c = r.count || 0;
    total += c;
    if (r.size != null && (!maxRec || r.size > maxRec.size)) maxRec = r;
    if (r.species){
      if (!bySpecies[r.species]) bySpecies[r.species] = { n: 0, cnt: 0 };
      bySpecies[r.species].n++;
      bySpecies[r.species].cnt += c;
    }
  });
  var top = null;
  Object.keys(bySpecies).forEach(function(k){
    var o = bySpecies[k];
    if (!top || o.cnt > top.cnt || (o.cnt === top.cnt && o.n > top.n)) top = { name: k, cnt: o.cnt, n: o.n };
  });
  return { outings: Object.keys(dates).length, total: total, maxRec: maxRec, top: top, count: list.length, bySpecies: bySpecies };
}
function renderStats(){
  var s = computeStats(records);
  var set = function(id, txt){ var e = $(id); if (e) e.textContent = txt; };
  set('#stOutings', s.outings);
  set('#stOutingsX', s.count ? ('기록 ' + s.count + '건') : '');
  set('#stCount', s.total);
  set('#stCountX', s.count ? ('출조당 ' + DU.fmtNum(s.total / Math.max(1, s.outings)) + '마리') : '');
  if (s.maxRec){
    set('#stMax', DU.fmtNum(s.maxRec.size));
    set('#stMaxUnit', 'cm');
    set('#stMaxSp', s.maxRec.species || '');
  } else {
    set('#stMax', '—'); set('#stMaxUnit', ''); set('#stMaxSp', '');
  }
  if (s.top){
    set('#stTop', s.top.name);
    set('#stTopN', s.top.cnt + '마리 · ' + s.top.n + '회');
  } else {
    set('#stTop', '—'); set('#stTopN', '');
  }
}
function renderRecFilters(){
  var s = computeStats(records);
  var wrap = $('#recFilters');
  var exp = $('#recExports');
  if (wrap) wrap.hidden = records.length === 0;
  if (exp) exp.hidden = records.length === 0;
  if (!wrap || records.length === 0){ if (wrap) wrap.innerHTML = ''; return; }
  if (recFilter !== 'all' && !s.bySpecies[recFilter]) recFilter = 'all';
  var list = [{ k:'all', label:'전체', n:records.length }];
  Object.keys(s.bySpecies).sort(function(a, b){
    return s.bySpecies[b].cnt - s.bySpecies[a].cnt || s.bySpecies[b].n - s.bySpecies[a].n;
  }).forEach(function(k){ list.push({ k:k, label:k, n:s.bySpecies[k].n }); });
  wrap.innerHTML = list.map(function(it){
    return '<button type="button" class="chip" data-filter="' + esc(it.k) + '" aria-pressed="' + (recFilter === it.k ? 'true' : 'false') + '">' +
      esc(it.label) + ' <span class="n">' + it.n + '</span></button>';
  }).join('');
}
function catchItemHTML(r){
  var s = DU.matchSpecies(r.species);
  var v = DU.verdictOf(s, r.size);
  var badge = '';
  if (v.status === 'release') badge = '<span class="badge badge--bad">방생 필요</span>';
  else if (s && s.season && DU.seasonActiveOn(s, DU.isoToDate(r.date) || DU.kstDateObj())) badge = '<span class="badge badge--warn">금어기 기록</span>';
  var subBits = [];
  if (r.place) subBits.push(r.place);
  if (r.bait) subBits.push(r.bait);
  var sub = subBits.join(' · ') || r.memo || '메모 없음';
  var d = DU.isoToDate(r.date);
  var dateMain = d ? DU.pad2(d.getMonth() + 1) + '.' + DU.pad2(d.getDate()) : '—';
  var dateYear = d ? String(d.getFullYear()) : '';
  var nums = '';
  if (r.size != null) nums += '<b>' + esc(DU.fmtNum(r.size)) + '<em>cm</em></b>';
  nums += '<b>' + esc(r.count) + '<em>마리</em></b>';
  var ariaLabel = (r.species || '기록') + (r.size != null ? ' ' + DU.fmtNum(r.size) + 'cm' : '') + (r.date ? ' ' + r.date : '') + ' 상세 보기';
  return '<article class="catch" data-id="' + esc(r.id) + '">' +
    '<div class="catch-row">' +
      '<button type="button" class="catch-main" data-open-rec="' + esc(r.id) + '" aria-label="' + esc(ariaLabel) + '">' +
        (r.photo ? '<img class="catch-photo" src="' + r.photo + '" alt="">' : '') +
        '<span class="catch-date"><b>' + esc(dateMain) + '</b><span>' + esc(dateYear) + '</span>' + (r.time ? '<span class="catch-tod">' + esc(r.time) + '</span>' : '') + '</span>' +
        '<span class="catch-info"><span class="catch-name">' + esc(r.species || '어종 없음') + badge + '</span><span class="catch-sub">' + esc(sub) + '</span></span>' +
        '<span class="catch-nums">' + nums + '</span>' +
      '</button>' +
      '<button type="button" class="catch-del" data-del-rec="' + esc(r.id) + '" aria-label="' + esc((r.species || '기록') + ' 삭제') + '">' +
        '<svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true" focusable="false"><path d="M5 7h14M10 7V5h4v2M7 7l1 12h8l1-12" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>' +
      '</button>' +
    '</div>' +
    '<div class="catch-confirm" data-confirm-for="' + esc(r.id) + '" hidden>' +
      '<span class="msg">이 기록을 삭제할까요? 되돌릴 수 없어요.</span>' +
      '<button type="button" class="yes" data-del-yes="' + esc(r.id) + '">삭제</button>' +
      '<button type="button" data-del-no="' + esc(r.id) + '">취소</button>' +
    '</div>' +
  '</article>';
}
function renderList(){
  var listEl = $('#catchList');
  if (!listEl) return;
  var list = records.filter(function(r){ return recFilter === 'all' || r.species === recFilter; });
  var empty = $('#catchEmpty');
  if (empty) empty.hidden = records.length > 0;
  if (records.length > 0 && list.length === 0){
    listEl.innerHTML = '<p class="sub-note" style="margin:8px 2px">이 어종의 기록이 없어요.</p>';
    return;
  }
  listEl.innerHTML = list.map(catchItemHTML).join('');
}
function renderPlaceList(){
  var pl = $('#placeList');
  if (!pl) return;
  var seen = {}, places = [];
  records.forEach(function(r){ if (r.place && !seen[r.place]){ seen[r.place] = 1; places.push(r.place); } });
  (window.DAWN_POINTS || []).forEach(function(p){ if (!seen[p.name]){ seen[p.name] = 1; places.push(p.name); } });
  pl.innerHTML = places.map(function(p){ return '<option value="' + esc(p) + '"></option>'; }).join('');
}
function renderAttendance(){
  var dates = readAttendance();
  var today = DU.kstISO();
  var st = streakOf(dates, today);
  var a = $('#attendStreak'); if (a) a.textContent = '연속 ' + st.cur + '일 · 최고 ' + st.best + '일';
  var m = $('#attendMsg');
  if (m){
    m.textContent = dates.indexOf(today) >= 0
      ? '오늘(' + DU.fmtDateDot(today) + ') 출석 도장을 찍었어요! 지금까지 ' + dates.length + '일 출석했어요.'
      : '앱을 열면 오늘 출석 도장이 자동으로 찍혀요.';
  }
  renderStampRow();
}
function refreshLog(){
  records = readRecords();
  renderStats();
  renderRecFilters();
  renderList();
  renderPlaceList();
  renderAttendance();
  renderChart();
  var newly = renderBadges();
  return newly;
}
function showListConfirm(id){
  $$('#catchList .catch-confirm').forEach(function(el){ el.hidden = el.getAttribute('data-confirm-for') !== id; });
}
function hideListConfirm(){
  $$('#catchList .catch-confirm').forEach(function(el){ el.hidden = true; });
}
function doDeleteRecord(id){
  var r = records.filter(function(x){ return x.id === id; })[0];
  removeRecord(id);
  if (activeRecId === id){ activeRecId = null; DU.closeDialog($('#recSheet')); }
  refreshLog();
  DU.toast((r && r.species ? r.species + ' 기록을' : '기록을') + ' 삭제했어요');
}

/* ── 통계 차트 (Canvas 막대) ── */
function chartData(){
  var items = [];
  if (chartMode === 'month'){
    var base = DU.kstDateObj();
    for (var i = 5; i >= 0; i--){
      var d = new Date(base.getFullYear(), base.getMonth() - i, 1);
      items.push({ key: d.getFullYear() + '-' + DU.pad2(d.getMonth() + 1), label: (d.getMonth() + 1) + '월', value: 0 });
    }
    records.forEach(function(r){
      var k = String(r.date).slice(0, 7);
      var hit = items.filter(function(it){ return it.key === k; })[0];
      if (hit) hit.value += r.count || 0;
    });
  } else if (chartMode === 'species'){
    var bySp = {};
    records.forEach(function(r){
      var k = r.species || '어종 없음';
      bySp[k] = (bySp[k] || 0) + (r.count || 0);
    });
    items = Object.keys(bySp).map(function(k){ return { key: k, label: k, value: bySp[k] }; })
      .sort(function(a, b){ return b.value - a.value; }).slice(0, 6);
  } else {
    var byPlace = {};
    records.forEach(function(r){
      var k = r.place || '장소 없음';
      byPlace[k] = (byPlace[k] || 0) + (r.count || 0);
    });
    items = Object.keys(byPlace).map(function(k){ return { key: k, label: k, value: byPlace[k] }; })
      .sort(function(a, b){ return b.value - a.value; }).slice(0, 6);
  }
  return items;
}
function shortLabel(s, max){
  s = String(s || '');
  return s.length > max ? s.slice(0, max) + '…' : s;
}
function renderChart(){
  var cv = $('#statChart'), empty = $('#chartEmpty');
  if (!cv) return;
  var items = chartData();
  var totalVal = items.reduce(function(a, b){ return a + b.value; }, 0);
  var w = cv.clientWidth, h = cv.clientHeight || 190;
  if (!w){ return; } /* 탭이 숨겨져 있으면 onShow에서 다시 그려요 */
  var dpr = Math.min(window.devicePixelRatio || 1, 2);
  if (cv.width !== Math.round(w * dpr)) cv.width = Math.round(w * dpr);
  if (cv.height !== Math.round(h * dpr)) cv.height = Math.round(h * dpr);
  var ctx = cv.getContext('2d');
  ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  ctx.clearRect(0, 0, w, h);
  if (empty) empty.hidden = records.length > 0;
  if (!records.length || !totalVal){
    ctx.fillStyle = '#8AA0AE';
    ctx.font = '700 12px ' + CFG.FONT;
    ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
    ctx.fillText('기록이 쌓이면 차트가 그려져요', w / 2, h / 2);
    return;
  }
  var L = 12, R = 12, T = 22, B = 34;
  var pw = w - L - R, ph = h - T - B;
  var maxV = Math.max.apply(null, items.map(function(it){ return it.value; })) || 1;
  var step = pw / items.length;
  var bw = Math.min(46, Math.max(12, step * 0.56));
  /* 기준선 */
  ctx.strokeStyle = '#DCE7EC'; ctx.lineWidth = 1;
  for (var g = 0; g <= 3; g++){
    var gy = T + ph * (1 - g / 3);
    ctx.beginPath(); ctx.moveTo(L, gy); ctx.lineTo(L + pw, gy); ctx.stroke();
  }
  items.forEach(function(it, i){
    var bh = it.value ? Math.max(4, ph * it.value / maxV) : 0;
    var x = L + step * i + (step - bw) / 2;
    var y = T + ph - bh;
    if (bh > 0){
      ctx.fillStyle = chartMode === 'month' ? '#2E8FA5' : (chartMode === 'species' ? '#FFD43B' : '#1F9D6B');
      ctx.fillRect(x, y, bw, bh);
      ctx.strokeStyle = '#1B2A38'; ctx.lineWidth = 1.5;
      ctx.strokeRect(x, y, bw, bh);
    } else {
      ctx.fillStyle = '#E3EFF4'; ctx.fillRect(x, T + ph - 2, bw, 2);
    }
    ctx.fillStyle = '#1B2A38'; ctx.font = '900 10.5px ' + CFG.FONT; ctx.textAlign = 'center'; ctx.textBaseline = 'bottom';
    ctx.fillText(String(it.value), x + bw / 2, y - 3);
    ctx.fillStyle = '#33495C'; ctx.font = '800 10px ' + CFG.FONT; ctx.textBaseline = 'top';
    var lbl = chartMode === 'month' ? it.label : shortLabel(it.label, 5);
    ctx.fillText(lbl, x + bw / 2, T + ph + 6);
  });
  ctx.fillStyle = '#5B7385'; ctx.font = '700 9.5px ' + CFG.FONT; ctx.textAlign = 'left'; ctx.textBaseline = 'top';
  ctx.fillText(chartMode === 'month' ? '최근 6개월 마릿수' : (chartMode === 'species' ? '어종별 마릿수 TOP 6' : '포인트별 마릿수 TOP 6'), L, 4);
}

/* ── 기록 폼 ── */
function defaultTimeFor(){
  var h = DU.kstNow().getUTCHours();
  if (h < 6) return '새벽';
  if (h < 12) return '오전';
  if (h < 18) return '오후';
  return '밤';
}
function setTimeSeg(v){
  $$('#timeSeg button').forEach(function(b){ b.setAttribute('aria-pressed', b.getAttribute('data-time') === v ? 'true' : 'false'); });
}
function getFormSpecies(){
  var btn = $('#spSeg button[aria-pressed="true"]');
  if (!btn) return '';
  var v = btn.getAttribute('data-sp');
  if (v === '__custom') return $('#fSpeciesCustom').value.trim();
  return v;
}
function setFormSpecies(name){
  var found = false;
  var custom = $('#fSpeciesCustom');
  if (!custom) return;
  if (!name){
    $$('#spSeg button').forEach(function(b){ b.setAttribute('aria-pressed', 'false'); });
    custom.hidden = true; custom.value = '';
    updateLegalUI();
    return;
  }
  $$('#spSeg button').forEach(function(b){
    var v = b.getAttribute('data-sp');
    var on = (v === name && v !== '__custom');
    b.setAttribute('aria-pressed', on ? 'true' : 'false');
    if (on) found = true;
  });
  if (found){ custom.hidden = true; custom.value = ''; }
  else {
    $$('#spSeg button').forEach(function(b){ b.setAttribute('aria-pressed', b.getAttribute('data-sp') === '__custom' ? 'true' : 'false'); });
    custom.hidden = false; custom.value = name;
  }
  updateLegalUI();
}
function formLegalHTML(speciesName, val, dateISO){
  var s = DU.matchSpecies(speciesName);
  if (!s) return '<span class="badge badge--muted">법정 금지체장 정보 없음</span><small>출조 전 지역 고시와 금지체장을 직접 확인하세요.</small>';
  var html = '';
  var v = DU.verdictOf(s, val);
  if (s.limit == null){
    html += '<span class="badge badge--muted">법정 금지체장 없음</span>';
    html += '<small>' + esc(s.note || '지역 고시 확인') + '</small>';
  } else if (v.status === 'release'){
    html += '<span class="badge badge--bad">⚠️ 금지체장 이하 — 방생 필요!</span>';
    html += '<small>' + esc(s.name) + ' ' + esc(DU.limitText(s)) + ' · 수산자원관리법 시행령 별표 2' + (s.unit === 'cm' && s.measure ? ' (' + esc(s.measure) + ')' : '') + '</small>';
  } else if (v.status === 'keep'){
    html += '<span class="badge badge--ok">✅ 금지체장 이상 — 가져갈 수 있음</span>';
    html += '<small>' + esc(s.name) + ' ' + esc(DU.limitText(s)) + '</small>';
  } else {
    html += '<span class="badge badge--muted">' + esc(s.name) + ' ' + esc(DU.limitText(s)) + ' · 크기 입력 시 자동 체크</span>';
  }
  if (s.season){
    var d = DU.isoToDate(dateISO) || DU.kstDateObj();
    if (DU.seasonActiveOn(s, d)){
      html += '<span class="badge badge--bad">⚠️ 금어기 ' + esc(DU.seasonTextOf(s)) + ' — 포획·채취 금지</span>';
    } else {
      html += '<small>금어기 ' + esc(DU.seasonTextOf(s)) + '</small>';
    }
  }
  return html;
}
function updateLegalUI(){
  var sp = getFormSpecies();
  var s = DU.matchSpecies(sp);
  var unitEl = $('#fSizeUnit');
  if (unitEl) unitEl.textContent = (s && s.unit === 'g') ? 'g' : 'cm';
  var sizeEl = $('#fSize');
  if (sizeEl) sizeEl.setAttribute('placeholder', (s && s.unit === 'g') ? '예: 650' : '예: 22');
  var raw = sizeEl ? sizeEl.value.trim() : '';
  var val = raw === '' ? null : +raw;
  var hint = $('#formLegal');
  if (!hint) return;
  if (!sp){ hint.innerHTML = ''; return; }
  hint.innerHTML = formLegalHTML(sp, val, $('#fDate').value);
}
function showFormErr(msg){
  var el = $('#formErr');
  if (!el) return;
  el.textContent = msg;
  el.hidden = false;
}
function setFormPhoto(dataUrl){
  formPhoto = dataUrl || null;
  var wrap = $('#fPhotoWrap'), img = $('#fPhotoPrev'), hint = $('#fPhotoHint'), input = $('#fPhoto'), fname = $('#fPhotoFileName');
  if (img) img.src = formPhoto || '';
  if (wrap) wrap.hidden = !formPhoto;
  if (fname) fname.textContent = formPhoto ? '사진 선택됨' : '선택된 사진 없음';
  if (hint) hint.textContent = formPhoto ? '사진이 준비됐어요. 저장하면 480px 썸네일로 기기에만 저장돼요.' : '사진을 고르면 480px 이하 썸네일로 줄여서 이 기기에만 저장해요.';
  if (!formPhoto && input) input.value = '';
}
function onPickPhoto(file){
  if (!file) return;
  if (!/^image\//.test(file.type)){ DU.toast('이미지 파일만 고를 수 있어요'); return; }
  var reader = new FileReader();
  reader.onload = function(){
    var img = new Image();
    img.onload = function(){
      try {
        var max = 480;
        var scale = Math.min(1, max / Math.max(img.width || 1, img.height || 1));
        var cw = Math.max(1, Math.round((img.width || max) * scale));
        var ch = Math.max(1, Math.round((img.height || max) * scale));
        var cv = document.createElement('canvas');
        cv.width = cw; cv.height = ch;
        var ctx = cv.getContext('2d');
        ctx.fillStyle = '#ffffff'; ctx.fillRect(0, 0, cw, ch);
        ctx.drawImage(img, 0, 0, cw, ch);
        var data = cv.toDataURL('image/jpeg', 0.72);
        if (data.length > 500000) data = cv.toDataURL('image/jpeg', 0.55);
        setFormPhoto(data);
      } catch (e) { DU.toast('사진을 줄이지 못했어요'); }
    };
    img.onerror = function(){ DU.toast('사진을 열지 못했어요'); };
    img.src = reader.result;
  };
  reader.onerror = function(){ DU.toast('사진을 읽지 못했어요'); };
  reader.readAsDataURL(file);
}
function resetForm(){
  editingId = null;
  var today = DU.kstISO();
  if ($('#fDate')) $('#fDate').value = today;
  setTimeSeg(defaultTimeFor());
  if ($('#fPlace')) $('#fPlace').value = '';
  setFormSpecies('');
  var cs = $('#fSpeciesCustom'); if (cs){ cs.value = ''; cs.hidden = true; }
  if ($('#fSize')) $('#fSize').value = '';
  var su = $('#fSizeUnit'); if (su) su.textContent = 'cm';
  if ($('#fCount')) $('#fCount').value = '1';
  if ($('#fBait')) $('#fBait').value = '';
  if ($('#fWeather')) $('#fWeather').value = '';
  if ($('#fMemo')) $('#fMemo').value = '';
  var fl = $('#formLegal'); if (fl) fl.innerHTML = '';
  var fe = $('#formErr'); if (fe) fe.hidden = true;
  var rt = $('#rfTitle'); if (rt) rt.textContent = '새 조황 기록';
  var fs = $('#fSubmit'); if (fs) fs.textContent = '기록 저장';
  setFormPhoto(null);
}
function openRecForm(rec){
  resetForm();
  if (rec){
    editingId = rec.id;
    $('#fDate').value = rec.date || DU.kstISO();
    setTimeSeg(rec.time || defaultTimeFor());
    $('#fPlace').value = rec.place || '';
    setFormSpecies(rec.species || '');
    $('#fSize').value = (rec.size == null ? '' : rec.size);
    $('#fCount').value = rec.count || 1;
    $('#fBait').value = rec.bait || '';
    $('#fWeather').value = rec.weather || '';
    $('#fMemo').value = rec.memo || '';
    if (rec.photo) setFormPhoto(rec.photo);
    $('#rfTitle').textContent = '조황 기록 수정';
    $('#fSubmit').textContent = '수정 저장';
    updateLegalUI();
  }
  DU.openDialog($('#recForm'));
  var body = $('#recForm .sheet-body');
  if (body) body.scrollTop = 0;
}
function onSubmitForm(e){
  if (e) e.preventDefault();
  var fe = $('#formErr'); if (fe) fe.hidden = true;
  var date = $('#fDate').value;
  var species = getFormSpecies();
  var cntRaw = $('#fCount').value.trim();
  var count = parseInt(cntRaw, 10);
  if (!date){ showFormErr('날짜를 입력해 주세요.'); return; }
  if (!species){ showFormErr('어종을 선택하거나 ‘직접 입력’으로 적어 주세요.'); var c = $('#fSpeciesCustom'); if (c) c.hidden = false; return; }
  if (!cntRaw || !count || count < 1){ showFormErr('마릿수는 1 이상의 숫자로 넣어 주세요.'); return; }
  var sizeRaw = $('#fSize').value.trim();
  var size = sizeRaw === '' ? null : +sizeRaw;
  if (size != null && (isNaN(size) || size < 0)){ showFormErr('크기는 0 이상의 숫자로 넣어 주세요.'); return; }
  var timeBtn = $('#timeSeg button[aria-pressed="true"]');
  var now = Date.now();
  var rec = {
    id: editingId || newId(),
    date: date,
    time: timeBtn ? timeBtn.getAttribute('data-time') : '',
    place: $('#fPlace').value.trim(),
    species: species,
    size: size,
    count: count,
    bait: $('#fBait').value.trim(),
    weather: $('#fWeather').value.trim(),
    memo: $('#fMemo').value.trim(),
    photo: formPhoto || '',
    createdAt: now,
    updatedAt: now
  };
  var wasEditing = !!editingId;
  if (editingId){
    var old = records.filter(function(r){ return r.id === editingId; })[0];
    if (old && old.createdAt) rec.createdAt = old.createdAt;
  }
  var res = saveRecord(rec);
  if (!res.ok){ showFormErr('저장에 실패했어요. 저장 공간을 확인한 뒤 다시 시도해 주세요.'); return; }
  if (res.photoDropped) DU.toast('저장 공간이 부족해 사진만 빼고 저장했어요');
  markAttendance();
  DU.closeDialog($('#recForm'));
  recFilter = 'all';
  var newly = refreshLog();
  DU.toast(wasEditing ? '기록을 수정했어요' : '조황 기록을 저장했어요');
  if (newly && newly.length){
    setTimeout(function(){ DU.toast('새 뱃지 획득: ' + newly.join(', ') + ' 🎉'); }, 1500);
  }
}
function startEdit(id){
  var r = records.filter(function(x){ return x.id === id; })[0];
  if (!r) return;
  DU.closeDialog($('#recSheet'));
  openRecForm(r);
}
function openRecSheet(id){
  var r = records.filter(function(x){ return x.id === id; })[0];
  if (!r) return;
  activeRecId = id;
  var s = DU.matchSpecies(r.species);
  var v = DU.verdictOf(s, r.size);
  var d = DU.isoToDate(r.date);
  $('#rsKicker').textContent = (r.date ? DU.fmtDateDot(r.date) : '날짜 없음') + (r.time ? ' · ' + r.time : '');
  $('#rsTitle').textContent = r.species || '어종 없음';
  var chips = '';
  if (r.size != null) chips += '<span class="badge badge--muted">' + esc(DU.fmtNum(r.size)) + 'cm</span>';
  chips += '<span class="badge badge--muted">' + esc(r.count) + '마리</span>';
  if (v.status === 'release') chips += '<span class="badge badge--bad">⚠️ 금지체장 이하 — 방생 필요!</span>';
  else if (v.status === 'keep') chips += '<span class="badge badge--ok">✅ 금지체장 이상</span>';
  else if (v.status === 'none') chips += '<span class="badge badge--muted">법정 금지체장 없음</span>';
  if (r.photo) chips += '<span class="badge badge--sea">📸 사진</span>';
  $('#rsChips').innerHTML = chips;

  var rows = [
    ['날짜', r.date ? DU.fmtDateDot(r.date) + (r.time ? ' · ' + r.time : '') : '—'],
    ['장소', r.place || '—'],
    ['어종', r.species || '—'],
    ['크기', r.size != null ? DU.fmtNum(r.size) + 'cm' : '—'],
    ['마릿수', r.count + '마리'],
    ['미끼 / 채비', r.bait || '—'],
    ['기상 / 물때', r.weather || '—'],
    ['메모', r.memo || '—']
  ];
  var h = (r.photo ? '<img class="rec-photo" src="' + r.photo + '" alt="조황 사진">' : '');
  h += '<dl class="s-facts">' + rows.map(function(x){
    return '<div><dt>' + esc(x[0]) + '</dt><dd>' + esc(x[1]) + '</dd></div>';
  }).join('') + '</dl>';
  if (v.status === 'release'){
    h += '<div class="s-legalbox">⚠️ <b>금지체장 이하 — 방생 필요!</b> ' + esc(s.name) + ' ' + esc(DU.limitText(s)) + '은 포획·채취 금지예요(수산자원관리법 시행령 별표 2).</div>';
  } else if (v.status === 'keep'){
    h += '<div class="s-legalbox">✅ 금지체장 이상 — ' + esc(s.name) + ' ' + esc(DU.limitText(s)) + ' 기준을 넘어요.</div>';
  } else if (v.status === 'none'){
    h += '<div class="s-legalbox">법정 금지체장 없음 — ' + esc(s.note || '지역 고시를 확인하세요') + '</div>';
  }
  if (s && s.season){
    var rd = d || DU.kstDateObj();
    if (DU.seasonActiveOn(s, rd)){
      h += '<div class="s-legalbox">⚠️ 기록일이 금어기(' + esc(DU.seasonTextOf(s)) + ')에 해당해요 — 이 기간에는 크기와 관계없이 포획·채취가 금지됩니다.</div>';
    } else {
      h += '<div class="s-legalbox">금어기 ' + esc(DU.seasonTextOf(s)) + ' — 기록일은 해당하지 않아요.</div>';
    }
  }
  h += '<div class="s-actions">' +
        '<button type="button" class="btn btn--yellow" data-edit-rec="' + esc(r.id) + '">수정하기</button>' +
        '<button type="button" class="btn btn--danger" id="rsDelBtn">삭제</button>' +
      '</div>' +
      '<div class="s-delbox" id="rsDelBox" hidden></div>' +
      '<p class="s-note">기록 시각 ' + esc(r.createdAt ? DU.fmtStamp(r.createdAt) : '—') +
        (r.updatedAt && r.updatedAt !== r.createdAt ? ' · 수정 ' + esc(DU.fmtStamp(r.updatedAt)) : '') + '</p>';
  var body = $('#rsBody');
  body.innerHTML = h;
  body.scrollTop = 0;
  DU.openDialog($('#recSheet'));
  var delBtn = $('#rsDelBtn'), delBox = $('#rsDelBox');
  delBtn.addEventListener('click', function(){
    delBtn.hidden = true;
    delBox.hidden = false;
    delBox.innerHTML = '<div class="confirm"><span class="msg">이 기록을 정말 삭제할까요?</span>' +
      '<button type="button" class="btn btn--danger btn--sm" id="rsDelYes">삭제 확정</button>' +
      '<button type="button" class="btn btn--soft btn--sm" id="rsDelNo">취소</button></div>';
    $('#rsDelYes').addEventListener('click', function(){ doDeleteRecord(activeRecId); });
    $('#rsDelNo').addEventListener('click', function(){ delBox.hidden = true; delBox.innerHTML = ''; delBtn.hidden = false; });
  });
}

/* ── 내보내기 ── */
function csvCell(v){
  v = String(v == null ? '' : v);
  return /[",\n\r]/.test(v) ? '"' + v.replace(/"/g, '""') + '"' : v;
}
function buildCSV(list){
  var head = ['날짜','시간대','장소','어종','크기(cm)','마릿수','미끼/채비','기상/물때','메모','금지체장','사진'];
  var rows = list.map(function(r){
    var s = DU.matchSpecies(r.species);
    var v = DU.verdictOf(s, r.size);
    var legal = v.status === 'release' ? '금지체장 이하(방생 필요)' :
                v.status === 'keep' ? '금지체장 이상' :
                v.status === 'none' ? '법정 금지체장 없음' : '';
    return [r.date, r.time, r.place, r.species, r.size != null ? DU.fmtNum(r.size) : '', r.count, r.bait, r.weather, r.memo, legal, r.photo ? '있음' : ''].map(csvCell).join(',');
  });
  return '\uFEFF' + head.map(csvCell).join(',') + '\r\n' + rows.join('\r\n') + '\r\n';
}
function buildTXT(list){
  var lines = ['새벽출조 조황 일지 — 내보낸 날 ' + DU.kstISO(), ''];
  list.forEach(function(r, i){
    var s = DU.matchSpecies(r.species);
    var v = DU.verdictOf(s, r.size);
    lines.push('[' + (i + 1) + '] ' + DU.fmtDateDot(r.date) + (r.time ? ' ' + r.time : '') + ' — ' + (r.species || ''));
    lines.push('  크기: ' + (r.size != null ? DU.fmtNum(r.size) + 'cm' : '—') + ' / 마릿수: ' + r.count + '마리' + (r.place ? ' / 장소: ' + r.place : ''));
    if (r.bait) lines.push('  미끼·채비: ' + r.bait);
    if (r.weather) lines.push('  기상·물때: ' + r.weather);
    if (r.memo) lines.push('  메모: ' + r.memo);
    if (v.status === 'release') lines.push('  ※ 금지체장 이하 — 방생 필요');
    if (s && s.season) lines.push('  ※ 금어기: ' + DU.seasonTextOf(s));
    lines.push('');
  });
  return lines.join('\r\n');
}
function exportAs(kind, ev){
  if (ev){ ev.preventDefault(); ev.stopPropagation(); }
  if (!records.length){ DU.toast('내보낼 기록이 없어요'); return; }
  var date = DU.kstISO();
  var blob, name;
  try {
    if (kind === 'csv'){
      blob = new Blob([buildCSV(records)], { type:'text/csv;charset=utf-8' });
      name = '새벽출조_조황일지_' + date + '.csv';
    } else {
      blob = new Blob([buildTXT(records)], { type:'text/plain;charset=utf-8' });
      name = '새벽출조_조황일지_' + date + '.txt';
    }
    var url = URL.createObjectURL(blob);
    var a = document.createElement('a');
    a.href = url; a.download = name; a.style.display = 'none';
    document.body.appendChild(a); a.click();
    setTimeout(function(){ a.remove(); URL.revokeObjectURL(url); }, 60000);
    DU.toast((kind === 'csv' ? 'CSV' : '텍스트') + ' 내보내기를 시작했어요');
  } catch (e) {
    DU.toast('내보내기에 실패했어요');
  }
}

/* ── 다른 모듈에서 여는 길 ── */
function openRecordForPoint(p){
  if (window.DawnApp && window.DawnApp.go) window.DawnApp.go('log');
  openRecForm(null);
  if ($('#fPlace')) $('#fPlace').value = p.name;
  if (p.target && p.target.length) setFormSpecies(p.target[0]);
  updateLegalUI();
  DU.toast(p.name + ' 기록을 준비했어요');
}
function recordFromGuide(id){
  var g = (window.DAWN_GUIDES || []).filter(function(x){ return x.id === id; })[0];
  if (!g) return;
  DU.closeDialog($('#guideSheet'));
  if (window.DawnApp && window.DawnApp.go) window.DawnApp.go('log');
  openRecForm(null);
  if (g.recordSpecies) setFormSpecies(g.recordSpecies);
  if (g.recordMemo && $('#fMemo')) $('#fMemo').value = g.recordMemo;
  updateLegalUI();
  DU.toast(g.recordSpecies ? (g.recordSpecies + ' 기록을 준비했어요') : '가이드 내용을 메모에 담았어요');
}
function onShow(){
  renderChart();
}

function init(){
  markAttendance();
  refreshLog();
  var addBtn = $('#addRecBtn'); if (addBtn) addBtn.addEventListener('click', function(){ openRecForm(null); });
  var emptyAdd = $('#emptyAdd'); if (emptyAdd) emptyAdd.addEventListener('click', function(){ openRecForm(null); });
  var form = $('#catchForm'); if (form) form.addEventListener('submit', onSubmitForm);
  var fc = $('#fCancel'); if (fc) fc.addEventListener('click', function(){ DU.closeDialog($('#recForm')); });
  var fd = $('#fDate'); if (fd) fd.addEventListener('change', updateLegalUI);
  var fsz = $('#fSize'); if (fsz) fsz.addEventListener('input', updateLegalUI);
  var fsc = $('#fSpeciesCustom'); if (fsc) fsc.addEventListener('input', function(){ var fe = $('#formErr'); if (fe) fe.hidden = true; updateLegalUI(); });
  var cm = $('#cntMinus'); if (cm) cm.addEventListener('click', function(){ var v = parseInt($('#fCount').value, 10) || 1; $('#fCount').value = Math.max(1, v - 1); });
  var cp = $('#cntPlus'); if (cp) cp.addEventListener('click', function(){ var v = parseInt($('#fCount').value, 10) || 0; $('#fCount').value = Math.min(999, v + 1); });
  var ec = $('#expCsv'); if (ec) ec.addEventListener('click', function(e){ exportAs('csv', e); });
  var et = $('#expTxt'); if (et) et.addEventListener('click', function(e){ exportAs('txt', e); });
  var fp = $('#fPhoto'); if (fp) fp.addEventListener('change', function(){ if (fp.files && fp.files[0]) onPickPhoto(fp.files[0]); });
  var fpp = $('#fPhotoPick'); if (fpp && fp) fpp.addEventListener('click', function(){ fp.click(); });
  var fpd = $('#fPhotoDel'); if (fpd) fpd.addEventListener('click', function(){ setFormPhoto(null); });

  $$('#chartChips [data-chart]').forEach(function(b){
    b.addEventListener('click', function(){
      chartMode = b.getAttribute('data-chart');
      $$('#chartChips [data-chart]').forEach(function(x){ x.setAttribute('aria-pressed', x === b ? 'true' : 'false'); });
      renderChart();
    });
  });

  /* 목록·폼 내부 클릭 위임 */
  document.addEventListener('click', function(e){
    var t = e.target;
    if (!t || !t.closest) return;
    var el = t.closest('[data-open-rec]');
    if (el){ openRecSheet(el.getAttribute('data-open-rec')); return; }
    el = t.closest('[data-del-rec]');
    if (el){ showListConfirm(el.getAttribute('data-del-rec')); return; }
    el = t.closest('[data-del-yes]');
    if (el){ doDeleteRecord(el.getAttribute('data-del-yes')); return; }
    el = t.closest('[data-del-no]');
    if (el){ hideListConfirm(); return; }
    el = t.closest('#catchList [data-edit-rec], #recSheet [data-edit-rec]');
    if (el){ startEdit(el.getAttribute('data-edit-rec')); return; }
    el = t.closest('#recFilters [data-filter]');
    if (el){ recFilter = el.getAttribute('data-filter'); renderRecFilters(); hideListConfirm(); renderList(); return; }
    el = t.closest('[data-time]');
    if (el){ setTimeSeg(el.getAttribute('data-time')); return; }
    el = t.closest('#spSeg [data-sp]');
    if (el){
      var v = el.getAttribute('data-sp');
      $$('#spSeg button').forEach(function(b){ b.setAttribute('aria-pressed', b === el ? 'true' : 'false'); });
      var custom = $('#fSpeciesCustom');
      if (v === '__custom'){ custom.hidden = false; custom.focus(); }
      else { custom.hidden = true; custom.value = ''; }
      var fe = $('#formErr'); if (fe) fe.hidden = true;
      updateLegalUI();
      return;
    }
  });
  window.addEventListener('resize', function(){ clearTimeout(init._rt); init._rt = setTimeout(renderChart, 160); });
}

return {
  init: init, onShow: onShow, refresh: refreshLog, renderChart: renderChart,
  openRecordForPoint: openRecordForPoint, recordFromGuide: recordFromGuide,
  openRecForm: openRecForm, openRecSheet: openRecSheet, getRecords: function(){ return records; }
};
})();
