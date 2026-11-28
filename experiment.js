// =====================================================================
// AI 使用時機與後設認知：前導實驗程式（jsPsych 8，閱讀文本版）
// 網址參數：?group=1|2&pid=P01&fast=1
//   group 1：文本 A 先自己後 AI → 文本 B 先 AI 後自己
//   group 2：文本 A 先 AI 後自己 → 文本 B 先自己後 AI
//   fast=1：所有計時縮短為 1/60（研究者測試用）
// 前導版不串接 AI：受試者在另一個視窗使用自己的 AI，本頁負責計時與提醒。
// =====================================================================
(function(){
if (window.NEED_SETUP) return;
const CFG = window.CONFIG;
const MATERIALS = window.MATERIALS, OUTLINES = window.OUTLINES, ITEMS = window.ITEMS;

// ---------- 受試者資訊與組別 ----------
const url = new URLSearchParams(location.search);
const FAST = url.get('fast') === '1';
const ms = s => Math.max(3, Math.round(s * (FAST ? 1 / 60 : 1))) * 1000;
const PID = (url.get('pid') || ('P' + Date.now().toString(36).toUpperCase())).replace(/[^A-Za-z0-9_-]/g, '');
const GROUP = url.get('group') === '2' ? '2' : '1';
const GROUP_SRC = url.get('group_src') === 'random' ? 'random' : 'assigned';
const BLOCKS = GROUP === '1'
  ? [{text: 'A', cond: 'self'}, {text: 'B', cond: 'ai'}]
  : [{text: 'A', cond: 'ai'}, {text: 'B', cond: 'self'}];
const COND_NAME = {self: '先自己後 AI', ai: '先 AI 後自己'};
const UNIT_ZH = ['一', '二', '三', '四'];
const START_TIME = new Date().toISOString();

// ---------- 小工具 ----------
const esc = s => String(s ?? '').replace(/[&<>"]/g, c => ({'&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;'}[c]));
const mmss = t => { const s = Math.max(0, Math.ceil(t / 1000)); return `${Math.floor(s / 60)}:${String(s % 60).padStart(2, '0')}`; };
const now = () => Date.now();
const minutes = s => FAST ? `${Math.round(s / 60)} 秒（預覽模式）` : `${Math.round(s / 60)} 分鐘`;

// ---------- 行為紀錄：視窗失去焦點的次數與時間 ----------
const counters = {blur: 0, away_ms: 0};
let awaySince = null;
window.addEventListener('blur', () => { counters.blur++; awaySince = performance.now(); });
window.addEventListener('focus', () => { if (awaySince !== null){ counters.away_ms += performance.now() - awaySince; awaySince = null; } });
const resetCounters = () => { counters.blur = 0; counters.away_ms = 0; if (awaySince !== null) awaySince = performance.now(); };
const flushAway = () => { if (awaySince !== null){ const t = performance.now(); counters.away_ms += t - awaySince; awaySince = t; } return Math.round(counters.away_ms); };

// ---------- 提醒：提示音、瀏覽器通知、分頁標題閃爍 ----------
const Alerter = {
  ctx: null, titleTimer: null, baseTitle: document.title, repeatTimer: null,
  initAudio(){
    try {
      if (!this.ctx) this.ctx = new (window.AudioContext || window.webkitAudioContext)();
      if (this.ctx.state === 'suspended') this.ctx.resume();
    } catch (e) { this.ctx = null; }
  },
  beep(times = 2){
    if (!this.ctx) return;
    try {
      if (this.ctx.state === 'suspended') this.ctx.resume();
      for (let i = 0; i < times; i++){
        const o = this.ctx.createOscillator(), g = this.ctx.createGain();
        const t0 = this.ctx.currentTime + i * 0.35;
        o.type = 'sine'; o.frequency.value = 880;
        g.gain.setValueAtTime(0.0001, t0); g.gain.exponentialRampToValueAtTime(0.35, t0 + 0.02);
        g.gain.exponentialRampToValueAtTime(0.0001, t0 + 0.25);
        o.connect(g); g.connect(this.ctx.destination); o.start(t0); o.stop(t0 + 0.27);
      }
    } catch (e) {}
  },
  canNotify(){ return 'Notification' in window && Notification.permission === 'granted'; },
  notify(title, body, sticky){
    if (!this.canNotify()) return false;
    try {
      const n = new Notification(title, {body, requireInteraction: !!sticky, tag: 'ai-timer-' + title});
      n.onclick = () => { window.focus(); n.close(); };
      return true;
    } catch (e) { return false; }
  },
  flashTitle(msg){
    this.stopFlash();
    let on = false;
    this.titleTimer = setInterval(() => { document.title = (on = !on) ? msg : this.baseTitle; }, 800);
  },
  stopFlash(){ if (this.titleTimer){ clearInterval(this.titleTimer); this.titleTimer = null; } document.title = this.baseTitle; },
  startRepeat(){ this.stopRepeat(); this.repeatTimer = setInterval(() => this.beep(2), 4000); },
  stopRepeat(){ if (this.repeatTimer){ clearInterval(this.repeatTimer); this.repeatTimer = null; } },
};

// 計時器：用 Web Worker 送出節拍（頁面在背景時比較不會被瀏覽器延遲），同時以 setInterval 備援。
function ticker(cb){
  const id = setInterval(cb, 500);
  let w = null;
  try {
    const blob = new Blob(['setInterval(function(){postMessage(0)},500);'], {type: 'text/javascript'});
    w = new Worker(URL.createObjectURL(blob));
    w.onmessage = cb;
  } catch (e) { w = null; }
  return () => { clearInterval(id); if (w) w.terminate(); };
}
// 倒數：deadline 為絕對時間；onTick(remaining)、onWarn()、onEnd() 各自只會觸發一次（onTick 除外）
function countdown(deadline, {onTick, onWarn, onEnd, warnMs}){
  let warned = false, ended = false, stop = () => {};
  const tick = () => {
    if (ended) return;
    const left = deadline - now();
    if (onTick) onTick(left);
    if (!warned && warnMs && left <= warnMs && left > 0){ warned = true; if (onWarn) onWarn(); }
    if (left <= 0){ ended = true; stop(); if (onEnd) onEnd(); }
  };
  stop = ticker(tick);
  if (onTick) onTick(deadline - now());   // 頁面一出現就顯示剩餘時間
  return () => { ended = true; stop(); };
}
// 預覽模式（fast=1，研究者試跑用）：時間到不自動跳頁，改由研究者按右下角的按鈕；也可以隨時提早跳頁
function previewButton(el, go, label = '研究者：下一頁'){
  if (!FAST) return;
  const b = document.createElement('button');
  b.className = 'jspsych-btn preview-next'; b.type = 'button'; b.textContent = label; b.onclick = go;
  el.appendChild(b);
}
function endOrWait(go){
  if (!FAST) return go();
  const t = document.getElementById('tb-time'); if (t) t.textContent = '時間到（預覽模式：請按右下角按鈕）';
}
const timerBar = (label) => `<div class="timerbar" role="timer"><span class="tb-label">${label}</span><span class="tb-time" id="tb-time">--:--</span></div>`;
const setBar = (left) => { const t = document.getElementById('tb-time'); if (t) t.textContent = '剩餘 ' + mmss(left); };

// ---------- 基礎知識：每個部分開始時看一次，之後畫面左下角的按鈕可以隨時再打開 ----------
let prefaceOpens = 0;
function setPrefaceButton(textKey){
  let b = document.getElementById('preface-btn');
  if (!textKey){ if (b) b.remove(); return; }
  if (!b){ b = document.createElement('button'); b.id = 'preface-btn'; b.type = 'button'; b.textContent = '查看基礎知識'; document.body.appendChild(b); }
  b.onclick = () => {
    prefaceOpens++;
    const P = MATERIALS[textKey].preface;
    const m = document.createElement('div'); m.className = 'overlay'; m.id = 'preface-modal';
    m.innerHTML = `<div class="box modal-scroll"><h2>${esc(P.title)}</h2>${P.html}
      <div class="row-btns end"><button class="jspsych-btn primary" type="button" id="close-preface">關閉</button></div></div>`;
    document.body.appendChild(m);
    m.querySelector('#close-preface').onclick = () => m.remove();
  };
}

// ---------- 筆記區：同一部分的兩個學習步驟共用一份，測驗前收起 ----------
const NOTES = {};
let NOTES_W = 330;   // 筆記區寬度（px），受試者拖曳後在整個實驗中保留
function mountNotes(b){
  NOTES[b] = NOTES[b] || '';
  const p = document.createElement('aside'); p.id = 'notes'; p.className = 'notes';
  p.innerHTML = `<div class="notes-grip" title="左右拖曳，調整筆記寬度"></div><div class="notes-head"><b>我的筆記</b><button type="button" id="notes-toggle" class="notes-toggle" aria-expanded="true">收起</button></div>
    <p class="muted notes-tip">第 1、2 步共用這份筆記，會保留到這一部分的測驗前；測驗時看不到。</p>
    <textarea id="notes-text" placeholder="可以在這裡記下重點、例子或問題……">${esc(NOTES[b])}</textarea>`;
  document.body.appendChild(p); document.body.classList.add('with-notes');
  // 拖曳左邊的把手調整寬度；寬度在整個實驗中保留
  const grip = p.querySelector('.notes-grip');
  grip.addEventListener('pointerdown', ev => {
    ev.preventDefault(); grip.setPointerCapture(ev.pointerId); p.classList.add('dragging'); document.body.classList.add('notes-dragging');
    const move = e => { NOTES_W = Math.round(Math.min(Math.max(window.innerWidth - e.clientX, 220), Math.min(720, window.innerWidth * 0.6)));
      document.documentElement.style.setProperty('--notes-w', NOTES_W + 'px'); };
    const up = () => { grip.removeEventListener('pointermove', move); p.classList.remove('dragging'); document.body.classList.remove('notes-dragging'); };
    grip.addEventListener('pointermove', move); grip.addEventListener('pointerup', up, {once: true});
  });
  const ta = p.querySelector('#notes-text');
  ta.addEventListener('input', () => { NOTES[b] = ta.value; });
  p.querySelector('#notes-toggle').onclick = () => {
    const closed = p.classList.toggle('closed'); document.body.classList.toggle('with-notes', !closed);
    const btn = p.querySelector('#notes-toggle'); btn.textContent = closed ? '筆記' : '收起'; btn.setAttribute('aria-expanded', String(!closed));
  };
}
function unmountNotes(){ const p = document.getElementById('notes'); if (p) p.remove(); document.body.classList.remove('with-notes'); }

// ---------- jsPsych ----------
const jsPsych = initJsPsych({
  on_trial_start: (trial) => { resetCounters(); prefaceOpens = 0; setPrefaceButton(trial.prefaceText || null);
    unmountNotes(); if (trial.notesBlock) mountNotes(trial.notesBlock); },
  on_trial_finish: (data) => { data.blur_count = counters.blur; data.away_ms = flushAway(); data.preface_opens = prefaceOpens;
    if (document.getElementById('notes') && data.block) { data.notes_chars = (NOTES[data.block] || '').length; data.notes_text = NOTES[data.block] || ''; }
    unmountNotes();
    const m = document.getElementById('preface-modal'); if (m) m.remove(); },
});
jsPsych.data.addProperties({pid: PID, group: GROUP, group_source: GROUP_SRC, fast_mode: FAST ? 1 : 0, start_time: START_TIME});
const page = (html) => `<div class="box">${html}</div>`;

// 流程圖：一個部分的五個步驟，卡片樣式和「實驗流程」頁相同（藍色＝自己讀原文、橘色＝AI 階段、灰色＝其他）
const partLabel = (b, extra = '') => `<div class="label">第 ${b} 部分${extra ? '・' + extra : ''}</div>`;
const card = (cls, eyebrow, name, sub) => `<div class="pcard ${cls}"><small>${eyebrow}</small><b>${name}</b><span>${sub}</span></div>`;
const testSub = (sep = '・') => `${ITEMS.A.length} 題${sep}最多 ${minutes(CFG.TEST_SEC)}`;
function flowRow(blk){
  const order = blk.cond === 'self' ? ['read', 'ai'] : ['ai', 'read'];
  const arrow = '<div class="farrow" aria-hidden="true">→</div>';
  return `<div class="flow">${[
    card('base', '開始前', '基礎知識', '不計時'),
    card(order[0], '第 1 步', STEP_CARD[order[0]][0], STEP_CARD[order[0]][1] + '<br>' + STEP_CARD[order[0]][2]),
    card(order[1], '第 2 步', STEP_CARD[order[1]][0], STEP_CARD[order[1]][1] + '<br>' + STEP_CARD[order[1]][2]),
    card('base', '學習後', '測驗前判斷', '預估答對<br>幾題'),
    card('base', '最後', '測驗', testSub('<br>'))].join(arrow)}</div>`;
}

// 實驗流程頁的分岔線：依卡片實際的位置畫，從「基礎知識」分到兩個部分，再合到「測驗」
function drawForks(el){
  const br = el.querySelector('.branch'); if (!br) return;
  const rows = [...br.querySelectorAll('.pcards')], forks = br.querySelectorAll('svg.fork');
  if (rows.length !== 2 || forks.length !== 2) return;
  const box = br.querySelector('.bparts').getBoundingClientRect();
  if (!box.height) return;
  const [y1, y2] = rows.map(r => { const b = r.getBoundingClientRect(); return ((b.top + b.height / 2) - box.top) / box.height * 100; });
  forks[0].querySelector('path').setAttribute('d', `M0 50 C20 50 20 ${y1} 38 ${y1} M0 50 C20 50 20 ${y2} 38 ${y2}`);
  forks[1].querySelector('path').setAttribute('d', `M2 ${y1} C20 ${y1} 20 50 38 50 M2 ${y2} C20 ${y2} 20 50 38 50`);
}
window.addEventListener('resize', () => drawForks(document));

// 一般說明頁：一個按鈕
function infoPage(phase, html, btn = '繼續', extra = {}){
  return {type: jsPsychCustomPage, setup: (el, finish) => {
    const t0 = performance.now();
    el.innerHTML = `${page(html)}<div class="row-btns end"><button class="jspsych-btn primary" id="go" type="button">${btn}</button></div>`;
    if (el.querySelector('.branch')) requestAnimationFrame(() => drawForks(el));
    el.querySelector('#go').onclick = () => finish({phase, rt: Math.round(performance.now() - t0), ...extra});
  }};
}

// 表單頁：用瀏覽器內建的 required 驗證；多選題的值以「; 」串接
function formPage(phase, html, btn = '繼續', extra = {}){
  return {type: jsPsychCustomPage, setup: (el, finish) => {
    const t0 = performance.now();
    // 按鈕放在白色方框外的右下角，和說明頁一致
    el.innerHTML = `<form id="f" novalidate><div class="box form-grid">${html}</div><p class="err end" id="err" hidden>還有題目沒有回答，請檢查標示的地方。</p><div class="row-btns end"><button class="jspsych-btn primary" type="submit">${btn}</button></div></form>`;
    const f = el.querySelector('#f');
    // 「其他」選項：勾選時才需要填文字
    f.querySelectorAll('[data-other-for]').forEach(inp => {
      const box = f.querySelector(`#${inp.dataset.otherFor}`);
      const sync = () => { const on = inp.checked; box.disabled = !on; box.required = on; };
      f.querySelectorAll(`[name="${inp.name}"]`).forEach(x => x.addEventListener('change', sync)); sync();
    });
    f.addEventListener('submit', e => {
      e.preventDefault();
      // 至少勾一項的多選題
      let ok = f.checkValidity();
      f.querySelectorAll('[data-need-one]').forEach(g => {
        const any = g.querySelectorAll('input[type=checkbox]:checked').length > 0;
        g.classList.toggle('invalid', !any); if (!any) ok = false;
      });
      f.querySelectorAll('.q-block').forEach(b => {
        const bad = [...b.querySelectorAll('input,select,textarea')].some(x => !x.disabled && !x.checkValidity());
        b.classList.toggle('invalid', bad);
      });
      el.querySelector('#err').hidden = ok;
      if (!ok) return;
      const o = {};
      for (const [k, v] of new FormData(f).entries()) o[k] = (o[k] !== undefined) ? o[k] + '; ' + v : v;
      finish({phase, rt: Math.round(performance.now() - t0), ...extra, ...o});
    });
  }};
}
// 表單元件
const qb = (title, inner, note = '') => `<div class="q-block"><div class="q">${title}</div>${note ? `<div class="muted">${note}</div>` : ''}${inner}</div>`;
const radios = (name, opts, req = true) => `<div class="opts">${opts.map(([v, t], i) =>
  `<label><input type="radio" name="${name}" value="${esc(v)}" ${req && i === 0 ? 'required' : ''}> ${t}</label>`).join('')}</div>`;
const radiosOther = (name, opts, otherId) => `<div class="opts col">${opts.map(([v, t], i) =>
  `<label><input type="radio" name="${name}" value="${esc(v)}" ${i === 0 ? 'required' : ''} ${v === 'other' ? `data-other-for="${otherId}"` : ''}> ${t}</label>`).join('')}
  <input type="text" class="other" id="${otherId}" name="${otherId}" placeholder="請填寫" disabled></div>`;
const radiosCol = (name, opts, req = true) => radios(name, opts, req).replace('class="opts"', 'class="opts col"');
const checks = (name, opts, otherId) => `<div class="opts col" data-need-one>${opts.map(([v, t]) =>
  `<label><input type="checkbox" name="${name}" value="${esc(v)}" ${v === 'other' && otherId ? `data-other-for="${otherId}"` : ''}> ${t}</label>`).join('')}
  ${otherId ? `<input type="text" class="other" id="${otherId}" name="${otherId}" placeholder="請填寫" disabled>` : ''}</div>`;
function likert(name, n, left, right, req = true){
  return `<div class="likert-row"><span class="muted">${left}</span>${Array.from({length: n}, (_, i) =>
    `<label class="lk"><input type="radio" name="${name}" value="${i + 1}" ${req && i === 0 ? 'required' : ''}><span>${i + 1}</span></label>`).join('')}<span class="muted">${right}</span></div>`;
}
const textArea = (name, rows = 3, ph = '', req = false) => `<textarea name="${name}" rows="${rows}" placeholder="${esc(ph)}" ${req ? 'required' : ''}></textarea>`;

// ---------- 給 AI 的說明與文本（受試者複製後貼到自己的 AI） ----------
function aiPrompt(textKey){
  const O = OUTLINES[textKey];
  return [
    '你是協助我學習的 AI 助理。我正在學一份 Python 入門的學習文本，之後會考試。我現在看不到原文，只有下面這份大綱。',
    '請以大綱的範圍為主回答我的問題，可以用你自己的 Python 知識解釋和舉例。請用繁體中文（台灣用語）回答。',
    '請先回覆「收到」，然後等我提問。',
    '',
    '【大綱】',
    ...O.map(u => `${u.title}\n${u.md}`),
  ].join('\n');
}
async function copyText(t){
  try { await navigator.clipboard.writeText(t); return true; }
  catch (e) {
    const ta = document.createElement('textarea'); ta.value = t; document.body.appendChild(ta); ta.select();
    let ok = false; try { ok = document.execCommand('copy'); } catch (e2) {}
    ta.remove(); return ok;
  }
}

// ---------- 開場 ----------
const timeline = [];
timeline.push(infoPage('consent', `<h2>閱讀學習與 AI 的研究（前導研究）</h2>
  <p>這個研究想了解：學習新內容時，<b>在什麼時候使用 AI</b>，會怎麼影響學習的成效，以及你對自己學得好不好的判斷。</p>
  <h3>你會做什麼</h3>
  <ul>
    <li>閱讀兩份 Python 程式入門的文本，並搭配你自己的 AI 學習；每份讀完都有一份小測驗。</li>
    <li>全程約 <b>90 分鐘</b>，兩個部分之間可以稍微休息。</li>
    <li>每個學習步驟都有固定的時間，時間到會自動進入下一步，不能提早結束。</li>
  </ul>
  <h3>開始前請注意</h3>
  <ul>
    <li><b>請使用電腦（筆電或桌上型電腦）參加</b>，不要使用手機或平板。</li>
    <li>過程中會用到<b>你平常使用的 AI</b>（例如 ChatGPT、Gemini、Claude），請確認可以在另一個視窗登入使用。</li>
    <li><b>請不要安裝或執行 Python。</b>這個實驗看的是你對內容的理解，不需要寫過程式；所有題目只要讀懂內容、用推理就能作答。</li>
  </ul>
  <p class="muted">你的資料只用於研究，以編號 <b>${esc(PID)}</b> 儲存。你可以隨時關閉視窗退出。</p>`, '我同意參加'));

timeline.push({type: jsPsychCustomPage, setup: (el, finish) => {
  const t0 = performance.now();
  const support = 'Notification' in window;
  el.innerHTML = page(`<h2>開啟時間提醒</h2>
    <p>使用 AI 的時候，你會在另一個視窗操作。時間快到和時間到的時候，這個頁面會<b>發出提示音</b>，並<b>跳出通知</b>提醒你回來。</p>
    <p>請按下面的按鈕。瀏覽器詢問是否允許通知時，請選「<b>允許</b>」。按下後應該會聽到兩聲提示音。</p>
    <div class="row-btns"><button class="jspsych-btn" id="enable" type="button">開啟提醒並測試</button></div>
    <p id="status" class="muted"></p>
    <div id="after" hidden>${qb('你有聽到提示音嗎？', radios('heard_beep', [['yes', '有聽到'], ['no', '沒有聽到']]))}
      <p class="muted">如果沒有聽到，請把電腦音量調大後再按一次按鈕。</p></div>`)
    + `<div class="row-btns end"><button class="jspsych-btn primary" id="go" type="button" disabled>繼續</button></div>`;
  let perm = support ? Notification.permission : 'unsupported';
  const status = el.querySelector('#status');
  el.querySelector('#enable').onclick = async () => {
    Alerter.initAudio(); Alerter.beep(2);
    if (support && Notification.permission === 'default'){
      try { perm = await Notification.requestPermission(); } catch (e) { perm = Notification.permission; }
    } else if (support) perm = Notification.permission;
    if (perm === 'granted') { Alerter.notify('提醒已開啟', '時間到時，會用這種通知提醒你。'); status.textContent = '通知已開啟。'; }
    else status.textContent = '這個瀏覽器沒有開啟通知，時間到時會改用提示音和分頁標題閃爍提醒，請保持音量開啟。';
    el.querySelector('#after').hidden = false;
  };
  el.querySelector('#after').addEventListener('change', () => { el.querySelector('#go').disabled = false; });
  el.querySelector('#go').onclick = () => {
    const h = el.querySelector('input[name=heard_beep]:checked');
    finish({phase: 'alert_setup', rt: Math.round(performance.now() - t0), notif_permission: perm,
            secure_context: window.isSecureContext ? 1 : 0, heard_beep: h ? h.value : ''});
  };
}});

timeline.push(infoPage('ai_prep', `<h2>準備你的 AI</h2>
  <ol>
    <li>請在<b>另一個瀏覽器視窗</b>打開你平常使用的 AI，並確認已經登入。<b>請只選一個 AI，兩個部分都使用同一個。</b></li>
    <li>建議把 AI 視窗和這個頁面<b>左右並排</b>，這樣可以一直看到剩餘時間。</li>
    <li>如果 AI 有「記憶」或「自訂指令」功能，可以的話請先關閉，或使用新的對話。</li>
  </ol>
  <p class="muted">只有在「AI 階段」才可以使用 AI；自己讀原文和測驗時，請不要使用 AI、搜尋或執行程式。</p>`, '準備好了'));

// 卡片說明分兩段：做什麼、多久。每部分開頭的卡片較窄，分兩行；實驗流程頁用「・」接成一行
const STEP_CARD = {read: ['自己讀原文', '自己閱讀文本', minutes(CFG.STEP_SEC)], ai: ['AI 階段', '看大綱、向 AI 提問', minutes(CFG.STEP_SEC)]};
function partRow(blk, i){
  const o = blk.cond === 'self' ? ['read', 'ai'] : ['ai', 'read'];
  return `<div class="prow"><div class="plabel">第 ${i + 1} 部分：${esc(MATERIALS[blk.text].title)}</div><div class="pcards">${o.map((s, k) =>
    card(s, `第 ${k + 1} 步`, STEP_CARD[s][0], STEP_CARD[s][1] + '・' + STEP_CARD[s][2])).join('')}</div></div>`;
}
const SPLIT_SVG = `<svg class="fork" viewBox="0 0 40 100" preserveAspectRatio="none" aria-hidden="true">
  <path d="M0 50 C20 50 20 28 38 28 M0 50 C20 50 20 81 38 81" fill="none" stroke="#8a96a3" stroke-width="2" vector-effect="non-scaling-stroke"/></svg>`;
const MERGE_SVG = `<svg class="fork" viewBox="0 0 40 100" preserveAspectRatio="none" aria-hidden="true">
  <path d="M2 28 C20 28 20 50 38 50 M2 81 C20 81 20 50 38 50" fill="none" stroke="#8a96a3" stroke-width="2" vector-effect="non-scaling-stroke"/></svg>`;
timeline.push(infoPage('overview', `<h2>實驗流程</h2>
  <p>實驗分成兩個部分，各讀一份 <b>Python 程式入門</b>的文本，兩份主題不同（不需要寫過程式）。兩個部分的流程一樣，<b>只差在學習兩步的順序</b>：</p>
  <div class="branch">
    ${card('base side', '開始前', '基礎知識', '不計時')}
    ${SPLIT_SVG}
    <div class="bparts">${BLOCKS.map(partRow).join('')}</div>
    ${MERGE_SVG}
    ${card('base side', '學習後', '測驗前判斷<br>→ 測驗', testSub('<br>'))}
  </div>
  <ul class="legend">
    <li><span class="dot read"></span><span><b>自己讀原文</b>：閱讀文本，這段時間不能使用 AI。</span></li>
    <li><span class="dot ai"></span><span><b>AI 階段</b>：看不到原文。頁面上有一份<b>研究者事先用 AI 根據文本生成的大綱</b>（每個人都一樣），你可以直接複製給自己的 AI，再自由提問。</span></li>
    <li><span class="dot base"></span><span><b>筆記區</b>：學習的兩步共用畫面右側的筆記區，筆記會保留到這一部分的測驗前，測驗時看不到。</span></li>
  </ul>
  <p class="muted">學習的兩步各有固定時間，時間到會自動進入下一步。基礎知識之後可以隨時用畫面左下角的按鈕再打開。測驗時不能使用 AI 或其他工具。</p>`, '開始第 1 部分'));

// ---------- 各部分 ----------
const ITEM_LOG = [];

function prefacePage(b, blk){
  const M = MATERIALS[blk.text];
  return {type: jsPsychCustomPage, setup: (el, finish) => {
    const t0 = now();
    const first = blk.cond === 'self' ? '自己讀原文' : 'AI 階段';
    el.innerHTML = page(`${partLabel(b)}<h2>${esc(M.preface.title)}</h2>${M.preface.html}
      <p class="muted">這些是讀懂文本需要的前置知識，不會出現在測驗裡。之後畫面左下角的「查看基礎知識」按鈕可以隨時再打開。</p>`)
      + `<div class="row-btns end"><button class="jspsych-btn primary" id="go" type="button">我準備好了，開始第 1 步（${first}）</button></div>`;
    el.querySelector('#go').onclick = () => finish({phase: 'preface', block: b, text: blk.text, cond: blk.cond, duration_ms: now() - t0});
  }};
}

function readingPage(b, blk, stepIdx){
  const M = MATERIALS[blk.text];
  return {type: jsPsychCustomPage, setup: (el, finish) => {
    const t0 = now();
    el.innerHTML = timerBar(`第 ${b} 部分・第 ${stepIdx} 步：自己讀原文（不能使用 AI）`) + `<div class="reader" id="reader">
      <div class="box">${partLabel(b, `第 ${stepIdx} 步：自己讀原文`)}<h2>${esc(M.title)}</h2><p class="muted">請自己閱讀，不要使用 AI。時間到會自動進入下一步。</p></div>
      ${M.units.map((u, i) => `<section class="box unit" data-unit="${u.unit}"><h2>單元${UNIT_ZH[i]}：${esc(u.name)}</h2>${u.html}</section>`).join('')}
    </div>
      <div class="banner" id="warn" hidden>還剩 1 分鐘</div>`;
    const done = (skipped) => { stopTimer();
      finish({phase: 'read', block: b, text: blk.text, cond: blk.cond, step: stepIdx, duration_ms: now() - t0, preview_skip: skipped ? 1 : 0}); };
    const stopTimer = countdown(t0 + ms(CFG.STEP_SEC), {
      warnMs: ms(CFG.WARN_BEFORE_SEC),
      onTick: setBar,
      onWarn: () => { el.querySelector('#warn').hidden = false; Alerter.beep(1); },
      onEnd: () => { el.querySelector('#warn').hidden = true; endOrWait(() => done(false)); },
    });
    previewButton(el, () => done(true));
  }};
}

function aiPage(b, blk, stepIdx){
  const O = OUTLINES[blk.text], M = MATERIALS[blk.text];
  const prompt = aiPrompt(blk.text);
  return {type: jsPsychCustomPage, setup: (el, finish) => {
    const t0 = now();
    let timeUpAt = null;
    el.innerHTML = timerBar(`第 ${b} 部分・第 ${stepIdx} 步：AI 階段（看不到原文）`) + `<div class="reader">
      ${page(`${partLabel(b, `第 ${stepIdx} 步：AI 階段`)}<h2>${esc(M.title)}</h2>
        <ol>
          <li>到你的 AI 視窗，<b>開一個新的對話</b>。</li>
          <li>按下面的按鈕，複製「給 AI 的說明與大綱」，<b>貼到 AI 的對話框並送出</b>。</li>
          <li>先看下面的大綱，然後自由向 AI 提問，直到時間結束。</li>
        </ol>
        <p>下面的<b>大綱是研究者事先用 AI 根據這份文本生成的</b>，每位參與者看到的都一樣。複製的內容就是這份大綱加上一段簡短說明，你可以直接拿大綱裡的內容問你的 AI。</p>
        <div class="row-btns"><button class="jspsych-btn primary" id="copy" type="button">複製給 AI 的說明與大綱</button><span id="copied" class="muted"></span></div>
        <details><summary class="muted">如果複製按鈕沒有反應，請點這裡，手動全選複製</summary><textarea id="prompt-box" rows="6" readonly>${esc(prompt)}</textarea></details>
        <p class="muted">這段時間請不要另外搜尋或查看原文。時間快到和時間到的時候，這個頁面會發出提示音和通知。</p>`)}
      <div class="box outline"><h2>大綱</h2>${O.map(u => `<h3>${esc(u.title)}</h3>${u.html}`).join('')}</div></div>
      <div class="banner" id="warn" hidden>還剩 1 分鐘，請準備回到這個頁面</div>
      <div class="overlay" id="over" hidden><div class="box"><h2>時間到</h2><p>請停止使用 AI，回到這個頁面。</p>
        <div class="row-btns end">${FAST ? '<button class="jspsych-btn" id="peek" type="button">預覽模式：關閉提示，繼續看這一頁</button>' : ''}<button class="jspsych-btn primary" id="back" type="button">我回來了，繼續</button></div></div></div>`;
    if (FAST) el.querySelector('#peek').onclick = () => { el.querySelector('#over').hidden = true; Alerter.stopRepeat(); Alerter.stopFlash(); endOrWait(() => {}); };
    el.querySelector('#copy').onclick = async () => {
      const ok = await copyText(prompt);
      el.querySelector('#copied').textContent = ok ? '已複製，請到 AI 視窗貼上' : '複製失敗，請用下方的文字框手動複製';
      if (!ok) el.querySelector('details').open = true;
    };
    const stopTimer = countdown(t0 + ms(CFG.STEP_SEC), {
      warnMs: ms(CFG.WARN_BEFORE_SEC),
      onTick: setBar,
      onWarn: () => { el.querySelector('#warn').hidden = false; Alerter.beep(2);
        Alerter.notify('AI 階段還剩 1 分鐘', '請準備回到實驗頁面。'); },
      onEnd: () => {
        timeUpAt = now();
        el.querySelector('#warn').hidden = true; el.querySelector('#over').hidden = false;
        Alerter.beep(3); Alerter.startRepeat(); Alerter.flashTitle('⏰ 時間到，請回來');
        Alerter.notify('時間到', '請停止使用 AI，回到實驗頁面。', true);
      },
    });
    const done = (skipped) => {
      stopTimer(); Alerter.stopRepeat(); Alerter.stopFlash();
      const end = timeUpAt || now();
      finish({phase: 'ai', block: b, text: blk.text, cond: blk.cond, step: stepIdx, duration_ms: end - t0,
              return_latency_ms: timeUpAt ? now() - timeUpAt : '', preview_skip: skipped ? 1 : 0});
    };
    el.querySelector('#back').onclick = () => done(false);
    previewButton(el, () => done(!timeUpAt));
  }};
}

function afterReading(b, blk){
  return formPage('read_report', `${partLabel(b)}<h2>剛才的閱讀</h2>
    ${qb('時間結束時，你大約讀到哪裡？', radiosCol('read_progress', [
      ['u1', '讀到單元一'], ['u2', '讀到單元二'], ['u3', '讀到單元三'], ['u4', '讀到單元四'], ['all', '剛好全部讀完'], ['reread', '全部讀完，而且有回頭重看']]))}
`,
    '繼續', {block: b, text: blk.text, cond: blk.cond});
}

function judgmentPage(b, blk){
  const M = MATERIALS[blk.text], n = ITEMS[blk.text].length;
  return formPage('judgment', `${partLabel(b)}<h2>測驗前的判斷</h2>
    <p>接下來是這份文本的測驗，共 ${n} 題選擇題。開始之前，請先回答：</p>
    ${qb(`你預期自己 ${n} 題中能答對幾題？`, `<div><input type="number" name="pred_total" min="0" max="${n}" required> / ${n}</div>`)}
    ${M.units.map((u, i) => qb(`你覺得自己對「單元${UNIT_ZH[i]}：${esc(u.name)}」的理解程度如何？`,
      likert('und_u' + u.unit, 7, '完全不理解', '完全理解'))).join('')}`,
    '繼續', {block: b, text: blk.text, cond: blk.cond});
}

// 測驗結束後馬上問這一部分的難度與時間
function postTestPage(b, blk){
  const sect = (title, inner) => `<section class="sect"><h3>${title}</h3>${inner}</section>`;
  return formPage('post_test', `${partLabel(b)}<h2>回想剛才的文本和題目</h2>
    <p class="muted">請回想剛才這一部分（${esc(MATERIALS[blk.text].title)}）的閱讀和測驗。</p>
    ${sect('難度',
      qb('文本讀起來的難度', likert('diff_read', 7, '非常簡單', '非常困難')) +
      qb('測驗題目的難度', likert('diff_test', 7, '非常簡單', '非常困難')) +
      qb('有沒有特別難、或看不懂的地方？（選填）', textArea('diff_comment', 2, '例如：哪一個單元、哪一種題目')))}
    ${sect('時間',
      qb('「自己讀原文」的時間夠嗎？', likert('time_read', 5, '非常不夠', '非常足夠')) +
      qb('「AI 階段」的時間夠嗎？', likert('time_ai', 5, '非常不夠', '非常足夠')) +
      qb('測驗的時間夠嗎？', likert('time_test', 5, '非常不夠', '非常足夠')) +
      qb('關於時間，有沒有想補充的？（選填）', textArea('time_comment', 2, '例如：哪一步太長或太短')))}
    ${sect('熟悉度',
      qb('實驗之前，你對這份文本的內容熟悉嗎？', radios('familiar', [['none', '完全沒學過'], ['some', '看過一些'], ['well', '已經很熟']])))}`,
    '繼續', {block: b, text: blk.text, cond: blk.cond});
}

function testBlock(b, blk){
  const state = {deadline: null, timeUp: false, shown: 0};
  const items = CFG.SHUFFLE_ITEMS ? jsPsych.randomization.shuffle(ITEMS[blk.text]) : ITEMS[blk.text].slice();
  const n = items.length;
  const tl = [];
  tl.push({type: jsPsychCustomPage, setup: (el, finish) => {
    el.innerHTML = page(`${partLabel(b)}<h2>測驗</h2>
      <p>共 ${n} 題選擇題，最多 ${minutes(CFG.TEST_SEC)}。每一題請先選答案，再評估你有多少信心答對。</p>
      <p>每題下方有計算區，可以寫下追蹤過程或筆記（不計分）。送出後不能回到上一題。</p>
      <p><b>請不要使用 AI、搜尋或執行程式。</b>時間到時，還沒作答的題目就不會出現。</p>`)
      + `<div class="row-btns end"><button class="jspsych-btn primary" id="go" type="button">開始測驗</button></div>`;
    el.querySelector('#go').onclick = () => { state.deadline = now() + ms(CFG.TEST_SEC); finish({phase: 'test_intro', block: b, text: blk.text, cond: blk.cond}); };
  }});
  items.forEach((it, pos) => {
    const rec = {pid: PID, group: GROUP, block: b, text: blk.text, cond: blk.cond, item_id: it.id, position: pos + 1,
      level: it.level, primary_unit: it.primary_unit, units: it.units.join('+'), kind: it.kind, correct_answer: it.answer,
      response: '', correct: '', confidence: '', conf_moved: 0, rt_ms: '', active_rt_ms: '', away_ms: '', blur_count: '', preface_opens: '',
      scratch: '', status: 'not_reached'};
    ITEM_LOG.push(rec);
    tl.push({
      conditional_function: () => !state.timeUp,
      timeline: [{type: jsPsychCustomPage, prefaceText: blk.text, setup: (el, finish) => {
        state.shown++;
        const t0 = performance.now();
        el.innerHTML = timerBar(`第 ${b} 部分・測驗 第 ${pos + 1} / ${n} 題`) + `<div class="reader"><form class="box item" id="f" novalidate>
          <div class="stem">${it.stem_html}</div>
          <div class="mc">${it.options.map(o => `<label class="mc-opt"><input type="radio" name="ans" value="${o.key}"><span class="mc-key">(${o.key})</span><span class="mc-body">${o.html}</span></label>`).join('')}</div>
          <label class="q" for="scratch">計算區<span class="muted">（不計分）</span></label>
          <textarea class="scratch" id="scratch" name="scratch" rows="4" spellcheck="false"></textarea>
          <div class="conf"><label class="q" for="conf">你有多少信心答對這一題？</label>
            <input type="range" id="conf" name="conf" min="${CFG.CONF_MIN}" max="${CFG.CONF_MAX}" step="${CFG.CONF_STEP}" value="50">
            <div class="conf-scale"><span>${CFG.CONF_MIN}%</span><span id="conf-val" class="muted">請拖曳滑桿</span><span>${CFG.CONF_MAX}%</span></div></div>
          <div class="row-btns end"><button class="jspsych-btn primary" type="submit">送出，下一題</button></div>
          <p class="err" id="err" hidden></p></form></div>`;
        const f = el.querySelector('#f'), conf = el.querySelector('#conf');
        let moved = false;
        conf.addEventListener('input', () => { moved = true; el.querySelector('#conf-val').textContent = conf.value + '%'; });
        const record = (status) => {
          const sel = f.querySelector('input[name=ans]:checked');
          const rt = Math.round(performance.now() - t0), away = flushAway();
          Object.assign(rec, {response: sel ? sel.value : '', correct: sel ? (sel.value === it.answer ? 1 : 0) : '',
            confidence: moved ? +conf.value : '', conf_moved: moved ? 1 : 0, rt_ms: rt, away_ms: away,
            active_rt_ms: Math.max(0, rt - away), blur_count: counters.blur, preface_opens: prefaceOpens, scratch: f.scratch.value, status});
          stopTimer();
          finish({phase: 'test_item', block: b, text: blk.text, cond: blk.cond, item_id: it.id, position: pos + 1,
                  response: rec.response, correct: rec.correct, confidence: rec.confidence, status});
        };
        const stopTimer = countdown(state.deadline, {onTick: setBar, onEnd: () => endOrWait(() => { state.timeUp = true; record('time_up'); })});
        previewButton(el, () => record('preview_skip'), '研究者：跳過這題');
        f.addEventListener('submit', e => {
          e.preventDefault();
          const sel = f.querySelector('input[name=ans]:checked');
          const msg = !sel ? '請先選擇一個答案。' : !moved ? '請拖曳滑桿，評估你有多少信心答對（50% 也請拖曳確認）。' : '';
          const err = el.querySelector('#err'); err.textContent = msg; err.hidden = !msg;
          if (!msg) record('answered');
        });
      }}],
    });
  });
  tl.push({conditional_function: () => state.timeUp, timeline: [infoPage('test_time_up',
    `${partLabel(b)}<h2>測驗時間到</h2><p>這份測驗的時間已經結束，還沒作答的題目不會再出現。</p>`, '繼續', {block: b, text: blk.text, cond: blk.cond})]});
  return tl;
}

BLOCKS.forEach((blk, i) => {
  const b = i + 1, M = MATERIALS[blk.text];
  const order = blk.cond === 'self' ? ['read', 'ai'] : ['ai', 'read'];
  const stepName = {read: '自己讀原文（不能使用 AI）', ai: 'AI 階段：看大綱，並用你的 AI 提問（看不到原文）'};
  timeline.push(infoPage('block_intro', `${partLabel(b)}<h2>${esc(M.title)}</h2>
    ${flowRow(blk)}
    ${b === 2 ? '<p><b>注意：這一部分第 1、2 步的順序和第 1 部分相反。</b>文本也不同，<b>AI 階段請開一個新的對話</b>，不要沿用第 1 部分的對話。</p>' : ''}
    <p class="muted">下一頁是基礎知識，不計時，看完再按按鈕開始第 1 步。</p>`, '繼續', {block: b, text: blk.text, cond: blk.cond}));
  timeline.push(prefacePage(b, blk));
  const withPreface = tr => Object.assign(tr, {prefaceText: blk.text});
  const learn = tr => Object.assign(tr, {prefaceText: blk.text, notesBlock: b});   // 學習步驟：可看基礎知識、可寫筆記
  order.forEach((s, k) => {
    if (s === 'read'){ timeline.push(learn(readingPage(b, blk, k + 1))); timeline.push(afterReading(b, blk)); }
    else timeline.push(learn(aiPage(b, blk, k + 1)));
    if (k === 0) timeline.push(infoPage('step_break', `${partLabel(b)}<h2>第 1 步結束</h2><p>接下來是第 2 步：${stepName[order[1]]}。</p>
      ${order[1] === 'read' ? '<p><b>請先離開 AI 視窗</b>，接下來不能使用 AI。</p>' : '<p>請準備好你的 AI 視窗。</p>'}
      <p class="muted">按下「開始」後就會開始計時。</p>`, '開始', {block: b, text: blk.text, cond: blk.cond}));
  });
  timeline.push(withPreface(judgmentPage(b, blk)));
  testBlock(b, blk).forEach(t => timeline.push(t));
  timeline.push(postTestPage(b, blk));
  if (b === 1) timeline.push(infoPage('break', `<h2>第 1 部分結束</h2><p>可以稍微休息一下。準備好之後，請按「繼續」開始第 2 部分。</p>`, '繼續'));
});

// ---------- 結束問卷 ----------
const AI_TOOLS = [['chatgpt', 'ChatGPT'], ['gemini', 'Gemini'], ['claude', 'Claude'], ['notebooklm', 'NotebookLM'], ['other', '其他']];
timeline.push(formPage('survey_ai', `<h2>問卷：你使用的 AI</h2>
  ${qb('這次實驗中，你使用了哪個 AI？', radiosOther('ai_tool', AI_TOOLS, 'ai_tool_other'))}
  ${qb('你使用的是免費版還是付費版？', radios('ai_plan', [['free', '免費版'], ['paid', '付費版'], ['unsure', '不確定']]))}
  ${qb('如果知道，請填寫使用的模型名稱（選填）', '<input type="text" name="ai_model" placeholder="例如 GPT-5、Gemini 2.5 Pro">')}
  ${qb('你平常多常使用 AI 學習或做作業？', radios('ai_freq', [['never', '從不'], ['monthly', '每月幾次'], ['weekly', '每週幾次'], ['daily', '幾乎每天']]))}`));

const TIMING = [['ai', '先用 AI，再自己讀原文'], ['self', '先自己讀原文，再用 AI'], ['same', '差不多']];
timeline.push(formPage('survey_timing', `<h2>問卷：兩種使用 AI 的時機</h2>
  <p class="muted">這次你兩種順序都經歷過：一部分是「先用 AI，再自己讀原文」，另一部分是「先自己讀原文，再用 AI」。</p>
  ${qb('哪一種順序讓你覺得學習過程<b>最流暢</b>？', radiosCol('timing_smooth', TIMING))}
  ${qb('哪一種順序讓你覺得<b>學到最多</b>？', radiosCol('timing_learned', TIMING))}
  ${qb('哪一種順序讓你在測驗時<b>比較有把握</b>？', radiosCol('timing_confident', TIMING))}
  ${qb('除了上面這些，這兩種順序還帶給你哪些不同的學習感受或經驗？', textArea('timing_experience', 3, '', true),
    '例如：哪一段比較吃力或輕鬆、專注程度、對內容的印象、使用 AI 的方式有沒有不同。沒有的話請填「無」。')}
  ${qb('你覺得怎麼搭配 AI 學習，最能讓你<b>學會內容</b>，也最能讓你<b>清楚知道自己學得好不好</b>？', textArea('timing_best_practice', 3, '', true),
    '可以談什麼時候用 AI、怎麼問、怎麼確認自己真的懂了。不限於這次實驗的兩種順序；沒有想法的話請填「無」。')}`));

timeline.push(formPage('survey_background', `<h2>問卷：程式背景</h2>
  <section class="sect"><h3>一般的程式經驗</h3>
  ${qb('你寫過程式嗎？', radiosCol('coding_exp', [['none', '完全沒有'], ['little', '自學過一點'], ['course', '修過程式課'], ['regular', '經常寫程式']]))}
  ${qb('除了 Python，你學過其他程式語言嗎？', radiosOther('other_lang', [['no', '沒有'], ['other', '有']], 'other_lang_which'), '如果有，請寫出是哪些語言，例如 C、Java、R。')}
  </section>
  <section class="sect"><h3>Python 的經驗</h3>
  ${qb('你對 Python 的熟悉程度', radiosCol('python_level', [['none', '完全沒接觸過'], ['seen', '看過，但沒寫過'], ['basic', '寫過簡單的程式'], ['comfortable', '可以自己寫完整的小程式'], ['proficient', '很熟練']]))}
  ${qb('你曾經修過 Python 的課程嗎？（包括線上課程）', radios('python_course', [['no', '沒有'], ['yes', '有']]))}
  ${qb('你曾經用 Python 完成過專案嗎？', radiosCol('python_project', [['no', '沒有'], ['yes_noai', '有，沒有用 AI 協助'], ['yes_ai', '有，有用 AI 協助']]), '例如作業、報告、研究或工作上的程式。')}
  </section>`));

timeline.push(formPage('survey_final', `<h2>問卷：對實驗的想法</h2>
  ${qb('對這個實驗有沒有其他想法或建議？（選填）', textArea('comments', 4, '例如：說明不清楚的地方、操作上的問題、時間安排'))}`, '送出'));

// ---------- 存檔 ----------
const csvq = v => { const s = String(v ?? ''); return /[",\n\r]/.test(s) ? '"' + s.replace(/"/g, '""') + '"' : s; };
const toCSV = rows => { if (!rows.length) return ''; const cols = Object.keys(rows[0]); return [cols.join(','), ...rows.map(r => cols.map(c => csvq(r[c])).join(','))].join('\n'); };
const itemCSV = () => toCSV(ITEM_LOG);
const stamp = () => new Date().toISOString().replace(/[:.]/g, '-');
const fname = kind => `${FAST ? 'PREVIEW_' : ''}${PID}_g${GROUP}_${kind}`;   // 預覽模式的檔名加上 PREVIEW_，和正式資料分開
const downloadCSV = (name, text) => { const a = document.createElement('a');
  a.href = URL.createObjectURL(new Blob(['﻿' + text], {type: 'text/csv'})); a.download = name;
  document.body.appendChild(a); a.click(); a.remove(); };

// 上傳到研究者的 Google 雲端硬碟（Apps Script）；失敗會重試，最後仍失敗就下載到這台電腦
async function uploadCSV(files){
  const body = JSON.stringify({pid: PID, group: GROUP, fast: FAST ? 1 : 0, files});
  for (let i = 0; i < 3; i++){
    try {
      const ctl = new AbortController(), timer = setTimeout(() => ctl.abort(), 30000);
      const r = await fetch(CFG.SAVE_URL, {method: 'POST', headers: {'Content-Type': 'text/plain;charset=utf-8'}, body, signal: ctl.signal});
      clearTimeout(timer);
      const j = await r.json();
      if (j.ok) return true;
    } catch (e) { /* 網路錯誤或逾時：等一下再試 */ }
    await new Promise(res => setTimeout(res, 2000));
  }
  return false;
}

timeline.push({type: jsPsychCustomPage, setup: async (el) => {
  const s = stamp();
  const files = [['raw', jsPsych.data.get().csv()], ['items', itemCSV()]]
    .map(([k, csv]) => ({name: `${fname(k)}_${s}.csv`, csv}));
  const end = (msg) => { window.onbeforeunload = null;
    el.innerHTML = page(`<h2>實驗結束，謝謝你的參與！</h2>${msg}<p class="muted">你現在可以關閉這個視窗。</p>`); };
  const fallback = (why) => { files.forEach(f => downloadCSV(f.name, f.csv));
    end(`${why}<p>瀏覽器已下載兩個資料檔（檔名開頭是 <b>${esc(PID)}</b>），請傳給研究者。</p>`); };
  if (!CFG.SAVE_URL) return fallback('');
  el.innerHTML = page('<h2>資料上傳中</h2><p>請稍候，<b>不要關閉視窗</b>……</p>');
  if (await uploadCSV(files)) end('<p>資料已經上傳完成。</p>');
  else fallback('<p>資料沒有上傳成功（可能是網路問題）。</p>');
}});

window.onbeforeunload = (e) => { e.preventDefault(); e.returnValue = ''; return ''; };
window.__debug = {jsPsych, ITEM_LOG, PID, GROUP, BLOCKS, itemCSV, aiPrompt};
jsPsych.run(timeline);
})();
