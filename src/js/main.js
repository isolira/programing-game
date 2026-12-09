const STAGES = [
  {
    id: 1,
    level: 1,
    area: "管制室",
    title: "コマンドの構造を読む",
    concept: "コマンドの構造",
    learnTitle: "学ぶ — コマンドは「動詞＋対象」で読む",
    learnBody: "コマンドは、最初の言葉が「何をするか」（動詞）、後ろに続く言葉が「何に・どこに」（対象）を表す。英語の略語になっていることが多い。cp は copy、ls は list、grep は「条件に合う行を探す」、> は「出力をファイルへ送る」という意味だ。",
    learnExample: "例：grep \"error\" app.log > errors.txt → 「error を含む行を探す」＋「app.log から」＋「errors.txt へ送る」",
    learnWhy: "実務で役立つ理由：初めて見るコマンドでも、最初の言葉と後ろの言葉に分けて読めば、暗記しなくても意味を推測できる。ログから必要な行だけを取り出すのは、実務でよくある作業だ。",
    predictNote: "まず、答えを出す前に予測してみよう。ここでは、最終的な答えではなく、コマンドの意味を予測する。",
    predictQuestion: "grep は、何をする命令だと思う？",
    predictChoices: ["条件に合う行を探す", "ファイルを削除する", "ファイルの中身を表示する", "ファイルをコピーする"],
    predictCorrect: 0,
    clues: [
      { label: "端末", x: 80, y: 70, text: "端末の履歴：$ grep \"error\" app.log > errors.txt" },
      { label: "ログ", x: 400, y: 70, text: "app.log の一部：\nINFO 起動しました\nERROR 接続に失敗しました\nINFO 処理を続けます\nERROR 時間切れになりました" },
      { label: "メモ", x: 240, y: 250, text: "調査員のメモ：「error を含む行だけを、別のファイルにまとめたい」" }
    ],
    intro: "管制室の端末が止まっている。手がかりを3つ集めて、何が起きたか確かめよう。",
    material: "$ grep \"error\" app.log > errors.txt",
    materialText: "コマンドは、app.log から error を含む行を探し、errors.txt へ送っている。app.log の中身は、手がかりメモの「ログ」で見直せる。",
    question: "このコマンドのあと、新しく作られる errors.txt の中身はどうなるか。",
    choices: [
      "app.log の中身が、すべてコピーされる",
      "error を含む行だけが入る",
      "error を含む行だけが削除される",
      "何も入らない。errors.txt は作られない"
    ],
    correct: 1,
    analysisQuestion: "予測の根拠として、一番大事なのはコマンドのどの部分か。",
    analysisChoices: ["grep という言葉", "「>」とその後ろ", "app.log という名前", "errors.txt という名前"],
    analysisCorrect: 1,
    analysisExplanation: "「>」とその後ろが決め手だ。「>」は出力をファイルへ送る意味で、その後ろが送り先になる。grep が「探す」、> が「送る」を表す。",
    hints: [
      "grep は、条件に合う行を探す命令だ。",
      "「>」は、出力をファイルへ送るという意味だ。",
      "app.log は、読む元のファイルの名前だ。"
    ],
    explanation: "正解は「error を含む行だけが入る」。grep は条件に合う行だけを取り出し、> はその出力を errors.txt へ送る。つまり、ERROR の2行だけが errors.txt に入る。コマンドは「何を・どこから・どこへ」という構造で読むと、暗記しなくても意味が分かる。",
    applyQuestion: "応用：コマンド「sort names.txt > sorted.txt」は何をしているか。",
    applyChoices: ["names.txt を並べ替えて、sorted.txt に入れる", "names.txt を削除する", "names.txt の中身を表示するだけ", "sorted.txt を names.txt にコピーする"],
    applyCorrect: 0,
    applyExplanation: "正解は「names.txt を並べ替えて、sorted.txt に入れる」。sort は並べ替える命令で、> はその出力を sorted.txt へ送る。cp や grep と同じ「動詞＋対象」の構造で読めば、初めて見る命令でも意味が分かる。"
  },
  {
    id: 2,
    level: 1,
    area: "コードアーカイブ",
    title: "変数とデータの流れを読む",
    concept: "変数とデータの流れ",
    learnTitle: "学ぶ — 変数は「名前のついた置き場所」",
    learnBody: "変数は、データに名前をつけて置いておく場所だ。= は「等しい」ではなく「入れる」という意味で、右側の値を左側の名前に入れる。for は「繰り返す」という意味で、リストの中身を1つずつ取り出して、同じ処理を繰り返す。プログラムは上から順に進み、代入するたびに中身が変わる。",
    learnExample: "例：count = 0 → count に 0 を入れる。for n in [2, 4, 6] → n が 2、4、6 と変わるたびに、count = count + n を繰り返す。",
    learnWhy: "実務で役立つ理由：変数の値がどこで変わるかを追えれば、初めて見るプログラムでも、データの流れが読めるようになる。合計や集計は、実務でよく出てくる考え方だ。",
    predictNote: "まず、答えを出す前に予測してみよう。ここでは、最終的な答えではなく、言葉の意味を予測する。",
    predictQuestion: "for は、何をする言葉だと思う？",
    predictChoices: ["繰り返す", "止める", "表示する", "足す"],
    predictCorrect: 0,
    clues: [
      { label: "コード", x: 80, y: 70, text: "見つかったコード：\ncount = 0\nfor n in [2, 4, 6]:\n    count = count + n\nprint(count)" },
      { label: "実行結果", x: 400, y: 70, text: "実行結果の記録：\n1回目：count は 2 になった\n2回目：count は 6 になった\n3回目：count は 12 になった" },
      { label: "設計書", x: 240, y: 250, text: "設計書の一文：「リストの数字を、すべて合計して表示する」" }
    ],
    intro: "古いプログラムが見つかった。手がかりを3つ集めて、データがどう変わっていくか追ってみよう。",
    material: "count = 0\nfor n in [2, 4, 6]:\n    count = count + n\nprint(count)",
    materialText: "count は最初 0。n が 2、4、6 と変わるたびに、count に n を足していく。手がかりを3つ集めると、この流れが分かる。",
    question: "最後に表示される count の値はいくつか。",
    choices: ["6", "10", "12", "24"],
    correct: 2,
    analysisQuestion: "予測の根拠として、一番大事なのはコードのどの部分か。",
    analysisChoices: ["count = 0", "for n in [2, 4, 6]", "count = count + n", "print(count)"],
    analysisCorrect: 2,
    analysisExplanation: "count = count + n が決め手だ。これが「今の count に n を足して、また count に入れる」という意味で、合計が作られていく。",
    hints: [
      "for は、繰り返すという意味だ。",
      "= は、右側の値を左側に入れるという意味だ。",
      "print は、表示するという意味だ。"
    ],
    explanation: "正解は 12。最初 count は 0、n が 2 のとき 2、4 のとき 6、6 のとき 12 になり、最後に 12 が表示される。変数は「名前のついた置き場所」で、代入するたびに中身が変わる。データの流れを上から追うのが、コードを読む基本だ。",
    applyQuestion: "応用：total = 0、for n in [1, 3, 5]: total = total + n、print(total) のとき、表示される値はいくつか。",
    applyChoices: ["5", "8", "9", "15"],
    applyCorrect: 2,
    applyExplanation: "正解は 9。最初 total は 0、n が 1 のとき 1、3 のとき 4、5 のとき 9 になり、最後に 9 が表示される。変数の中身は、代入するたびに変わる。データの流れを上から追うのが、コードを読む基本だ。"
  }
];

const SAVE_KEY = "code-quest-save-v1";
let stageIndex = 0;
let hintIndex = 0;
let answered = false;
let prediction = -1;
let predictionWasCorrect = false;
let collectedClues = [];
let applied = JSON.parse(localStorage.getItem("code-quest-applied-v1") || "[]");
let cleared = JSON.parse(localStorage.getItem(SAVE_KEY) || "[]");

const player = { x: 240, y: 160 };
let moveTarget = { x: 240, y: 160 };
let moveAnim = null;
const MOVE_SPEED = 90; // px per second, slow like LoL / Lobotomy
function startMove() {
  if (moveAnim) return;
  let last = performance.now();
  const step = (now) => {
    const dt = Math.min(0.05, (now - last) / 1000); last = now;
    const dx = moveTarget.x - player.x, dy = moveTarget.y - player.y;
    const dist = Math.hypot(dx, dy);
    const move = MOVE_SPEED * dt;
    if (dist <= move) {
      player.x = moveTarget.x; player.y = moveTarget.y;
      drawMap(); updateMapHint(); moveAnim = null; return;
    }
    player.x += (dx / dist) * move;
    player.y += (dy / dist) * move;
    drawMap(); updateMapHint();
    moveAnim = requestAnimationFrame(step);
  };
  moveAnim = requestAnimationFrame(step);
}
function updateMapHint() {
  $("map-hint").textContent = nearPoint()
    ? "調べられる場所があります。「調べる」を押してください。"
    : "マップをクリックすると、ゆっくり移動します。光る場所に近づいて「調べる」を押してください。";
}

const $ = (id) => document.getElementById(id);
const screens = ["screen-title", "screen-learn", "screen-map", "screen-investigate", "screen-predict", "screen-analysis", "screen-answer", "screen-explain", "screen-apply", "screen-complete", "screen-progress"];
function show(id) {
  screens.forEach((s) => $(s).classList.toggle("hidden", s !== id));
  $("clue-memo").classList.toggle("hidden", id === "screen-title" || id === "screen-complete");
  if (id === "screen-map") drawMap();
}
function renderClueMemo() {
  const list = $("clue-memo-list");
  list.innerHTML = "";
  const s = currentStage();
  if (!collectedClues.length) {
    const p = document.createElement("p");
    p.textContent = "まだ手がかりを集めていない。";
    list.appendChild(p);
    return;
  }
  collectedClues.forEach((ci) => {
    const clue = s.clues[ci];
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
function save() { localStorage.setItem(SAVE_KEY, JSON.stringify(cleared)); localStorage.setItem("code-quest-applied-v1", JSON.stringify(applied)); }
function currentStage() { return STAGES[stageIndex]; }
function showLearn() {
  const s = currentStage();
  $("learn-title").textContent = `ステージ${s.id}：${s.learnTitle}`;
  $("learn-body").textContent = s.learnBody;
  $("learn-example").textContent = s.learnExample;
  $("learn-why").textContent = s.learnWhy;
  show("screen-learn");
}
function showMapForStage() {
  const s = currentStage();
  collectedClues = [];
  $("map-title").textContent = s.area;
  $("map-status").textContent = `ステージ${s.id}：${s.title} — 手がかりを3つ集めよう（${collectedClues.length}/3）`;
  player.x = 240; player.y = 160; moveTarget = { x: 240, y: 160 };
  show("screen-map");
}
function clues() { return currentStage().clues; }

function drawMap() {
  const c = $("map"), ctx = c.getContext("2d");
  ctx.fillStyle = "#0a0f0c"; ctx.fillRect(0, 0, c.width, c.height);
  ctx.fillStyle = "#9fd8a8"; ctx.font = "14px monospace";
  clues().forEach((p, i) => {
    ctx.fillStyle = collectedClues.includes(i) ? "#4a6a52" : "#e8c96a";
    ctx.fillRect(p.x - 8, p.y - 8, 16, 16);
    ctx.fillStyle = "#d8e0d0"; ctx.fillText(p.label, p.x - 12, p.y - 14);
  });
  ctx.fillStyle = "#9fd8a8"; ctx.beginPath(); ctx.arc(player.x, player.y, 10, 0, Math.PI * 2); ctx.fill();
  ctx.fillStyle = "#12141a"; ctx.fillText("調", player.x - 5, player.y + 5);
}
$("map").addEventListener("click", (e) => {
  const c = $("map");
  const rect = c.getBoundingClientRect();
  const x = Math.round((e.clientX - rect.left) * c.width / rect.width);
  const y = Math.round((e.clientY - rect.top) * c.height / rect.height);
  moveTarget = { x: Math.max(12, Math.min(468, x)), y: Math.max(12, Math.min(308, y)) };
  startMove();
});
function nearPoint() {
  const i = clues().findIndex((p) => Math.abs(p.x - player.x) < 40 && Math.abs(p.y - player.y) < 40);
  return i < 0 ? null : { ...clues()[i], index: i };
}
function move(dx, dy) {
  moveTarget = {
    x: Math.max(12, Math.min(468, moveTarget.x + dx)),
    y: Math.max(12, Math.min(308, moveTarget.y + dy))
  };
  startMove();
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
  const near = nearPoint();
  if (!near) { $("map-hint").textContent = "ここには調べるものがありません。光る場所に近づいてください。"; return; }
  const s = currentStage();
  $("inv-title").textContent = `調査 — ステージ${s.id} ${s.title}`;
  if (!collectedClues.includes(near.index)) {
    collectedClues.push(near.index);
    $("inv-material").textContent = near.text;
    $("inv-text").textContent = `手がかりを集めた（${collectedClues.length}/3）。まだの場所を探そう。`;
    $("btn-to-answer").classList.add("hidden");
    if (collectedClues.length >= 3) {
      $("inv-material").textContent = s.material;
      $("inv-text").textContent = s.materialText + " 手がかりが3つそろった。予測へ進もう。";
      $("btn-to-answer").classList.remove("hidden");
    }
  } else {
    $("inv-material").textContent = near.text;
    $("inv-text").textContent = "もう集めた手がかりだ。まだの場所を探そう。";
    $("btn-to-answer").classList.add("hidden");
    if (collectedClues.length >= 3) {
      $("inv-material").textContent = s.material;
      $("inv-text").textContent = s.materialText + " 手がかりが3つそろった。予測へ進もう。";
      $("btn-to-answer").classList.remove("hidden");
    }
  }
  $("map-status").textContent = `ステージ${s.id}：${s.title} — 手がかりを3つ集めよう（${collectedClues.length}/3）`;
  renderClueMemo();
  show("screen-investigate");
}
$("btn-clue-memo").addEventListener("click", () => {
  renderClueMemo();
  $("clue-memo-list").classList.toggle("hidden");
});
$("btn-investigate").addEventListener("click", investigate);
$("btn-to-answer").addEventListener("click", () => {
  const s = currentStage();
  prediction = -1;
  $("pred-title").textContent = `予測 — ステージ${s.id} ${s.title}`;
  $("pred-note").textContent = s.predictNote;
  $("pred-material").textContent = s.material + "\n" + s.materialText;
  $("pred-question").textContent = s.predictQuestion;
  $("pred-recorded").textContent = "";
  $("btn-to-answer2").classList.add("hidden");
  const box = $("pred-choices"); box.innerHTML = "";
  s.predictChoices.forEach((c, i) => {
    const b = document.createElement("button");
    b.textContent = c;
    b.addEventListener("click", () => {
      prediction = i;
      predictionWasCorrect = (i === s.predictCorrect);
      $("pred-recorded").textContent = "予測を記録した。正解かどうかは、まだ出さない。次は分析して、回答しよう。";
      $("btn-to-answer2").classList.remove("hidden");
    });
    box.appendChild(b);
  });
  show("screen-predict");
});
$("btn-to-answer2").addEventListener("click", () => {
  const s = currentStage();
  $("ana-title").textContent = `分析 — ステージ${s.id} ${s.title}`;
  $("ana-material").textContent = s.material + "\n" + s.materialText;
  $("ana-question").textContent = s.analysisQuestion;
  $("ana-result").textContent = "";
  $("btn-to-answer3").classList.add("hidden");
  const abox = $("ana-choices"); abox.innerHTML = "";
  s.analysisChoices.forEach((c, i) => {
    const b = document.createElement("button");
    b.textContent = c;
    b.addEventListener("click", () => {
      $("ana-result").textContent = i === s.analysisCorrect
        ? "その通り。根拠が分かっている。" + s.analysisExplanation
        : "もう一度、どこが決め手か考えてみよう。ヒントも見られる。";
      $("btn-to-answer3").classList.remove("hidden");
    });
    abox.appendChild(b);
  });
  show("screen-analysis");
});
$("btn-to-answer3").addEventListener("click", () => {
  const s = currentStage();
  hintIndex = 0; answered = false;
  $("ans-title").textContent = `回答 — ステージ${s.id} ${s.title}`;
  $("ans-material").textContent = s.material + "\n" + s.materialText;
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
        $("ans-result").textContent = predictionWasCorrect ? "正解です。命令の意味の予測も当たっていた。" : "正解です。命令の意味の予測とは違ったが、分析して直せた。";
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
  const s = currentStage();
  $("apply-question").textContent = s.applyQuestion;
  $("apply-result").textContent = "";
  $("apply-explanation").classList.add("hidden");
  $("btn-apply-next").classList.add("hidden");
  const box = $("apply-choices"); box.innerHTML = "";
  s.applyChoices.forEach((c, i) => {
    const b = document.createElement("button");
    b.textContent = c;
    b.addEventListener("click", () => {
      if (i === s.applyCorrect) {
        $("apply-result").textContent = "正解です。同じ考え方を、別の例でも使えた。";
        if (!applied.includes(s.id)) { applied.push(s.id); save(); }
      } else {
        $("apply-result").textContent = "不正解です。解説で理由を確認しよう。";
      }
      $("apply-explanation").textContent = s.applyExplanation;
      $("apply-explanation").classList.remove("hidden");
      $("btn-apply-next").classList.remove("hidden");
    });
    box.appendChild(b);
  });
  show("screen-apply");
});
$("btn-apply-next").addEventListener("click", () => {
  stageIndex++;
  if (stageIndex >= STAGES.length) {
    $("complete-progress").textContent = `クリアしたステージ：${cleared.join("、")}。応用までできたステージ：${applied.join("、") || "なし"}`;
    show("screen-complete");
  } else {
    showLearn();
  }
});
$("btn-learn-next").addEventListener("click", () => showMapForStage());
$("btn-back-map").addEventListener("click", () => show("screen-map"));
$("btn-start").addEventListener("click", () => {
  stageIndex = 0;
  showLearn();
});
$("btn-continue").addEventListener("click", () => {
  stageIndex = Math.min(cleared.length, STAGES.length - 1);
  showLearn();
});
$("btn-restart").addEventListener("click", () => { cleared = []; applied = []; save(); stageIndex = 0; show("screen-title"); });
$("btn-progress").addEventListener("click", () => {
  const concepts = STAGES.filter((s) => cleared.includes(s.id)).map((s) => `ステージ${s.id}：${s.concept}`).join("、");
  $("progress-text").textContent = cleared.length
    ? `クリアしたステージ：${cleared.join("、")}（全${STAGES.length}ステージ中）。学んだ考え方：${concepts || "なし"}。応用までできたステージ：${applied.join("、") || "なし"}。`
    : "まだクリアしたステージはありません。";
  show("screen-progress");
});
$("btn-progress-back").addEventListener("click", () => show("screen-map"));
show("screen-title");
