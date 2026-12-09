const STAGES = [
  {
    id: 1,
    level: 1,
    area: "管制室",
    title: "コマンドの構造を読む",
    concept: "コマンドの構造",
    intro: "管制室の端末が止まっている。コマンドを読んで、何をするものか確かめよう。",
    material: "$ ls -l /data\n-rw-r--r-- 1 user user  120 Dec  9 09:00 report.txt\n$ cp report.txt backup/report.txt",
    materialText: "上のコマンドは、ファイルの一覧表示と、ファイルのコピーを行っている。",
    question: "コマンド「cp report.txt backup/report.txt」は何をしているか。",
    choices: [
      "report.txt を削除している",
      "report.txt を backup/ にコピーしている",
      "report.txt の名前を変えている",
      "report.txt の中身を表示している"
    ],
    correct: 1,
    hints: [
      "どこを読むか：コマンドの最初の言葉と、後ろに続く2つの名前を見よう。",
      "何に注目するか：cp は copy の略。後ろの2つは「元」と「先」だ。",
      "考え方の手がかり：cp の後ろが「元 report.txt」「先 backup/report.txt」なら、何が起きる？"
    ],
    explanation: "正解は「report.txt を backup/ にコピーしている」。cp は copy の略で、後ろの2つはコピー元とコピー先を表す。コマンドは「何を・どこに・どうする」という構造で読むと、暗記しなくても意味が分かる。"
  },
  {
    id: 2,
    level: 1,
    area: "コードアーカイブ",
    title: "変数とデータの流れを読む",
    concept: "変数とデータの流れ",
    intro: "古いプログラムが見つかった。データがどう変わっていくか追ってみよう。",
    material: "score = 10\nscore = score + 5\nprint(score)",
    materialText: "score という変数に、最初は 10 が入る。次に 5 を足して、最後に表示する。",
    question: "最後に表示される score の値はいくつか。",
    choices: ["5", "10", "15", "105"],
    correct: 2,
    hints: [
      "どこを読むか：score に値が入る場所を、上から順に追おう。",
      "何に注目するか：2行目で score は「今の score + 5」になる。",
      "考え方の手がかり：最初は 10。10 + 5 はいくつ？"
    ],
    explanation: "正解は 15。最初 score は 10、次に score + 5 で 15 になり、最後に 15 が表示される。変数は「名前のついた置き場所」で、代入するたびに中身が変わる。データの流れを上から追うのが、コードを読む基本だ。"
  }
];

const SAVE_KEY = "code-quest-save-v1";
let stageIndex = 0;
let hintIndex = 0;
let answered = false;
let cleared = JSON.parse(localStorage.getItem(SAVE_KEY) || "[]");

const player = { x: 240, y: 160 };
const points = [
  { x: 80, y: 80, label: "端末" },
  { x: 400, y: 240, label: "記録" }
];

const $ = (id) => document.getElementById(id);
const screens = ["screen-title", "screen-map", "screen-investigate", "screen-answer", "screen-explain", "screen-complete", "screen-progress"];
function show(id) {
  screens.forEach((s) => $(s).classList.toggle("hidden", s !== id));
  if (id === "screen-map") drawMap();
}
function save() { localStorage.setItem(SAVE_KEY, JSON.stringify(cleared)); }
function currentStage() { return STAGES[stageIndex]; }

function drawMap() {
  const c = $("map"), ctx = c.getContext("2d");
  ctx.fillStyle = "#0a0f0c"; ctx.fillRect(0, 0, c.width, c.height);
  ctx.fillStyle = "#9fd8a8"; ctx.font = "14px monospace";
  points.forEach((p) => {
    ctx.fillStyle = "#e8c96a"; ctx.fillRect(p.x - 8, p.y - 8, 16, 16);
    ctx.fillStyle = "#d8e0d0"; ctx.fillText(p.label, p.x - 12, p.y - 14);
  });
  ctx.fillStyle = "#9fd8a8"; ctx.beginPath(); ctx.arc(player.x, player.y, 10, 0, Math.PI * 2); ctx.fill();
  ctx.fillStyle = "#12141a"; ctx.fillText("調", player.x - 5, player.y + 5);
}
function nearPoint() {
  return points.find((p) => Math.abs(p.x - player.x) < 40 && Math.abs(p.y - player.y) < 40);
}
function move(dx, dy) {
  player.x = Math.max(12, Math.min(468, player.x + dx));
  player.y = Math.max(12, Math.min(308, player.y + dy));
  drawMap();
  $("map-hint").textContent = nearPoint()
    ? "調べられる場所があります。「調べる」を押してください。"
    : "光る場所に近づいて「調べる」を押してください。";
}
document.querySelectorAll("[data-move]").forEach((b) => {
  b.addEventListener("click", () => {
    const d = { up: [0, -20], down: [0, 20], left: [-20, 0], right: [20, 0] }[b.dataset.move];
    move(d[0], d[1]);
  });
});
document.addEventListener("keydown", (e) => {
  if ($("screen-map").classList.contains("hidden")) return;
  const d = { ArrowUp: [0, -20], ArrowDown: [0, 20], ArrowLeft: [-20, 0], ArrowRight: [20, 0], w: [0, -20], s: [0, 20], a: [-20, 0], d: [20, 0] }[e.key];
  if (d) { e.preventDefault(); move(d[0], d[1]); }
  if (e.key === "e" || e.key === "E") investigate();
});
function investigate() {
  if (!nearPoint()) { $("map-hint").textContent = "ここには調べるものがありません。光る場所に近づいてください。"; return; }
  const s = currentStage();
  $("inv-title").textContent = `調査 — ステージ${s.id} ${s.title}`;
  $("inv-material").textContent = s.material;
  $("inv-text").textContent = s.materialText + " " + s.intro;
  show("screen-investigate");
}
$("btn-investigate").addEventListener("click", investigate);
$("btn-to-answer").addEventListener("click", () => {
  const s = currentStage();
  hintIndex = 0; answered = false;
  $("ans-title").textContent = `回答 — ステージ${s.id} ${s.title}`;
  $("ans-question").textContent = s.question;
  $("ans-result").textContent = "";
  $("btn-to-explain").classList.add("hidden");
  $("hint-box").classList.add("hidden");
  const box = $("ans-choices"); box.innerHTML = "";
  s.choices.forEach((c, i) => {
    const b = document.createElement("button");
    b.textContent = c;
    b.addEventListener("click", () => {
      if (answered) return;
      answered = true;
      if (i === s.correct) {
        $("ans-result").textContent = "正解です。";
        if (!cleared.includes(s.id)) { cleared.push(s.id); save(); }
      } else {
        $("ans-result").textContent = "不正解です。解説で理由を確認しましょう。ヒントも見られます。";
      }
      $("btn-to-explain").classList.remove("hidden");
    });
    box.appendChild(b);
  });
  show("screen-answer");
});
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
$("btn-next-stage").addEventListener("click", () => {
  stageIndex++;
  if (stageIndex >= STAGES.length) {
    $("complete-progress").textContent = `クリアしたステージ：${cleared.join("、")}`;
    show("screen-complete");
  } else {
    const s = currentStage();
    $("map-title").textContent = s.area;
    $("map-status").textContent = `ステージ${s.id}：${s.title}`;
    player.x = 240; player.y = 160;
    show("screen-map");
  }
});
$("btn-back-map").addEventListener("click", () => show("screen-map"));
$("btn-start").addEventListener("click", () => {
  stageIndex = 0; player.x = 240; player.y = 160;
  const s = currentStage();
  $("map-title").textContent = s.area;
  $("map-status").textContent = `ステージ${s.id}：${s.title}`;
  show("screen-map");
});
$("btn-continue").addEventListener("click", () => {
  stageIndex = Math.min(cleared.length, STAGES.length - 1);
  const s = currentStage();
  $("map-title").textContent = s.area;
  $("map-status").textContent = `ステージ${s.id}：${s.title}（つづきから）`;
  show("screen-map");
});
$("btn-restart").addEventListener("click", () => { cleared = []; save(); stageIndex = 0; show("screen-title"); });
$("btn-progress").addEventListener("click", () => {
  $("progress-text").textContent = cleared.length
    ? `クリアしたステージ：${cleared.join("、")}（全${STAGES.length}ステージ中）`
    : "まだクリアしたステージはありません。";
  show("screen-progress");
});
$("btn-progress-back").addEventListener("click", () => show("screen-map"));
show("screen-title");
