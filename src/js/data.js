// Generated from src/data/chapters.json by scripts/sync-data.mjs.
// Do not edit by hand: edit chapters.json, then run `npm run sync:data`.
window.CHAPTERS = [
  {
    "id": 1,
    "title": "コマンド・ログ",
    "area": "管制室",
    "status": "ready",
    "requires": [],
    "mystery": "管制室の謎 — error を含む行だけが、どこへ消えたのか。端末の履歴とログとメモを集めて、推理しよう。",
    "stages": [
      {
        "id": 1,
        "level": 1,
        "area": "管制室",
        "title": "コマンドの構造を読む",
        "concept": "コマンドの構造",
        "learnTitle": "学ぶ — コマンドは「動詞＋対象」で読む",
        "learnBody": "コマンドは、最初の言葉が「何をするか」（動詞）、後ろに続く言葉が「何に・どこに」（対象）を表す。英語の略語になっていることが多い。cp は copy、ls は list、grep は「条件に合う行を探す」、> は「出力をファイルへ送る」という意味だ。",
        "learnExample": "例：grep \"error\" app.log > errors.txt → 「error を含む行を探す」＋「app.log から」＋「errors.txt へ送る」",
        "learnWhy": "実務で役立つ理由：初めて見るコマンドでも、最初の言葉と後ろの言葉に分けて読めば、暗記しなくても意味を推測できる。ログから必要な行だけを取り出すのは、実務でよくある作業だ。",
        "predictNote": "まず、答えを出す前に予測してみよう。ここでは、最終的な答えではなく、コマンドの意味を予測する。",
        "predictQuestion": "grep は、何をする命令だと思う？",
        "predictChoices": [
          "条件に合う行を探す",
          "ファイルを削除する",
          "ファイルの中身を表示する",
          "ファイルをコピーする"
        ],
        "predictCorrect": 0,
        "clues": [
          {
            "label": "端末",
            "x": 80,
            "y": 120,
            "text": "端末の履歴：$ grep \"error\" app.log > errors.txt"
          },
          {
            "label": "ログ",
            "x": 240,
            "y": 120,
            "text": "app.log の一部：\nINFO 起動しました\nERROR 接続に失敗しました\nINFO 処理を続けます\nERROR 時間切れになりました"
          },
          {
            "label": "メモ",
            "x": 400,
            "y": 120,
            "text": "調査員のメモ：「error を含む行だけを、別のファイルにまとめたい」"
          }
        ],
        "intro": "管制室の端末が止まっている。手がかりを3つ集めて、何が起きたか確かめよう。",
        "material": "$ grep \"error\" app.log > errors.txt",
        "materialText": "コマンドは、app.log から error を含む行を探し、errors.txt へ送っている。app.log の中身は、手がかりメモの「ログ」で見直せる。",
        "question": "このコマンドのあと、新しく作られる errors.txt の中身はどうなるか。",
        "choices": [
          "app.log の中身が、すべてコピーされる",
          "error を含む行だけが入る",
          "error を含む行だけが削除される",
          "何も入らない。errors.txt は作られない"
        ],
        "correct": 1,
        "analysisQuestion": "予測の根拠として、一番大事なのはコマンドのどの部分か。",
        "analysisChoices": [
          "grep という言葉",
          "「>」とその後ろ",
          "app.log という名前",
          "errors.txt という名前"
        ],
        "analysisCorrect": 1,
        "analysisExplanation": "「>」とその後ろが決め手だ。「>」は出力をファイルへ送る意味で、その後ろが送り先になる。grep が「探す」、> が「送る」を表す。",
        "hints": [
          "grep は、条件に合う行を探す命令だ。",
          "「>」は、出力をファイルへ送るという意味だ。",
          "app.log は、読む元のファイルの名前だ。"
        ],
        "explanation": "正解は「error を含む行だけが入る」。grep は条件に合う行だけを取り出し、> はその出力を errors.txt へ送る。つまり、ERROR の2行だけが errors.txt に入る。コマンドは「何を・どこから・どこへ」という構造で読むと、暗記しなくても意味が分かる。",
        "applyQuestion": "応用：コマンド「sort names.txt > sorted.txt」は何をしているか。",
        "applyChoices": [
          "names.txt を並べ替えて、sorted.txt に入れる",
          "names.txt を削除する",
          "names.txt の中身を表示するだけ",
          "sorted.txt を names.txt にコピーする"
        ],
        "applyCorrect": 0,
        "applyExplanation": "正解は「names.txt を並べ替えて、sorted.txt に入れる」。sort は並べ替える命令で、> はその出力を sorted.txt へ送る。cp や grep と同じ「動詞＋対象」の構造で読めば、初めて見る命令でも意味が分かる。"
      }
    ]
  },
  {
    "id": 2,
    "title": "変数とデータ",
    "area": "コードアーカイブ",
    "status": "ready",
    "requires": [
      1
    ],
    "mystery": "コードアーカイブの謎 — 合計が、どこで変わったのか。コードと実行結果と設計書を集めて、推理しよう。",
    "stages": [
      {
        "id": 2,
        "level": 1,
        "area": "コードアーカイブ",
        "title": "変数とデータの流れを読む",
        "concept": "変数とデータの流れ",
        "learnTitle": "学ぶ — 変数は「名前のついた置き場所」",
        "learnBody": "変数は、データに名前をつけて置いておく場所だ。= は「等しい」ではなく「入れる」という意味で、右側の値を左側の名前に入れる。for は「繰り返す」という意味で、リストの中身を1つずつ取り出して、同じ処理を繰り返す。プログラムは上から順に進み、代入するたびに中身が変わる。",
        "learnExample": "例：count = 0 → count に 0 を入れる。for n in [2, 4, 6] → n が 2、4、6 と変わるたびに、count = count + n を繰り返す。",
        "learnWhy": "実務で役立つ理由：変数の値がどこで変わるかを追えれば、初めて見るプログラムでも、データの流れが読めるようになる。合計や集計は、実務でよく出てくる考え方だ。",
        "predictNote": "まず、答えを出す前に予測してみよう。ここでは、最終的な答えではなく、言葉の意味を予測する。",
        "predictQuestion": "for は、何をする言葉だと思う？",
        "predictChoices": [
          "繰り返す",
          "止める",
          "表示する",
          "足す"
        ],
        "predictCorrect": 0,
        "clues": [
          {
            "label": "コード",
            "x": 80,
            "y": 120,
            "text": "見つかったコード：\ncount = 0\nfor n in [2, 4, 6]:\n    count = count + n\nprint(count)"
          },
          {
            "label": "実行結果",
            "x": 240,
            "y": 120,
            "text": "実行結果の記録：\n1回目：count は 2 になった\n2回目：count は 6 になった\n3回目：count は 12 になった"
          },
          {
            "label": "設計書",
            "x": 400,
            "y": 120,
            "text": "設計書の一文：「リストの数字を、すべて合計して表示する」"
          }
        ],
        "intro": "古いプログラムが見つかった。手がかりを3つ集めて、データがどう変わっていくか追ってみよう。",
        "material": "count = 0\nfor n in [2, 4, 6]:\n    count = count + n\nprint(count)",
        "materialText": "count は最初 0。n が 2、4、6 と変わるたびに、count に n を足していく。手がかりを3つ集めると、この流れが分かる。",
        "question": "最後に表示される count の値はいくつか。",
        "choices": [
          "6",
          "10",
          "12",
          "24"
        ],
        "correct": 2,
        "analysisQuestion": "予測の根拠として、一番大事なのはコードのどの部分か。",
        "analysisChoices": [
          "count = 0",
          "for n in [2, 4, 6]",
          "count = count + n",
          "print(count)"
        ],
        "analysisCorrect": 2,
        "analysisExplanation": "count = count + n が決め手だ。これが「今の count に n を足して、また count に入れる」という意味で、合計が作られていく。",
        "hints": [
          "for は、繰り返すという意味だ。",
          "= は、右側の値を左側に入れるという意味だ。",
          "print は、表示するという意味だ。"
        ],
        "explanation": "正解は 12。最初 count は 0、n が 2 のとき 2、4 のとき 6、6 のとき 12 になり、最後に 12 が表示される。変数は「名前のついた置き場所」で、代入するたびに中身が変わる。データの流れを上から追うのが、コードを読む基本だ。",
        "applyQuestion": "応用：total = 0、for n in [1, 3, 5]: total = total + n、print(total) のとき、表示される値はいくつか。",
        "applyChoices": [
          "5",
          "8",
          "9",
          "15"
        ],
        "applyCorrect": 2,
        "applyExplanation": "正解は 9。最初 total は 0、n が 1 のとき 1、3 のとき 4、5 のとき 9 になり、最後に 9 が表示される。変数の中身は、代入するたびに変わる。データの流れを上から追うのが、コードを読む基本だ。"
      }
    ]
  },
  {
    "id": 3,
    "title": "条件分岐と繰り返し",
    "area": "コードアーカイブ",
    "status": "preparing",
    "requires": [
      2
    ],
    "mystery": "準備中の章。条件と繰り返しの謎を、ここで解くことになる。",
    "stages": []
  },
  {
    "id": 4,
    "title": "関数",
    "area": "コードアーカイブ",
    "status": "preparing",
    "requires": [
      3
    ],
    "mystery": "準備中の章。関数の謎を、ここで解くことになる。",
    "stages": []
  },
  {
    "id": 5,
    "title": "クラスとフィールド",
    "area": "コードアーカイブ",
    "status": "preparing",
    "requires": [
      2,
      4
    ],
    "mystery": "準備中の章。クラスとフィールドの謎を、ここで解くことになる。",
    "stages": []
  },
  {
    "id": 6,
    "title": "継承",
    "area": "コードアーカイブ",
    "status": "preparing",
    "requires": [
      5
    ],
    "mystery": "準備中の章。継承の謎を、ここで解くことになる。",
    "stages": []
  },
  {
    "id": 7,
    "title": "デバッグ・エラー",
    "area": "システム管理エリア",
    "status": "preparing",
    "requires": [
      2
    ],
    "mystery": "準備中の章。エラーの謎を、ここで解くことになる。",
    "stages": []
  },
  {
    "id": 8,
    "title": "仕様・設計",
    "area": "設計室",
    "status": "preparing",
    "requires": [
      5,
      7
    ],
    "mystery": "準備中の章。仕様と設計の謎を、ここで解くことになる。",
    "stages": []
  }
];
