/* ═══════════════════════════════════════════════════════════════
   새벽출조 v3 · 앱 라우팅·상태·홈 렌더·설치 안내·오프라인 배지 (app.js)
   ═══════════════════════════════════════════════════════════════ */
(function(){
'use strict';

var CFG = window.DAWN_CONFIG, DU = window.DU, $ = DU.$, $$ = DU.$$, esc = DU.esc;
var SPECIES = window.DAWN_SPECIES || [];
var LAW = window.DAWN_LAW || [];
var VIDEOS = window.DAWN_VIDEOS || { channel:{}, items:[] };

var TABS = ['home', 'map', 'law', 'guide', 'log', 'game'];
var activeTab = 'home';
var TAB_KEY = 'dawn.tab.v3';

/* ═══════════ 라우팅 ═══════════ */
function go(name, fromInit){
  if (TABS.indexOf(name) < 0) name = 'home';
  if (activeTab === 'game' && name !== 'game' && window.DawnGame) window.DawnGame.leave();
  activeTab = name;
  TABS.forEach(function(n){
    var btn = document.getElementById('tab-' + n);
    var panel = document.getElementById('panel-' + n);
    var on = (n === name);
    if (btn){ btn.setAttribute('aria-selected', on ? 'true' : 'false'); btn.tabIndex = on ? 0 : -1; }
    if (panel) panel.hidden = !on;
  });
  /* 더보기 버튼은 게임 화면일 때 강조 */
  var more = document.getElementById('tab-more');
  if (more) more.setAttribute('aria-selected', name === 'game' ? 'true' : 'false');
  try { sessionStorage.setItem(TAB_KEY, name); } catch (e) {}
  if (!fromInit) window.scrollTo(0, 0);
  if (name === 'home' && window.DawnWeather) window.DawnWeather.onShow();
  if (name === 'guide' && window.DawnTools && window.DawnTools.syncTideRegion) window.DawnTools.syncTideRegion();
  if (name === 'map' && window.DawnMap) window.DawnMap.onShow();
  if (name === 'log' && window.DawnLog) window.DawnLog.onShow();
  if (name === 'game' && window.DawnGame){ window.DawnGame.enter(); window.DawnGame.refreshWeather(); }
}

/* ═══════════ 홈: 유튜브 허브 · 법안 브리핑 ═══════════ */
function videoUrl(v){
  if (!v.vid) return CFG.YT_CHANNEL.url;
  return v.kind === 'long' ? ('https://www.youtube.com/watch?v=' + v.vid) : ('https://www.youtube.com/shorts/' + v.vid);
}
function renderVideos(){
  var track = $('#vidTrack');
  if (!track) return;
  track.innerHTML = VIDEOS.items.map(function(v){
    var url = videoUrl(v);
    var kindLbl = v.kind === 'long' ? '롱폼' : '쇼츠';
    var art = v.art || 'sc-float';
    return '<a class="vid" href="' + esc(url) + '" target="_blank" rel="noopener">' +
      '<div class="vid-thumb"><svg viewBox="0 0 360 248" preserveAspectRatio="xMidYMid slice" aria-hidden="true" focusable="false"><use href="#' + esc(art) + '"></use></svg>' +
        '<span class="vid-kind' + (v.kind === 'long' ? ' vid-kind--long' : '') + '">' + kindLbl + '</span></div>' +
      '<div class="vid-body"><p class="vid-title">' + esc(v.title) + '</p><p class="vid-sub">' + esc(v.sub) + '</p>' +
        (v.vid ? '' : '<span class="vid-soon">채널에서 확인 →</span>') +
      '</div></a>';
  }).join('');
}
function lawBriefHTML(l){
  return '<article class="law-mini">' +
    '<div class="law-mini-top"><h4>' + esc(l.title) + '</h4><span class="badge badge--warn">' + esc(l.statusText) + '</span></div>' +
    '<p class="law-no">' + esc(l.kind) + ' · ' + esc(l.no) + '</p>' +
    '<p style="font-weight:800;color:var(--ink)">' + esc(l.headline) + '</p>' +
    '<ul>' + l.points.slice(0, 2).map(function(p){ return '<li>' + p + '</li>'; }).join('') + '</ul>' +
    '<div class="law-mini-foot"><span class="src">' + esc(l.dateText) + '</span>' +
      '<button type="button" class="linklike" data-law-more="' + esc(l.id) + '">자세히 보기 →</button></div>' +
  '</article>';
}
function renderLawBriefs(){
  var wrap = $('#lawBriefList');
  if (!wrap) return;
  wrap.innerHTML = LAW.slice(0, 2).map(lawBriefHTML).join('');
}
function lawCardHTML(l){
  return '<article class="law-card" id="law-' + esc(l.id) + '">' +
    '<p class="law-kind">' + esc(l.kind) + '</p>' +
    '<h3>' + esc(l.title) + '</h3>' +
    '<div class="sheet-chips" style="margin-top:7px"><span class="stamp">⏳ ' + esc(l.statusText) + '</span><span class="badge badge--muted">' + esc(l.no) + '</span></div>' +
    '<p class="law-mini-no" style="margin:7px 0 0;font-size:11.5px;font-weight:700;color:var(--muted)">' + esc(l.dateText) + '</p>' +
    '<dl class="law-facts">' + l.facts.map(function(f){
      return '<div class="law-fact"><dt>' + esc(f[0]) + '</dt><dd>' + esc(f[1]) + '</dd></div>';
    }).join('') + '</dl>' +
    '<p class="s-lead" style="margin-top:10px;font-weight:800;color:var(--ink)">' + esc(l.headline) + '</p>' +
    '<ul class="law-points">' + l.points.map(function(p){ return '<li>' + p + '</li>'; }).join('') + '</ul>' +
    '<div class="law-foot"><a class="btn btn--soft btn--sm" href="' + esc(l.link.href) + '" target="_blank" rel="noopener">' + esc(l.link.label) + ' →</a></div>' +
    '<p class="s-note">' + esc(l.note) + '</p>' +
  '</article>';
}
function renderLawList(){
  var wrap = $('#lawList');
  if (!wrap) return;
  wrap.innerHTML = LAW.map(lawCardHTML).join('');
}

/* ═══════════ 법령·도감: 가자미류 표 + 어종 도감 ═══════════ */
function renderFlatfish(){
  var wrap = $('#flatfishBody');
  var ff = window.DAWN_FLATFISH;
  if (!wrap || !ff) return;
  var h = '<p class="s-lead" style="margin-bottom:8px">' + esc(ff.sub) + '</p>';
  h += '<div class="flat-list">';
  ff.rows.forEach(function(r){
    h += '<div class="flat-row">' +
      '<div class="flat-row-top"><b>' + esc(r.name) + '</b><span class="badge badge--' + esc(r.cls) + '">' + esc(r.limit) + '</span></div>' +
      '<p>🗓️ ' + esc(r.season) + '</p>' +
      (r.note ? '<p class="flat-note">' + esc(r.note) + '</p>' : '') +
    '</div>';
  });
  h += '</div>';
  h += '<p class="sub-note">' + esc(ff.note) + '</p>';
  wrap.innerHTML = h;
}

var spState = { q:'', f:'all' };
var SP_TEXT = {};
var SP_FILTERS = [
  { k:'all', label:'전체' },
  { k:'bad', label:'🔴 지금 금어기' },
  { k:'warn', label:'🟡 체장 기준' },
  { k:'ok', label:'🟢 OK' },
  { k:'season', label:'금어기 있음' }
];
function buildSpText(){
  SPECIES.forEach(function(s){
    var parts = [s.name].concat(s.alias || []);
    parts.push(s.note || '', s.seasonText || '', s.measure || '', s.group || '');
    parts.push(s.limit == null ? '금지체장 없음' : ('금지체장 ' + s.limit + (s.unit === 'g' ? 'g' : 'cm')));
    if (s.season) parts.push('금어기');
    SP_TEXT[s.key] = parts.join(' ').toLowerCase();
  });
}
function spFilterCounts(today){
  var c = { all: SPECIES.length, bad:0, warn:0, ok:0, season:0 };
  SPECIES.forEach(function(s){
    var t = DU.trafficOf(s, today);
    c[t.cls] = (c[t.cls] || 0) + 1;
    if (s.season) c.season++;
  });
  return c;
}
function renderSpFilters(){
  var wrap = $('#spFilters');
  if (!wrap) return;
  var c = spFilterCounts(DU.kstDateObj());
  wrap.innerHTML = SP_FILTERS.map(function(f){
    return '<button type="button" class="chip" data-spf="' + f.k + '" aria-pressed="' + (spState.f === f.k ? 'true' : 'false') + '">' +
      esc(f.label) + ' <span class="n">' + (c[f.k] || 0) + '</span></button>';
  }).join('');
}
function spCardHTML(s){
  var t = DU.trafficOf(s, DU.kstDateObj());
  var limHtml = s.limit == null
    ? '<span class="sp-meta">법정 금지체장 <b>없음</b></span>'
    : '<span class="sp-meta">금지체장 <b>' + esc(s.unit === 'g' ? s.limit + 'g 이하' : s.limit + 'cm 이하' + (s.measure && s.measure !== '전장' ? ' (' + s.measure + ')' : '')) + '</b></span>';
  var seaTxt = s.season ? ('금어기 ' + DU.seasonTextOf(s)) : '금어기 없음';
  var g = DU.guideForSpecies(s);
  return '<article class="spcard">' +
    '<div class="spcard-top"><h3>' + esc(s.name) + '</h3><span class="badge badge--' + t.cls + ' traffic">' + t.dot + ' ' + esc(t.label) + '</span></div>' +
    '<div class="sp-rows">' + limHtml + '<span class="sp-meta">' + esc(seaTxt) + '</span>' +
      (s.limit != null && s.unit === 'cm' && s.measure && s.measure !== '전장' ? '<span class="sp-meta">계측 <b>' + esc(s.measure) + '</b></span>' : '') +
      (s.group ? '<span class="sp-meta">' + esc(s.group) + '</span>' : '') +
    '</div>' +
    (s.note ? '<p class="nt">' + esc(s.note) + '</p>' : '') +
    (g ? '<button type="button" class="linklike g-link" data-guide="' + g.id + '" style="font-size:12px">가이드 보기 →</button>' : '') +
  '</article>';
}
function renderSpList(){
  var grid = $('#spGrid');
  if (!grid) return;
  var today = DU.kstDateObj();
  var q = spState.q.trim().toLowerCase().split(/\s+/).filter(function(w){ return w.length > 0; });
  var out = [];
  SPECIES.forEach(function(s){
    var t = DU.trafficOf(s, today);
    var okF = true;
    if (spState.f === 'bad') okF = (t.cls === 'bad');
    else if (spState.f === 'warn') okF = (t.cls === 'warn');
    else if (spState.f === 'ok') okF = (t.cls === 'ok');
    else if (spState.f === 'season') okF = !!s.season;
    if (!okF) return;
    if (q.length && !q.every(function(w){ return SP_TEXT[s.key].indexOf(w) >= 0; })) return;
    out.push(spCardHTML(s));
  });
  grid.innerHTML = out.join('');
  var lbl = (SP_FILTERS.filter(function(f){ return f.k === spState.f; })[0] || SP_FILTERS[0]).label;
  var st = $('#spStatus'); if (st) st.textContent = q.length ? ('검색 결과 ' + out.length + '종') : (lbl + ' ' + out.length + '종');
  var em = $('#spEmpty'); if (em) em.hidden = out.length > 0;
  var cnt = $('#spCount'); if (cnt) cnt.textContent = SPECIES.length + '종';
}
function initLawTab(){
  buildSpText();
  renderFlatfish();
  renderSpFilters();
  renderSpList();
  renderLawList();
  var ss = $('#spSearch');
  if (ss){
    ss.addEventListener('input', function(){ spState.q = ss.value; renderSpList(); });
    ss.addEventListener('search', function(){ spState.q = ss.value; renderSpList(); });
  }
  var sr = $('#spReset');
  if (sr) sr.addEventListener('click', function(){
    spState.q = ''; spState.f = 'all';
    if (ss) ss.value = '';
    renderSpFilters(); renderSpList();
  });
}

/* ═══════════ 네트워크 배지 ═══════════ */
function updateNet(){
  var on = navigator.onLine !== false;
  var chip = $('#netChip'), txt = $('#netChipText');
  if (!chip || !txt) return;
  chip.classList.toggle('off', !on);
  txt.textContent = on ? '온라인' : '오프라인';
  chip.title = on ? '인터넷 연결됨' : '인터넷 연결 없음 — 저장된 화면·데이터로 동작해요';
}

/* ═══════════ 서비스 워커 ═══════════ */
function registerSW(){
  if (!('serviceWorker' in navigator)) return;
  if (!/^https?:/.test(location.protocol)) return;
  try {
    navigator.serviceWorker.register('./sw.js').then(function(reg){
      if (reg && reg.update) reg.update().catch(function(){});
    }).catch(function(){});
  } catch (e) {}
}

/* ═══════════ 다이얼로그 · 이벤트 ═══════════ */
function initDialogs(){
  ['guideSheet', 'pointSheet', 'recSheet', 'recForm', 'reasonSheet', 'moreSheet'].forEach(function(id){
    var d = document.getElementById(id);
    if (!d) return;
    d.addEventListener('click', function(e){ if (e.target === d) DU.closeDialog(d); });
    d.addEventListener('close', function(){
      if (!document.querySelector('dialog[open]')) document.documentElement.classList.remove('sheet-open');
    });
  });
  var im = $('#installModal');
  if (im){
    im.addEventListener('click', function(e){ if (e.target === im) DU.closeDialog(im); });
    im.addEventListener('close', function(){
      if (!document.querySelector('dialog[open]')) document.documentElement.classList.remove('sheet-open');
    });
  }
}
function initEvents(){
  /* 탭바 */
  $$('.tabbar [data-tab]').forEach(function(btn){
    btn.addEventListener('click', function(){ go(btn.getAttribute('data-tab')); });
  });
  var moreBtn = $('#tab-more');
  if (moreBtn) moreBtn.addEventListener('click', function(){ DU.openDialog($('#moreSheet')); });
  var brand = $('#brandHome');
  if (brand) brand.addEventListener('click', function(e){ e.preventDefault(); go('home'); window.scrollTo({ top: 0, behavior: 'smooth' }); });
  var ib = $('#installBtn');
  if (ib) ib.addEventListener('click', function(){ DU.openDialog($('#installModal')); });
  var ic = $('#installClose');
  if (ic) ic.addEventListener('click', function(){ DU.closeDialog($('#installModal')); });
  var lm = $('#lawMoreBtn');
  if (lm) lm.addEventListener('click', function(){ go('law'); });

  /* 전역 클릭 위임 */
  document.addEventListener('click', function(e){
    var t = e.target;
    if (!t || !t.closest) return;
    var el = t.closest('[data-close]');
    if (el){ DU.closeDialog(document.getElementById(el.getAttribute('data-close'))); return; }

    el = t.closest('[data-goto]');
    if (el){ var dest = el.getAttribute('data-goto'); DU.closeDialog($('#moreSheet')); go(dest); return; }

    el = t.closest('[data-open-dlg]');
    if (el){
      var did = el.getAttribute('data-open-dlg');
      DU.closeDialog($('#moreSheet'));
      var dlg = document.getElementById(did);
      if (dlg){ DU.openDialog(dlg); if (did === 'reasonSheet' && window.DawnWeather) window.DawnWeather.openReason(); }
      return;
    }
    el = t.closest('[data-offline-refresh]');
    if (el){
      DU.closeDialog($('#moreSheet'));
      if (navigator.serviceWorker && navigator.serviceWorker.getRegistration){
        navigator.serviceWorker.getRegistration().then(function(reg){ if (reg && reg.update) reg.update(); }).catch(function(){});
      }
      if (window.DawnWeather) window.DawnWeather.load(true);
      DU.toast('오프라인 저장 상태를 확인하고 날씨를 새로고침했어요');
      return;
    }
    el = t.closest('[data-law-more]');
    if (el){
      var lid = el.getAttribute('data-law-more');
      go('law');
      setTimeout(function(){
        var n = document.getElementById('law-' + lid) || document.getElementById('lawList');
        if (n && n.scrollIntoView) n.scrollIntoView({ behavior:'smooth', block:'start' });
      }, 80);
      return;
    }
    el = t.closest('[data-spf]');
    if (el){ spState.f = el.getAttribute('data-spf'); renderSpFilters(); renderSpList(); return; }
  });

  document.addEventListener('keydown', function(e){
    if (e.key !== 'Escape') return;
    $$('dialog[open]').forEach(function(dlg){
      if (typeof dlg.close !== 'function'){ dlg.removeAttribute('open'); document.documentElement.classList.remove('sheet-open'); }
    });
  });
  window.addEventListener('online', function(){ updateNet(); DU.toast('인터넷에 연결됐어요'); });
  window.addEventListener('offline', function(){ updateNet(); DU.toast('오프라인 모드 — 저장된 화면·기록은 그대로 열려요'); });
}

/* ═══════════ 시작 ═══════════ */
function init(){
  var hd = $('#heroDate'); if (hd) hd.textContent = DU.kstDateLabel(DU.kstISO());
  var hu = $('#heroUpdated'); if (hu) hu.textContent = '기준일 ' + CFG.DATA_UPDATED;
  var vc = $('#verChip'); if (vc){ vc.textContent = CFG.VERSION; vc.title = '버전 ' + CFG.VERSION + ' (' + CFG.DATA_UPDATED + ')'; }
  var lt = $('#logToday'); if (lt) lt.textContent = '오늘 ' + DU.kstISO();

  renderVideos();
  renderLawBriefs();
  initLawTab();
  initDialogs();
  initEvents();
  updateNet();

  if (window.DawnWeather) window.DawnWeather.init();
  if (window.DawnMap) window.DawnMap.init();
  if (window.DawnLog) window.DawnLog.init();
  if (window.DawnTools) window.DawnTools.init();
  if (window.DawnGame) window.DawnGame.init();

  var start = 'home';
  try { start = sessionStorage.getItem(TAB_KEY) || 'home'; } catch (e) {}
  if (TABS.indexOf(start) < 0) start = 'home';
  go(start, true);
  registerSW();
}

window.DawnApp = { go: go, currentTab: function(){ return activeTab; } };

if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init);
else init();
})();
