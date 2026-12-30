/* ═══════════════════════════════════════════════════════════════
   새벽출조 v3 · 포인트 지도 모듈 (map.js)
   - OpenStreetMap + Leaflet 실제 지도 (CDN 로드 실패 시 오프라인 SVG 지도로 자동 폴백)
   - 어종 / 권역 / 장르 / 주차 / 야간 / 금지구역 필터 + 검색
   - 포인트 클릭 → 상세 시트 → "이 포인트 날씨 보기" · "조황 기록" 연결
   ═══════════════════════════════════════════════════════════════ */
window.DawnMap = (function(){
'use strict';

var DU = window.DU, $ = DU.$, $$ = DU.$$, esc = DU.esc;
var POINTS = window.DAWN_POINTS || [];
var SEA_LIST = ['동해', '남해', '서해', '제주'];
var GENRES = ['찌낚시', '루어', '원투', '에깅'];
var SEA_COLOR = { '동해':'#4FBCC9', '남해':'#FFD43B', '서해':'#8FD1A6', '제주':'#F39A7A' };

var state = { sea:'all', species:'all', genre:'all', park:false, night:false, ban:false, q:'' };
var map = null, markerLayer = null, markers = {};
var leafletState = 'loading'; /* loading | ready | fallback */
var openId = null;

function pointById(id){
  for (var i = 0; i < POINTS.length; i++) if (POINTS[i].id === id) return POINTS[i];
  return null;
}
function hayOf(p){
  return [p.name, p.region, p.sea, p.type, (p.target || []).join(' '), (p.genre || []).join(' '), p.parkNote, p.warn, p.fac ? p.fac.join(' ') : ''].join(' ').toLowerCase();
}
function filtered(){
  var q = state.q.trim().toLowerCase().split(/\s+/).filter(function(w){ return w.length > 0; });
  return POINTS.filter(function(p){
    if (state.sea !== 'all' && p.sea !== state.sea) return false;
    if (state.species !== 'all' && (p.target || []).indexOf(state.species) < 0) return false;
    if (state.genre !== 'all' && (p.genre || []).indexOf(state.genre) < 0) return false;
    if (state.park && !p.park) return false;
    if (state.night && !p.night) return false;
    if (state.ban && !p.caution) return false;
    if (q.length){
      var hay = hayOf(p);
      for (var i = 0; i < q.length; i++) if (hay.indexOf(q[i]) < 0) return false;
    }
    return true;
  });
}

/* ── 필터 UI ── */
function speciesOptions(){
  var counts = {}, order = [];
  POINTS.forEach(function(p){
    (p.target || []).forEach(function(t){
      if (!counts[t]){ counts[t] = 0; order.push(t); }
      counts[t]++;
    });
  });
  order.sort(function(a, b){ return counts[b] - counts[a]; });
  return order;
}
function initFilters(){
  var seaWrap = $('#mapSeaFilter');
  if (seaWrap){
    var sh = '<button type="button" class="chip" data-ptsea="all" aria-pressed="true">전체 <span class="n">' + POINTS.length + '</span></button>';
    SEA_LIST.forEach(function(s){
      var n = POINTS.filter(function(p){ return p.sea === s; }).length;
      sh += '<button type="button" class="chip" data-ptsea="' + esc(s) + '" aria-pressed="false">' + esc(s) + ' <span class="n">' + n + '</span></button>';
    });
    seaWrap.innerHTML = sh;
  }
  var sel = $('#mapSpeciesFilter');
  if (sel){
    var opts = '<option value="all">어종 전체</option>';
    speciesOptions().forEach(function(t){ opts += '<option value="' + esc(t) + '">' + esc(t) + '</option>'; });
    sel.innerHTML = opts;
    sel.addEventListener('change', function(){ state.species = sel.value; applyFilter(); });
  }
  var genreWrap = $('#mapGenreFilter');
  if (genreWrap){
    var gh = '<button type="button" class="chip" data-ptgenre="all" aria-pressed="true">장르 전체</button>';
    GENRES.forEach(function(g){ gh += '<button type="button" class="chip" data-ptgenre="' + esc(g) + '" aria-pressed="false">' + esc(g) + '</button>'; });
    genreWrap.innerHTML = gh;
  }
  var bindToggle = function(id, key){
    var el = $(id);
    if (el) el.addEventListener('change', function(){ state[key] = el.checked; applyFilter(); });
  };
  bindToggle('#mapParkOnly', 'park');
  bindToggle('#mapNightOnly', 'night');
  bindToggle('#mapBanOnly', 'ban');
  var sr = $('#mapSearch');
  if (sr){
    sr.addEventListener('input', function(){ state.q = sr.value; applyFilter(); });
    sr.addEventListener('search', function(){ state.q = sr.value; applyFilter(); });
  }
  var reset = function(){
    state = { sea:'all', species:'all', genre:'all', park:false, night:false, ban:false, q:'' };
    if (sr) sr.value = '';
    if (sel) sel.value = 'all';
    ['#mapParkOnly', '#mapNightOnly', '#mapBanOnly'].forEach(function(id){ var e = $(id); if (e) e.checked = false; });
    applyFilter();
  };
  var rb = $('#mapReset'); if (rb) rb.addEventListener('click', reset);
  var pr = $('#ptReset'); if (pr) pr.addEventListener('click', reset);
  var fit = $('#mapFitBtn'); if (fit) fit.addEventListener('click', fitAll);
}

function updateChips(){
  $$('#mapSeaFilter [data-ptsea]').forEach(function(b){ b.setAttribute('aria-pressed', b.getAttribute('data-ptsea') === state.sea ? 'true' : 'false'); });
  $$('#mapGenreFilter [data-ptgenre]').forEach(function(b){ b.setAttribute('aria-pressed', b.getAttribute('data-ptgenre') === state.genre ? 'true' : 'false'); });
}

/* ── Leaflet ── */
function loadLeaflet(){
  return new Promise(function(resolve){
    if (window.L){ resolve(true); return; }
    var sources = [
      { css:'https://unpkg.com/leaflet@1.9.4/dist/leaflet.css', js:'https://unpkg.com/leaflet@1.9.4/dist/leaflet.js' },
      { css:'https://cdn.jsdelivr.net/npm/leaflet@1.9.4/dist/leaflet.css', js:'https://cdn.jsdelivr.net/npm/leaflet@1.9.4/dist/leaflet.js' }
    ];
    var i = 0;
    function tryNext(){
      if (i >= sources.length){ resolve(false); return; }
      var u = sources[i++];
      var link = document.createElement('link');
      link.rel = 'stylesheet'; link.href = u.css;
      document.head.appendChild(link);
      var s = document.createElement('script');
      s.src = u.js; s.async = true;
      var done = false;
      var to = setTimeout(function(){
        if (done) return; done = true; s.remove(); tryNext();
      }, 5000);
      s.onload = function(){ if (done) return; done = true; clearTimeout(to); resolve(!!window.L); };
      s.onerror = function(){ if (done) return; done = true; clearTimeout(to); s.remove(); tryNext(); };
      document.head.appendChild(s);
    }
    tryNext();
  });
}
function pinIcon(p){
  return L.divIcon({
    className: '',
    html: '<div class="pt-pin sea-' + esc(p.sea) + (p.caution ? ' caution' : '') + '"><i></i></div>',
    iconSize: [24, 24], iconAnchor: [12, 24], popupAnchor: [0, -22]
  });
}
function popupHtml(p){
  return '<b>' + esc(p.name) + '</b>' +
    '<div class="pp-tags"><span class="badge badge--sea">' + esc(p.sea) + '</span><span class="badge badge--muted">' + esc(p.type) + '</span>' +
    (p.night ? '<span class="badge badge--muted">야간 OK</span>' : '') +
    (p.caution ? '<span class="badge badge--bad">금지구역 주의</span>' : '') + '</div>' +
    '<div>' + esc((p.target || []).join(' · ')) + '</div>' +
    '<button type="button" class="pp-btn" data-pt-weather="' + esc(p.id) + '">이 포인트 날씨 보기</button> ' +
    '<button type="button" class="pp-btn pp-btn--soft" data-pt-open="' + esc(p.id) + '">상세</button>';
}
function switchToFallback(reason){
  if (leafletState === 'fallback') return;
  leafletState = 'fallback';
  if (map){
    /* 줌/이동 애니메이션 도중에 지도를 없애면 transitionend 가 끝난 뒤 _leaflet_pos 오류가 나므로 먼저 멈춘다 */
    try { map.stop(); } catch (e) {}
    try { map._animatingZoom = false; } catch (e) {}
    try {
      var pane = map.getPane && map.getPane('mapPane');
      if (pane) pane.style.transition = 'none';
    } catch (e) {}
    try { map.remove(); } catch (e) {}
    map = null;
  }
  markerLayer = null; markers = {};
  var wrap = $('#mapWrap'), fb = $('#mapFallback');
  if (wrap) wrap.hidden = true;
  if (fb) fb.hidden = false;
  applyFilter();
}
function initLeaflet(){
  var wrap = $('#mapWrap');
  if (!wrap || !window.L) return false;
  map = L.map(wrap, { center: [36.2, 127.9], zoom: 7, minZoom: 5, maxZoom: 18, scrollWheelZoom: false });
  var tileStats = { ok: 0, err: 0 };
  var layer = L.tileLayer('https://tile.openstreetmap.org/{z}/{x}/{y}.png', {
    maxZoom: 18, attribution: '&copy; OpenStreetMap contributors'
  });
  layer.on('tileload', function(){ tileStats.ok++; });
  layer.on('tileerror', function(){
    tileStats.err++;
    if (tileStats.err >= 4 && tileStats.err > tileStats.ok * 2) switchToFallback('tileerror');
  });
  layer.addTo(map);
  /* 타일이 하나도 안 올라오면 오프라인 대체 지도로 (7초) */
  setTimeout(function(){
    if (leafletState === 'ready' && tileStats.ok === 0) switchToFallback('tile-timeout');
  }, 7000);
  /* 타일 감시: 지도가 보이는 상태에서 6초 넘게 올라온 타일이 0장이면 오프라인 대체 지도로 */
  var watchFails = 0;
  setInterval(function(){
    if (leafletState !== 'ready') return;
    var box = $('#mapWrap');
    if (!box || box.hidden || !box.clientWidth) return;
    var total = box.querySelectorAll('.leaflet-tile').length;
    var loaded = box.querySelectorAll('.leaflet-tile-loaded').length;
    if (total > 0 && loaded / total < 0.3){
      watchFails++;
      if (watchFails >= 4) switchToFallback('tile-watch');
    } else if (total > 0) watchFails = 0;
  }, 1500);
  markerLayer = L.layerGroup().addTo(map);
  return true;
}
function drawMarkers(list){
  if (leafletState !== 'ready' || !markerLayer || !window.L) return;
  markerLayer.clearLayers();
  markers = {};
  list.forEach(function(p){
    var m = L.marker([p.lat, p.lon], { icon: pinIcon(p), title: p.name, alt: p.name });
    m.bindPopup(popupHtml(p), { maxWidth: 240 });
    m.addTo(markerLayer);
    markers[p.id] = m;
  });
}
function fitAll(){
  if (leafletState === 'ready' && map && window.L){
    var list = filtered();
    if (!list.length) return;
    var bounds = L.latLngBounds(list.map(function(p){ return [p.lat, p.lon]; }));
    map.fitBounds(bounds.pad(0.18), { maxZoom: 10 });
  }
}
function focusPoint(id){
  var p = pointById(id);
  if (!p) return;
  if (leafletState === 'ready' && map && markers[id]){
    map.setView([p.lat, p.lon], Math.max(map.getZoom(), 11));
    var m = markers[id];
    if (m.openPopup) m.openPopup();
  }
}

/* ── 오프라인 대체 SVG 지도 ── */
function fallbackSvg(list){
  var W = 620, H = 470;
  var lonMin = 125.0, lonMax = 130.8, latMin = 33.0, latMax = 39.0;
  function px(lon){ return 20 + (lon - lonMin) / (lonMax - lonMin) * (W - 40); }
  function py(lat){ return 20 + (latMax - lat) / (latMax - latMin) * (H - 40); }
  var land = [
    [128.6,38.6],[129.4,37.2],[129.5,36.1],[129.5,35.15],[129.2,35.05],[128.9,34.95],[128.5,34.9],[128.0,34.85],
    [127.4,34.7],[126.9,34.55],[126.3,34.3],[126.1,34.7],[126.35,35.4],[126.5,36.2],[126.35,36.9],[126.5,37.5],
    [126.9,37.85],[127.4,38.15],[127.9,38.3],[128.3,38.45]
  ];
  var landPts = land.map(function(c){ return px(c[0]).toFixed(1) + ',' + py(c[1]).toFixed(1); }).join(' ');
  var s = '<svg viewBox="0 0 ' + W + ' ' + H + '" role="img" aria-label="오프라인 대체 포인트 지도">';
  s += '<defs><linearGradient id="fbSea" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#BFE5F4"/><stop offset="1" stop-color="#4FBCC9"/></linearGradient></defs>';
  s += '<rect width="' + W + '" height="' + H + '" fill="url(#fbSea)"/>';
  s += '<text x="30" y="70" font-size="15" font-weight="900" fill="#1F6C80" font-family="' + window.DAWN_CONFIG.FONT + '">서해</text>';
  s += '<text x="520" y="120" font-size="15" font-weight="900" fill="#1F6C80" font-family="' + window.DAWN_CONFIG.FONT + '">동해</text>';
  s += '<text x="230" y="440" font-size="15" font-weight="900" fill="#1F6C80" font-family="' + window.DAWN_CONFIG.FONT + '">남해</text>';
  s += '<text x="430" y="440" font-size="14" font-weight="900" fill="#1F6C80" font-family="' + window.DAWN_CONFIG.FONT + '">제주</text>';
  s += '<polygon points="' + landPts + '" fill="#EADFB8" stroke="#1B2A38" stroke-width="2.5" stroke-linejoin="round"/>';
  s += '<ellipse cx="' + px(126.5).toFixed(1) + '" cy="' + py(33.38).toFixed(1) + '" rx="34" ry="15" fill="#EADFB8" stroke="#1B2A38" stroke-width="2.5"/>';
  list.forEach(function(p){
    var x = px(p.lon), y = py(p.lat);
    s += '<circle cx="' + x.toFixed(1) + '" cy="' + y.toFixed(1) + '" r="6.5" fill="' + SEA_COLOR[p.sea] + '" stroke="' + (p.caution ? '#D64545' : '#1B2A38') + '" stroke-width="' + (p.caution ? 2.6 : 1.8) + '" data-pt-open="' + esc(p.id) + '" style="cursor:pointer"><title>' + esc(p.name) + '</title></circle>';
  });
  s += '</svg>';
  return s;
}
function drawFallback(list){
  var box = $('#mapFallbackSvg');
  if (box) box.innerHTML = fallbackSvg(list);
}

/* ── 목록 카드 ── */
function cardHtml(p){
  return '<button type="button" class="pt-card" data-pt-open="' + esc(p.id) + '">' +
    '<span class="pt-card-top"><span class="pt-pin sea-' + esc(p.sea) + (p.caution ? ' caution' : '') + '" style="width:18px;height:18px;flex:0 0 auto" aria-hidden="true"><i></i></span>' +
      '<h3>' + esc(p.name) + '</h3>' +
      '<span class="badge badge--sea" style="margin-left:auto">' + esc(p.sea) + '</span></span>' +
    '<p class="pt-region">' + esc(p.region) + ' · ' + esc(p.type) + ' · ' + (p.park ? '🅿 ' + esc(p.parkNote || '주차 가능') : '🚶 ' + esc(p.parkNote || '주차 없음')) + (p.night ? ' · 🌙 야간 OK' : ' · ☀️ 주간 권장') + '</p>' +
    '<span class="pt-tags">' + (p.target || []).map(function(t){ return '<span class="badge badge--muted">' + esc(t) + '</span>'; }).join('') +
      (p.genre || []).map(function(g){ return '<span class="badge badge--sea">' + esc(g) + '</span>'; }).join('') + '</span>' +
    (p.caution ? '<p class="pt-caution">⚠️ ' + esc(p.warn) + '</p>' : '') +
  '</button>';
}
function renderList(list){
  var wrap = $('#ptList');
  if (wrap) wrap.innerHTML = list.map(cardHtml).join('');
  var empty = $('#ptEmpty');
  if (empty) empty.hidden = list.length > 0;
}

/* ── 상세 시트 ── */
function openPoint(id){
  var p = pointById(id);
  if (!p) return;
  openId = id;
  var kick = $('#ptsKicker'), title = $('#ptsTitle'), chips = $('#ptsChips'), body = $('#ptsBody');
  if (kick) kick.textContent = p.region + ' · ' + p.type + ' · 좌표는 참고용 대략 위치';
  if (title) title.textContent = p.name;
  if (chips){
    chips.innerHTML = '<span class="badge badge--sea">' + esc(p.sea) + '</span>' +
      (p.night ? '<span class="badge badge--muted">🌙 야간 가능</span>' : '<span class="badge badge--muted">☀️ 주간 권장</span>') +
      (p.park ? '<span class="badge badge--ok">🅿 주차 가능</span>' : '<span class="badge badge--warn">🚶 주차 협소</span>') +
      (p.caution ? '<span class="badge badge--bad">⚠️ 금지구역 주의</span>' : '<span class="badge badge--ok">금지구역 주의 없음</span>');
  }
  if (body){
    var rows = [
      ['권역', p.region + ' · ' + p.sea],
      ['포인트 유형', p.type],
      ['대상어', (p.target || []).join(', ')],
      ['장르', (p.genre || []).join(', ')],
      ['주차', p.park ? (p.parkNote || '가능') : (p.parkNote || '협소·없음')],
      ['야간', p.night ? '가능 (안전 장비 필수)' : '주간 권장'],
      ['편의', (p.fac && p.fac.length) ? p.fac.join(', ') : '없음'],
      ['간이 물때 보정', (p.tideShift >= 0 ? '+' : '') + p.tideShift + 'h']
    ];
    var h = '<dl class="s-facts">' + rows.map(function(x){
      return '<div><dt>' + esc(x[0]) + '</dt><dd>' + esc(x[1]) + '</dd></div>';
    }).join('') + '</dl>';
    h += '<div class="s-legalbox"' + (p.caution ? ' style="background:var(--badbg);border-color:var(--bad);color:#8A2525"' : '') + '>' +
      '⚠️ ' + esc(p.warn) + '</div>';
    h += '<div class="s-actions">' +
      '<button type="button" class="btn btn--yellow" data-pt-weather="' + esc(p.id) + '">이 포인트 날씨 보기 →</button>' +
      '<button type="button" class="btn btn--soft" data-pt-record="' + esc(p.id) + '">조황 기록 남기기</button>' +
      '</div>';
    h += '<div class="s-actions" style="margin-top:8px">' +
      '<a class="btn btn--soft btn--sm" href="https://www.openstreetmap.org/?mlat=' + p.lat + '&mlon=' + p.lon + '#map=15/' + p.lat + '/' + p.lon + '" target="_blank" rel="noopener">OpenStreetMap에서 위치 열기 →</a>' +
      '</div>';
    h += '<p class="s-note">포인트 좌표는 공개적으로 알려진 해안 위치를 바탕으로 한 참고용 대략 위치예요. 실제 출입 가능 여부·주차·금지구역은 현장 안내판과 지자체 고시를 꼭 확인하세요. (어촌·어항법 2027-04-22 시행 예정)</p>';
    body.innerHTML = h;
    body.scrollTop = 0;
  }
  DU.openDialog($('#pointSheet'));
}
function doWeather(id){
  var p = pointById(id);
  if (!p) return;
  DU.closeDialog($('#pointSheet'));
  if (window.DawnWeather && window.DawnWeather.setSpot){
    window.DawnWeather.setSpot(p);
    DU.toast(p.name + ' 날씨를 불러와요');
    if (window.DawnApp && window.DawnApp.go) window.DawnApp.go('home');
  }
}
function doRecord(id){
  var p = pointById(id);
  if (!p) return;
  DU.closeDialog($('#pointSheet'));
  if (window.DawnLog && window.DawnLog.openRecordForPoint){
    window.DawnLog.openRecordForPoint(p);
  }
}

function applyFilter(){
  var list = filtered();
  updateChips();
  drawMarkers(list);
  if (leafletState === 'fallback') drawFallback(list);
  renderList(list);
  var st = $('#mapStatusText');
  if (st){
    var total = POINTS.length, n = list.length;
    var src = leafletState === 'ready' ? 'OpenStreetMap 지도' : (leafletState === 'fallback' ? '오프라인 대체 지도' : '지도 준비 중');
    st.textContent = src + ' · ' + total + '곳 중 ' + n + '곳 표시';
  }
  if (leafletState === 'ready' && map) fitAll();
}

function onShow(){
  if (leafletState === 'ready' && map){
    try { map.invalidateSize(); } catch (e) {}
    if (openId === null) fitAll();
  } else if (leafletState === 'fallback'){
    drawFallback(filtered());
  }
}

function init(){
  initFilters();
  renderList(filtered());
  var st = $('#mapStatusText'); if (st) st.textContent = '지도를 불러오는 중…';
  loadLeaflet().then(function(ok){
    if (ok && initLeaflet()){
      leafletState = 'ready';
      applyFilter();
    } else {
      switchToFallback('leaflet-load');
    }
  });
  /* 클릭 위임: 포인트 카드·팝업·대체 지도 점 */
  document.addEventListener('click', function(e){
    var t = e.target;
    if (!t || !t.closest) return;
    var el = t.closest('[data-pt-open]');
    if (el){
      var id = el.getAttribute('data-pt-open');
      openPoint(id);
      focusPoint(id);
      return;
    }
    el = t.closest('[data-pt-weather]');
    if (el){ doWeather(el.getAttribute('data-pt-weather')); return; }
    el = t.closest('[data-pt-record]');
    if (el){ doRecord(el.getAttribute('data-pt-record')); return; }
    el = t.closest('[data-ptsea]');
    if (el){ state.sea = el.getAttribute('data-ptsea'); applyFilter(); return; }
    el = t.closest('[data-ptgenre]');
    if (el){ state.genre = el.getAttribute('data-ptgenre'); applyFilter(); return; }
  });
}

return { init: init, onShow: onShow, applyFilter: applyFilter, openPoint: openPoint, focusPoint: focusPoint, fitAll: fitAll, state: state, _mode: function(){ return leafletState; } };
})();
