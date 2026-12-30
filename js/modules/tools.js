/* ═══════════════════════════════════════════════════════════════
   새벽출조 v3 · 출조 도구 5종 + 가이드 20편 + 채비 도해 7종 (tools.js)
   ① 짐 챙기기 체크리스트(찌낚시/루어/원투/에깅 프리셋)
   ② 금지체장 자/cm 판별기   ③ 유효 물돌이·초들물/초날물 계산기
   ④ 줄 호수(PE/카본/나일론) 강도·굴절률 비교기   ⑤ 안전 수칙(정적)
   ═══════════════════════════════════════════════════════════════ */
window.DawnTools = (function(){
'use strict';

var DU = window.DU, $ = DU.$, $$ = DU.$$, esc = DU.esc;
var CFG = window.DAWN_CONFIG;
var SPECIES = window.DAWN_SPECIES || [];
var GUIDES = window.DAWN_GUIDES || [];
var DIAGRAMS = window.DAWN_DIAGRAMS || {};
var CATS = window.DAWN_CATS || [];
var TOOL = window.DAWN_TOOLDATA || {};
var ART_FB = window.DAWN_GUIDE_ART_FALLBACK || {};

/* ═══════════ 서브 탭 ═══════════ */
function setSubtab(name){
  ['tools', 'guides', 'diag'].forEach(function(n){
    var btn = document.getElementById('subtab-' + n);
    var panel = document.getElementById('sub-' + n);
    var on = (n === name);
    if (btn){ btn.setAttribute('aria-selected', on ? 'true' : 'false'); btn.tabIndex = on ? 0 : -1; }
    if (panel) panel.hidden = !on;
  });
  if (name === 'guides' && !guidesInited) initGuides();
}

/* ═══════════ ① 체크리스트 ═══════════ */
var CK_KEY = 'dawn.v3.checklist';
var CK_PRESET_KEY = 'dawn.v3.checklist.preset';
var ckState = { preset:'float', checked:{} };
function loadCk(){
  var o = DU.lsGet(CK_KEY, null);
  if (o && typeof o === 'object' && o.checked) ckState = { preset: o.preset || 'float', checked: o.checked || {} };
  else {
    var p = 'float';
    try { p = localStorage.getItem(CK_PRESET_KEY) || 'float'; } catch (e) {}
    ckState = { preset: p, checked: {} };
  }
  if (!TOOL.checklists || !TOOL.checklists[ckState.preset]) ckState.preset = Object.keys(TOOL.checklists || {})[0] || 'float';
}
function saveCk(){
  DU.lsSet(CK_KEY, ckState);
  try { localStorage.setItem(CK_PRESET_KEY, ckState.preset); } catch (e) {}
}
function renderChecklist(){
  if (!TOOL.checklists) return;
  var keys = Object.keys(TOOL.checklists);
  var pres = $('#ckPresets');
  if (pres){
    pres.innerHTML = keys.map(function(k){
      var p = TOOL.checklists[k];
      return '<button type="button" class="chip" data-ckpreset="' + esc(k) + '" aria-pressed="' + (ckState.preset === k ? 'true' : 'false') + '">' +
        p.icon + ' ' + esc(p.name) + '</button>';
    }).join('');
  }
  var cur = TOOL.checklists[ckState.preset];
  var checked = ckState.checked[ckState.preset] || [];
  var list = $('#ckList');
  if (list){
    list.innerHTML = cur.items.map(function(it, i){
      var on = checked.indexOf(i) >= 0;
      return '<li><label class="ck-item' + (on ? ' done' : '') + '"><input type="checkbox" data-ckidx="' + i + '"' + (on ? ' checked' : '') + '>' +
        '<span>' + esc(it) + '</span></label></li>';
    }).join('');
  }
  var pg = $('#ckProgress');
  if (pg){
    var n = checked.filter(function(i){ return i < cur.items.length; }).length;
    var total = cur.items.length;
    pg.textContent = cur.icon + ' ' + cur.name + ' · ' + n + ' / ' + total + '개 준비' + (n === total && total > 0 ? ' — 다 챙겼어요! 🎣' : '');
  }
}
function onCkChange(e){
  var t = e.target;
  if (!t || !t.matches || !t.matches('#ckList input[type="checkbox"]')) return;
  var idx = parseInt(t.getAttribute('data-ckidx'), 10);
  var cur = TOOL.checklists[ckState.preset];
  var arr = (ckState.checked[ckState.preset] || []).filter(function(i){ return i !== idx; });
  if (t.checked) arr.push(idx);
  arr.sort(function(a, b){ return a - b; });
  ckState.checked[ckState.preset] = arr;
  saveCk();
  renderChecklist();
}
function initChecklist(){
  loadCk();
  renderChecklist();
  var pres = $('#ckPresets');
  if (pres) pres.addEventListener('click', function(e){
    var b = e.target.closest ? e.target.closest('[data-ckpreset]') : null;
    if (!b) return;
    ckState.preset = b.getAttribute('data-ckpreset');
    saveCk();
    renderChecklist();
  });
  var list = $('#ckList');
  if (list) list.addEventListener('change', onCkChange);
  var reset = $('#ckReset');
  if (reset) reset.addEventListener('click', function(){
    ckState.checked[ckState.preset] = [];
    saveCk();
    renderChecklist();
    DU.toast('체크를 모두 풀었어요');
  });
}

/* ═══════════ ② 금지체장 자/cm 판별기 ═══════════ */
function initCalc(){
  var sel = $('#calcSpecies');
  if (!sel) return;
  var feat = SPECIES.filter(function(s){ return s.featured; });
  var extra = SPECIES.filter(function(s){ return !s.featured; });
  var html = '<option value="">어종을 선택하세요</option>';
  html += '<optgroup label="가이드 주요 어종">' + feat.map(function(s){
    return '<option value="' + s.key + '">' + esc(s.name) + '</option>';
  }).join('') + '</optgroup>';
  html += '<optgroup label="그 외 법정 어종 · 가자미류">' + extra.map(function(s){
    return '<option value="' + s.key + '">' + esc(s.name) + '</option>';
  }).join('') + '</optgroup>';
  sel.innerHTML = html;
  var today = DU.kstDateObj();
  var act = SPECIES.filter(function(s){ return DU.seasonActiveOn(s, today); }).map(function(s){
    return s.name + ' (' + s.seasonText + ')';
  });
  var ct = $('#calcToday');
  if (ct) ct.textContent = '오늘(' + DU.pad2(today.getMonth() + 1) + '/' + DU.pad2(today.getDate()) + ') 금어기인 어종: ' +
    (act.length ? act.join(', ') : '없음') + ' — 금어기에는 크기와 관계없이 포획·채취가 금지됩니다.';
  sel.addEventListener('change', function(){
    var s = SPECIES.filter(function(x){ return x.key === sel.value; })[0] || null;
    var unit = (s && s.unit === 'g') ? 'g' : 'cm';
    var cu = $('#calcUnit'); if (cu) cu.textContent = unit;
    var sl = $('#calcSizeLbl'); if (sl) sl.textContent = (s && s.unit === 'g') ? '무게' : '크기';
    var si = $('#calcSize');
    if (si){
      si.setAttribute('placeholder', (s && s.unit === 'g') ? '예: 650' : '예: 18');
      si.setAttribute('step', (s && s.unit === 'g') ? '10' : '0.1');
    }
    updateCalc();
  });
  var sz = $('#calcSize');
  if (sz) sz.addEventListener('input', updateCalc);
  updateCalc();
}
function rulerSvg(s, val){
  if (!s) return '<p class="sub-note" style="margin:0">어종을 고르면 자 눈금이 나타나요.</p>';
  if (s.unit === 'g'){
    return '<svg viewBox="0 0 320 46" role="img" aria-label="체중 기준 표시"><rect x="1" y="1" width="318" height="44" rx="8" fill="#fff" stroke="#C9DAE3"/>' +
      '<text x="160" y="27" text-anchor="middle" font-size="12" font-weight="800" fill="#33495C" font-family="' + CFG.FONT + '">' +
      esc(s.name) + '은 체중 기준이에요 — ' + (s.limit != null ? esc(s.limit + 'g 이하 금지') : '법정 기준 없음') + '</text></svg>';
  }
  var limit = s.limit;
  var v = (val != null && isFinite(val)) ? val : null;
  var maxV = 30;
  if (limit != null) maxV = Math.max(maxV, limit + 10);
  if (v != null) maxV = Math.max(maxV, v + 5);
  maxV = Math.ceil(maxV / 10) * 10;
  var L = 14, R = 14, W = 320, y0 = 32, pw = W - L - R;
  function x(cm){ return L + (cm / maxV) * pw; }
  var sv = '<svg viewBox="0 0 320 74" role="img" aria-label="' + esc(s.name) + ' 자 눈금 판별">';
  sv += '<rect x="1" y="1" width="318" height="72" rx="8" fill="#fff" stroke="#C9DAE3"/>';
  sv += '<line x1="' + L + '" y1="' + y0 + '" x2="' + (W - R) + '" y2="' + y0 + '" stroke="#1B2A38" stroke-width="2"/>';
  for (var cm = 0; cm <= maxV; cm++){
    var xx = x(cm);
    var big = cm % 10 === 0, mid = cm % 5 === 0;
    sv += '<line x1="' + xx.toFixed(1) + '" y1="' + y0 + '" x2="' + xx.toFixed(1) + '" y2="' + (y0 - (big ? 10 : (mid ? 7 : 4))) + '" stroke="#1B2A38" stroke-width="' + (big ? 1.6 : 1) + '"/>';
    if (big) sv += '<text x="' + xx.toFixed(1) + '" y="' + (y0 + 11) + '" text-anchor="middle" font-size="8.5" font-weight="800" fill="#5B7385" font-family="' + CFG.FONT + '">' + cm + '</text>';
  }
  if (limit != null){
    var lx = x(limit);
    sv += '<line x1="' + lx.toFixed(1) + '" y1="19" x2="' + lx.toFixed(1) + '" y2="' + (y0 + 13) + '" stroke="#D64545" stroke-width="2" stroke-dasharray="4 3"/>';
    var px = Math.min(W - 33, Math.max(33, lx));
    sv += '<rect x="' + (px - 28).toFixed(1) + '" y="4" width="56" height="14" rx="7" fill="#FFE5E2" stroke="#D64545" stroke-width="1.2"/>';
    sv += '<text x="' + px.toFixed(1) + '" y="14" text-anchor="middle" font-size="8.5" font-weight="900" fill="#9D2A2A" font-family="' + CFG.FONT + '">기준 ' + limit + 'cm</text>';
  }
  if (v != null){
    var vx = x(v);
    sv += '<circle cx="' + vx.toFixed(1) + '" cy="' + y0 + '" r="5" fill="#FFD43B" stroke="#1B2A38" stroke-width="2"/>';
    var tx = Math.min(W - 24, Math.max(24, vx));
    sv += '<text x="' + tx.toFixed(1) + '" y="' + (y0 + 23) + '" text-anchor="middle" font-size="9.5" font-weight="900" fill="#1B2A38" font-family="' + CFG.FONT + '">내 고기 ' + DU.fmtNum(v) + 'cm</text>';
  }
  sv += '</svg>';
  return sv;
}
function updateCalc(){
  var sel = $('#calcSpecies'); if (!sel) return;
  var s = SPECIES.filter(function(x){ return x.key === sel.value; })[0] || null;
  var resEl = $('#calcRes'), bigEl = $('#calcBig'), subEl = $('#calcSub'), tagsEl = $('#calcTags'), rulerEl = $('#calcRuler');
  if (!resEl) return;
  resEl.classList.remove('is-keep', 'is-release');
  var raw = $('#calcSize') ? $('#calcSize').value.trim() : '';
  var val = raw === '' ? null : +raw;
  if (val != null && (isNaN(val) || val < 0)) val = null;
  if (rulerEl) rulerEl.innerHTML = rulerSvg(s, val);
  if (!s){
    bigEl.textContent = '어종과 크기를 입력하면 바로 판별해 드려요';
    subEl.textContent = '체장은 주둥이 끝에서 꼬리지느러미 끝까지(전장) 잽니다. 갈치는 항문장, 참홍어는 체반폭, 피문어는 체중 기준이에요.';
    tagsEl.innerHTML = '';
    return;
  }
  var v = DU.verdictOf(s, val);
  var unit = s.unit === 'g' ? 'g' : 'cm';
  var mText = s.limit != null ? (s.unit === 'g' ? '체중 ' + s.limit + 'g 이하' : (s.measure || '전장') + ' ' + s.limit + 'cm 이하') : '';
  var inSeason = s.season && DU.seasonActiveOn(s, DU.kstDateObj());
  if (v.status === 'release'){
    resEl.classList.add('is-release');
    bigEl.textContent = '방생 필요 ⚠️ (금지체장 ' + s.limit + unit + ' 이하)';
    subEl.innerHTML = '<b>' + esc(s.name) + '</b> — ' + esc(mText) + ' 기준 이하예요. 그 자리에서 살려서 놓아주세요. (수산자원관리법 시행령 별표 2)';
  } else if (v.status === 'keep'){
    if (inSeason){
      resEl.classList.add('is-release');
      bigEl.textContent = '지금은 금어기 ⚠️ (' + DU.seasonTextOf(s) + ')';
      subEl.innerHTML = '<b>' + esc(s.name) + '</b> ' + esc(DU.fmtNum(val)) + unit + ' — ' + esc(mText) + ' 기준은 넘었지만, 오늘은 금어기라 크기와 관계없이 포획·채취가 금지됩니다. (별표 1)';
    } else {
      resEl.classList.add('is-keep');
      bigEl.textContent = '가져갈 수 있음 ✅';
      subEl.innerHTML = '<b>' + esc(s.name) + '</b> ' + esc(DU.fmtNum(val)) + unit + ' — ' + esc(mText) + ' 기준을 넘어요.';
    }
  } else if (v.status === 'none'){
    if (inSeason){
      resEl.classList.add('is-release');
      bigEl.textContent = '지금은 금어기 ⚠️ (' + DU.seasonTextOf(s) + ')';
      subEl.innerHTML = '<b>' + esc(s.name) + '</b>은(는) 법정 금지체장은 없지만, 오늘은 금어기라 포획·채취가 금지됩니다. (별표 1)';
    } else {
      bigEl.textContent = '법정 금지체장 없음';
      subEl.innerHTML = esc(s.note || ('수산자원관리법 시행령 별표 2에 ' + s.name + ' 금지체장이 없어요 — 지역 고시를 확인하세요.'));
    }
  } else {
    bigEl.textContent = s.name + ' — ' + (s.unit === 'g' ? '무게' : '크기') + '를 입력해 주세요';
    subEl.innerHTML = esc(s.limit != null ? mText : (s.note || '법정 금지체장 없음')) + (s.limit != null ? ' · 수산자원관리법 시행령 별표 2' : '');
  }
  var tags = '';
  if (s.season){
    tags += '<span class="badge badge--' + (inSeason ? 'bad' : 'warn') + '">' + (inSeason ? '⚠️ 지금은 금어기 · ' : '금어기 ') + esc(DU.seasonTextOf(s)) + '</span>';
  } else {
    tags += '<span class="badge badge--muted">금어기 없음</span>';
  }
  if (s.measure && s.limit != null && s.unit === 'cm') tags += '<span class="badge badge--muted">계측: ' + esc(s.measure) + '</span>';
  if (s.note && s.limit != null) tags += '<span class="badge badge--muted">' + esc(s.note) + '</span>';
  tagsEl.innerHTML = tags;
}

/* ═══════════ ③ 물때 · 초들물/초날물 계산기 ═══════════ */
var tcState = { date:'', regionId:'sokcho', timer:null, timerLabel:'' };
function toMin(hm){ var p = String(hm || '').split(':'); return (+p[0]) * 60 + (+p[1] || 0); }
function fmtMin(m){
  m = ((m % 1440) + 1440) % 1440;
  return DU.pad2(Math.floor(m / 60)) + ':' + DU.pad2(m % 60);
}
function regionOf(id){
  var R = window.DAWN_REGIONS || [];
  return R.filter(function(r){ return r.id === id; })[0] || R[0];
}
function tideEventsFor(dateIso, shift){
  /* 그 날의 만조·간조 (음력 간이 계산) */
  var td = window.DawnWeather.tideForDate(dateIso, shift);
  var highs = td.high.map(toMin), lows = td.low.map(toMin);
  return { td: td, highs: highs, lows: lows };
}
function tideWindows(dateIso, shift){
  /* 오늘 + 다음 날 만조·간조를 이어 붙여 들물/날물 창을 만든다 */
  var d0 = tideEventsFor(dateIso, shift);
  var nextIso = DU.dayShift(dateIso, 1);
  var d1 = tideEventsFor(nextIso, shift);
  var ev = [];
  d0.highs.forEach(function(m){ ev.push({ t: m, kind: 'high' }); });
  d0.lows.forEach(function(m){ ev.push({ t: m, kind: 'low' }); });
  d1.highs.forEach(function(m){ ev.push({ t: m + 1440, kind: 'high' }); });
  d1.lows.forEach(function(m){ ev.push({ t: m + 1440, kind: 'low' }); });
  ev.sort(function(a, b){ return a.t - b.t; });
  /* 같은 종류가 연달아 나오면(간이 계산 오차) 뒤의 것을 버림 */
  var seq = [];
  ev.forEach(function(e){
    if (seq.length && seq[seq.length - 1].kind === e.kind) return;
    seq.push(e);
  });
  var out = [];
  for (var i = 0; i + 1 < seq.length; i++){
    var a = seq[i], b = seq[i + 1];
    var gap = b.t - a.t;
    if (gap < 150 || gap > 600) continue; /* 2.5~10시간 사이만 물 때 구간으로 인정 */
    var w = { kind: a.kind === 'low' ? '들물' : '날물', from: a.t, to: b.t };
    if (a.kind === 'low'){
      w.name = '초들물'; w.start = a.t + 40; w.end = a.t + 150;
    } else {
      w.name = '초날물'; w.start = a.t + 40; w.end = a.t + 150;
    }
    if (w.end > b.t - 20) w.end = b.t - 20;
    out.push(w);
  }
  return { td: d0.td, next: d1.td, ev: seq, windows: out };
}
function renderTideCalc(){
  var out = $('#tcOut'), nextEl = $('#tcNext');
  if (!out) return;
  var r = regionOf(tcState.regionId);
  var res = tideWindows(tcState.date, r.tideShift);
  var td = res.td;
  var h = '';
  h += '<div>📍 <b>' + esc(r.name) + ' · ' + esc(r.sea) + '</b> · ' + esc(tcState.date) + ' · 음력 <b>' + td.lunarDay + '일차</b> · <b>' + esc(td.tide) + '</b> (' + esc(td.phase) + ', 달 ' + td.illum + '%)</div>';
  h += '<div>🌊 만조 약 <span class="tide-hi"><b>' + td.high.join(' / ') + '</b></span> · 간조 약 <span class="tide-lo"><b>' + td.low.join(' / ') + '</b></span></div>';
  h += '<hr class="hr">';
  res.windows.forEach(function(w){
    var dayTag = w.start >= 1440 ? '다음 날 ' : '';
    var st = w.start - (w.start >= 1440 ? 1440 : 0);
    var en = w.end - (w.end >= 1440 ? 1440 : 0);
    h += '<div>' + (w.kind === '들물' ? '⬆️ <b>' + w.name + '</b> ' : '⬇️ <b>' + w.name + '</b> ') +
      dayTag + fmtMin(st) + '~' + fmtMin(en) +
      ' <span style="color:var(--muted);font-weight:700">(물이 ' + (w.kind === '들물' ? '드는' : '빠지는') + ' 구간 ' + fmtMin(w.from % 1440) + '~' + fmtMin(w.to % 1440) + ')</span></div>';
  });
  h += '<div style="margin-top:6px;font-size:11.5px;color:var(--muted);font-weight:700">초들물·초날물은 물이 막 움직이기 시작해 물살이 살아나는 구간(간조·만조 후 약 40분~2시간 30분)이에요. 간이 계산이라 실제 조석표와 차이가 있어요.</div>';
  out.innerHTML = h;

  /* 다음 창까지 남은 시간 */
  var nowMs = Date.now();
  var kst = DU.kstNow();
  var nowMinToday = kst.getUTCHours() * 60 + kst.getUTCMinutes();
  var best = null;
  var isToday = tcState.date === DU.kstISO();
  res.windows.forEach(function(w){
    if (!isToday) return;
    if (w.end <= nowMinToday) return;
    var startM = Math.max(w.start, nowMinToday);
    if (!best || startM < best.startM) best = { w: w, startM: startM, ongoing: w.start <= nowMinToday };
  });
  tcState.nextWin = null;
  if (isToday && best){
    var w = best.w;
    if (best.ongoing){
      var remMin = Math.max(0, w.end - nowMinToday);
      if (nextEl) nextEl.textContent = '지금 ' + w.name + ' 구간이에요! ' + fmtMin(w.end % 1440) + '까지 약 ' + Math.floor(remMin / 60) + '시간 ' + (remMin % 60) + '분 남았어요.';
      tcState.nextWin = { ongoing: true, endMin: w.end % 1440, win: w };
    } else {
      var diffMin = w.start - nowMinToday;
      var dayWord = w.start >= 1440 ? '내일 ' : '오늘 ';
      if (nextEl) nextEl.textContent = '다음 ' + w.name + ': ' + dayWord + fmtMin(w.start % 1440) + '~' + fmtMin(w.end % 1440) + ' — 약 ' + Math.floor(diffMin / 60) + '시간 ' + (diffMin % 60) + '분 뒤';
      tcState.nextWin = { ongoing: false, startMin: w.start % 1440, win: w, msUntil: diffMin * 60000 - (kst.getUTCSeconds() * 1000), dayWord: dayWord };
    }
  } else if (!isToday && nextEl){
    nextEl.textContent = '선택한 날짜의 물돌이 구간을 위에서 확인하세요. (오늘 날짜를 고르면 다음 창까지 남은 시간을 알려 드려요)';
  } else if (nextEl && isToday){
    nextEl.textContent = '오늘 남은 물돌이 구간이 없어요. 내일 날짜를 골라 확인해 보세요.';
  }
}
function syncTideRegion(){
  /* 홈 해역 선택(dawn.region.v3)을 물때 계산기 셀렉트·결과에 반영 */
  var sel = $('#tcRegion'), dateEl = $('#tcDate');
  if (!sel || !dateEl) return;
  var R = window.DAWN_REGIONS || [];
  var saved = 'sokcho';
  try { saved = localStorage.getItem('dawn.region.v3') || 'sokcho'; } catch (e) {}
  if (!R.some(function(r){ return r.id === saved; })) saved = 'sokcho';
  if (!tcState.date) tcState.date = DU.kstISO();
  tcState.regionId = saved;
  sel.value = saved;
  renderTideCalc();
}
function initTideCalc(){
  var dateEl = $('#tcDate'), sel = $('#tcRegion');
  if (!dateEl || !sel) return;
  tcState.date = DU.kstISO();
  dateEl.value = tcState.date;
  var R = window.DAWN_REGIONS || [];
  sel.innerHTML = R.map(function(r){
    return '<option value="' + esc(r.id) + '">' + esc(r.name) + ' · ' + esc(r.sea) + '</option>';
  }).join('');
  var saved = 'sokcho';
  try { saved = localStorage.getItem('dawn.region.v3') || 'sokcho'; } catch (e) {}
  if (!R.some(function(r){ return r.id === saved; })) saved = 'sokcho';
  tcState.regionId = saved;
  sel.value = saved;
  dateEl.addEventListener('change', function(){ tcState.date = dateEl.value || DU.kstISO(); renderTideCalc(); });
  sel.addEventListener('change', function(){ tcState.regionId = sel.value; renderTideCalc(); });
  var nb = $('#tcNotify'), ob = $('#tcNotifyOff');
  if (nb) nb.addEventListener('click', scheduleTideNotify);
  if (ob) ob.addEventListener('click', function(){ clearTideNotify(); });
  /* 홈에서 해역을 바꾸면 바로 따라오게 */
  window.addEventListener('dawn:regionchange', syncTideRegion);
  window.addEventListener('storage', function(e){ if (e && e.key === 'dawn.region.v3') syncTideRegion(); });
  renderTideCalc();
}
function clearTideNotify(silent){
  if (tcState.timer){ clearTimeout(tcState.timer); tcState.timer = null; }
  tcState.timerLabel = '';
  if (!silent) DU.toast('물때 알림을 껐어요');
}
function scheduleTideNotify(){
  var nw = tcState.nextWin;
  if (!nw){ DU.toast('오늘 날짜를 고르고 다음 물돌이 창이 있을 때 누를 수 있어요'); return; }
  if (nw.ongoing){ DU.toast('지금 ' + nw.win.name + ' 구간이에요 — 지금 출조 준비!'); return; }
  if (nw.msUntil <= 0 || nw.msUntil > 24 * 3600 * 1000){ DU.toast('24시간 안에 있는 구간만 알림을 걸 수 있어요'); return; }
  var fire = function(){
    var msg = nw.dayWord + ' ' + nw.win.name + ' 시간이에요! ' + fmtMin(nw.win.start % 1440) + '~' + fmtMin(nw.win.end % 1440) + ' · ' + nw.win.name + ' 구간이 시작됐어요.';
    DU.toast(msg);
    try {
      if ('Notification' in window && Notification.permission === 'granted'){
        new Notification('🌅 새벽출조 물때 알림', { body: msg, icon: './icons/icon-192.png' });
      }
    } catch (e) {}
    tcState.timer = null;
  };
  var arm = function(){
    clearTideNotify(true);
    tcState.timer = setTimeout(fire, nw.msUntil);
    tcState.timerLabel = nw.win.name + ' ' + fmtMin(nw.win.start % 1440);
    var mins = Math.round(nw.msUntil / 60000);
    DU.toast('⏰ ' + nw.dayWord + ' ' + fmtMin(nw.win.start % 1440) + ' ' + nw.win.name + ' 알림을 걸었어요 (약 ' + Math.floor(mins / 60) + '시간 ' + (mins % 60) + '분 뒤 · 앱이 열려 있을 때 울려요)');
  };
  try {
    if ('Notification' in window && Notification.permission === 'default'){
      Notification.requestPermission().then(arm).catch(arm);
    } else arm();
  } catch (e) { arm(); }
}

/* ═══════════ ④ 줄 호수 비교기 ═══════════ */
function lineTypes(){ return (TOOL.lines && TOOL.lines.types) || {}; }
function fillLineTypes(sel, def){
  var types = lineTypes();
  sel.innerHTML = Object.keys(types).map(function(k){
    return '<option value="' + esc(k) + '">' + esc(types[k].name) + '</option>';
  }).join('');
  sel.value = types[def] ? def : Object.keys(types)[0] || '';
}
function fillLineSizes(typeSel, sizeSel, prefer){
  var types = lineTypes();
  var t = types[typeSel.value];
  if (!t) return;
  var keys = Object.keys(t.sizes).sort(function(a, b){ return parseFloat(a) - parseFloat(b); });
  sizeSel.innerHTML = keys.map(function(k){ return '<option value="' + esc(k) + '">' + esc(k) + '호</option>'; }).join('');
  if (prefer && keys.indexOf(prefer) >= 0) sizeSel.value = prefer;
  else if (keys.indexOf('2.0') >= 0) sizeSel.value = '2.0';
  else sizeSel.value = keys[Math.floor(keys.length / 2)];
}
function lineCardHtml(tag, typeKey, sizeKey){
  var types = lineTypes();
  var t = types[typeKey];
  if (!t) return '';
  var arr = t.sizes[sizeKey];
  if (!arr) return '';
  var dia = arr[0], kgMin = arr[1], kgMax = arr[2];
  var water = (TOOL.lines && TOOL.lines.waterRefraction) || 1.33;
  var delta = Math.abs(t.refraction - water).toFixed(2);
  return '<div class="line-card" data-line="' + esc(tag) + '">' +
    '<h4>' + esc(tag) + ' · ' + esc(t.name) + ' ' + esc(sizeKey) + '호 <span class="badge badge--sea">약 ' + kgMin + '~' + kgMax + ' kg</span></h4>' +
    '<dl class="line-kv">' +
      '<div><dt>굵기</dt><dd>' + dia.toFixed(3) + ' mm</dd></div>' +
      '<div><dt>강도</dt><dd>약 ' + kgMin + '~' + kgMax + ' kg (참고값)</dd></div>' +
      '<div><dt>비중</dt><dd>' + t.density + ' · ' + esc(t.densityText) + '</dd></div>' +
      '<div><dt>신축</dt><dd>' + esc(t.stretch) + ' · ' + esc(t.stretchText) + '</dd></div>' +
      '<div><dt>굴절률</dt><dd>' + t.refraction + ' (물 ' + water + '과 차 ' + delta + ') · ' + esc(t.visibility) + '</dd></div>' +
      '<div><dt>주 용도</dt><dd>' + esc(t.use) + '</dd></div>' +
    '</dl>' +
  '</div>';
}
function updateLineCmp(){
  var out = $('#lnOut');
  if (!out) return;
  var at = $('#lnAType').value, as = $('#lnASize').value, bt = $('#lnBType').value, bs = $('#lnBSize').value;
  var html = lineCardHtml('A', at, as) + lineCardHtml('B', bt, bs);
  var types = lineTypes();
  var A = types[at] && types[at].sizes[as], B = types[bt] && types[bt].sizes[bs];
  var verdict = '';
  if (A && B){
    var aKg = (A[1] + A[2]) / 2, bKg = (B[1] + B[2]) / 2;
    var stronger = aKg > bKg ? 'A' : (bKg > aKg ? 'B' : '같음');
    var thinner = A[0] < B[0] ? 'A' : (B[0] < A[0] ? 'B' : '같음');
    var invis = Math.abs(types[at].refraction - 1.33) < Math.abs(types[bt].refraction - 1.33) ? 'A' : (Math.abs(types[bt].refraction - 1.33) < Math.abs(types[at].refraction - 1.33) ? 'B' : '같음');
    var stretchy = parseFloat(types[at].stretch) > parseFloat(types[bt].stretch) ? 'A' : (parseFloat(types[bt].stretch) > parseFloat(types[at].stretch) ? 'B' : '같음');
    verdict = '👉 강도는 ' + (stronger === '같음' ? '비슷해요' : stronger + '가 더 강해요') +
      ' · 굵기는 ' + (thinner === '같음' ? '같아요' : thinner + '가 더 가늘어요') +
      ' · 물속에서 덜 보이는 쪽은 ' + (invis === '같음' ? '비슷해요' : invis) +
      ' · 신축이 큰 쪽은 ' + (stretchy === '같음' ? '비슷해요' : stretchy) + '예요.';
  }
  out.innerHTML = html + (verdict ? '<p class="line-verdict" style="grid-column:1/-1">' + esc(verdict) + '</p>' : '');
  var note = $('#lnNote');
  if (note) note.textContent = (TOOL.lines && TOOL.lines.note) || '';
}
function initLineCmp(){
  var at = $('#lnAType'), as = $('#lnASize'), bt = $('#lnBType'), bs = $('#lnBSize');
  if (!at || !as || !bt || !bs) return;
  fillLineTypes(at, 'pe'); fillLineSizes(at, as, '1.0');
  fillLineTypes(bt, 'carbon'); fillLineSizes(bt, bs, '2.0');
  at.addEventListener('change', function(){ fillLineSizes(at, as, null); updateLineCmp(); });
  bt.addEventListener('change', function(){ fillLineSizes(bt, bs, null); updateLineCmp(); });
  as.addEventListener('change', updateLineCmp);
  bs.addEventListener('change', updateLineCmp);
  updateLineCmp();
}

/* ═══════════ 가이드 20편 ═══════════ */
var gState = { cat:'all', q:'' };
var guideHay = {};
var guidesInited = false;
function guideArt(g){ return g.art || ART_FB[g.id] || 'sc-float'; }
function hayOfGuide(g){
  var parts = [g.title, g.sub, g.kw || '', g.season || ''];
  (g.badges || []).forEach(function(b){ parts.push(b.t); });
  (g.points || []).forEach(function(p){ parts.push(DU.stripTags(p)); });
  (g.tackle || []).forEach(function(p){ parts.push(DU.stripTags(p)); });
  (g.bite || []).forEach(function(p){ parts.push(DU.stripTags(p)); });
  (g.legal || []).forEach(function(p){ parts.push(DU.stripTags(p)); });
  g.cats.forEach(function(c){ parts.push(DU.catLabel(c)); });
  return parts.join(' ').toLowerCase();
}
function guideCardHTML(g){
  var primary = DU.catLabel(g.cats[0]);
  var badge = (g.badges && g.badges.length) ? '<span class="badge badge--' + g.badges[0].c + '">' + esc(g.badges[0].t) + '</span>' : '';
  return '<article class="gcard" data-guide-id="' + g.id + '" data-cats="' + esc(g.cats.join(' ')) + '">' +
    '<div class="gcard-media"><svg viewBox="0 0 360 248" preserveAspectRatio="xMidYMid slice" aria-hidden="true" focusable="false"><use href="#' + guideArt(g) + '"></use></svg>' +
      '<span class="gcard-num">' + DU.pad2(g.id) + '</span>' +
      '<span class="gcat' + (g.cats[0] === 'basics' ? ' gcat--basic' : '') + '">' + esc(primary) + '</span></div>' +
    '<div class="gcard-body"><h3>' + esc(g.title) + '</h3><p class="gsum">' + esc(g.sub) + '</p>' +
      '<div class="gcard-foot">' + badge + '</div></div>' +
    '<button type="button" class="gcard-hit" data-guide="' + g.id + '" aria-label="' + esc(g.title + ' — 가이드 상세 보기') + '"></button>' +
  '</article>';
}
function initGuides(){
  if (guidesInited) return;
  guidesInited = true;
  var listEl = $('#gList');
  if (!listEl) return;
  listEl.innerHTML = GUIDES.map(guideCardHTML).join('');
  GUIDES.forEach(function(g){ guideHay[g.id] = hayOfGuide(g); });
  var counts = { all: GUIDES.length };
  CATS.forEach(function(c){ if (c.k !== 'all') counts[c.k] = 0; });
  GUIDES.forEach(function(g){ g.cats.forEach(function(c){ counts[c] = (counts[c] || 0) + 1; }); });
  var fEl = $('#gFilters');
  if (fEl){
    fEl.innerHTML = CATS.map(function(c){
      return '<button type="button" class="chip" data-gcat="' + c.k + '" aria-pressed="' + (c.k === 'all' ? 'true' : 'false') + '">' +
        esc(c.label) + ' <span class="n">' + counts[c.k] + '</span></button>';
    }).join('');
  }
  var gc = $('#guideCount'); if (gc) gc.textContent = GUIDES.length;
  applyGuideFilter();
}
function applyGuideFilter(){
  var q = gState.q.trim().toLowerCase().split(/\s+/).filter(function(w){ return w.length > 0; });
  var shown = 0;
  $$('#gList .gcard').forEach(function(card){
    var gid = card.getAttribute('data-guide-id');
    var cats = (card.getAttribute('data-cats') || '').split(' ');
    var okCat = gState.cat === 'all' || cats.indexOf(gState.cat) >= 0;
    var hay = guideHay[gid] || '';
    var okQ = q.every(function(w){ return hay.indexOf(w) >= 0; });
    var ok = okCat && okQ;
    card.hidden = !ok;
    if (ok) shown++;
  });
  $$('#gFilters [data-gcat]').forEach(function(b){
    b.setAttribute('aria-pressed', b.getAttribute('data-gcat') === gState.cat ? 'true' : 'false');
  });
  var st = $('#gStatus');
  if (st) st.textContent = q.length ? ('검색 결과 ' + shown + '개') : (DU.catLabel(gState.cat) + ' ' + shown + '개');
  var em = $('#gEmpty'); if (em) em.hidden = shown > 0;
}
function sectionHTML(title, items){
  if (!items || !items.length) return '';
  return '<section class="s-group"><h3>' + esc(title) + '</h3><ul>' +
    items.map(function(t){ return '<li>' + t + '</li>'; }).join('') + '</ul></section>';
}
function openGuide(id){
  var g = GUIDES.filter(function(x){ return x.id === id; })[0];
  if (!g) return;
  $('#gsKicker').textContent = '가이드 ' + DU.pad2(g.id) + ' · ' + g.cats.map(DU.catLabel).join(' · ');
  $('#gsTitle').textContent = g.title;
  var chips = (g.badges || []).map(function(b){
    return '<span class="badge badge--' + b.c + '">' + esc(b.t) + '</span>';
  }).join('');
  if (g.season && !(g.badges || []).some(function(b){ return b.t === g.season; })) chips += '<span class="badge badge--muted">' + esc(g.season) + '</span>';
  $('#gsChips').innerHTML = chips;
  var h = '<p class="s-lead">' + esc(g.sub) + '</p>';
  if (g.diagram && DIAGRAMS[g.diagram]){
    h += '<figure class="s-fig">' + DIAGRAMS[g.diagram] + (g.diagramCap ? '<figcaption>' + esc(g.diagramCap) + '</figcaption>' : '') + '</figure>';
  }
  h += sectionHTML('핵심 포인트', g.points);
  h += sectionHTML(g.cats[0] === 'basics' ? '채비 · 준비물' : '추천 채비 · 미끼', g.tackle);
  h += sectionHTML(g.cats[0] === 'basics' ? '이럴 때 써요' : '입질 · 챔질 요령', g.bite);
  h += sectionHTML(g.cats[0] === 'basics' ? '체크 · 주의' : '법령 · 안전 팁', g.legal);
  if (g.video && g.video.href){
    h += '<a class="btn btn--sea s-link" href="' + esc(g.video.href) + '" target="_blank" rel="noopener">▶ ' + esc(g.video.label) + ' <span aria-hidden="true">→</span></a>';
  } else {
    h += '<a class="btn btn--soft s-link" href="' + CFG.YT_CHANNEL.url + '" target="_blank" rel="noopener">▶ 새벽출조 유튜브에서 더 보기 →</a>';
  }
  if (g.recordSpecies){
    h += '<button type="button" class="btn btn--yellow s-cta" data-record-guide="' + g.id + '">이 어종으로 조황 일지에 기록하기 →</button>';
  } else {
    h += '<button type="button" class="btn btn--yellow s-cta" data-record-guide="' + g.id + '">이 가이드로 조황 일지에 기록하기 →</button>';
  }
  h += '<p class="s-note">' + esc(g.note || '출조 전 해당 지역의 최신 고시와 기상·물때를 확인하세요.') + '</p>';
  var body = $('#gsBody');
  body.innerHTML = h;
  body.scrollTop = 0;
  DU.openDialog($('#guideSheet'));
}

/* ═══════════ 채비 도해 7종 ═══════════ */
function initDiagrams(){
  var wrap = $('#diagList');
  if (!wrap) return;
  var keys = Object.keys(DIAGRAMS);
  wrap.innerHTML = keys.map(function(key){
    var g = GUIDES.filter(function(x){ return x.diagram === key; })[0] || null;
    var title = g ? g.title : key;
    var cap = g && g.diagramCap ? g.diagramCap : '채비 도해';
    return '<button type="button" class="diag-card" data-diag="' + esc(key) + '">' +
      '<div class="diag-media">' + DIAGRAMS[key] + '</div>' +
      '<div class="diag-body"><h3>' + esc(title) + '</h3><p>' + esc(cap) + '</p></div>' +
    '</button>';
  }).join('');
}
function openDiagram(key){
  if (!DIAGRAMS[key]) return;
  var g = GUIDES.filter(function(x){ return x.diagram === key; })[0] || null;
  var related = GUIDES.filter(function(x){ return x.diagram === key; });
  $('#gsKicker').textContent = '채비 도해 · 7종 중 1';
  $('#gsTitle').textContent = g ? g.title : '채비 도해';
  $('#gsChips').innerHTML = '<span class="badge badge--sea">도해</span>' + (g && g.season ? '<span class="badge badge--muted">' + esc(g.season) + '</span>' : '');
  var h = '<figure class="s-fig">' + DIAGRAMS[key] + (g && g.diagramCap ? '<figcaption>' + esc(g.diagramCap) + '</figcaption>' : '') + '</figure>';
  h += '<p class="s-lead">' + esc(g ? g.sub : '채비 도해를 그림으로 정리했어요.') + '</p>';
  if (related.length){
    h += '<div class="s-group"><h3>이 도해가 들어간 가이드</h3><ul>' + related.map(function(x){
      return '<li><button type="button" class="linklike" data-guide="' + x.id + '">' + esc(x.title) + ' 가이드 열기 →</button></li>';
    }).join('') + '</ul></div>';
  }
  h += '<p class="s-note">그림은 이해를 돕기 위한 간단한 도해예요. 실제 채비는 포인트·수심·물살에 맞춰 조절하세요.</p>';
  var body = $('#gsBody');
  body.innerHTML = h;
  body.scrollTop = 0;
  DU.openDialog($('#guideSheet'));
}

/* ═══════════ 초기화 · 이벤트 ═══════════ */
function init(){
  initChecklist();
  initCalc();
  initTideCalc();
  initLineCmp();
  initDiagrams();
  var gs = $('#gSearch');
  if (gs){
    gs.addEventListener('input', function(){ gState.q = gs.value; applyGuideFilter(); });
    gs.addEventListener('search', function(){ gState.q = gs.value; applyGuideFilter(); });
  }
  var gr = $('#gReset');
  if (gr) gr.addEventListener('click', function(){
    gState.q = ''; gState.cat = 'all';
    if (gs) gs.value = '';
    applyGuideFilter();
  });
  document.addEventListener('click', function(e){
    var t = e.target;
    if (!t || !t.closest) return;
    var el = t.closest('[data-subtab]');
    if (el){ setSubtab(el.getAttribute('data-subtab')); return; }
    el = t.closest('[data-gcat]');
    if (el){ gState.cat = el.getAttribute('data-gcat'); applyGuideFilter(); return; }
    el = t.closest('[data-guide]');
    if (el){ openGuide(+el.getAttribute('data-guide')); return; }
    el = t.closest('[data-diag]');
    if (el){ openDiagram(el.getAttribute('data-diag')); return; }
    el = t.closest('[data-record-guide]');
    if (el){
      if (window.DawnLog && window.DawnLog.recordFromGuide) window.DawnLog.recordFromGuide(+el.getAttribute('data-record-guide'));
      return;
    }
  });
}

return {
  init: init, setSubtab: setSubtab, openGuide: openGuide, openDiagram: openDiagram,
  updateCalc: updateCalc, renderChecklist: renderChecklist, renderTideCalc: renderTideCalc, syncTideRegion: syncTideRegion
};
})();
