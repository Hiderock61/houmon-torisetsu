// =============================================
// 訪問前トリセツ v0.1 — script.js
// ※ このファイルには架空データのみを使用しています
// =============================================

const users = [
  {
    id: "A",
    label: "Aさん",
    time: "9:30",
    area: "方南エリア",
    purpose: "朝の様子確認・服薬声かけ",
    icons: ["🌅 朝不安", "💬 雑談から", "🥤 水分"],
    obachan: "Aさんは、いきなり確認から入るより、まず朝の様子をゆっくり聞くと話しやすいですよ。",
    features: "朝は不安が強い。いきなり確認事項に入ると身構えやすい。",
    howToTalk: "天気、朝ごはん、近所の話から入る。",
    dislike: "急かされること、質問攻め。",
    caution: "表情が硬い時は質問を減らす。",
    familyMemo: "大きな変化があれば事業所へ共有。",
    lastTime: "会話少なめ。水分少なめ。",
    todayCheck: "表情、水分、会話量、前回との差。",
    firstWord: "「おはようございます。今日は少し暑いですね。朝はどうでした？」",
  },
  {
    id: "B",
    label: "Bさん",
    time: "11:00",
    area: "中野南エリア",
    purpose: "予定確認・生活状況確認",
    icons: ["📅 予定忘れ", "☎️ 事前確認", "🚪 不在注意"],
    obachan: "Bさんは予定を忘れていることがあります。責めずに、短く確認すると入りやすいですよ。",
    features: "予定変更を忘れやすい。訪問予定を把握していないことがある。",
    howToTalk: "「今日はいつもの確認で来ました」と短く伝える。",
    dislike: "長い説明、予定を責められる感じ。",
    caution: "訪問前に電話確認した方がよい日がある。",
    familyMemo: "予定変更時は家族または事業所共有が必要。",
    lastTime: "訪問時間を忘れて外出しかけていた。",
    todayCheck: "在宅確認、予定理解、次回予定の伝え方。",
    firstWord: "「こんにちは。今日はいつもの確認で来ました。今お時間大丈夫ですか？」",
  },
  {
    id: "C",
    label: "Cさん",
    time: "14:30",
    area: "杉並東エリア",
    purpose: "家族共有メモ・前回変化確認",
    icons: ["👪 家族連絡", "📝 共有メモ", "🦺 共有範囲"],
    obachan: "Cさんは本人の様子だけでなく、家族さんへ何を共有するかを分けて見ると安心ですよ。",
    features: "本人の様子だけでなく、家族への共有が重要。",
    howToTalk: "まず本人のペースを尊重し、あとで確認事項を整理する。",
    dislike: "本人の前で家族連絡の話を長くすること。",
    caution: "共有してよい内容と、事業所内だけのメモを分ける。",
    familyMemo: "家族へ伝える内容は簡潔に。判断が必要な内容は事業所へ。",
    lastTime: "前回より少し疲れ気味。家族から連絡希望あり。",
    todayCheck: "疲労感、会話量、家族へ共有するメモ。",
    firstWord: "「こんにちは。今日は前回からの様子を少し確認させてくださいね。」",
  },
];

// 連絡メモのテンプレート
const contactTemplates = {
  "電話出ない": (u) =>
    `${u.time} ${u.label}訪問前確認。電話つながらず。折り返し待ち。必要に応じて事業所へ共有。`,
  "不在": (u) =>
    `${u.time} ${u.label}訪問。不在確認。次回訪問日程を調整のうえ、事業所へ共有。`,
  "体調不明": (u) =>
    `${u.time} ${u.label}訪問。体調の詳細不明。変化があれば事業所へ報告・確認。`,
  "予定変更希望": (u) =>
    `${u.time} ${u.label}より予定変更希望あり。家族または事業所と調整が必要。`,
  "折り返し待ち": (u) =>
    `${u.time} ${u.label}訪問前確認。折り返し待ち中。確認取れ次第、事業所へ共有。`,
  "事業所へ共有": (u) =>
    `${u.time} ${u.label}に関する情報を事業所へ共有。内容は口頭または所定の方法で連絡。`,
};

// =============================================
// 状態管理
// =============================================
let selectedUserId = null;

function getSelectedUser() {
  return users.find((u) => u.id === selectedUserId) || null;
}

// =============================================
// タブ切り替え
// =============================================
function switchTab(tabId) {
  document.querySelectorAll(".screen").forEach((s) => s.classList.remove("active"));
  document.querySelectorAll(".tab-btn").forEach((b) => b.classList.remove("active"));
  document.getElementById("screen-" + tabId).classList.add("active");
  document.querySelector(`[data-tab="${tabId}"]`).classList.add("active");

  if (tabId === "torisetsu") renderTorisetsu();
  if (tabId === "contact") renderContact();
}

// =============================================
// 今日の予定画面
// =============================================
function renderSchedule() {
  const container = document.getElementById("schedule-list");
  container.innerHTML = "";
  users.forEach((u) => {
    const card = document.createElement("div");
    card.className = "card schedule-card" + (selectedUserId === u.id ? " selected" : "");
    card.innerHTML = `
      <div class="card-header">
        <span class="time-badge">${u.time}</span>
        <span class="user-label">${u.label}</span>
        <span class="area-badge">${u.area}</span>
      </div>
      <div class="purpose">${u.purpose}</div>
      <div class="icon-row">${u.icons.map((ic) => `<span class="icon-chip">${ic}</span>`).join("")}</div>
      <button class="btn-primary" onclick="selectUser('${u.id}')">📖 トリセツを見る</button>
    `;
    container.appendChild(card);
  });
}

// =============================================
// 利用者選択
// =============================================
function selectUser(id) {
  selectedUserId = id;
  renderSchedule();
  switchTab("torisetsu");
}

// =============================================
// トリセツ画面
// =============================================
function renderTorisetsu() {
  const container = document.getElementById("torisetsu-content");
  const u = getSelectedUser();
  if (!u) {
    container.innerHTML = `
      <div class="empty-state">
        <p>📅 今日の予定から<br>利用者さんを選んでください</p>
      </div>`;
    return;
  }
  container.innerHTML = `
    <div class="obachan-card card">
      <div class="obachan-header">👵🏼 おばちゃんの一言</div>
      <p class="obachan-text">${u.obachan}</p>
    </div>

    <div class="card info-card">
      <div class="info-title">🌟 特徴</div>
      <p>${u.features}</p>
    </div>

    <div class="card info-card">
      <div class="info-title">💬 話しかけ方</div>
      <p>${u.howToTalk}</p>
    </div>

    <div class="card info-card">
      <div class="info-title">😣 苦手なこと</div>
      <p>${u.dislike}</p>
    </div>

    <div class="card info-card caution-card">
      <div class="info-title">⚠️ 気をつけること</div>
      <p>${u.caution}</p>
    </div>

    <div class="card info-card">
      <div class="info-title">👪 家族・支援者メモ</div>
      <p>${u.familyMemo}</p>
    </div>

    <div class="card info-card">
      <div class="info-title">📋 前回の様子</div>
      <p>${u.lastTime}</p>
    </div>

    <div class="card info-card highlight-card">
      <div class="info-title">👁 今日見ること</div>
      <p>${u.todayCheck}</p>
    </div>

    <div class="card firstword-card">
      <div class="info-title">🗣 最初の一言</div>
      <p class="firstword-text">${u.firstWord}</p>
    </div>
  `;
}

// =============================================
// 連絡メモ画面
// =============================================
function renderContact() {
  const resultArea = document.getElementById("contact-result");
  const u = getSelectedUser();
  if (!u) {
    resultArea.innerHTML = `<p class="empty-hint">📅 今日の予定から利用者さんを選んでください</p>`;
    document.querySelectorAll(".contact-btn").forEach((b) => (b.disabled = true));
  } else {
    resultArea.innerHTML = `<p class="contact-hint">ボタンを押すと共有メモ案が表示されます</p>`;
    document.querySelectorAll(".contact-btn").forEach((b) => (b.disabled = false));
    document.getElementById("contact-user-label").textContent = `対象：${u.label}`;
  }
}

function handleContactBtn(type) {
  const u = getSelectedUser();
  if (!u) return;
  const memo = contactTemplates[type](u);
  const resultArea = document.getElementById("contact-result");
  resultArea.innerHTML = `
    <div class="memo-result">
      <div class="memo-label">📝 共有メモ案</div>
      <p class="memo-text">${memo}</p>
      <p class="memo-note">※ このメモは架空データに基づくデモ用の文例です。実際の共有は所定の方法で行ってください。</p>
    </div>`;
}

// =============================================
// 初期化
// =============================================
document.addEventListener("DOMContentLoaded", () => {
  renderSchedule();
  renderContact();

  document.querySelectorAll(".tab-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      switchTab(btn.dataset.tab);
    });
  });
});
