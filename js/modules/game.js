/* ═══════════════════════════════════════════════════════════════
   새벽출조 v3 · 2D 찌낚시 미니게임 (game.js)
   - 오리지널 Canvas 게임: 찌 던지기 → 챔질 → 연타로 감기
   - 포인트·날씨(새벽출조 지수) 보정: 지수가 높으면 희귀어 확률·챔질 창·보너스 점수 UP
   - 게임 도감 연동(11종) · 최고 기록 · 오프라인
   ═══════════════════════════════════════════════════════════════ */
window.DawnGame = (function(){
'use strict';

var DU = window.DU, $ = DU.$, $$ = DU.$$, esc = DU.esc, fmtNum = DU.fmtNum, CFG = window.DAWN_CONFIG;
var POINTS = window.DAWN_POINTS || [];

var cv, ctx, overlay, btn, hint, wrapEl;
var W = 360, H = 440, sc = 1;
var running = false, raf = 0, lastT = 0;
var state = 'idle'; /* idle | cast | wait | bite | reel | result */
var stT = 0, waitDur = 0, nibbles = [], nibUntil = 0, biteUntil = 0, reelStart = 0;
var fish = null, gauge = 0, drain = 0, perfect = false;
var CAST_TIME = 620, BITE_WINDOW = 1150;
var restX = 246, restY = 178, castFrom = { x: 158, y: 90 };
var bob = { x: castFrom.x, y: castFrom.y };
var ripples = [], drops = [], bubbles = [], amb = [];
var STORE_KEY = 'dawn.game.v3';
var DEX_KEY = 'dawn.game.dex.v3';
var store = { best: null, bestSize: null, catches: [], plays: 0, caught: 0 };
var dex = {};
var clearArmed = 0;
var spotId = null, spotScore = null, spotScoreSrc = '';

var FISH = [
  { name:'호래기', min:10, max:18, w:13, tier:0, rarity:'흔함', bonus:0, color:'#F08CA0' },
  { name:'전갱이', min:18, max:28, w:13, tier:0, rarity:'흔함', bonus:0, color:'#9FD8E8' },
  { name:'볼락',   min:15, max:26, w:13, tier:0, rarity:'흔함', bonus:0, color:'#F5A300' },
  { name:'고등어', min:21, max:38, w:12, tier:0, rarity:'흔함', bonus:0, color:'#7FB6CC' },
  { name:'갈치',   min:30, max:95, w:9,  tier:1, rarity:'조금 희귀', bonus:60, color:'#DCE8F2' },
  { name:'우럭',   min:20, max:42, w:10, tier:1, rarity:'조금 희귀', bonus:60, color:'#C98A5A' },
  { name:'감성돔', min:24, max:48, w:9,  tier:1, rarity:'조금 희귀', bonus:60, color:'#8FA6B5' },
  { name:'광어',   min:32, max:68, w:6,  tier:2, rarity:'희귀', bonus:150, color:'#D9C28A' },
  { name:'참돔',   min:26, max:55, w:5,  tier:2, rarity:'희귀', bonus:150, color:'#E87A6A' },
  { name:'농어',   min:35, max:85, w:4,  tier:2, rarity:'희귀', bonus:150, color:'#B7C6D6' },
  { name:'돌돔',   min:24, max:45, w:2,  tier:3, rarity:'매우 희귀', bonus:300, color:'#E8685A' }
];

function rr(c, x, y, w, h, r){
  c.beginPath();
  c.moveTo(x + r, y);
  c.arcTo(x + w, y, x + w, y + h, r);
  c.arcTo(x + w, y + h, x, y + h, r);
  c.arcTo(x, y + h, x, y, r);
  c.arcTo(x, y, x + w, y, r);
  c.closePath();
}
function loadStore(){
  try {
    var o = JSON.parse(localStorage.getItem(STORE_KEY) || '{}');
    store = {
      best: (o && o.best && typeof o.best.score === 'number') ? o.best : null,
      bestSize: (o && o.bestSize && typeof o.bestSize.size === 'number') ? o.bestSize : null,
      catches: (o && Array.isArray(o.catches)) ? o.catches.slice(0, 8) : [],
      plays: (o && +o.plays) || 0,
      caught: (o && +o.caught) || 0
    };
    var d = JSON.parse(localStorage.getItem(DEX_KEY) || '{}');
    dex = (d && typeof d === 'object' && !Array.isArray(d)) ? d : {};
  } catch (e) { store = { best:null, bestSize:null, catches:[], plays:0, caught:0 }; dex = {}; }
}
function saveStore(){ try { localStorage.setItem(STORE_KEY, JSON.stringify(store)); } catch (e) {} }
function saveDex(){ try { localStorage.setItem(DEX_KEY, JSON.stringify(dex)); } catch (e) {} }
function updateStatsUI(){
  var b = store.best, bs = store.bestSize;
  var e1 = document.getElementById('gsBest'); if (e1) e1.textContent = b ? b.score : 0;
  var e2 = document.getElementById('gsBestFish'); if (e2) e2.textContent = bs ? (bs.sp + ' ' + fmtNum(bs.size) + 'cm') : (b ? (b.sp + ' ' + fmtNum(b.size) + 'cm') : '–');
  var e3 = document.getElementById('gsCaught'); if (e3) e3.textContent = store.caught;
  var e4 = document.getElementById('gsPlays'); if (e4) e4.textContent = store.plays;
}
function renderRecent(){
  var ul = document.getElementById('gameRecent');
  if (!ul) return;
  if (!store.catches.length){
    ul.innerHTML = '<li>아직 잡은 물고기가 없어요. 첫 찌를 던져 보세요!</li>';
    return;
  }
  ul.innerHTML = store.catches.slice(0, 5).map(function(c){
    return '<li><span>' + esc(c.sp) + ' <span class="r">' + fmtNum(c.size) + 'cm · ' + esc(c.rarity) + (c.spot ? ' · ' + esc(c.spot) : '') + '</span></span><span class="sc">+' + c.score + '점</span></li>';
  }).join('');
}
function renderDex(){
  var grid = document.getElementById('gameDex');
  if (!grid) return;
  var got = 0;
  grid.innerHTML = FISH.map(function(f){
    var n = +dex[f.name] || 0;
    if (n > 0) got++;
    return '<div class="dex-tile' + (n > 0 ? ' on' : '') + '">' +
      '<span class="dn">' + (n > 0 ? esc(f.name) : '🔒 ???') + '</span>' +
      '<span class="dc">' + (n > 0 ? (n + '마리 · ' + esc(f.rarity)) : esc(f.rarity)) + '</span></div>';
  }).join('');
  var c = document.getElementById('gameDexCount');
  if (c) c.textContent = got + ' / ' + FISH.length;
}
function setBtn(label, enabled, pulse){
  if (!btn) return;
  btn.textContent = label;
  btn.disabled = !enabled;
  if (pulse) btn.classList.add('pulse'); else btn.classList.remove('pulse');
}
function setHint(t){ if (hint) hint.textContent = t; }
function vib(ms){ try { if (navigator.vibrate) navigator.vibrate(ms); } catch (e) {} }

function resize(){
  if (!cv) return;
  var wrap = cv.parentElement;
  var cssW = Math.max(240, wrap.clientWidth || 360);
  var dpr = Math.min(window.devicePixelRatio || 1, 2.5);
  var cssH = cssW * H / W;
  cv.width = Math.round(cssW * dpr);
  cv.height = Math.round(cssH * dpr);
  cv.style.width = '100%';
  cv.style.height = cssH + 'px';
  sc = cv.width / W;
  ctx = cv.getContext('2d');
}
function initAmbient(){
  bubbles = [];
  for (var i = 0; i < 14; i++){
    bubbles.push({ x: 20 + Math.random() * 320, y: 190 + Math.random() * 220, r: 1.5 + Math.random() * 2.6, v: 8 + Math.random() * 16 });
  }
  amb = [];
  var cols = ['#7FD0DE', '#9FE3EC', '#6CC3D2'];
  for (var j = 0; j < 3; j++){
    amb.push({ x: Math.random() * W, y: 250 + j * 52 + Math.random() * 20, dir: Math.random() < 0.5 ? -1 : 1, sp: 14 + Math.random() * 16, len: 24 + Math.random() * 16, color: cols[j], ph: Math.random() * 6 });
  }
}

/* ── 포인트·날씨 보정 ── */
function spotOfSel(){
  var id = spotId;
  return POINTS.filter(function(p){ return p.id === id; })[0] || POINTS[0] || null;
}
function weatherFactor(){
  /* 지수 0~100 → 희귀어 가중 배율 보정 계수 (-0.25 ~ +1.0) */
  if (spotScore == null) return 0;
  return Math.max(-0.25, Math.min(1, (spotScore - 50) / 50));
}
function biteWindow(){
  var f = weatherFactor();
  return Math.max(950, Math.min(1400, Math.round(BITE_WINDOW + f * 180)));
}
function updateCtxText(){
  var p = spotOfSel();
  var el = document.getElementById('gmCtxText');
  if (!el) return;
  if (!p){ el.textContent = '포인트를 고르면 날씨 보정이 적용돼요'; return; }
  if (spotScore == null){ el.textContent = '지수 확인 중…'; return; }
  var g = window.DawnWeather && window.DawnWeather.gradeOf ? window.DawnWeather.gradeOf(spotScore) : { s:'' };
  var f = weatherFactor();
  var msg = f >= 0.3 ? '희귀어 확률 UP · 보너스 점수 UP' : (f > 0 ? '약간 좋은 조건' : (f > -0.1 ? '평범한 조건' : '조건 나쁨 — 희귀어 확률 DOWN'));
  el.textContent = '지수 ' + spotScore + '점(' + g.s + ') · ' + msg;
}
function refreshSpotScore(){
  var p = spotOfSel();
  if (!p) return;
  spotScore = null; spotScoreSrc = '';
  updateCtxText();
  if (!window.DawnWeather || !window.DawnWeather.quickScore) return;
  window.DawnWeather.quickScore(p).then(function(res){
    if (spotOfSel() !== p) return;
    if (res && typeof res.score === 'number'){ spotScore = res.score; spotScoreSrc = res.source; }
    else spotScore = null;
    updateCtxText();
  });
}
function initSpotSelect(){
  var sel = document.getElementById('gmSpot');
  if (!sel) return;
  var bySea = { '동해':[], '남해':[], '서해':[], '제주':[] };
  POINTS.forEach(function(p){ (bySea[p.sea] || (bySea[p.sea] = [])).push(p); });
  var html = '';
  Object.keys(bySea).forEach(function(sea){
    html += '<optgroup label="' + esc(sea) + '">';
    bySea[sea].forEach(function(p){ html += '<option value="' + esc(p.id) + '">' + esc(p.name) + '</option>'; });
    html += '</optgroup>';
  });
  sel.innerHTML = html;
  var def = null;
  if (window.DawnWeather && window.DawnWeather.getActive){
    var act = window.DawnWeather.getActive();
    if (act && act.isPoint && POINTS.some(function(p){ return p.id === act.id; })) def = act.id;
  }
  if (!def) def = POINTS.length ? POINTS[0].id : '';
  spotId = def;
  sel.value = def;
  sel.addEventListener('change', function(){ spotId = sel.value; refreshSpotScore(); });
  refreshSpotScore();
}

/* ── 물고기 뽑기 (날씨 보정) ── */
function pickFish(){
  var f = weatherFactor();
  var weights = FISH.map(function(x){
    var w = x.w;
    if (x.tier === 0) w = w * Math.max(0.5, 1 - f * 0.35);
    else w = w * Math.max(0.4, 1 + f * 0.45 * x.tier);
    return w;
  });
  var total = 0, i;
  for (i = 0; i < weights.length; i++) total += weights[i];
  var r = Math.random() * total, acc = 0, idx = 0;
  for (i = 0; i < weights.length; i++){ acc += weights[i]; if (r <= acc){ idx = i; break; } }
  var fi = FISH[idx];
  var raw = fi.min + Math.random() * (fi.max - fi.min);
  var size = Math.round(raw * 10) / 10;
  if (fi.name === '갈치') size = Math.round(raw);
  var ratio = (size - fi.min) / Math.max(1, fi.max - fi.min);
  return { name: fi.name, size: size, tier: fi.tier, rarity: fi.rarity, bonus: fi.bonus, color: fi.color, len: 28 + ratio * 26 };
}

/* ── 게임 진행 ── */
function startCast(){
  if (!(state === 'idle' || state === 'result')) return;
  overlay.hidden = true;
  state = 'cast'; stT = performance.now();
  store.plays++; saveStore(); updateStatsUI();
  setBtn('찌 던지는 중…', false, false);
  setHint('찌가 바다로 날아가요…');
}
function startWait(){
  waitDur = 1200 + Math.random() * 2700;
  nibbles = [];
  var n = Math.random() < 0.5 ? 1 : (Math.random() < 0.5 ? 2 : 0);
  for (var i = 0; i < n; i++) nibbles.push(250 + Math.random() * Math.max(200, waitDur - 500));
  nibbles.sort(function(a, b){ return a - b; });
  nibUntil = 0;
  setBtn('기다리는 중…', false, false);
  setHint('찌를 보고 있어요… 찌가 쑥 들어가면 바로 챔질!');
}
function doHook(ts){
  perfect = (ts - stT) < 420;
  fish = pickFish();
  gauge = perfect ? 40 : 28;
  drain = 12 + fish.tier * 2.4 + Math.random() * 2;
  state = 'reel'; stT = ts; reelStart = ts;
  ripples.push({ x: restX, y: restY, r: 6, max: 40, a: 0.9 });
  setBtn('감기! 연타 👆', true, true);
  setHint(perfect ? '완벽한 챔질! 연타해서 감아 올려요!' : '걸렸다! 연타해서 감아 올려요!');
  vib(40);
}
function showOverlay(o){
  document.getElementById('gcK').textContent = o.k;
  document.getElementById('gcT').textContent = o.t;
  document.getElementById('gcS').textContent = o.s;
  var scEl = document.getElementById('gcSc');
  scEl.textContent = o.sc || '';
  scEl.style.display = o.sc ? '' : 'none';
  document.getElementById('gcNew').hidden = !o.isNew;
  overlay.hidden = false;
  state = 'result';
}
function resultSuccess(){
  var p = spotOfSel();
  var wf = weatherFactor();
  var weatherBonus = spotScore != null && spotScore >= 65 ? Math.round((spotScore - 60) * 0.8) : 0;
  var score = Math.round(fish.size * 10 + fish.bonus + (perfect ? 20 : 0) + weatherBonus);
  var isNew = !store.best || score > store.best.score;
  if (isNew) store.best = { sp: fish.name, size: fish.size, score: score, at: Date.now() };
  var isBestSize = !store.bestSize || fish.size > store.bestSize.size;
  if (isBestSize) store.bestSize = { sp: fish.name, size: fish.size, at: Date.now() };
  store.caught++;
  store.catches.unshift({ sp: fish.name, size: fish.size, score: score, rarity: fish.rarity, spot: p ? p.name : '', at: Date.now() });
  store.catches = store.catches.slice(0, 8);
  dex[fish.name] = (+dex[fish.name] || 0) + 1;
  saveStore(); saveDex(); updateStatsUI(); renderRecent(); renderDex();
  stT = performance.now();
  var extra = (perfect ? ' · 완벽한 챔질' : '') + (weatherBonus ? ' · 날씨 보너스 +' + weatherBonus : '');
  showOverlay({
    k: fish.size >= 30 ? '월척이다! 🎉' : '낚았어요!',
    t: fish.name,
    s: fmtNum(fish.size) + 'cm · ' + fish.rarity + extra,
    sc: '+' + score + '점',
    isNew: isNew
  });
  setBtn('또 던지기', true, false);
  setHint('또 던져 볼까요? 최고 기록에 도전!');
  for (var i = 0; i < 6; i++) drops.push({ x: restX + (Math.random() - 0.5) * 30, y: restY, vx: (Math.random() - 0.5) * 70, vy: -60 - Math.random() * 70, life: 0.7 });
  vib(30);
}
function resultFail(k, s){
  stT = performance.now();
  showOverlay({ k:'아쉽다…', t:k, s:s, sc:'', isNew:false });
  setBtn('또 던지기', true, false);
  setHint('괜찮아요, 한 번 더! 타이밍만 기억하면 돼요.');
}
function tap(ts){
  if (!cv || !overlay) return;
  if (state === 'idle' || state === 'result'){ startCast(); return; }
  if (state === 'bite'){ doHook(ts); return; }
  if (state === 'reel'){
    gauge = Math.min(100, gauge + 11);
    var ang = Math.random() * Math.PI * 2;
    drops.push({ x: restX + Math.cos(ang) * 16, y: restY + Math.sin(ang) * 6, vx: Math.cos(ang) * 40, vy: -40 - Math.random() * 40, life: 0.4 });
    if (gauge >= 100) resultSuccess();
    return;
  }
}

function update(dt, ts){
  var i;
  for (i = 0; i < bubbles.length; i++){
    var b = bubbles[i];
    b.y -= b.v * dt;
    if (b.y < 178){ b.y = 410 + Math.random() * 20; b.x = 20 + Math.random() * 320; }
  }
  for (i = 0; i < amb.length; i++){
    var a = amb[i];
    a.x += a.dir * a.sp * dt;
    if (a.x < -50) a.x = W + 40;
    if (a.x > W + 50) a.x = -40;
  }
  for (i = ripples.length - 1; i >= 0; i--){
    ripples[i].r += 46 * dt;
    ripples[i].a -= 1.4 * dt;
    if (ripples[i].a <= 0) ripples.splice(i, 1);
  }
  for (i = drops.length - 1; i >= 0; i--){
    var d = drops[i];
    d.x += d.vx * dt; d.y += d.vy * dt; d.vy += 260 * dt; d.life -= dt;
    if (d.life <= 0) drops.splice(i, 1);
  }
  if (state === 'cast'){
    var p = Math.min(1, (ts - stT) / CAST_TIME);
    var e = 1 - Math.pow(1 - p, 2);
    bob.x = castFrom.x + (restX - castFrom.x) * e;
    bob.y = castFrom.y + (restY - castFrom.y) * p - Math.sin(p * Math.PI) * 70;
    if (p >= 1){
      state = 'wait'; stT = ts; bob.x = restX; bob.y = restY;
      ripples.push({ x: restX, y: restY, r: 4, max: 34, a: 0.8 });
      startWait();
    }
  } else if (state === 'wait'){
    var t = ts - stT;
    bob.x = restX;
    bob.y = restY + Math.sin(ts / 320) * 2.2;
    if (nibbles.length && t >= nibbles[0]){
      nibbles.shift();
      nibUntil = ts + 260;
      ripples.push({ x: restX, y: restY, r: 3, max: 22, a: 0.5 });
    }
    if (nibUntil && ts < nibUntil) bob.y += Math.sin((nibUntil - ts) / 260 * Math.PI) * 6;
    if (t >= waitDur){
      state = 'bite'; stT = ts; biteUntil = ts + biteWindow();
      ripples.push({ x: restX, y: restY, r: 6, max: 46, a: 0.95 });
      setBtn('챔질! 👆', true, true);
      setHint('지금! 찌가 쑥 들어갔어요 — 바로 탭!');
      vib(90);
    }
  } else if (state === 'bite'){
    bob.x = restX; bob.y = restY + 15 + Math.sin(ts / 35) * 1.6;
    if (ts > biteUntil) resultFail('놓쳤어요!', '찌가 쑥 들어간 순간 1초 안에 챔질해 보세요.');
  } else if (state === 'reel'){
    gauge -= drain * dt;
    bob.x = restX + Math.sin(ts / 85) * 12;
    bob.y = restY + 12 + Math.sin(ts / 55) * 3;
    if (gauge <= 0){ gauge = 0; resultFail('줄이 풀렸어요!', '연타가 느리면 물고기가 달아나요.'); }
    else if (gauge >= 100){ gauge = 100; resultSuccess(); }
    else if (ts - reelStart > 16000){ resultFail('줄이 풀렸어요!', '연타가 느리면 물고기가 달아나요.'); }
  } else if (state === 'idle'){
    bob.x = castFrom.x; bob.y = castFrom.y;
  }
}

/* ── 그리기 ── */
function cloud(x, y, s){
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  ctx.fillStyle = '#FFFFFF'; ctx.strokeStyle = '#1B2A38'; ctx.lineWidth = 1.8;
  ctx.beginPath();
  ctx.ellipse(0, 0, 26, 10, 0, 0, Math.PI * 2);
  ctx.ellipse(16, -6, 16, 9, 0, 0, Math.PI * 2);
  ctx.ellipse(-16, -4, 13, 8, 0, 0, Math.PI * 2);
  ctx.fill(); ctx.stroke();
  ctx.restore();
}
function waveLine(y, ts, idx){
  ctx.save();
  ctx.strokeStyle = 'rgba(255,255,255,' + (0.5 - idx * 0.09).toFixed(2) + ')';
  ctx.lineWidth = 2;
  ctx.beginPath();
  for (var x = -4; x <= W + 4; x += 8){
    var yy = y + Math.sin((x + ts * (0.03 + idx * 0.012)) / 24 + idx * 1.7) * 3;
    if (x === -4) ctx.moveTo(x, yy); else ctx.lineTo(x, yy);
  }
  ctx.stroke(); ctx.restore();
}
function drawFish(c, x, y, len, dir, color, alpha, wiggle, ink){
  c.save();
  c.globalAlpha = alpha == null ? 1 : alpha;
  c.translate(x, y);
  c.rotate(Math.sin(wiggle || 0) * 0.07);
  c.scale(dir || 1, 1);
  c.fillStyle = color;
  c.strokeStyle = '#1B2A38';
  c.lineWidth = ink ? 2.2 : 1.4;
  c.beginPath();
  c.moveTo(-len * 0.40, 0);
  c.lineTo(-len * 0.70, -len * 0.24);
  c.lineTo(-len * 0.62, 0);
  c.lineTo(-len * 0.70, len * 0.24);
  c.closePath(); c.fill(); if (ink) c.stroke();
  c.beginPath();
  c.moveTo(-len * 0.12, -len * 0.22);
  c.quadraticCurveTo(0, -len * 0.44, len * 0.16, -len * 0.20);
  c.closePath(); c.fill(); if (ink) c.stroke();
  c.beginPath();
  c.ellipse(0, 0, len * 0.50, len * 0.27, 0, 0, Math.PI * 2);
  c.fill(); if (ink) c.stroke();
  c.beginPath();
  c.arc(len * 0.26, -len * 0.06, Math.max(1.5, len * 0.045), 0, Math.PI * 2);
  c.fillStyle = '#1B2A38'; c.fill();
  c.restore();
}
function drawExclaim(x, y, ts){
  var s = 1 + Math.sin(ts / 90) * 0.08;
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  ctx.beginPath(); ctx.arc(0, 0, 13, 0, Math.PI * 2);
  ctx.fillStyle = '#FFFFFF'; ctx.fill();
  ctx.strokeStyle = '#1B2A38'; ctx.lineWidth = 2.4; ctx.stroke();
  ctx.fillStyle = '#D64545'; ctx.font = '900 19px ' + CFG.FONT;
  ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
  ctx.fillText('!', 0, 1);
  ctx.restore();
}
function drawFloat(x, y, mode, ts){
  var dy = 0;
  if (mode === 'float') dy = Math.sin(ts / 320) * 2.2;
  else if (mode === 'bite') dy = 15 + Math.sin(ts / 35) * 1.6;
  else if (mode === 'reel') dy = 12 + Math.sin(ts / 55) * 3;
  if (mode !== 'cast'){
    ctx.save();
    ctx.strokeStyle = 'rgba(255,255,255,.8)'; ctx.lineWidth = 1.8;
    ctx.beginPath();
    ctx.ellipse(x, restY, 16 + Math.sin(ts / 280) * 3, 4.5, 0, 0, Math.PI * 2);
    ctx.stroke();
    ctx.restore();
  }
  ctx.save();
  ctx.lineCap = 'round';
  ctx.strokeStyle = '#D64545'; ctx.lineWidth = 3;
  ctx.beginPath(); ctx.moveTo(x, y - 27 + dy); ctx.lineTo(x, y - 13 + dy); ctx.stroke();
  ctx.fillStyle = '#FFFFFF'; ctx.strokeStyle = '#1B2A38'; ctx.lineWidth = 2.4;
  ctx.beginPath(); ctx.ellipse(x, y + dy, 8.5, 15, 0, 0, Math.PI * 2); ctx.fill();
  ctx.save();
  ctx.beginPath(); ctx.ellipse(x, y + dy, 8.5, 15, 0, 0, Math.PI * 2); ctx.clip();
  ctx.fillStyle = '#FFD43B'; ctx.fillRect(x - 11, y + dy - 16, 22, 15.5);
  ctx.restore();
  ctx.beginPath(); ctx.ellipse(x, y + dy, 8.5, 15, 0, 0, Math.PI * 2); ctx.stroke();
  ctx.beginPath(); ctx.moveTo(x - 8.2, y + dy); ctx.lineTo(x + 8.2, y + dy); ctx.stroke();
  ctx.beginPath(); ctx.moveTo(x, y + 15 + dy); ctx.lineTo(x, y + 24 + dy); ctx.stroke();
  ctx.restore();
  if (mode === 'bite') drawExclaim(x + 28, y - 46 + dy, ts);
}

function drawScene(ts){
  var i;
  var g = ctx.createLinearGradient(0, 0, 0, 172);
  g.addColorStop(0, '#CDEBF7'); g.addColorStop(1, '#E6F5FA');
  ctx.fillStyle = g; ctx.fillRect(0, 0, W, 172);
  ctx.save(); ctx.translate(300, 46);
  ctx.fillStyle = '#FFD43B'; ctx.strokeStyle = '#1B2A38'; ctx.lineWidth = 2.2;
  ctx.beginPath(); ctx.arc(0, 0, 21, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
  ctx.strokeStyle = '#F5A300'; ctx.lineWidth = 3; ctx.lineCap = 'round';
  for (i = 0; i < 8; i++){
    var a = i * Math.PI / 4 + ts / 12000;
    ctx.beginPath(); ctx.moveTo(Math.cos(a) * 27, Math.sin(a) * 27); ctx.lineTo(Math.cos(a) * 33, Math.sin(a) * 33); ctx.stroke();
  }
  ctx.restore();
  cloud(((ts * 0.006) % (W + 140)) - 70, 48, 1);
  cloud(((ts * 0.004 + 200) % (W + 160)) - 80, 88, 0.78);
  ctx.fillStyle = '#A9DCE8';
  ctx.beginPath(); ctx.moveTo(0, 170);
  ctx.quadraticCurveTo(58, 134, 128, 168);
  ctx.quadraticCurveTo(186, 144, 252, 170);
  ctx.closePath(); ctx.fill();
  var sg = ctx.createLinearGradient(0, 170, 0, 412);
  sg.addColorStop(0, '#4FBCC9'); sg.addColorStop(1, '#2E8FA5');
  ctx.fillStyle = sg; ctx.fillRect(0, 170, W, 244);
  ctx.strokeStyle = '#1B2A38'; ctx.lineWidth = 2.2;
  ctx.beginPath(); ctx.moveTo(0, 170); ctx.lineTo(W, 170); ctx.stroke();
  waveLine(196, ts, 0);
  waveLine(238, ts, 1);
  waveLine(286, ts, 2);
  waveLine(342, ts, 3);
  for (i = 0; i < bubbles.length; i++){
    var b = bubbles[i];
    ctx.beginPath(); ctx.arc(b.x, b.y, b.r, 0, Math.PI * 2);
    ctx.strokeStyle = 'rgba(255,255,255,.55)'; ctx.lineWidth = 1.4; ctx.stroke();
  }
  for (i = 0; i < amb.length; i++){
    var af = amb[i];
    drawFish(ctx, af.x, af.y + Math.sin(ts / 700 + af.ph) * 4, af.len, af.dir, af.color, 0.42, ts / 200 + af.ph, false);
  }
  ctx.beginPath();
  ctx.moveTo(0, 410);
  ctx.quadraticCurveTo(90, 396, 180, 408);
  ctx.quadraticCurveTo(270, 420, 360, 402);
  ctx.lineTo(360, 440); ctx.lineTo(0, 440); ctx.closePath();
  ctx.fillStyle = '#EADFB8'; ctx.fill();
  ctx.strokeStyle = '#1B2A38'; ctx.lineWidth = 2.4; ctx.stroke();
  ctx.fillStyle = '#B7C6CF'; ctx.strokeStyle = '#1B2A38'; ctx.lineWidth = 1.8;
  ctx.beginPath(); ctx.ellipse(292, 424, 26, 12, 0, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
  ctx.beginPath(); ctx.ellipse(326, 430, 14, 9, 0, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
  ctx.strokeStyle = '#3F9B6C'; ctx.lineWidth = 4; ctx.lineCap = 'round';
  ctx.beginPath(); ctx.moveTo(332, 422); ctx.quadraticCurveTo(340, 408, 334, 396); ctx.stroke();
  ctx.beginPath(); ctx.moveTo(340, 424); ctx.quadraticCurveTo(350, 412, 346, 400); ctx.stroke();
  ctx.fillStyle = '#B98F55'; ctx.strokeStyle = '#1B2A38'; ctx.lineWidth = 2.2;
  rr(ctx, 12, 168, 9, 92, 3); ctx.fill(); ctx.stroke();
  rr(ctx, 78, 168, 9, 92, 3); ctx.fill(); ctx.stroke();
  ctx.fillStyle = '#D9B87C';
  rr(ctx, -6, 152, 102, 18, 6); ctx.fill(); ctx.stroke();
  ctx.strokeStyle = '#A9854E'; ctx.lineWidth = 1.5;
  for (var px = 12; px < 94; px += 16){
    ctx.beginPath(); ctx.moveTo(px, 155); ctx.lineTo(px, 167); ctx.stroke();
  }
  ctx.save();
  ctx.lineCap = 'round'; ctx.strokeStyle = '#1B2A38'; ctx.lineWidth = 3.2;
  ctx.beginPath(); ctx.moveTo(46, 146); ctx.lineTo(40, 152); ctx.moveTo(46, 146); ctx.lineTo(52, 152); ctx.stroke();
  ctx.beginPath(); ctx.moveTo(46, 124); ctx.lineTo(46, 146); ctx.stroke();
  ctx.beginPath(); ctx.moveTo(46, 131); ctx.lineTo(62, 138); ctx.stroke();
  ctx.beginPath(); ctx.moveTo(46, 133); ctx.lineTo(33, 139); ctx.stroke();
  ctx.fillStyle = '#FFFFFF';
  ctx.beginPath(); ctx.arc(46, 112, 12, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
  ctx.fillStyle = '#FFD43B';
  ctx.beginPath(); ctx.arc(46, 111, 12.5, Math.PI, 0); ctx.closePath(); ctx.fill(); ctx.stroke();
  rr(ctx, 31, 108, 31, 5.5, 2.7); ctx.fill(); ctx.stroke();
  ctx.fillStyle = '#1B2A38';
  ctx.beginPath(); ctx.arc(42, 116, 1.5, 0, Math.PI * 2); ctx.arc(50, 116, 1.5, 0, Math.PI * 2); ctx.fill();
  ctx.lineWidth = 1.8;
  ctx.beginPath(); ctx.arc(46, 117, 4.2, 0.15 * Math.PI, 0.85 * Math.PI); ctx.stroke();
  ctx.strokeStyle = '#1B2A38'; ctx.lineWidth = 3.4;
  ctx.beginPath(); ctx.moveTo(56, 140); ctx.quadraticCurveTo(104, 98, 158, 84); ctx.stroke();
  ctx.fillStyle = '#FFD43B'; ctx.lineWidth = 2;
  ctx.beginPath(); ctx.arc(64, 138, 4.6, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
  ctx.restore();
  if (state !== 'idle'){
    ctx.save();
    ctx.strokeStyle = 'rgba(27,42,56,.82)'; ctx.lineWidth = 1.6;
    ctx.beginPath(); ctx.moveTo(158, 84);
    if (state === 'bite' || state === 'reel' || state === 'cast'){
      ctx.lineTo(bob.x, bob.y - 27);
    } else {
      var mx = (158 + bob.x) / 2, my = (84 + bob.y - 27) / 2 + 16;
      ctx.quadraticCurveTo(mx, my, bob.x, bob.y - 27);
    }
    ctx.stroke(); ctx.restore();
  }
  for (i = 0; i < ripples.length; i++){
    var rp = ripples[i];
    ctx.save(); ctx.strokeStyle = 'rgba(255,255,255,' + Math.max(0, rp.a).toFixed(2) + ')'; ctx.lineWidth = 2;
    ctx.beginPath(); ctx.ellipse(rp.x, rp.y + 2, rp.r, rp.r * 0.34, 0, 0, Math.PI * 2); ctx.stroke(); ctx.restore();
  }
  if (state === 'reel' && fish) drawFish(ctx, bob.x + Math.sin(ts / 70) * 8, bob.y + 52, fish.len * 1.25, -1, fish.color, 0.95, ts / 60, true);
  if (state === 'cast') drawFloat(bob.x, bob.y, 'cast', ts);
  else if (state === 'wait') drawFloat(bob.x, bob.y, 'float', ts);
  else if (state === 'bite') drawFloat(bob.x, bob.y, 'bite', ts);
  else if (state === 'reel') drawFloat(bob.x, bob.y, 'reel', ts);
  else if (state === 'result' && fish && overlay && overlay.hidden) drawFloat(bob.x, bob.y, 'float', ts);
  for (i = 0; i < drops.length; i++){
    var dp = drops[i];
    ctx.beginPath(); ctx.arc(dp.x, dp.y, 2.4, 0, Math.PI * 2);
    ctx.fillStyle = 'rgba(255,255,255,' + Math.max(0, Math.min(1, dp.life * 1.6)).toFixed(2) + ')'; ctx.fill();
  }
  if (state === 'reel'){
    ctx.save();
    ctx.font = '900 12px ' + CFG.FONT;
    ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
    ctx.lineWidth = 4; ctx.strokeStyle = '#FFFFFF';
    ctx.strokeText('빠르게 연타해서 감아 올리기!', W / 2, 393);
    ctx.fillStyle = '#1B2A38';
    ctx.fillText('빠르게 연타해서 감아 올리기!', W / 2, 393);
    rr(ctx, 30, 404, 300, 20, 10);
    ctx.fillStyle = '#FFFFFF'; ctx.fill();
    ctx.strokeStyle = '#1B2A38'; ctx.lineWidth = 2.4; ctx.stroke();
    var gw = Math.max(0, Math.min(1, gauge / 100)) * 290;
    if (gw > 4){
      rr(ctx, 35, 409, gw, 10, 5);
      ctx.fillStyle = gauge > 66 ? '#1F9D6B' : (gauge > 33 ? '#FFD43B' : '#D64545');
      ctx.fill();
    }
    ctx.lineWidth = 3.5; ctx.strokeStyle = '#FFFFFF';
    ctx.strokeText(Math.round(gauge) + '%', W / 2, 415);
    ctx.fillStyle = '#1B2A38';
    ctx.fillText(Math.round(gauge) + '%', W / 2, 415);
    ctx.restore();
  }
  if (state === 'idle'){
    ctx.save();
    ctx.font = '900 13px ' + CFG.FONT;
    ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
    ctx.lineWidth = 5; ctx.strokeStyle = 'rgba(255,255,255,.92)';
    ctx.strokeText('준비됐으면 ‘찌 던지기’를 눌러요!', W / 2, 232);
    ctx.fillStyle = '#1B2A38';
    ctx.fillText('준비됐으면 ‘찌 던지기’를 눌러요!', W / 2, 232);
    ctx.restore();
  }
}

function loop(ts){
  if (!running) return;
  var dt = Math.min(0.05, Math.max(0.001, (ts - lastT) / 1000));
  lastT = ts;
  update(dt, ts);
  ctx.setTransform(sc, 0, 0, sc, 0, 0);
  ctx.clearRect(0, 0, W, H);
  drawScene(ts);
  raf = requestAnimationFrame(loop);
}
function enter(){
  if (running) return;
  if (!cv) initGame();
  if (!cv) return;
  running = true;
  lastT = performance.now();
  resize();
  updateStatsUI(); renderRecent(); renderDex(); updateCtxText();
  raf = requestAnimationFrame(loop);
}
function leave(){
  running = false;
  if (raf) cancelAnimationFrame(raf);
  raf = 0;
}
function initGame(){
  cv = document.getElementById('gCanvas');
  if (!cv) return;
  overlay = document.getElementById('gOverlay');
  btn = document.getElementById('gBtn');
  hint = document.getElementById('gHint');
  wrapEl = document.getElementById('gameWrap');
  ctx = cv.getContext('2d');
  loadStore();
  initAmbient();
  updateStatsUI(); renderRecent(); renderDex();
  initSpotSelect();
  resize();
  var onTap = function(e){ if (e && e.preventDefault) e.preventDefault(); tap(performance.now()); };
  btn.addEventListener('pointerdown', onTap);
  cv.addEventListener('pointerdown', onTap);
  var again = document.getElementById('gcAgain');
  if (again) again.addEventListener('click', function(e){ e.preventDefault(); overlay.hidden = true; startCast(); });
  var clr = document.getElementById('gClear');
  if (clr) clr.addEventListener('click', function(){
    var el = this;
    var now = Date.now();
    if (clearArmed && now - clearArmed < 3500){
      store = { best:null, bestSize:null, catches:[], plays:0, caught:0 };
      dex = {};
      saveStore(); saveDex(); updateStatsUI(); renderRecent(); renderDex();
      clearArmed = 0; el.textContent = '게임 기록 지우기';
      DU.toast('게임 기록과 도감을 지웠어요');
    } else {
      clearArmed = now;
      el.textContent = '한 번 더 누르면 지워져요!';
      setTimeout(function(){ if (clearArmed && Date.now() - clearArmed >= 3400){ clearArmed = 0; el.textContent = '게임 기록 지우기'; } }, 3600);
    }
  });
  window.addEventListener('resize', function(){ if (running) resize(); });
  setBtn('찌 던지기', true, false);
  setHint('버튼을 누르거나 화면을 탭하세요.');
}

function init(){
  initGame();
  if (window.DawnWeather) window.DawnWeather._gameHookReady = false;
}
function debugState(){
  return { state: state, gauge: gauge, plays: store.plays, caught: store.caught, overlayShown: overlay ? !overlay.hidden : false, spotId: spotId, spotScore: spotScore, dexCount: Object.keys(dex).length };
}
function refreshWeather(){ refreshSpotScore(); }

return { init: init, enter: enter, leave: leave, refreshWeather: refreshWeather, debugState: debugState, pickFish: pickFish };
})();
