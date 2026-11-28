// =====================================================================
// 研究者設定頁：網址沒有帶 group 參數時顯示。
// 選好之後，以帶齊參數的網址重新載入，直接進入實驗；也可以產生受試者連結。
// =====================================================================
(function(){
  const q = new URLSearchParams(location.search);
  if (q.get('group') === '1' || q.get('group') === '2') { window.NEED_SETUP = false; return; }
  window.NEED_SETUP = true;
  const radio = (name, opts, def) => opts.map(([v, t, sub]) =>
    `<label class="opt"><input type="radio" name="${name}" value="${v}" ${v === def ? 'checked' : ''}><span><b>${t}</b>${sub ? `<small>${sub}</small>` : ''}</span></label>`).join('');
  document.addEventListener('DOMContentLoaded', () => {
    document.body.innerHTML = `<div class="setup"><div class="box">
      <h2>研究者設定</h2>
      <p class="muted">這一頁只給研究者使用。選好後按「開始實驗」，或產生連結給受試者。</p>
      <form id="setup-form" class="form-grid">
        <fieldset><legend>組別</legend><div class="opts col">${radio('group', [
          ['1', '組 1', '文本 A：先自己後 AI → 文本 B：先 AI 後自己'],
          ['2', '組 2', '文本 A：先 AI 後自己 → 文本 B：先自己後 AI'],
          ['random', '隨機分派', '電腦各以 50% 機率決定；人數少時建議由研究者輪流指定']], '1')}</div></fieldset>
        <div><label class="q" for="pid">受試者編號</label><br>
          <input type="text" id="pid" name="pid" placeholder="例如 P01；留空會自動產生" autocomplete="off"></div>
        <fieldset><legend>測試模式</legend><div class="opts col">
          <label class="opt"><input type="checkbox" name="fast" value="1"><span><b>預覽模式</b><small>計時縮短為 1/60（12 分鐘變 12 秒）；時間到不會自動跳頁，由研究者按右下角的按鈕前進，也可以提早跳頁。只給研究者試跑用</small></span></label></div></fieldset>
        <div class="row-btns">
          <button type="submit" class="jspsych-btn primary">開始實驗</button>
          <button type="button" class="jspsych-btn" id="make-link">產生受試者連結</button>
        </div>
        <div id="link-box" hidden><label class="q" for="link">受試者連結（打開後直接進入實驗）</label>
          <textarea id="link" rows="3" readonly></textarea>
          <button type="button" class="jspsych-btn" id="copy-link">複製連結</button> <span id="copied" class="muted"></span></div>
      </form></div></div>`;
    const form = document.getElementById('setup-form');
    const resolve = () => {
      const f = new FormData(form);
      let g = f.get('group');
      const p = new URLSearchParams();
      if (g === 'random') { g = Math.random() < 0.5 ? '1' : '2'; p.set('group_src', 'random'); }
      p.set('group', g);
      const pid = (f.get('pid') || '').trim(); if (pid) p.set('pid', pid);
      if (f.get('fast')) p.set('fast', '1');
      return p;
    };
    form.addEventListener('submit', e => { e.preventDefault(); location.search = resolve().toString(); });
    document.getElementById('make-link').onclick = () => {
      const p = resolve();
      document.getElementById('link').value = location.href.split('?')[0] + '?' + p.toString();
      document.getElementById('link-box').hidden = false;
      document.getElementById('copied').textContent = p.get('group_src') ? `（已隨機決定：組 ${p.get('group')}）` : '';
    };
    document.getElementById('copy-link').onclick = async () => {
      const t = document.getElementById('link');
      try { await navigator.clipboard.writeText(t.value); document.getElementById('copied').textContent = '已複製'; }
      catch (err) { t.select(); document.getElementById('copied').textContent = '請按 Ctrl+C（Mac：⌘+C）複製'; }
    };
  });
})();
