export const STAGES = [
  {
    id: 1,
    level: 1,
    area: "管制室",
    title: "コマンドの構造を読む",
    concept: "コマンドの構造",
    learnTitle: "学ぶ — コマンドは「動詞＋対象」で読む",
    learnBody: "コマンドは、最初の言葉が「何をするか」（動詞）、後ろに続く言葉が「何に・どこに」（対象）を表す。英語の略語になっていることが多い。cp は copy、ls は list、mv は move の略だ。",
    learnExample: "例：cp report.txt backup/report.txt → 「コピーする」＋「report.txt を」＋「backup/ に」",
    learnWhy: "実務で役立つ理由：初めて見るコマンドでも、最初の言葉と後ろの言葉に分けて読めば、暗記しなくても意味を推測できる。",
    predictNote: "まず、答えを出す前に予測してみよう。正解かどうかはまだ出さない。",
    applyQuestion: "応用：コマンド「mv old.txt new.txt」は何をしているか。",
    applyChoices: ["old.txt を new.txt に移動（名前を変える）している", "old.txt をコピーしている", "old.txt を削除している", "old.txt の中身を表示している"],
    applyCorrect: 0,
    applyExplanation: "正解は「移動（名前を変える）している」。mv は move の略で、後ろの2つは「元」と「先」。cp と同じ「動詞＋対象」の構造で読めば、初めて見る mv でも意味が分かる。",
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
    learnTitle: "学ぶ — 変数は「名前のついた置き場所」",
    learnBody: "変数は、データに名前をつけて置いておく場所だ。= は「等しい」ではなく「入れる」という意味で、右側の値を左側の名前に入れる。プログラムは上から順に進み、代入するたびに中身が変わる。",
    learnExample: "例：score = 10 → score に 10 を入れる。score = score + 5 → 今の score に 5 を足して、また score に入れる。",
    learnWhy: "実務で役立つ理由：変数の値がどこで変わるかを追えれば、初めて見るプログラムでも、データの流れが読めるようになる。",
    predictNote: "まず、答えを出す前に予測してみよう。正解かどうかはまだ出さない。",
    applyQuestion: "応用：x = 3、x = x * 2、print(x) のとき、表示される値はいくつか。",
    applyChoices: ["3", "5", "6", "32"],
    applyCorrect: 2,
    applyExplanation: "正解は 6。最初 x は 3、次に x * 2 で 6 になり、最後に 6 が表示される。変数の中身は、代入するたびに変わる。データの流れを上から追うのが、コードを読む基本だ。",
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
