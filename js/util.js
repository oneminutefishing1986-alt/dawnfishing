/* ═══════════════════════════════════════════════════════════════
   새벽출조 v3 · 공용 도우미 (날짜·문자열·어종 판정·다이얼로그·토스트)
   ═══════════════════════════════════════════════════════════════ */
(function(){
'use strict';

var $  = function(s, r){ return (r || document).querySelector(s); };
var $$ = function(s, r){ return Array.prototype.slice.call((r || document).querySelectorAll(s)); };

function esc(v){
  return String(v == null ? '' : v).replace(/[&<>"']/g, function(c){
    return { '&':'&amp;', '<':'&lt;', '>':'&gt;', '"':'&quot;', "'":'&#39;' }[c];
  });
}
function pad2(n){ return (n < 10 ? '0' : '') + n; }
function stripTags(s){ return String(s == null ? '' : s).replace(/<[^>]*>/g, ''); }
function todayISO(d){ d = d || new Date(); return d.getFullYear() + '-' + pad2(d.getMonth() + 1) + '-' + pad2(d.getDate()); }
function isoToDate(iso){
  var p = String(iso || '').split('-');
  if (p.length !== 3) return null;
  var d = new Date(+p[0], +p[1] - 1, +p[2]);
  return isNaN(d.getTime()) ? null : d;
}
function mdNum(d){ return (d.getMonth() + 1) * 100 + d.getDate(); }
function fmtDateDot(iso){ var d = isoToDate(iso); return d ? d.getFullYear() + '.' + pad2(d.getMonth() + 1) + '.' + pad2(d.getDate()) : '—'; }
function fmtNum(n){ var v = Math.round(n * 10) / 10; return String(v); }
function fmtStamp(ms){
  var d = new Date(ms);
  if (isNaN(d.getTime())) return '—';
  return d.getFullYear() + '.' + pad2(d.getMonth() + 1) + '.' + pad2(d.getDate()) + ' ' + pad2(d.getHours()) + ':' + pad2(d.getMinutes());
}
/* 한국 시간(KST) 기준 날짜·시각 (브라우저 시간대와 무관하게 동작) */
function kstNow(){ return new Date(Date.now() + 9 * 3600 * 1000); }
function kstISO(d){ d = d || kstNow(); return d.getUTCFullYear() + '-' + pad2(d.getUTCMonth() + 1) + '-' + pad2(d.getUTCDate()); }
function kstDateObj(d){ d = d || kstNow(); return new Date(d.getUTCFullYear(), d.getUTCMonth(), d.getUTCDate()); }
function kstHourKey(d){ d = d || kstNow(); return kstISO(d) + 'T' + pad2(d.getUTCHours()) + ':00'; }
function kstHM(ms){ var d = new Date(ms + 9 * 3600 * 1000); return pad2(d.getUTCHours()) + ':' + pad2(d.getUTCMinutes()); }
var WEEK = ['일','월','화','수','목','금','토'];
function kstDateLabel(iso){
  var d = isoToDate(iso); if (!d) return iso;
  return iso + ' (' + WEEK[d.getDay()] + ')';
}
function dayShift(iso, delta){
  var d = isoToDate(iso); if (!d) return iso;
  d.setDate(d.getDate() + delta);
  return todayISO(d);
}

/* ── 어종 법정 기준 helpers ───────────────── */
function speciesList(){ return window.DAWN_SPECIES || []; }
function matchSpecies(name){
  var SPECIES = speciesList();
  var raw = String(name == null ? '' : name).trim().toLowerCase().replace(/\s+/g, '');
  if (!raw) return null;
  var i, j;
  for (i = 0; i < SPECIES.length; i++){
    var s = SPECIES[i];
    for (j = 0; j < s.alias.length; j++){
      if (raw === String(s.alias[j]).toLowerCase()) return s;
    }
  }
  var cands = [];
  SPECIES.forEach(function(sp){ sp.alias.forEach(function(a){ cands.push([String(a).toLowerCase(), sp]); }); });
  cands.sort(function(a, b){ return b[0].length - a[0].length; });
  for (i = 0; i < cands.length; i++){
    if (raw.indexOf(cands[i][0]) >= 0) return cands[i][1];
  }
  return null;
}
function seasonActiveOn(s, dateObj){
  if (!s || !s.season) return false;
  if (s.seasonFrom && dateObj.getFullYear() < s.seasonFrom) return false;
  var md = mdNum(dateObj), a = s.season[0], b = s.season[1];
  return a <= b ? (md >= a && md <= b) : (md >= a || md <= b);
}
function verdictOf(s, val){
  if (!s) return { status:'unknown' };
  if (s.limit == null) return { status:'none' };
  if (val == null || isNaN(val)) return { status:'input' };
  return val <= s.limit ? { status:'release' } : { status:'keep' };
}
function limitText(s){
  if (s.limit == null) return '법정 없음';
  return s.limit + (s.unit === 'g' ? 'g' : 'cm') + ' 이하';
}
function seasonTextOf(s){
  if (!s.seasonText) return '';
  if (s.key === 'godeungeo') return s.seasonText + ' (낚시인 포함)';
  return s.seasonText;
}
/* 오늘 기준 신호등: bad(금어기) / warn(체장 기준 확인) / ok(OK) */
function trafficOf(s, dateObj){
  dateObj = dateObj || kstDateObj();
  if (seasonActiveOn(s, dateObj)) return { cls:'bad', dot:'🔴', label:'금어기 주의' };
  if (s.limit != null) return { cls:'warn', dot:'🟡', label:'체장 기준 확인' };
  return { cls:'ok', dot:'🟢', label:'OK' };
}
function guideForSpecies(s){
  if (!s) return null;
  var GUIDES = window.DAWN_GUIDES || [];
  for (var i = 0; i < GUIDES.length; i++){
    var g = GUIDES[i];
    if (!g.recordSpecies) continue;
    var m = matchSpecies(g.recordSpecies);
    if (m && m.key === s.key) return g;
  }
  return null;
}
function catLabel(k){
  var CATS = window.DAWN_CATS || [];
  var c = CATS.filter(function(x){ return x.k === k; })[0];
  return c ? c.label : k;
}

/* ── 토스트 · 다이얼로그 ──────────────────── */
var toastTimer = null;
function toast(msg){
  var t = $('#toast');
  if (!t) return;
  t.textContent = msg;
  t.classList.add('show');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(function(){ t.classList.remove('show'); }, 2400);
}
function openDialog(dlg){
  if (!dlg) return;
  if (typeof dlg.showModal === 'function'){ if (!dlg.open) dlg.showModal(); }
  else dlg.setAttribute('open', '');
  document.documentElement.classList.add('sheet-open');
}
function closeDialog(dlg){
  if (!dlg) return;
  if (typeof dlg.close === 'function'){ if (dlg.open) dlg.close(); }
  else dlg.removeAttribute('open');
  if (!document.querySelector('dialog[open]')) document.documentElement.classList.remove('sheet-open');
}

/* ── 네트워크 ─────────────────────────────── */
function fetchJson(url, ms){
  return new Promise(function(resolve, reject){
    var done = false;
    var ctl = (typeof AbortController !== 'undefined') ? new AbortController() : null;
    var to = setTimeout(function(){
      if (done) return; done = true;
      if (ctl) { try { ctl.abort(); } catch (e) {} }
      reject(new Error('timeout'));
    }, ms || 9000);
    fetch(url, { signal: ctl ? ctl.signal : undefined, cache: 'no-store' })
      .then(function(r){ if (!r.ok) throw new Error('http ' + r.status); return r.json(); })
      .then(function(j){ if (done) return; done = true; clearTimeout(to); resolve(j); })
      .catch(function(e){ if (done) return; done = true; clearTimeout(to); reject(e); });
  });
}

/* ── 로컬 저장 ────────────────────────────── */
function lsGet(key, fallback){
  try {
    var raw = localStorage.getItem(key);
    if (raw == null) return fallback;
    return JSON.parse(raw);
  } catch (e) { return fallback; }
}
function lsSet(key, val){
  try { localStorage.setItem(key, JSON.stringify(val)); return true; }
  catch (e) { return false; }
}

window.DU = {
  $: $, $$: $$, esc: esc, pad2: pad2, stripTags: stripTags,
  todayISO: todayISO, isoToDate: isoToDate, mdNum: mdNum, fmtDateDot: fmtDateDot,
  fmtNum: fmtNum, fmtStamp: fmtStamp, WEEK: WEEK,
  kstNow: kstNow, kstISO: kstISO, kstDateObj: kstDateObj, kstHourKey: kstHourKey, kstHM: kstHM,
  kstDateLabel: kstDateLabel, dayShift: dayShift,
  matchSpecies: matchSpecies, seasonActiveOn: seasonActiveOn, verdictOf: verdictOf,
  limitText: limitText, seasonTextOf: seasonTextOf, trafficOf: trafficOf,
  guideForSpecies: guideForSpecies, catLabel: catLabel,
  toast: toast, openDialog: openDialog, closeDialog: closeDialog, fetchJson: fetchJson,
  lsGet: lsGet, lsSet: lsSet
};
})();
