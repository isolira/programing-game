// CODE QUEST — プロトタイプ（作り直し版、2026-12-10）
// 謎解きゲーム。横からの視点で部屋を左右に歩き、手がかりを集めて推理する。
// ふつうの <script> で読む（ESモジュール不使用、fetch 不使用）。file:// でも動く。
// データは window.CHAPTERS（src/js/data.js、生成元は src/data/chapters.json）。

// ---------- データと保存 ----------
// 新しい保存キー。旧プロトタイプの code-quest-save-v1 / code-quest-applied-v1 とは別で、衝突しない。
const CHAPTERS_KEY = "code-quest-chapters-v2"; // { 章id: [クリアしたステージid] }
const APPLIED_KEY = "code-quest-applied-v2";   // [応用までできたステージid]
const CHAPTERS = window.CHAPTERS || [];

function loadJson(key, fallback) {
  try { return JSON.parse(localStorage.getItem(key) || JSON.stringify(fallback)); }
  catch (e) { return fallback; }
}
let clearedChapters = loadJson(CHAPTERS_KEY, {}); // {1:[1..38], 2:[2], ...}
function stageKey() { return currentChapter.id + "-" + currentStage().id; } // 章をまたいで重ならない応用の記録用キー
let applied = loadJson(APPLIED_KEY, []);
function save() {
  localStorage.setItem(CHAPTERS_KEY, JSON.stringify(clearedChapters));
  localStorage.setItem(APPLIED_KEY, JSON.stringify(applied));
}
function chapterById(id) { return CHAPTERS.find((c) => c.id === id); }
function isChapterCleared(ch) {
  return ch.stages.length > 0 && ch.stages.every((s) => (clearedChapters[ch.id] || []).includes(s.id));
}
// 解放条件：requires の章をすべてクリアしていること。第1章は requires が空なので最初から開いている。
function isChapterUnlocked(ch) {
  return ch.requires.every((reqId) => {
    const req = chapterById(reqId);
    return req && isChapterCleared(req);
  });
}
function unlockText(ch) {
  if (!ch.requires.length) return "最初から開いている";
  return "解放条件：" + ch.requires.map((id) => "第" + id + "章").join("と") + "をクリア";
}

// ---------- 進行中の状態 ----------
let currentChapter = null;
let stageIndex = 0; // 章の中のステージ番号
let hintIndex = 0;
let answered = false;
let prediction = -1;
let predictionWasCorrect = false;
let collectedClues = [];
function currentStage() { return currentChapter.stages[stageIndex]; }

// ---------- 横向きの部屋（左右に歩く） ----------
// 部屋は 480x200。床は y=150。プレイヤーは床の上を左右にだけ動く。
const ROOM_W = 480, ROOM_H = 200, FLOOR_Y = 150, MOVE_SPEED = 90; // px/秒。ゆっくり歩く。
const player = { x: 60 };
let moveTargetX = 60;
let moveAnim = null;
function startMove() {
  if (moveAnim) return;
  let last = performance.now();
  const step = (now) => {
    const dt = Math.min(0.05, (now - last) / 1000); last = now;
    const dx = moveTargetX - player.x;
    const move = MOVE_SPEED * dt;
    if (Math.abs(dx) <= move) {
      player.x = moveTargetX;
      drawRoom(); updateMapHint(); moveAnim = null; return;
    }
    player.x += Math.sign(dx) * move;
    drawRoom(); updateMapHint();
    moveAnim = requestAnimationFrame(step);
  };
  moveAnim = requestAnimationFrame(step);
}
function moveBy(dx) {
  moveTargetX = Math.max(12, Math.min(ROOM_W - 12, moveTargetX + dx));
  startMove();
}
function nearClue() {
  const i = currentStage().clues.findIndex((p) => Math.abs(p.x - player.x) < 40);
  return i < 0 ? null : { ...currentStage().clues[i], index: i };
}
function drawRoom() {
  const c = $("map"), ctx = c.getContext("2d");
  ctx.fillStyle = "#0a0f0c"; ctx.fillRect(0, 0, c.width, c.height);
  // 壁と床（横から見た部屋の形だけ。見た目はあとで設定する）
  ctx.fillStyle = "#1a241c"; ctx.fillRect(0, 0, c.width, FLOOR_Y);
  ctx.fillStyle = "#2a3d2f"; ctx.fillRect(0, FLOOR_Y, c.width, c.height - FLOOR_Y);
  ctx.fillStyle = "#4a6a52"; ctx.fillRect(0, FLOOR_Y - 4, c.width, 4);
  // ドアと窓の形だけ
  ctx.fillStyle = "#243626"; ctx.fillRect(20, 60, 50, 90);
  ctx.fillStyle = "#243626"; ctx.fillRect(410, 50, 50, 60);
  ctx.fillStyle = "#9fd8a8"; ctx.font = "14px monospace";
  currentStage().clues.forEach((p, i) => {
    ctx.fillStyle = collectedClues.includes(i) ? "#4a6a52" : "#e8c96a";
    ctx.fillRect(p.x - 8, p.y - 8, 16, 16);
    ctx.fillStyle = "#d8e0d0"; ctx.fillText(p.label, p.x - 12, p.y - 16);
  });
  // プレイヤー（床の上に立つ丸）
  ctx.fillStyle = "#9fd8a8";
  ctx.beginPath(); ctx.arc(player.x, FLOOR_Y - 10, 10, 0, Math.PI * 2); ctx.fill();
  ctx.fillStyle = "#12141a"; ctx.fillText("調", player.x - 5, FLOOR_Y - 5);
}
function updateMapHint() {
  $("map-hint").textContent = nearClue()
    ? "調べられる場所があります。「調べる」を押してください。"
    : "部屋をクリックすると、ゆっくり移動します。光る場所に近づいて「調べる」を押してください。";
}

// ---------- 画面切り替え ----------
const $ = (id) => document.getElementById(id);
const screens = ["screen-title", "screen-chapters", "screen-learn", "screen-map",
  "screen-investigate", "screen-predict", "screen-analysis", "screen-answer",
  "screen-explain", "screen-apply", "screen-complete", "screen-progress"];
function show(id) {
  screens.forEach((s) => $(s).classList.toggle("hidden", s !== id));
  // 手がかりメモはタイトル・章選択・完了画面では隠す
  $("clue-memo").classList.toggle("hidden",
    id === "screen-title" || id === "screen-chapters" || id === "screen-complete");
  if (id === "screen-map") drawRoom();
}

// ---------- 手がかりメモ（画面右上） ----------
function renderClueMemo() {
  const list = $("clue-memo-list");
  list.innerHTML = "";
  if (!currentStage()) return;
  if (!collectedClues.length) {
    const p = document.createElement("p");
    p.textContent = "まだ手がかりを集めていない。";
    list.appendChild(p);
    return;
  }
  collectedClues.forEach((ci) => {
    const clue = currentStage().clues[ci];
    const div = document.createElement("div");
    div.className = "clue-item";
    const b = document.createElement("button");
    b.textContent = clue.label;
    const pre = document.createElement("pre");
    pre.textContent = clue.text;
    pre.classList.add("hidden");
    b.addEventListener("click", () => pre.classList.toggle("hidden"));
    div.appendChild(b);
    div.appendChild(pre);
    list.appendChild(div);
  });
}
$("btn-clue-memo").addEventListener("click", () => {
  renderClueMemo();
  $("clue-memo-list").classList.toggle("hidden");
});

// ---------- 章選択 ----------
function renderChapters() {
  const list = $("chapter-list");
  list.innerHTML = "";
  CHAPTERS.forEach((ch) => {
    const unlocked = isChapterUnlocked(ch);
    const cleared = isChapterCleared(ch);
    const card = document.createElement("div");
    card.className = "chapter-card" + (cleared ? " cleared" : "") + (!unlocked ? " locked" : "");
    const h = document.createElement("h3");
    h.textContent = "第" + ch.id + "章 " + ch.title + (cleared ? "（クリア済み）" : "");
    const area = document.createElement("p");
    area.textContent = ch.area + " — " + ch.mystery;
    const cond = document.createElement("p");
    cond.className = "note";
    cond.textContent = ch.status === "preparing"
      ? "準備中です。解放条件： " + unlockText(ch).replace("解放条件：", "")
      : unlocked ? unlockText(ch) : "まだ開いていません。" + unlockText(ch);
    card.appendChild(h);
    card.appendChild(area);
    card.appendChild(cond);
    const b = document.createElement("button");
    b.textContent = ch.status === "preparing" ? "準備中" : cleared ? "もう一度遊ぶ" : "この章の謎を解く";
    b.dataset.chapter = String(ch.id);
    b.disabled = !unlocked || ch.status === "preparing";
    b.addEventListener("click", () => startChapter(ch));
    card.appendChild(b);
    list.appendChild(card);
  });
}
function showChapters() { renderChapters(); show("screen-chapters"); }

// ---------- 流れ：学ぶ → 探索 → 調査 → 予測 → 分析 → 回答 → 解説 → 応用 ----------
function startChapter(ch) {
  currentChapter = ch;
  stageIndex = 0;
  showLearn();
}
function showLearn() {
  const s = currentStage();
  $("learn-title").textContent = "第" + currentChapter.id + "章 ステージ" + (stageIndex + 1) + "：" + s.learnTitle;
  $("learn-body").textContent = s.learnBody;
  $("learn-example").textContent = s.learnExample;
  $("learn-why").textContent = s.learnWhy;
  $("learn-mystery").textContent = "この章の謎：" + currentChapter.mystery;
  show("screen-learn");
}
function showMapForStage() {
  const s = currentStage();
  collectedClues = [];
  player.x = 60; moveTargetX = 60;
  $("map-title").textContent = "第" + currentChapter.id + "章 " + currentChapter.area;
  $("map-status").textContent = "ステージ" + (stageIndex + 1) + "：" + s.title + " — 手がかりを3つ集めよう（0/3）";
  show("screen-map");
}
function investigate() {
  const near = nearClue();
  if (!near) {
    $("map-hint").textContent = "ここには調べるものがありません。光る場所に近づいてください。";
    return;
  }
  const s = currentStage();
  $("inv-title").textContent = "調査 — ステージ" + (stageIndex + 1) + " " + s.title;
  if (!collectedClues.includes(near.index)) {
    collectedClues.push(near.index);
    $("inv-material").textContent = near.text;
    $("inv-text").textContent = "手がかりを集めた（" + collectedClues.length + "/3）。まだの場所を探そう。";
  } else {
    $("inv-material").textContent = near.text;
    $("inv-text").textContent = "もう集めた手がかりだ。まだの場所を探そう。";
  }
  if (collectedClues.length >= 3) {
    $("inv-material").textContent = s.material;
    $("inv-text").textContent = s.materialText + " 手がかりが3つそろった。予測へ進もう。";
  }
  $("btn-to-answer").classList.toggle("hidden", collectedClues.length < 3);
  $("map-status").textContent = "ステージ" + (stageIndex + 1) + "：" + s.title +
    " — 手がかりを3つ集めよう（" + collectedClues.length + "/3）";
  renderClueMemo();
  show("screen-investigate");
}
function choiceButtons(box, choices, onPick) {
  box.innerHTML = "";
  choices.forEach((c, i) => {
    const b = document.createElement("button");
    b.textContent = c;
    b.addEventListener("click", () => onPick(i));
    box.appendChild(b);
  });
}
function showPredict() {
  const s = currentStage();
  prediction = -1;
  $("pred-title").textContent = "予測 — ステージ" + (stageIndex + 1) + " " + s.title;
  $("pred-note").textContent = s.predictNote;
  $("pred-material").textContent = s.material + "\n" + s.materialText;
  $("pred-question").textContent = s.predictQuestion;
  $("pred-recorded").textContent = "";
  $("btn-to-answer2").classList.add("hidden");
  // 予測はコマンドや言葉の意味だけ。最終的な答えはここでは出さない。
  choiceButtons($("pred-choices"), s.predictChoices, (i) => {
    prediction = i;
    predictionWasCorrect = (i === s.predictCorrect);
    $("pred-recorded").textContent = "予測を記録した。正解かどうかは、まだ出さない。次は分析して、回答しよう。";
    $("btn-to-answer2").classList.remove("hidden");
  });
  show("screen-predict");
}
function showAnalysis() {
  const s = currentStage();
  $("ana-title").textContent = "分析 — ステージ" + (stageIndex + 1) + " " + s.title;
  $("ana-material").textContent = s.material + "\n" + s.materialText;
  $("ana-question").textContent = s.analysisQuestion;
  $("ana-result").textContent = "";
  $("btn-to-answer3").classList.add("hidden");
  choiceButtons($("ana-choices"), s.analysisChoices, (i) => {
    $("ana-result").textContent = i === s.analysisCorrect
      ? "その通り。根拠が分かっている。" + s.analysisExplanation
      : "もう一度、どこが決め手か考えてみよう。ヒントも見られる。";
    $("btn-to-answer3").classList.remove("hidden");
  });
  show("screen-analysis");
}
function showAnswer() {
  const s = currentStage();
  hintIndex = 0; answered = false;
  $("ans-title").textContent = "回答 — ステージ" + (stageIndex + 1) + " " + s.title;
  $("ans-material").textContent = s.material + "\n" + s.materialText;
  $("ans-question").textContent = s.question;
  $("ans-result").textContent = "";
  $("btn-to-explain").classList.add("hidden");
  $("hint-box").classList.add("hidden");
  choiceButtons($("ans-choices"), s.choices, (i) => {
    if (answered) return;
    answered = true;
    if (i === s.correct) {
      $("ans-result").textContent = predictionWasCorrect
        ? "正解です。命令の意味の予測も当たっていた。"
        : "正解です。命令の意味の予測とは違ったが、分析して直せた。";
      if (!(clearedChapters[currentChapter.id] || []).includes(s.id)) {
        clearedChapters[currentChapter.id] = (clearedChapters[currentChapter.id] || []).concat(s.id);
        save();
      }
    } else {
      $("ans-result").textContent = "不正解です。解説で理由を確認しましょう。ヒントも見られます。";
    }
    $("btn-to-explain").classList.remove("hidden");
  });
  show("screen-answer");
}
// ヒントはコマンドや言葉の意味だけにする。
$("btn-hint").addEventListener("click", () => {
  const s = currentStage();
  $("hint-box").classList.remove("hidden");
  $("hint-text").textContent = s.hints[Math.min(hintIndex, s.hints.length - 1)];
});
$("btn-hint-next").addEventListener("click", () => {
  const s = currentStage();
  hintIndex = Math.min(hintIndex + 1, s.hints.length - 1);
  $("hint-text").textContent = s.hints[hintIndex];
});
$("btn-to-explain").addEventListener("click", () => {
  $("exp-text").textContent = currentStage().explanation;
  show("screen-explain");
});
function showApply() {
  const s = currentStage();
  $("apply-question").textContent = s.applyQuestion;
  $("apply-result").textContent = "";
  $("apply-explanation").classList.add("hidden");
  $("btn-apply-next").classList.add("hidden");
  choiceButtons($("apply-choices"), s.applyChoices, (i) => {
    if (i === s.applyCorrect) {
      $("apply-result").textContent = "正解です。同じ考え方を、別の例でも使えた。";
      if (!applied.includes(stageKey())) { applied.push(stageKey()); save(); }
    } else {
      $("apply-result").textContent = "不正解です。解説で理由を確認しよう。";
    }
    $("apply-explanation").textContent = s.applyExplanation;
    $("apply-explanation").classList.remove("hidden");
    $("btn-apply-next").classList.remove("hidden");
  });
  show("screen-apply");
}
$("btn-next-stage").addEventListener("click", showApply);
$("btn-apply-next").addEventListener("click", () => {
  stageIndex++;
  if (stageIndex >= currentChapter.stages.length) {
    const ch = currentChapter;
    $("complete-title").textContent = "第" + ch.id + "章の謎を解いた";
    $("complete-progress").textContent =
      "第" + ch.id + "章「" + ch.title + "」をクリアした。クリアした章：" +
      CHAPTERS.filter(isChapterCleared).map((c) => "第" + c.id + "章").join("、") +
      "。応用までできたステージ：" + (applied.map((k) => { const [c, s] = k.split("-"); return "第" + c + "章ステージ" + s; }).join("、") || "なし");
    show("screen-complete");
  } else {
    showLearn();
  }
});

// ---------- マップの操作（横向き） ----------
$("map").addEventListener("click", (e) => {
  const c = $("map");
  const rect = c.getBoundingClientRect();
  const x = Math.round((e.clientX - rect.left) * c.width / rect.width);
  moveTargetX = Math.max(12, Math.min(ROOM_W - 12, x));
  startMove();
});
document.querySelectorAll("[data-move]").forEach((b) => {
  b.addEventListener("click", () => moveBy(b.dataset.move === "left" ? -20 : 20));
});
document.addEventListener("keydown", (e) => {
  if ($("screen-map").classList.contains("hidden")) return;
  if (e.key === "ArrowLeft" || e.key === "a") { e.preventDefault(); moveBy(-20); }
  if (e.key === "ArrowRight" || e.key === "d") { e.preventDefault(); moveBy(20); }
  if (e.key === "e" || e.key === "E") investigate();
});

// ---------- 画面遷移のボタン ----------
$("btn-investigate").addEventListener("click", investigate);
$("btn-to-answer").addEventListener("click", showPredict);
$("btn-to-answer2").addEventListener("click", showAnalysis);
$("btn-to-answer3").addEventListener("click", showAnswer);
$("btn-learn-next").addEventListener("click", showMapForStage);
$("btn-back-map").addEventListener("click", () => show("screen-map"));
$("btn-start").addEventListener("click", showChapters);
$("btn-continue").addEventListener("click", showChapters);
$("btn-restart").addEventListener("click", () => {
  clearedChapters = {}; applied = []; save();
  show("screen-title");
});
$("btn-chapters-back").addEventListener("click", showChapters);
$("btn-complete-chapters").addEventListener("click", showChapters);
let progressReturn = "screen-map";
function showProgress(from) {
  progressReturn = from || "screen-map";
  const lines = CHAPTERS.map((ch) => {
    const cleared = isChapterCleared(ch);
    const unlocked = isChapterUnlocked(ch);
    const state = ch.status === "preparing" ? "準備中"
      : cleared ? "クリア済み" : unlocked ? "開いている" : "まだ開いていない（" + unlockText(ch) + "）";
    return "第" + ch.id + "章 " + ch.title + "：" + state;
  });
  const concepts = CHAPTERS.flatMap((ch) => ch.stages
    .filter((s) => (clearedChapters[ch.id] || []).includes(s.id))
    .map((s) => "第" + ch.id + "章ステージ" + s.id + "：" + s.concept)).join("、");
  $("progress-text").textContent = lines.join("\n") +
    "\n学んだ考え方：" + (concepts || "なし") +
    "\n応用までできたステージ：" + (applied.map((k) => { const [c, s] = k.split("-"); return "第" + c + "章ステージ" + s; }).join("、") || "なし") + "。";
  show("screen-progress");
}
$("btn-progress").addEventListener("click", () => showProgress("screen-map"));
$("btn-progress-chapters").addEventListener("click", () => showProgress("screen-chapters"));
$("btn-learn-chapters").addEventListener("click", showChapters);
$("btn-progress-back").addEventListener("click", () => show(progressReturn));

// テスト用の窓口（e2e から状態を読むためだけに使う）
window.CODE_QUEST = {
  get screen() { return screens.find((s) => !$(s).classList.contains("hidden")); },
  get playerX() { return player.x; },
  get chapter() { return currentChapter && currentChapter.id; },
  get stage() { return stageIndex + 1; },
  // テスト専用：指定したステージから始める（本番の遊び方では使わない）
  jumpToStage(n) { stageIndex = Math.max(0, Math.min(n - 1, currentChapter.stages.length - 1)); showLearn(); },
  chapters: CHAPTERS,
  isChapterUnlocked,
  isChapterCleared
};

show("screen-title");
