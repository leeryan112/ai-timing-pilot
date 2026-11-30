// ===== 實驗設定（研究者可修改） =====
window.CONFIG = {
  // 各步驟的時間（秒）。網址加上 fast=1 時，所有時間縮短為 1/60（研究者測試用）。
  // 基礎知識不計時：參與者看完自己按下一頁，之後可用左下角按鈕隨時再打開（停留時間記在 duration_ms）
  STEP_SEC: 600,           // 閱讀步、AI 步，各 10 分鐘
  TEST_SEC: 720,           // 每份測驗的時間上限，12 分鐘
  WARN_BEFORE_SEC: 60,     // 結束前多久提醒一次

  // 信心量尺
  CONF_MIN: 0, CONF_MAX: 100, CONF_STEP: 1,

  // 測驗題目是否隨機排列（每位受試者順序不同；紀錄中會保留出現位置）
  SHUFFLE_ITEMS: true,

  // 資料上傳網址：Google Apps Script 部署後得到的「網頁應用程式」網址（https://script.google.com/macros/s/…/exec）。
  // 設定步驟見 上線步驟.md。留空時，結束後把 CSV 下載到受試者的電腦。
  SAVE_URL: 'https://script.google.com/macros/s/AKfycbw7J5OqnCYigZbtRPkcbNndgsX6YUh-KGWzWaLvZogHy2ihganq2s7n1c8XgVd8tnVBaA/exec',
};
