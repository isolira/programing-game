// Generated from src/data/chapters.json by scripts/sync-data.mjs.
// Do not edit by hand: edit chapters.json, then run `npm run sync:data`.
window.CHAPTERS = [
  {
    "id": 1,
    "title": "コマンド・ログ",
    "area": "管制室",
    "status": "ready",
    "requires": [],
    "mystery": "管制室の謎 — error を含む行だけが、どこへ消えたのか。pwd から始めて、find とパイプまで、コマンドを1つずつ学んで推理しよう。",
    "stages": [
      {
        "id": 1,
        "level": 1,
        "area": "管制室",
        "title": "pwd — 今いる場所を知る",
        "concept": "pwd",
        "learnTitle": "学ぶ — pwd — 今いる場所を知る",
        "learnBody": "pwd は print working directory の略で、「今いる場所」を教えてくれる命令だ。ターミナルは、いつもどこかのフォルダの中にいる。何をするにも、まず今どこにいるかを知るのが最初の一歩だ。",
        "learnExample": "例：$ pwd → /home/tanaka/logs",
        "learnWhy": "実務で役立つ理由：ファイルが見つからないとき、まず pwd で今の場所を確かめる。場所が分かれば、次に何をすればいいか分かる。",
        "predictNote": "まず、答えを出す前に予測してみよう。ここでは、最終的な答えではなく、コマンドの意味を予測する。",
        "predictQuestion": "pwd は、何をする命令だと思う？",
        "predictChoices": [
          "今いる場所を表示する",
          "ファイルを削除する",
          "ファイルを作る",
          "パソコンを止める"
        ],
        "predictCorrect": 0,
        "clues": [
          {
            "label": "端末",
            "x": 80,
            "y": 120,
            "text": "端末の履歴：$ pwd"
          },
          {
            "label": "画面",
            "x": 240,
            "y": 120,
            "text": "画面に表示された文字：\n/home/tanaka/logs"
          },
          {
            "label": "メモ",
            "x": 400,
            "y": 120,
            "text": "調査員のメモ：「今いる場所を確かめたい。端末に pwd と打ってみよう」"
          }
        ],
        "intro": "管制室の端末が止まっている。手がかりを3つ集めて、何が起きたか確かめよう。",
        "material": "$ pwd",
        "materialText": "pwd を打つと、今いるフォルダの場所が表示される。",
        "question": "pwd を打ったあと、画面に表示されるのは何か。",
        "choices": [
          "今いるフォルダの場所",
          "ファイルの中身",
          "今日の日付",
          "パソコンの名前"
        ],
        "correct": 0,
        "analysisQuestion": "予測の根拠として、一番大事なのはコマンドのどの部分か。",
        "analysisChoices": [
          "pwd という言葉",
          "「$」の記号",
          "画面の色",
          "キーボードの種類"
        ],
        "analysisCorrect": 0,
        "analysisExplanation": "pwd という言葉そのものが決め手だ。pwd は print working directory、「今いる場所を表示する」という意味の略だ。",
        "hints": [
          "pwd は、今いる場所を表示する命令だ。",
          "pwd は、ファイルを作る命令ではない。",
          "pwd は、場所を変える命令ではない。"
        ],
        "explanation": "正解は「今いるフォルダの場所」。pwd は print working directory の略で、今いるフォルダの場所を表示するだけだ。ファイルの中身も、場所の移動もしない。まず今どこにいるかを知るのが、コマンドラインの最初の一歩だ。",
        "applyQuestion": "応用：今いる場所が /home/tanaka だとする。pwd の結果はどうなるか。",
        "applyChoices": [
          "/home/tanaka と表示される",
          "tanaka だけ表示される",
          "何も表示されない",
          "エラーになる"
        ],
        "applyCorrect": 0,
        "applyExplanation": "正解は「/home/tanaka と表示される」。pwd は、今いるフォルダの場所を、そのまま表示する。"
      },
      {
        "id": 2,
        "level": 1,
        "area": "管制室",
        "title": "ls — 中身の一覧を見る",
        "concept": "ls",
        "learnTitle": "学ぶ — ls — 中身の一覧を見る",
        "learnBody": "ls は list の略で、フォルダの中身を一覧で表示する命令だ。何も指定しなければ、今いるフォルダの中身が表示される。ファイルの名前だけが並ぶ。",
        "learnExample": "例：$ ls → app.log  config.txt  errors.txt",
        "learnWhy": "実務で役立つ理由：フォルダに何があるか分からないとき、まず ls で中身を見る。ファイルの名前が分かれば、次に読むものが決まる。",
        "predictNote": "まず、答えを出す前に予測してみよう。ここでは、最終的な答えではなく、コマンドの意味を予測する。",
        "predictQuestion": "ls は、何をする命令だと思う？",
        "predictChoices": [
          "フォルダの中身を一覧で表示する",
          "ファイルの中身を表示する",
          "ファイルを削除する",
          "フォルダを移動する"
        ],
        "predictCorrect": 0,
        "clues": [
          {
            "label": "端末",
            "x": 80,
            "y": 120,
            "text": "端末の履歴：$ ls"
          },
          {
            "label": "画面",
            "x": 240,
            "y": 120,
            "text": "画面に表示された文字：\napp.log  config.txt  errors.txt"
          },
          {
            "label": "メモ",
            "x": 400,
            "y": 120,
            "text": "調査員のメモ：「フォルダの中に何があるか見たい。端末に ls と打ってみよう」"
          }
        ],
        "intro": "管制室の端末が止まっている。手がかりを3つ集めて、何が起きたか確かめよう。",
        "material": "$ ls",
        "materialText": "ls を打つと、今いるフォルダの中身の名前が並ぶ。",
        "question": "ls を打ったあと、画面に表示されるのは何か。",
        "choices": [
          "ファイルの名前の一覧",
          "ファイルの中身",
          "今いる場所",
          "今日の日付"
        ],
        "correct": 0,
        "analysisQuestion": "予測の根拠として、一番大事なのはコマンドのどの部分か。",
        "analysisChoices": [
          "ls という言葉",
          "「$」の記号",
          "画面の色",
          "ファイルの数"
        ],
        "analysisCorrect": 0,
        "analysisExplanation": "ls という言葉そのものが決め手だ。ls は list の略で、「一覧にする」という意味だ。",
        "hints": [
          "ls は、フォルダの中身を一覧で表示する命令だ。",
          "ls は、ファイルの中身を表示する命令ではない。",
          "ls は、場所を移動する命令ではない。"
        ],
        "explanation": "正解は「ファイルの名前の一覧」。ls は list の略で、フォルダの中身の名前を並べるだけだ。中身までは表示しない。中身を読むのは、cat などの別の命令の仕事だ。",
        "applyQuestion": "応用：フォルダに a.txt と b.txt があるとき、ls の結果はどうなるか。",
        "applyChoices": [
          "a.txt と b.txt の名前が並ぶ",
          "a.txt の中身が表示される",
          "何も表示されない",
          "エラーになる"
        ],
        "applyCorrect": 0,
        "applyExplanation": "正解は「a.txt と b.txt の名前が並ぶ」。ls は名前の一覧を表示するだけだ。"
      },
      {
        "id": 3,
        "level": 1,
        "area": "管制室",
        "title": "ls -l — 詳しい一覧を見る",
        "concept": "ls -l",
        "learnTitle": "学ぶ — ls -l — 詳しい一覧を見る",
        "learnBody": "ls -l は、ls に -l（long、長い・詳しい）というオプションをつけた形だ。名前だけでなく、権限、持ち主、大きさ、更新された日時も表示される。-l のような後ろの言葉を「オプション」という。",
        "learnExample": "例：$ ls -l → -rw-r--r-- 1 tanaka 120 12月10日 app.log",
        "learnWhy": "実務で役立つ理由：ファイルがいつ変わったか、どれくらい大きいかを知りたいとき、ls -l を使う。ログがいつ更新されたかは、トラブルの原因を探す手がかりになる。",
        "predictNote": "まず、答えを出す前に予測してみよう。ここでは、最終的な答えではなく、コマンドの意味を予測する。",
        "predictQuestion": "ls の後ろの -l は、何を意味すると思う？",
        "predictChoices": [
          "詳しく表示する",
          "ファイルを削除する",
          "一覧を短くする",
          "フォルダを移動する"
        ],
        "predictCorrect": 0,
        "clues": [
          {
            "label": "端末",
            "x": 80,
            "y": 120,
            "text": "端末の履歴：$ ls -l"
          },
          {
            "label": "画面",
            "x": 240,
            "y": 120,
            "text": "画面に表示された文字：\n-rw-r--r-- 1 tanaka 120 12月10日 app.log"
          },
          {
            "label": "メモ",
            "x": 400,
            "y": 120,
            "text": "調査員のメモ：「ファイルの大きさや日時も知りたい。ls -l と打ってみよう」"
          }
        ],
        "intro": "管制室の端末が止まっている。手がかりを3つ集めて、何が起きたか確かめよう。",
        "material": "$ ls -l",
        "materialText": "ls -l を打つと、名前のほかに、大きさや更新された日時も表示される。",
        "question": "ls -l を打ったあと、ls だけのときと比べて増えるのは何か。",
        "choices": [
          "大きさや更新された日時",
          "ファイルの数",
          "フォルダの場所",
          "今日の日付"
        ],
        "correct": 0,
        "analysisQuestion": "予測の根拠として、一番大事なのはコマンドのどの部分か。",
        "analysisChoices": [
          "-l という後ろの言葉",
          "ls という言葉",
          "「$」の記号",
          "画面の色"
        ],
        "analysisCorrect": 0,
        "analysisExplanation": "-l という後ろの言葉が決め手だ。-l は long の略で、「詳しく」という意味のオプションだ。",
        "hints": [
          "-l は、詳しく表示するという意味のオプションだ。",
          "ls は、フォルダの中身を一覧で表示する命令だ。",
          "オプションは、命令の後ろにつけて動きを変える言葉だ。"
        ],
        "explanation": "正解は「大きさや更新された日時」。-l は long の略で、ls の表示を詳しくするオプションだ。名前だけでなく、権限、持ち主、大きさ、更新された日時が表示される。オプションは、命令の後ろにつけて動きを変える言葉だ。",
        "applyQuestion": "応用：ファイルの更新された日時を知りたいとき、使うのはどれか。",
        "applyChoices": [
          "ls -l",
          "ls",
          "pwd",
          "cat"
        ],
        "applyCorrect": 0,
        "applyExplanation": "正解は「ls -l」。-l をつけると、更新された日時も表示される。"
      },
      {
        "id": 4,
        "level": 1,
        "area": "管制室",
        "title": "cd — 別のフォルダへ移動する",
        "concept": "cd",
        "learnTitle": "学ぶ — cd — 別のフォルダへ移動する",
        "learnBody": "cd は change directory の略で、別のフォルダへ移動する命令だ。後ろにフォルダの名前を書く。移動したあと、pwd で確かめると、場所が変わっている。",
        "learnExample": "例：$ cd logs → $ pwd → /home/tanaka/logs",
        "learnWhy": "実務で役立つ理由：調べたいファイルがあるフォルダへ移動するのが、作業の基本だ。場所を移動してから、ls や cat を使う。",
        "predictNote": "まず、答えを出す前に予測してみよう。ここでは、最終的な答えではなく、コマンドの意味を予測する。",
        "predictQuestion": "cd は、何をする命令だと思う？",
        "predictChoices": [
          "別のフォルダへ移動する",
          "ファイルの中身を表示する",
          "フォルダを作る",
          "フォルダを削除する"
        ],
        "predictCorrect": 0,
        "clues": [
          {
            "label": "端末",
            "x": 80,
            "y": 120,
            "text": "端末の履歴：$ cd logs"
          },
          {
            "label": "画面",
            "x": 240,
            "y": 120,
            "text": "画面に表示された文字：\n$ cd logs\n$ pwd\n/home/tanaka/logs"
          },
          {
            "label": "メモ",
            "x": 400,
            "y": 120,
            "text": "調査員のメモ：「ログのあるフォルダへ移動したい。cd logs と打ってみよう」"
          }
        ],
        "intro": "管制室の端末が止まっている。手がかりを3つ集めて、何が起きたか確かめよう。",
        "material": "$ cd logs",
        "materialText": "cd logs を打つと、今いる場所が logs フォルダに変わる。",
        "question": "cd logs を打ったあと、今いる場所はどうなるか。",
        "choices": [
          "logs フォルダの中になる",
          "変わらない",
          "logs フォルダが消える",
          "logs フォルダが作られる"
        ],
        "correct": 0,
        "analysisQuestion": "予測の根拠として、一番大事なのはコマンドのどの部分か。",
        "analysisChoices": [
          "cd という言葉",
          "logs という名前",
          "「$」の記号",
          "画面の色"
        ],
        "analysisCorrect": 0,
        "analysisExplanation": "cd という言葉が決め手だ。cd は change directory、「フォルダを変える」という意味だ。logs は移動先の名前だ。",
        "hints": [
          "cd は、別のフォルダへ移動する命令だ。",
          "cd の後ろの言葉は、移動先のフォルダの名前だ。",
          "cd は、フォルダを作る命令ではない。"
        ],
        "explanation": "正解は「logs フォルダの中になる」。cd は change directory の略で、後ろに書いたフォルダへ移動する。移動したあと pwd で確かめると、場所が変わっている。",
        "applyQuestion": "応用：今いる場所が /home/tanaka で、cd logs と打つとどうなるか。",
        "applyChoices": [
          "/home/tanaka/logs に移動する",
          "/logs に移動する",
          "logs が作られる",
          "何も変わらない"
        ],
        "applyCorrect": 0,
        "applyExplanation": "正解は「/home/tanaka/logs に移動する」。cd は、今いる場所の中の logs フォルダへ移動する。"
      },
      {
        "id": 5,
        "level": 1,
        "area": "管制室",
        "title": "cd .. — 親のフォルダへ戻る",
        "concept": "cd ..",
        "learnTitle": "学ぶ — cd .. — 親のフォルダへ戻る",
        "learnBody": "..（ドット2つ）は、「親のフォルダ」、つまり今いるフォルダの1つ上のフォルダを表す。cd .. と打つと、1つ上のフォルダへ戻れる。ドット1つ「.」は今いるフォルダそのものを表す。",
        "learnExample": "例：今いる場所が /home/tanaka/logs のとき、$ cd .. → /home/tanaka",
        "learnWhy": "実務で役立つ理由：深いフォルダに入りすぎたとき、cd .. で1つずつ戻れる。.. を知っていると、フォルダの間を行き来できる。",
        "predictNote": "まず、答えを出す前に予測してみよう。ここでは、最終的な答えではなく、コマンドの意味を予測する。",
        "predictQuestion": "cd .. の「..」は、何を表すと思う？",
        "predictChoices": [
          "1つ上のフォルダ（親のフォルダ）",
          "今いるフォルダ",
          "一番上のフォルダ",
          "ファイルを2つ"
        ],
        "predictCorrect": 0,
        "clues": [
          {
            "label": "端末",
            "x": 80,
            "y": 120,
            "text": "端末の履歴：$ cd .."
          },
          {
            "label": "画面",
            "x": 240,
            "y": 120,
            "text": "画面に表示された文字：\n$ pwd\n/home/tanaka/logs\n$ cd ..\n$ pwd\n/home/tanaka"
          },
          {
            "label": "メモ",
            "x": 400,
            "y": 120,
            "text": "調査員のメモ：「1つ上のフォルダへ戻りたい。cd .. と打ってみよう」"
          }
        ],
        "intro": "管制室の端末が止まっている。手がかりを3つ集めて、何が起きたか確かめよう。",
        "material": "$ cd ..",
        "materialText": "cd .. を打つと、1つ上のフォルダへ戻る。",
        "question": "今いる場所が /home/tanaka/logs のとき、cd .. のあとどこにいるか。",
        "choices": [
          "/home/tanaka",
          "/home/tanaka/logs",
          "/home",
          "/"
        ],
        "correct": 0,
        "analysisQuestion": "予測の根拠として、一番大事なのはコマンドのどの部分か。",
        "analysisChoices": [
          "「..」という部分",
          "cd という言葉",
          "「$」の記号",
          "画面の色"
        ],
        "analysisCorrect": 0,
        "analysisExplanation": "「..」という部分が決め手だ。.. は「親のフォルダ」を表す。cd は移動するという意味で、行き先が .. だから1つ上へ戻る。",
        "hints": [
          ".. は、1つ上のフォルダを表す。",
          "cd は、別のフォルダへ移動する命令だ。",
          ".（ドット1つ）は今いるフォルダを表す。"
        ],
        "explanation": "正解は「/home/tanaka」。.. は親のフォルダを表すので、cd .. は1つ上のフォルダへ戻る。ドット1つ「.」は今いるフォルダそのものを表す。.. を知っていると、フォルダの間を行き来できる。",
        "applyQuestion": "応用：今いる場所が /a/b/c のとき、cd .. を2回打つとどこにいるか。",
        "applyChoices": [
          "/a",
          "/a/b",
          "/a/b/c",
          "/"
        ],
        "applyCorrect": 0,
        "applyExplanation": "正解は「/a」。cd .. を1回で /a/b、もう1回で /a になる。"
      },
      {
        "id": 6,
        "level": 1,
        "area": "管制室",
        "title": "cat — ファイルの中身を表示する",
        "concept": "cat",
        "learnTitle": "学ぶ — cat — ファイルの中身を表示する",
        "learnBody": "cat は concatenate（つなげる）の略だが、ファイルの中身を表示するときによく使う命令だ。後ろにファイルの名前を書くと、その中身が画面に表示される。",
        "learnExample": "例：$ cat app.log → INFO 起動しました",
        "learnWhy": "実務で役立つ理由：ログや設定ファイルの中身をさっと見たいとき、まず cat を使う。中身を見ないと、何が起きたか分からない。",
        "predictNote": "まず、答えを出す前に予測してみよう。ここでは、最終的な答えではなく、コマンドの意味を予測する。",
        "predictQuestion": "cat は、何をする命令だと思う？",
        "predictChoices": [
          "ファイルの中身を表示する",
          "ファイルの名前の一覧を表示する",
          "ファイルを削除する",
          "ファイルをコピーする"
        ],
        "predictCorrect": 0,
        "clues": [
          {
            "label": "端末",
            "x": 80,
            "y": 120,
            "text": "端末の履歴：$ cat app.log"
          },
          {
            "label": "ログ",
            "x": 240,
            "y": 120,
            "text": "app.log の一部：\nINFO 起動しました\nERROR 接続に失敗しました"
          },
          {
            "label": "メモ",
            "x": 400,
            "y": 120,
            "text": "調査員のメモ：「app.log の中身を見たい。cat app.log と打ってみよう」"
          }
        ],
        "intro": "管制室の端末が止まっている。手がかりを3つ集めて、何が起きたか確かめよう。",
        "material": "$ cat app.log",
        "materialText": "cat app.log を打つと、app.log の中身が画面に表示される。",
        "question": "cat app.log を打ったあと、画面に表示されるのは何か。",
        "choices": [
          "app.log の中身",
          "app.log という名前だけ",
          "今いる場所",
          "ファイルの一覧"
        ],
        "correct": 0,
        "analysisQuestion": "予測の根拠として、一番大事なのはコマンドのどの部分か。",
        "analysisChoices": [
          "cat という言葉",
          "app.log という名前",
          "「$」の記号",
          "画面の色"
        ],
        "analysisCorrect": 0,
        "analysisExplanation": "cat という言葉が決め手だ。cat はファイルの中身を表示する命令で、app.log は読むファイルの名前だ。",
        "hints": [
          "cat は、ファイルの中身を表示する命令だ。",
          "cat の後ろの言葉は、読むファイルの名前だ。",
          "ls は名前の一覧で、cat は中身を表示する。"
        ],
        "explanation": "正解は「app.log の中身」。cat はファイルの中身を表示する命令だ。ls が名前の一覧を表示するのに対し、cat は中身を表示する。名前と中身は、別の命令で見る。",
        "applyQuestion": "応用：config.txt の中身を見たいとき、打つのはどれか。",
        "applyChoices": [
          "cat config.txt",
          "ls config.txt",
          "pwd config.txt",
          "cd config.txt"
        ],
        "applyCorrect": 0,
        "applyExplanation": "正解は「cat config.txt」。cat の後ろにファイルの名前を書くと、その中身が表示される。"
      },
      {
        "id": 7,
        "level": 1,
        "area": "管制室",
        "title": "head — ファイルの最初だけ読む",
        "concept": "head",
        "learnTitle": "学ぶ — head — ファイルの最初だけ読む",
        "learnBody": "head は、ファイルの最初の方だけを表示する命令だ。ふつうは最初の10行が表示される。大きなログファイルの最初だけを、さっと見たいときに使う。",
        "learnExample": "例：$ head app.log → 最初の10行だけが表示される",
        "learnWhy": "実務で役立つ理由：ログが何千行もあるとき、全部読むのは大変だ。head で最初だけ見て、どんなファイルか確かめる。",
        "predictNote": "まず、答えを出す前に予測してみよう。ここでは、最終的な答えではなく、コマンドの意味を予測する。",
        "predictQuestion": "head は、何をする命令だと思う？",
        "predictChoices": [
          "ファイルの最初の方だけを表示する",
          "ファイルの最後の方だけを表示する",
          "ファイルの名前を表示する",
          "ファイルを削除する"
        ],
        "predictCorrect": 0,
        "clues": [
          {
            "label": "端末",
            "x": 80,
            "y": 120,
            "text": "端末の履歴：$ head app.log"
          },
          {
            "label": "ログ",
            "x": 240,
            "y": 120,
            "text": "app.log の一部（最初の方）：\nINFO 起動しました\nINFO 設定を読み込みました"
          },
          {
            "label": "メモ",
            "x": 400,
            "y": 120,
            "text": "調査員のメモ：「app.log の最初だけ見たい。head app.log と打ってみよう」"
          }
        ],
        "intro": "管制室の端末が止まっている。手がかりを3つ集めて、何が起きたか確かめよう。",
        "material": "$ head app.log",
        "materialText": "head app.log を打つと、app.log の最初の10行だけが表示される。",
        "question": "head app.log を打ったあと、表示されるのは何か。",
        "choices": [
          "app.log の最初の10行だけ",
          "app.log の全部",
          "app.log の最後の10行だけ",
          "app.log の名前だけ"
        ],
        "correct": 0,
        "analysisQuestion": "予測の根拠として、一番大事なのはコマンドのどの部分か。",
        "analysisChoices": [
          "head という言葉",
          "app.log という名前",
          "「$」の記号",
          "画面の色"
        ],
        "analysisCorrect": 0,
        "analysisExplanation": "head という言葉が決め手だ。head は「先頭」という意味で、ファイルの最初の方だけを表示する。",
        "hints": [
          "head は、ファイルの最初の方だけを表示する命令だ。",
          "ふつうは最初の10行が表示される。",
          "head は、ファイルの最後を表示する命令ではない。"
        ],
        "explanation": "正解は「app.log の最初の10行だけ」。head はファイルの最初の方だけを表示する命令で、ふつうは最初の10行だ。大きなファイルの最初だけを、さっと見たいときに使う。",
        "applyQuestion": "応用：大きなログの最初だけ見たいとき、使うのはどれか。",
        "applyChoices": [
          "head",
          "tail",
          "ls",
          "pwd"
        ],
        "applyCorrect": 0,
        "applyExplanation": "正解は「head」。head はファイルの最初の方だけを表示する。"
      },
      {
        "id": 8,
        "level": 1,
        "area": "管制室",
        "title": "tail — ファイルの最後だけ読む",
        "concept": "tail",
        "learnTitle": "学ぶ — tail — ファイルの最後だけ読む",
        "learnBody": "tail は、ファイルの最後の方だけを表示する命令だ。ふつうは最後の10行が表示される。ログの最新の行を、さっと見たいときに使う。-f をつけると、新しい行が追加されるたびに表示される。",
        "learnExample": "例：$ tail app.log → 最後の10行だけが表示される",
        "learnWhy": "実務で役立つ理由：トラブルの原因は、ログの最後の方に書かれていることが多い。tail で最新の行だけ見ると、原因に早くたどり着ける。",
        "predictNote": "まず、答えを出す前に予測してみよう。ここでは、最終的な答えではなく、コマンドの意味を予測する。",
        "predictQuestion": "tail は、何をする命令だと思う？",
        "predictChoices": [
          "ファイルの最後の方だけを表示する",
          "ファイルの最初の方だけを表示する",
          "ファイルの名前を表示する",
          "ファイルを削除する"
        ],
        "predictCorrect": 0,
        "clues": [
          {
            "label": "端末",
            "x": 80,
            "y": 120,
            "text": "端末の履歴：$ tail app.log"
          },
          {
            "label": "ログ",
            "x": 240,
            "y": 120,
            "text": "app.log の一部（最後の方）：\nERROR 時間切れになりました\nINFO 処理を続けます"
          },
          {
            "label": "メモ",
            "x": 400,
            "y": 120,
            "text": "調査員のメモ：「app.log の最後だけ見たい。tail app.log と打ってみよう」"
          }
        ],
        "intro": "管制室の端末が止まっている。手がかりを3つ集めて、何が起きたか確かめよう。",
        "material": "$ tail app.log",
        "materialText": "tail app.log を打つと、app.log の最後の10行だけが表示される。",
        "question": "tail app.log を打ったあと、表示されるのは何か。",
        "choices": [
          "app.log の最後の10行だけ",
          "app.log の全部",
          "app.log の最初の10行だけ",
          "app.log の名前だけ"
        ],
        "correct": 0,
        "analysisQuestion": "予測の根拠として、一番大事なのはコマンドのどの部分か。",
        "analysisChoices": [
          "tail という言葉",
          "app.log という名前",
          "「$」の記号",
          "画面の色"
        ],
        "analysisCorrect": 0,
        "analysisExplanation": "tail という言葉が決め手だ。tail は「しっぽ・最後」という意味で、ファイルの最後の方だけを表示する。",
        "hints": [
          "tail は、ファイルの最後の方だけを表示する命令だ。",
          "ふつうは最後の10行が表示される。",
          "tail は、ファイルの最初を表示する命令ではない。"
        ],
        "explanation": "正解は「app.log の最後の10行だけ」。tail はファイルの最後の方だけを表示する命令で、ふつうは最後の10行だ。ログの最新の行を見るのに使う。",
        "applyQuestion": "応用：ログの最新の行だけ見たいとき、使うのはどれか。",
        "applyChoices": [
          "tail",
          "head",
          "ls",
          "pwd"
        ],
        "applyCorrect": 0,
        "applyExplanation": "正解は「tail」。tail はファイルの最後の方だけを表示する。"
      },
      {
        "id": 9,
        "level": 1,
        "area": "管制室",
        "title": "wc — 行や単語の数を数える",
        "concept": "wc",
        "learnTitle": "学ぶ — wc — 行や単語の数を数える",
        "learnBody": "wc は word count の略で、行や単語、文字の数を数える命令だ。-l をつけると、行の数だけを数える。ログが何行あるか、error が何行あるかを知りたいときに使う。",
        "learnExample": "例：$ wc -l app.log → 120 app.log",
        "learnWhy": "実務で役立つ理由：ログが何行あるか分かれば、トラブルの大きさが分かる。error の行数を数えれば、問題が何件あるか分かる。",
        "predictNote": "まず、答えを出す前に予測してみよう。ここでは、最終的な答えではなく、コマンドの意味を予測する。",
        "predictQuestion": "wc -l の -l は、何を数えると思う？",
        "predictChoices": [
          "行の数",
          "単語の数",
          "文字の数",
          "ファイルの数"
        ],
        "predictCorrect": 0,
        "clues": [
          {
            "label": "端末",
            "x": 80,
            "y": 120,
            "text": "端末の履歴：$ wc -l app.log"
          },
          {
            "label": "画面",
            "x": 240,
            "y": 120,
            "text": "画面に表示された文字：\n120 app.log"
          },
          {
            "label": "メモ",
            "x": 400,
            "y": 120,
            "text": "調査員のメモ：「app.log が何行あるか知りたい。wc -l app.log と打ってみよう」"
          }
        ],
        "intro": "管制室の端末が止まっている。手がかりを3つ集めて、何が起きたか確かめよう。",
        "material": "$ wc -l app.log",
        "materialText": "wc -l app.log を打つと、app.log の行の数が表示される。",
        "question": "wc -l app.log を打ったあと、表示されるのは何か。",
        "choices": [
          "app.log の行の数",
          "app.log の中身",
          "app.log の名前",
          "app.log の大きさ"
        ],
        "correct": 0,
        "analysisQuestion": "予測の根拠として、一番大事なのはコマンドのどの部分か。",
        "analysisChoices": [
          "-l という後ろの言葉",
          "wc という言葉",
          "app.log という名前",
          "「$」の記号"
        ],
        "analysisCorrect": 0,
        "analysisExplanation": "-l という後ろの言葉が決め手だ。-l は lines の略で、「行の数」という意味のオプションだ。",
        "hints": [
          "wc は、数える命令だ。",
          "-l は、行の数を数えるという意味のオプションだ。",
          "wc は、ファイルの中身を表示する命令ではない。"
        ],
        "explanation": "正解は「app.log の行の数」。wc は word count の略で、-l をつけると行の数だけを数える。何もつけないと、行・単語・文字の数が全部表示される。",
        "applyQuestion": "応用：ファイルの行の数を数えたいとき、使うのはどれか。",
        "applyChoices": [
          "wc -l",
          "cat",
          "head",
          "ls"
        ],
        "applyCorrect": 0,
        "applyExplanation": "正解は「wc -l」。-l は行の数を数えるオプションだ。"
      },
      {
        "id": 10,
        "level": 1,
        "area": "管制室",
        "title": "echo — 文字を表示する",
        "concept": "echo",
        "learnTitle": "学ぶ — echo — 文字を表示する",
        "learnBody": "echo は、後ろに書いた文字を、そのまま画面に表示する命令だ。文字を出したいときや、変数の中身を確かめたいときに使う。",
        "learnExample": "例：$ echo 調査中 → 調査中",
        "learnWhy": "実務で役立つ理由：スクリプトの中で、どこまで進んだかを表示したり、変数の中身を確かめたりするときに使う。",
        "predictNote": "まず、答えを出す前に予測してみよう。ここでは、最終的な答えではなく、コマンドの意味を予測する。",
        "predictQuestion": "echo は、何をする命令だと思う？",
        "predictChoices": [
          "後ろに書いた文字を表示する",
          "ファイルの中身を表示する",
          "ファイルを削除する",
          "フォルダを移動する"
        ],
        "predictCorrect": 0,
        "clues": [
          {
            "label": "端末",
            "x": 80,
            "y": 120,
            "text": "端末の履歴：$ echo 調査中"
          },
          {
            "label": "画面",
            "x": 240,
            "y": 120,
            "text": "画面に表示された文字：\n調査中"
          },
          {
            "label": "メモ",
            "x": 400,
            "y": 120,
            "text": "調査員のメモ：「画面に「調査中」と出したい。echo 調査中 と打ってみよう」"
          }
        ],
        "intro": "管制室の端末が止まっている。手がかりを3つ集めて、何が起きたか確かめよう。",
        "material": "$ echo 調査中",
        "materialText": "echo 調査中 を打つと、画面に「調査中」と表示される。",
        "question": "echo 調査中 を打ったあと、画面に表示されるのは何か。",
        "choices": [
          "調査中",
          "何も表示されない",
          "ファイルの一覧",
          "今いる場所"
        ],
        "correct": 0,
        "analysisQuestion": "予測の根拠として、一番大事なのはコマンドのどの部分か。",
        "analysisChoices": [
          "echo という言葉",
          "調査中 という言葉",
          "「$」の記号",
          "画面の色"
        ],
        "analysisCorrect": 0,
        "analysisExplanation": "echo という言葉が決め手だ。echo は「反響する・繰り返す」という意味で、後ろの言葉をそのまま表示する。",
        "hints": [
          "echo は、後ろに書いた文字を表示する命令だ。",
          "echo は、ファイルの中身を表示する命令ではない。",
          "echo の後ろの言葉は、表示する文字だ。"
        ],
        "explanation": "正解は「調査中」。echo は後ろに書いた文字を、そのまま画面に表示する。ファイルを読むのではなく、書いた文字を出すだけだ。",
        "applyQuestion": "応用：画面に「完了」と出したいとき、打つのはどれか。",
        "applyChoices": [
          "echo 完了",
          "cat 完了",
          "ls 完了",
          "pwd 完了"
        ],
        "applyCorrect": 0,
        "applyExplanation": "正解は「echo 完了」。echo は後ろの文字を表示する。"
      },
      {
        "id": 11,
        "level": 1,
        "area": "管制室",
        "title": "grep — 条件に合う行を探す",
        "concept": "grep",
        "learnTitle": "学ぶ — grep — 条件に合う行を探す",
        "learnBody": "grep は、条件に合う行だけを探して表示する命令だ。後ろに探す言葉と、探すファイルの名前を書く。\"error\" のように、探す言葉は「\"」で囲むことが多い。",
        "learnExample": "例：$ grep \"error\" app.log → ERROR 接続に失敗しました",
        "learnWhy": "実務で役立つ理由：ログの中から、error の行だけを取り出すのは、実務で一番よくある作業だ。grep を使えば、何千行の中から必要な行だけを見つけられる。",
        "predictNote": "まず、答えを出す前に予測してみよう。ここでは、最終的な答えではなく、コマンドの意味を予測する。",
        "predictQuestion": "grep は、何をする命令だと思う？",
        "predictChoices": [
          "条件に合う行を探す",
          "ファイルを削除する",
          "ファイルの中身を全部表示する",
          "ファイルをコピーする"
        ],
        "predictCorrect": 0,
        "clues": [
          {
            "label": "端末",
            "x": 80,
            "y": 120,
            "text": "端末の履歴：$ grep \"error\" app.log"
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
            "text": "調査員のメモ：「error を含む行だけを探したい。grep \"error\" app.log と打ってみよう」"
          }
        ],
        "intro": "管制室の端末が止まっている。手がかりを3つ集めて、何が起きたか確かめよう。",
        "material": "$ grep \"error\" app.log",
        "materialText": "grep \"error\" app.log を打つと、error を含む行だけが表示される。",
        "question": "grep \"error\" app.log を打ったあと、表示されるのは何か。",
        "choices": [
          "error を含む行だけ",
          "app.log の全部",
          "error を含まない行だけ",
          "何も表示されない"
        ],
        "correct": 0,
        "analysisQuestion": "予測の根拠として、一番大事なのはコマンドのどの部分か。",
        "analysisChoices": [
          "grep という言葉",
          "\"error\" という言葉",
          "app.log という名前",
          "「$」の記号"
        ],
        "analysisCorrect": 0,
        "analysisExplanation": "grep という言葉が決め手だ。grep は「条件に合う行を探す」という意味で、\"error\" は探す条件、app.log は探す場所だ。",
        "hints": [
          "grep は、条件に合う行を探す命令だ。",
          "grep の後ろの言葉は、探す条件だ。",
          "grep は、ファイルの全部を表示する命令ではない。"
        ],
        "explanation": "正解は「error を含む行だけ」。grep は条件に合う行だけを探して表示する。\"error\" が条件で、app.log が探す場所だ。ログの中から必要な行だけを取り出すのが、grep の仕事だ。",
        "applyQuestion": "応用：app.log から WARNING を含む行だけを探したいとき、打つのはどれか。",
        "applyChoices": [
          "grep \"WARNING\" app.log",
          "cat \"WARNING\" app.log",
          "ls \"WARNING\" app.log",
          "echo \"WARNING\" app.log"
        ],
        "applyCorrect": 0,
        "applyExplanation": "正解は「grep \"WARNING\" app.log」。grep の後ろに探す言葉と、探すファイルの名前を書く。"
      },
      {
        "id": 12,
        "level": 1,
        "area": "管制室",
        "title": "grep -i — 大文字・小文字を区別せず探す",
        "concept": "grep -i",
        "learnTitle": "学ぶ — grep -i — 大文字・小文字を区別せず探す",
        "learnBody": "grep -i は、grep に -i（ignore case、大文字・小文字を区別しない）というオプションをつけた形だ。error と ERROR を、同じものとして探せる。ログでは error が ERROR と大文字で書かれていることが多い。",
        "learnExample": "例：$ grep -i \"error\" app.log → ERROR 接続に失敗しました",
        "learnWhy": "実務で役立つ理由：ログの書き方は、error、Error、ERROR とまちまちだ。-i をつければ、大文字・小文字の違いで見逃さない。",
        "predictNote": "まず、答えを出す前に予測してみよう。ここでは、最終的な答えではなく、コマンドの意味を予測する。",
        "predictQuestion": "grep -i の -i は、何を意味すると思う？",
        "predictChoices": [
          "大文字・小文字を区別しない",
          "大文字だけを探す",
          "小文字だけを探す",
          "行の数を数える"
        ],
        "predictCorrect": 0,
        "clues": [
          {
            "label": "端末",
            "x": 80,
            "y": 120,
            "text": "端末の履歴：$ grep -i \"error\" app.log"
          },
          {
            "label": "ログ",
            "x": 240,
            "y": 120,
            "text": "app.log の一部：\nINFO 起動しました\nERROR 接続に失敗しました\nerror: 再試行します"
          },
          {
            "label": "メモ",
            "x": 400,
            "y": 120,
            "text": "調査員のメモ：「error を大文字・小文字の区別なく探したい。grep -i \"error\" app.log と打ってみよう」"
          }
        ],
        "intro": "管制室の端末が止まっている。手がかりを3つ集めて、何が起きたか確かめよう。",
        "material": "$ grep -i \"error\" app.log",
        "materialText": "grep -i \"error\" app.log を打つと、ERROR と error の両方が表示される。",
        "question": "grep -i \"error\" app.log を打ったあと、表示されるのは何か。",
        "choices": [
          "ERROR と error の両方",
          "error だけ",
          "ERROR だけ",
          "何も表示されない"
        ],
        "correct": 0,
        "analysisQuestion": "予測の根拠として、一番大事なのはコマンドのどの部分か。",
        "analysisChoices": [
          "-i という後ろの言葉",
          "grep という言葉",
          "\"error\" という言葉",
          "app.log という名前"
        ],
        "analysisCorrect": 0,
        "analysisExplanation": "-i という後ろの言葉が決め手だ。-i は ignore case の略で、「大文字・小文字を区別しない」という意味のオプションだ。",
        "hints": [
          "-i は、大文字・小文字を区別しないという意味だ。",
          "grep は、条件に合う行を探す命令だ。",
          "オプションは、命令の後ろにつけて動きを変える言葉だ。"
        ],
        "explanation": "正解は「ERROR と error の両方」。-i は ignore case の略で、大文字・小文字を区別せずに探す。ログの書き方がまちまちでも、見逃さずに探せる。",
        "applyQuestion": "応用：warning を大文字・小文字の区別なく探したいとき、使うのはどれか。",
        "applyChoices": [
          "grep -i \"warning\" app.log",
          "grep \"warning\" app.log",
          "cat \"warning\" app.log",
          "sort \"warning\" app.log"
        ],
        "applyCorrect": 0,
        "applyExplanation": "正解は「grep -i \"warning\" app.log」。-i をつけると、大文字・小文字を区別せずに探せる。"
      },
      {
        "id": 13,
        "level": 1,
        "area": "管制室",
        "title": "grep -v — 条件に合わない行を探す",
        "concept": "grep -v",
        "learnTitle": "学ぶ — grep -v — 条件に合わない行を探す",
        "learnBody": "grep -v は、grep に -v（invert、逆にする）というオプションをつけた形だ。条件に合う行ではなく、条件に合わない行だけを表示する。INFO 以外の行、つまり問題のある行だけを見たいときに使う。",
        "learnExample": "例：$ grep -v \"INFO\" app.log → ERROR 接続に失敗しました",
        "learnWhy": "実務で役立つ理由：ログのほとんどが INFO のとき、INFO を除けば問題のある行だけが残る。-v を使えば、ノイズを除いて本当に見たい行だけを見られる。",
        "predictNote": "まず、答えを出す前に予測してみよう。ここでは、最終的な答えではなく、コマンドの意味を予測する。",
        "predictQuestion": "grep -v の -v は、何を意味すると思う？",
        "predictChoices": [
          "条件に合わない行を表示する",
          "条件に合う行を表示する",
          "行の数を数える",
          "ファイルを削除する"
        ],
        "predictCorrect": 0,
        "clues": [
          {
            "label": "端末",
            "x": 80,
            "y": 120,
            "text": "端末の履歴：$ grep -v \"INFO\" app.log"
          },
          {
            "label": "ログ",
            "x": 240,
            "y": 120,
            "text": "app.log の一部：\nINFO 起動しました\nERROR 接続に失敗しました\nINFO 処理を続けます"
          },
          {
            "label": "メモ",
            "x": 400,
            "y": 120,
            "text": "調査員のメモ：「INFO 以外の行だけを見たい。grep -v \"INFO\" app.log と打ってみよう」"
          }
        ],
        "intro": "管制室の端末が止まっている。手がかりを3つ集めて、何が起きたか確かめよう。",
        "material": "$ grep -v \"INFO\" app.log",
        "materialText": "grep -v \"INFO\" app.log を打つと、INFO を含まない行だけが表示される。",
        "question": "grep -v \"INFO\" app.log を打ったあと、表示されるのは何か。",
        "choices": [
          "INFO を含まない行だけ",
          "INFO を含む行だけ",
          "app.log の全部",
          "何も表示されない"
        ],
        "correct": 0,
        "analysisQuestion": "予測の根拠として、一番大事なのはコマンドのどの部分か。",
        "analysisChoices": [
          "-v という後ろの言葉",
          "grep という言葉",
          "\"INFO\" という言葉",
          "app.log という名前"
        ],
        "analysisCorrect": 0,
        "analysisExplanation": "-v という後ろの言葉が決め手だ。-v は invert の略で、「逆にする」という意味のオプションだ。",
        "hints": [
          "-v は、条件を逆にするという意味だ。",
          "grep は、条件に合う行を探す命令だ。",
          "-v をつけると、条件に合わない行だけが表示される。"
        ],
        "explanation": "正解は「INFO を含まない行だけ」。-v は invert の略で、条件を逆にする。INFO 以外の行だけが表示されるので、問題のある行だけに絞れる。",
        "applyQuestion": "応用：ERROR を含まない行だけを見たいとき、使うのはどれか。",
        "applyChoices": [
          "grep -v \"ERROR\" app.log",
          "grep \"ERROR\" app.log",
          "grep -i \"ERROR\" app.log",
          "cat app.log"
        ],
        "applyCorrect": 0,
        "applyExplanation": "正解は「grep -v \"ERROR\" app.log」。-v をつけると、条件に合わない行だけが表示される。"
      },
      {
        "id": 14,
        "level": 2,
        "area": "管制室",
        "title": "sort — 行を並べ替える",
        "concept": "sort",
        "learnTitle": "学ぶ — sort — 行を並べ替える",
        "learnBody": "sort は、行を並べ替える命令だ。ふつうは文字の順番（a、b、c…）に並べ替える。-n をつけると、数字の大きさの順に並べ替える。",
        "learnExample": "例：$ sort names.txt → aiko、ken、yuki の順に並ぶ",
        "learnWhy": "実務で役立つ理由：ログや名前の一覧を並べ替えれば、同じものが近くに集まる。重なっているものや、順番のおかしなところが見つけやすくなる。",
        "predictNote": "まず、答えを出す前に予測してみよう。ここでは、最終的な答えではなく、コマンドの意味を予測する。",
        "predictQuestion": "sort は、何をする命令だと思う？",
        "predictChoices": [
          "行を並べ替える",
          "行を探す",
          "行の数を数える",
          "行を削除する"
        ],
        "predictCorrect": 0,
        "clues": [
          {
            "label": "端末",
            "x": 80,
            "y": 120,
            "text": "端末の履歴：$ sort names.txt"
          },
          {
            "label": "ファイル",
            "x": 240,
            "y": 120,
            "text": "names.txt の中身：\nyuki\naiko\nken"
          },
          {
            "label": "メモ",
            "x": 400,
            "y": 120,
            "text": "調査員のメモ：「names.txt を並べ替えたい。sort names.txt と打ってみよう」"
          }
        ],
        "intro": "管制室の端末が止まっている。手がかりを3つ集めて、何が起きたか確かめよう。",
        "material": "$ sort names.txt",
        "materialText": "sort names.txt を打つと、行が文字の順番に並べ替えられて表示される。",
        "question": "sort names.txt を打ったあと、表示される順番はどうなるか。",
        "choices": [
          "aiko、ken、yuki の順",
          "yuki、ken、aiko の順",
          "変わらない",
          "名前だけが表示される"
        ],
        "correct": 0,
        "analysisQuestion": "予測の根拠として、一番大事なのはコマンドのどの部分か。",
        "analysisChoices": [
          "sort という言葉",
          "names.txt という名前",
          "「$」の記号",
          "画面の色"
        ],
        "analysisCorrect": 0,
        "analysisExplanation": "sort という言葉が決め手だ。sort は「並べ替える」という意味だ。",
        "hints": [
          "sort は、行を並べ替える命令だ。",
          "ふつうは文字の順番に並べ替える。",
          "sort は、行を探す命令ではない。"
        ],
        "explanation": "正解は「aiko、ken、yuki の順」。sort は行を文字の順番に並べ替える。-n をつけると、数字の大きさの順に並べ替えられる。並べ替えると、同じものが近くに集まる。",
        "applyQuestion": "応用：数字の 10、2、30 を大きさの順に並べ替えたいとき、使うのはどれか。",
        "applyChoices": [
          "sort -n",
          "sort",
          "grep",
          "cat"
        ],
        "applyCorrect": 0,
        "applyExplanation": "正解は「sort -n」。-n は数字の大きさの順に並べ替えるオプションだ。"
      },
      {
        "id": 15,
        "level": 2,
        "area": "管制室",
        "title": "uniq — 重なった行を1つにする",
        "concept": "uniq",
        "learnTitle": "学ぶ — uniq — 重なった行を1つにする",
        "learnBody": "uniq は、重なった行を1つにする命令だ。ただし、となり合った重なりだけをまとめる。重なりが離れていると、まとめられない。だから、uniq の前に sort で並べ替えるのが決まりだ。",
        "learnExample": "例：$ uniq names.txt → aiko、aiko、ken → aiko、ken",
        "learnWhy": "実務で役立つ理由：同じエラーが何回も出ているとき、uniq で種類だけに絞れば、どんなエラーがあるか一覧できる。",
        "predictNote": "まず、答えを出す前に予測してみよう。ここでは、最終的な答えではなく、コマンドの意味を予測する。",
        "predictQuestion": "uniq は、何をする命令だと思う？",
        "predictChoices": [
          "重なった行を1つにする",
          "行を並べ替える",
          "行を探す",
          "行の数を数える"
        ],
        "predictCorrect": 0,
        "clues": [
          {
            "label": "端末",
            "x": 80,
            "y": 120,
            "text": "端末の履歴：$ uniq names.txt"
          },
          {
            "label": "ファイル",
            "x": 240,
            "y": 120,
            "text": "names.txt の中身（並べ替え済み）：\naiko\naiko\nken"
          },
          {
            "label": "メモ",
            "x": 400,
            "y": 120,
            "text": "調査員のメモ：「重なった名前を1つにしたい。uniq names.txt と打ってみよう」"
          }
        ],
        "intro": "管制室の端末が止まっている。手がかりを3つ集めて、何が起きたか確かめよう。",
        "material": "$ uniq names.txt",
        "materialText": "uniq names.txt を打つと、重なった行が1つにまとめられて表示される。",
        "question": "uniq names.txt を打ったあと、aiko は何回表示されるか。",
        "choices": [
          "1回",
          "2回",
          "0回",
          "3回"
        ],
        "correct": 0,
        "analysisQuestion": "予測の根拠として、一番大事なのはコマンドのどの部分か。",
        "analysisChoices": [
          "uniq という言葉",
          "names.txt という名前",
          "「$」の記号",
          "画面の色"
        ],
        "analysisCorrect": 0,
        "analysisExplanation": "uniq という言葉が決め手だ。uniq は unique（他にない・1つだけ）の略で、重なりを1つにする。",
        "hints": [
          "uniq は、重なった行を1つにする命令だ。",
          "uniq は、となり合った重なりだけをまとめる。",
          "uniq は、行を並べ替える命令ではない。"
        ],
        "explanation": "正解は「1回」。uniq は重なった行を1つにする。ただし、となり合った重なりだけをまとめるので、使う前に sort で並べ替えるのが決まりだ。",
        "applyQuestion": "応用：重なりが離れているとき、uniq の前に何をすればいいか。",
        "applyChoices": [
          "sort で並べ替える",
          "cat で表示する",
          "grep で探す",
          "何もしなくていい"
        ],
        "applyCorrect": 0,
        "applyExplanation": "正解は「sort で並べ替える」。uniq はとなり合った重なりだけをまとめるので、先に sort で同じものを近くに集める。"
      },
      {
        "id": 16,
        "level": 2,
        "area": "管制室",
        "title": "パイプ | — 命令をつなげる",
        "concept": "パイプ |",
        "learnTitle": "学ぶ — パイプ | — 命令をつなげる",
        "learnBody": "|（パイプ）は、左の命令の出力を、右の命令の入力につなげる記号だ。cat で中身を出して、sort で並べ替える、というふうに、命令を組み合わせて使える。パイプが使えると、1つの命令ではできないことが、組み合わせでできるようになる。",
        "learnExample": "例：$ cat names.txt | sort → 並べ替えられた名前が表示される",
        "learnWhy": "実務で役立つ理由：実務のコマンドは、パイプでつないで使うことがほとんどだ。探す・並べる・数えるを組み合わせれば、ログから答えを出せる。",
        "predictNote": "まず、答えを出す前に予測してみよう。ここでは、最終的な答えではなく、コマンドの意味を予測する。",
        "predictQuestion": "| は、何をする記号だと思う？",
        "predictChoices": [
          "左の命令の出力を、右の命令の入力につなげる",
          "ファイルを削除する",
          "2つのファイルをくっつける",
          "命令を止める"
        ],
        "predictCorrect": 0,
        "clues": [
          {
            "label": "端末",
            "x": 80,
            "y": 120,
            "text": "端末の履歴：$ cat names.txt | sort"
          },
          {
            "label": "画面",
            "x": 240,
            "y": 120,
            "text": "画面に表示された文字：\n$ cat names.txt | sort\naiko\nken\nyuki"
          },
          {
            "label": "メモ",
            "x": 400,
            "y": 120,
            "text": "調査員のメモ：「names.txt を並べ替えて表示したい。cat names.txt | sort と打ってみよう」"
          }
        ],
        "intro": "管制室の端末が止まっている。手がかりを3つ集めて、何が起きたか確かめよう。",
        "material": "$ cat names.txt | sort",
        "materialText": "cat names.txt | sort を打つと、cat の出力が sort に渡され、並べ替えられて表示される。",
        "question": "cat names.txt | sort を打ったあと、表示されるのは何か。",
        "choices": [
          "並べ替えられた名前の一覧",
          "names.txt という名前だけ",
          "cat の結果だけ",
          "sort の結果だけ"
        ],
        "correct": 0,
        "analysisQuestion": "予測の根拠として、一番大事なのはコマンドのどの部分か。",
        "analysisChoices": [
          "「|」という記号",
          "cat という言葉",
          "sort という言葉",
          "names.txt という名前"
        ],
        "analysisCorrect": 0,
        "analysisExplanation": "「|」という記号が決め手だ。| はパイプで、左の命令の出力を右の命令へつなげる。",
        "hints": [
          "| は、左の命令の出力を右の命令へつなげる記号だ。",
          "cat はファイルの中身を表示する命令だ。",
          "sort は行を並べ替える命令だ。"
        ],
        "explanation": "正解は「並べ替えられた名前の一覧」。| はパイプで、左の cat の出力を右の sort へつなげる。命令を組み合わせると、1つの命令ではできないことができるようになる。",
        "applyQuestion": "応用：app.log の中身を並べ替えて表示したいとき、打つのはどれか。",
        "applyChoices": [
          "cat app.log | sort",
          "cat app.log sort",
          "sort app.log cat",
          "cat sort app.log"
        ],
        "applyCorrect": 0,
        "applyExplanation": "正解は「cat app.log | sort」。| で cat の出力を sort へつなげる。"
      },
      {
        "id": 17,
        "level": 2,
        "area": "管制室",
        "title": "sort | uniq — 並べて、重なりを1つにする",
        "concept": "sort | uniq",
        "learnTitle": "学ぶ — sort | uniq — 並べて、重なりを1つにする",
        "learnBody": "sort | uniq は、よく使う組み合わせだ。まず sort で同じものを近くに集め、uniq で重なりを1つにする。2つの命令をパイプでつなぐと、種類だけの一覧が作れる。",
        "learnExample": "例：$ cat names.txt | sort | uniq → aiko、ken、yuki",
        "learnWhy": "実務で役立つ理由：エラーの種類を一覧にしたいとき、この組み合わせを使う。同じエラーが何回出ても、種類は1つだけ表示される。",
        "predictNote": "まず、答えを出す前に予測してみよう。ここでは、最終的な答えではなく、コマンドの意味を予測する。",
        "predictQuestion": "sort | uniq の組み合わせは、何をするためのものだと思う？",
        "predictChoices": [
          "重なりを除いた、種類だけの一覧を作る",
          "行を探す",
          "行の数を数える",
          "ファイルを削除する"
        ],
        "predictCorrect": 0,
        "clues": [
          {
            "label": "端末",
            "x": 80,
            "y": 120,
            "text": "端末の履歴：$ cat names.txt | sort | uniq"
          },
          {
            "label": "ファイル",
            "x": 240,
            "y": 120,
            "text": "names.txt の中身：\nyuki\naiko\nyuki\nken\naiko"
          },
          {
            "label": "メモ",
            "x": 400,
            "y": 120,
            "text": "調査員のメモ：「重なりを除いた種類だけの一覧がほしい。cat names.txt | sort | uniq と打ってみよう」"
          }
        ],
        "intro": "管制室の端末が止まっている。手がかりを3つ集めて、何が起きたか確かめよう。",
        "material": "$ cat names.txt | sort | uniq",
        "materialText": "cat names.txt | sort | uniq を打つと、並べ替えて重なりを1つにした一覧が表示される。",
        "question": "cat names.txt | sort | uniq を打ったあと、aiko は何回表示されるか。",
        "choices": [
          "1回",
          "2回",
          "0回",
          "3回"
        ],
        "correct": 0,
        "analysisQuestion": "予測の根拠として、一番大事なのはコマンドのどの部分か。",
        "analysisChoices": [
          "sort と uniq の組み合わせ",
          "cat という言葉",
          "names.txt という名前",
          "「|」という記号"
        ],
        "analysisCorrect": 0,
        "analysisExplanation": "sort と uniq の組み合わせが決め手だ。sort で同じものを近くに集め、uniq で重なりを1つにする。",
        "hints": [
          "sort は行を並べ替える命令だ。",
          "uniq は重なった行を1つにする命令だ。",
          "uniq の前に sort を使うのが決まりだ。"
        ],
        "explanation": "正解は「1回」。sort で同じものを近くに集め、uniq で重なりを1つにする。aiko は2回出ていたが、1回だけ表示される。種類だけの一覧が作れる。",
        "applyQuestion": "応用：エラーの種類だけを一覧にしたいとき、使う組み合わせはどれか。",
        "applyChoices": [
          "sort | uniq",
          "sort | sort",
          "uniq | uniq",
          "cat | cat"
        ],
        "applyCorrect": 0,
        "applyExplanation": "正解は「sort | uniq」。sort で並べ替え、uniq で重なりを1つにする。"
      },
      {
        "id": 18,
        "level": 2,
        "area": "管制室",
        "title": "grep | sort — 探して、並べる",
        "concept": "grep | sort",
        "learnTitle": "学ぶ — grep | sort — 探して、並べる",
        "learnBody": "grep | sort は、探した結果を並べ替える組み合わせだ。grep で条件に合う行だけを取り出し、sort で文字の順番に並べる。同じエラーが近くに集まる。",
        "learnExample": "例：$ grep \"ERROR\" app.log | sort → ERROR の行が、文字の順番に並ぶ",
        "learnWhy": "実務で役立つ理由：エラーの行だけを取り出して並べ替えれば、どんなエラーが多いか、どんな順番で起きたかが分かる。",
        "predictNote": "まず、答えを出す前に予測してみよう。ここでは、最終的な答えではなく、コマンドの意味を予測する。",
        "predictQuestion": "grep | sort の組み合わせは、何をするためのものだと思う？",
        "predictChoices": [
          "探した行を並べ替えて表示する",
          "ファイルの中身を全部表示する",
          "行の数を数える",
          "ファイルを削除する"
        ],
        "predictCorrect": 0,
        "clues": [
          {
            "label": "端末",
            "x": 80,
            "y": 120,
            "text": "端末の履歴：$ grep \"ERROR\" app.log | sort"
          },
          {
            "label": "ログ",
            "x": 240,
            "y": 120,
            "text": "app.log の一部：\nERROR 時間切れになりました\nINFO 起動しました\nERROR 接続に失敗しました"
          },
          {
            "label": "メモ",
            "x": 400,
            "y": 120,
            "text": "調査員のメモ：「ERROR の行だけを並べ替えて見たい。grep \"ERROR\" app.log | sort と打ってみよう」"
          }
        ],
        "intro": "管制室の端末が止まっている。手がかりを3つ集めて、何が起きたか確かめよう。",
        "material": "$ grep \"ERROR\" app.log | sort",
        "materialText": "grep \"ERROR\" app.log | sort を打つと、ERROR を含む行だけが並べ替えられて表示される。",
        "question": "grep \"ERROR\" app.log | sort を打ったあと、INFO の行は表示されるか。",
        "choices": [
          "表示されない",
          "表示される",
          "1行だけ表示される",
          "エラーになる"
        ],
        "correct": 0,
        "analysisQuestion": "予測の根拠として、一番大事なのはコマンドのどの部分か。",
        "analysisChoices": [
          "grep と sort の組み合わせ",
          "grep という言葉",
          "sort という言葉",
          "app.log という名前"
        ],
        "analysisCorrect": 0,
        "analysisExplanation": "grep と sort の組み合わせが決め手だ。grep で ERROR の行だけを取り出し、sort で並べ替える。",
        "hints": [
          "grep は条件に合う行を探す命令だ。",
          "sort は行を並べ替える命令だ。",
          "| は左の命令の出力を右の命令へつなげる。"
        ],
        "explanation": "正解は「表示されない」。grep で ERROR を含む行だけが取り出され、sort で並べ替えられる。INFO の行は、grep の段階で取り除かれる。探す・並べるを組み合わせると、見たい行だけを整理して見られる。",
        "applyQuestion": "応用：WARNING の行だけを並べ替えて見たいとき、打つのはどれか。",
        "applyChoices": [
          "grep \"WARNING\" app.log | sort",
          "grep \"WARNING\" app.log sort",
          "sort \"WARNING\" app.log | grep",
          "cat app.log | grep"
        ],
        "applyCorrect": 0,
        "applyExplanation": "正解は「grep \"WARNING\" app.log | sort」。grep で探し、| で sort へつなげる。"
      },
      {
        "id": 19,
        "level": 2,
        "area": "管制室",
        "title": "grep | wc -l — 探して、数を数える",
        "concept": "grep | wc -l",
        "learnTitle": "学ぶ — grep | wc -l — 探して、数を数える",
        "learnBody": "grep | wc -l は、条件に合う行が何行あるかを数える組み合わせだ。grep で ERROR の行だけを取り出し、wc -l で行の数を数える。エラーが何件あるかが分かる。",
        "learnExample": "例：$ grep \"ERROR\" app.log | wc -l → 2",
        "learnWhy": "実務で役立つ理由：エラーが何件あるかを知りたいとき、この組み合わせを使う。数が分かれば、トラブルの大きさが分かる。",
        "predictNote": "まず、答えを出す前に予測してみよう。ここでは、最終的な答えではなく、コマンドの意味を予測する。",
        "predictQuestion": "grep | wc -l の組み合わせは、何をするためのものだと思う？",
        "predictChoices": [
          "条件に合う行の数を数える",
          "ファイルの中身を表示する",
          "行を並べ替える",
          "ファイルを削除する"
        ],
        "predictCorrect": 0,
        "clues": [
          {
            "label": "端末",
            "x": 80,
            "y": 120,
            "text": "端末の履歴：$ grep \"ERROR\" app.log | wc -l"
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
            "text": "調査員のメモ：「ERROR が何件あるか知りたい。grep \"ERROR\" app.log | wc -l と打ってみよう」"
          }
        ],
        "intro": "管制室の端末が止まっている。手がかりを3つ集めて、何が起きたか確かめよう。",
        "material": "$ grep \"ERROR\" app.log | wc -l",
        "materialText": "grep \"ERROR\" app.log | wc -l を打つと、ERROR を含む行の数が表示される。",
        "question": "grep \"ERROR\" app.log | wc -l を打ったあと、表示される数はいくつか。",
        "choices": [
          "2",
          "4",
          "1",
          "0"
        ],
        "correct": 0,
        "analysisQuestion": "予測の根拠として、一番大事なのはコマンドのどの部分か。",
        "analysisChoices": [
          "grep と wc -l の組み合わせ",
          "grep という言葉",
          "wc という言葉",
          "app.log という名前"
        ],
        "analysisCorrect": 0,
        "analysisExplanation": "grep と wc -l の組み合わせが決め手だ。grep で ERROR の行だけを取り出し、wc -l で行の数を数える。",
        "hints": [
          "grep は条件に合う行を探す命令だ。",
          "wc -l は行の数を数える命令だ。",
          "| は左の命令の出力を右の命令へつなげる。"
        ],
        "explanation": "正解は「2」。ERROR を含む行は2行ある。grep でその2行だけを取り出し、wc -l で数を数える。探す・数えるを組み合わせると、問題が何件あるか分かる。",
        "applyQuestion": "応用：WARNING が何件あるか数えたいとき、打つのはどれか。",
        "applyChoices": [
          "grep \"WARNING\" app.log | wc -l",
          "grep \"WARNING\" app.log",
          "wc -l app.log",
          "cat app.log | wc -l"
        ],
        "applyCorrect": 0,
        "applyExplanation": "正解は「grep \"WARNING\" app.log | wc -l」。grep で探し、wc -l で数を数える。"
      },
      {
        "id": 20,
        "level": 2,
        "area": "管制室",
        "title": "> — 出力をファイルに送る（上書き）",
        "concept": ">",
        "learnTitle": "学ぶ — > — 出力をファイルに送る（上書き）",
        "learnBody": "> は、出力をファイルへ送る記号だ。左の命令の出力を、右のファイルに書き込む。ファイルがすでにあるときは、中身が新しいものに置き換わる（上書きされる）。",
        "learnExample": "例：$ ls > files.txt → files.txt に、ファイルの名前の一覧が書き込まれる",
        "learnWhy": "実務で役立つ理由：画面に表示された結果を、ファイルに残したいときに使う。ログから取り出した行を、別のファイルにまとめるのが、> の仕事だ。",
        "predictNote": "まず、答えを出す前に予測してみよう。ここでは、最終的な答えではなく、コマンドの意味を予測する。",
        "predictQuestion": "> は、何をする記号だと思う？",
        "predictChoices": [
          "出力をファイルへ送る",
          "ファイルの中身を表示する",
          "ファイルを削除する",
          "命令を止める"
        ],
        "predictCorrect": 0,
        "clues": [
          {
            "label": "端末",
            "x": 80,
            "y": 120,
            "text": "端末の履歴：$ ls > files.txt"
          },
          {
            "label": "画面",
            "x": 240,
            "y": 120,
            "text": "画面に表示された文字：\n$ ls > files.txt\n（画面には何も表示されない）"
          },
          {
            "label": "メモ",
            "x": 400,
            "y": 120,
            "text": "調査員のメモ：「ls の結果を files.txt に残したい。ls > files.txt と打ってみよう」"
          }
        ],
        "intro": "管制室の端末が止まっている。手がかりを3つ集めて、何が起きたか確かめよう。",
        "material": "$ ls > files.txt",
        "materialText": "ls > files.txt を打つと、画面には何も出ないが、files.txt に一覧が書き込まれる。",
        "question": "ls > files.txt を打ったあと、画面に表示されるのは何か。",
        "choices": [
          "何も表示されない",
          "ファイルの一覧",
          "files.txt の中身",
          "エラー"
        ],
        "correct": 0,
        "analysisQuestion": "予測の根拠として、一番大事なのはコマンドのどの部分か。",
        "analysisChoices": [
          "「>」という記号",
          "ls という言葉",
          "files.txt という名前",
          "「$」の記号"
        ],
        "analysisCorrect": 0,
        "analysisExplanation": "「>」という記号が決め手だ。> は出力をファイルへ送る意味で、画面に出るはずのものがファイルへ行く。",
        "hints": [
          "> は、出力をファイルへ送るという意味だ。",
          "> を使うと、画面には何も表示されない。",
          "> の後ろの言葉は、送り先のファイルの名前だ。"
        ],
        "explanation": "正解は「何も表示されない」。> は出力をファイルへ送るので、画面には出ない。代わりに files.txt に一覧が書き込まれる。ファイルがすでにあるときは、中身が置き換わる。",
        "applyQuestion": "応用：cat app.log の結果を out.txt に残したいとき、打つのはどれか。",
        "applyChoices": [
          "cat app.log > out.txt",
          "cat app.log out.txt",
          "cat out.txt > app.log",
          "cat > app.log"
        ],
        "applyCorrect": 0,
        "applyExplanation": "正解は「cat app.log > out.txt」。> は出力をファイルへ送る。"
      },
      {
        "id": 21,
        "level": 2,
        "area": "管制室",
        "title": ">> — 出力をファイルに追加する（追記）",
        "concept": ">>",
        "learnTitle": "学ぶ — >> — 出力をファイルに追加する（追記）",
        "learnBody": ">> は、出力をファイルの最後に追加する記号だ。> が中身を置き換えるのに対し、>> は今ある中身を残したまま、後ろに書き足す。",
        "learnExample": "例：$ echo 完了 >> memo.txt → memo.txt の最後に「完了」が追加される",
        "learnWhy": "実務で役立つ理由：ログやメモに、結果を少しずつ書き足したいときに使う。> で消してしまわないよう、追加するときは >> を使う。",
        "predictNote": "まず、答えを出す前に予測してみよう。ここでは、最終的な答えではなく、コマンドの意味を予測する。",
        "predictQuestion": ">> は、> と比べて何が違うと思う？",
        "predictChoices": [
          "今ある中身を残したまま、後ろに書き足す",
          "今ある中身を消して置き換える",
          "ファイルを削除する",
          "画面に表示する"
        ],
        "predictCorrect": 0,
        "clues": [
          {
            "label": "端末",
            "x": 80,
            "y": 120,
            "text": "端末の履歴：$ echo 完了 >> memo.txt"
          },
          {
            "label": "ファイル",
            "x": 240,
            "y": 120,
            "text": "memo.txt の中身（もともと）：\n調査を始めた"
          },
          {
            "label": "メモ",
            "x": 400,
            "y": 120,
            "text": "調査員のメモ：「memo.txt に「完了」を書き足したい。echo 完了 >> memo.txt と打ってみよう」"
          }
        ],
        "intro": "管制室の端末が止まっている。手がかりを3つ集めて、何が起きたか確かめよう。",
        "material": "$ echo 完了 >> memo.txt",
        "materialText": "echo 完了 >> memo.txt を打つと、memo.txt の最後に「完了」が追加される。",
        "question": "echo 完了 >> memo.txt を打ったあと、memo.txt の中身はどうなるか。",
        "choices": [
          "「調査を始めた」の後ろに「完了」が追加される",
          "「完了」だけになる",
          "何も変わらない",
          "memo.txt が消える"
        ],
        "correct": 0,
        "analysisQuestion": "予測の根拠として、一番大事なのはコマンドのどの部分か。",
        "analysisChoices": [
          "「>>」という記号",
          "echo という言葉",
          "memo.txt という名前",
          "「完了」という言葉"
        ],
        "analysisCorrect": 0,
        "analysisExplanation": "「>>」という記号が決め手だ。>> は出力をファイルの最後に追加する意味で、> が1つだと置き換えになる。",
        "hints": [
          ">> は、出力をファイルの最後に追加する意味だ。",
          "> は中身を置き換え、>> は書き足す。",
          "echo は後ろの文字を表示する命令だ。"
        ],
        "explanation": "正解は「「調査を始めた」の後ろに「完了」が追加される」。>> は出力をファイルの最後に追加する。> が中身を置き換えるのに対し、>> は今ある中身を残したまま書き足す。",
        "applyQuestion": "応用：結果をファイルに追加したいとき、使うのはどれか。",
        "applyChoices": [
          ">>",
          ">",
          "|",
          "<"
        ],
        "applyCorrect": 0,
        "applyExplanation": "正解は「>>」。>> はファイルの最後に追加する。"
      },
      {
        "id": 22,
        "level": 2,
        "area": "管制室",
        "title": "grep \"error\" app.log > errors.txt — 組み合わせる",
        "concept": "grep + >",
        "learnTitle": "学ぶ — grep \"error\" app.log > errors.txt — 組み合わせる",
        "learnBody": "grep と > を組み合わせると、条件に合う行だけを別のファイルにまとめられる。grep が error を含む行だけを取り出し、> がその出力を errors.txt へ送る。コマンドは「動詞＋対象」で読むと、組み合わせでも意味が分かる。",
        "learnExample": "例：$ grep \"error\" app.log > errors.txt → errors.txt に ERROR の行だけが入る",
        "learnWhy": "実務で役立つ理由：ログから必要な行だけを取り出してファイルにまとめるのは、実務でよくある作業だ。探す・送るを組み合わせれば、調査の結果を残せる。",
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
            "text": "調査員のメモ：「error を含む行だけを別のファイルにまとめたい。grep \"error\" app.log > errors.txt と打ってみよう」"
          }
        ],
        "intro": "管制室の端末が止まっている。手がかりを3つ集めて、何が起きたか確かめよう。",
        "material": "$ grep \"error\" app.log > errors.txt",
        "materialText": "grep \"error\" app.log > errors.txt を打つと、error を含む行だけが errors.txt に入る。",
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
      },
      {
        "id": 23,
        "level": 2,
        "area": "管制室",
        "title": "find -name — 名前でファイルを探す",
        "concept": "find -name",
        "learnTitle": "学ぶ — find -name — 名前でファイルを探す",
        "learnBody": "find は、ファイルやフォルダを探す命令だ。-name の後ろに名前のパターンを書くと、その名前に合うものを探す。\"*.log\" の * は「どんな文字でもいい」という意味で、.log で終わる名前をすべて表す。\"\" で囲むのは、* をシェルに広げさせないためだ。",
        "learnExample": "例：$ find . -name \"*.log\" → ./app.log、./old/error.log",
        "learnWhy": "実務で役立つ理由：ログがどこにあるか分からないとき、find で探す。名前で探せれば、フォルダを1つずつ開かなくて済む。",
        "predictNote": "まず、答えを出す前に予測してみよう。ここでは、最終的な答えではなく、コマンドの意味を予測する。",
        "predictQuestion": "find の後ろの . は、何を表すと思う？",
        "predictChoices": [
          "今いるフォルダから探す",
          "一番上のフォルダから探す",
          "ファイルを削除する",
          "探すのを止める"
        ],
        "predictCorrect": 0,
        "clues": [
          {
            "label": "端末",
            "x": 80,
            "y": 120,
            "text": "端末の履歴：$ find . -name \"*.log\""
          },
          {
            "label": "画面",
            "x": 240,
            "y": 120,
            "text": "画面に表示された文字：\n./app.log\n./old/error.log"
          },
          {
            "label": "メモ",
            "x": 400,
            "y": 120,
            "text": "調査員のメモ：「今いるフォルダから .log のファイルを探したい。find . -name \"*.log\" と打ってみよう」"
          }
        ],
        "intro": "管制室の端末が止まっている。手がかりを3つ集めて、何が起きたか確かめよう。",
        "material": "$ find . -name \"*.log\"",
        "materialText": "find . -name \"*.log\" を打つと、今いるフォルダとその下から、.log で終わるファイルが見つかる。",
        "question": "find . -name \"*.log\" を打ったあと、見つかるのはどれか。",
        "choices": [
          ".log で終わるファイル",
          "すべてのファイル",
          ".log で終わるフォルダ",
          "何も見つからない"
        ],
        "correct": 0,
        "analysisQuestion": "予測の根拠として、一番大事なのはコマンドのどの部分か。",
        "analysisChoices": [
          "-name という言葉",
          "find という言葉",
          ". という部分",
          "\"*.log\" という部分"
        ],
        "analysisCorrect": 3,
        "analysisExplanation": "\"*.log\" という部分が決め手だ。-name は名前で探すという意味で、\"*.log\" が探す名前のパターンだ。* はどんな文字でもいいという意味だ。",
        "hints": [
          "find は、ファイルやフォルダを探す命令だ。",
          "-name は、名前で探すという意味だ。",
          "* は、どんな文字でもいいという意味だ。"
        ],
        "explanation": "正解は「.log で終わるファイル」。find はファイルを探す命令で、-name \"*.log\" は .log で終わる名前を探すという意味だ。. は今いるフォルダから探すという意味で、その下のフォルダも探す。",
        "applyQuestion": "応用：今いるフォルダから .txt のファイルを探したいとき、打つのはどれか。",
        "applyChoices": [
          "find . -name \"*.txt\"",
          "find . -name \".txt\"",
          "grep \"*.txt\" .",
          "ls \"*.txt\""
        ],
        "applyCorrect": 0,
        "applyExplanation": "正解は「find . -name \"*.txt\"」。-name の後ろに探す名前のパターンを書く。"
      },
      {
        "id": 24,
        "level": 2,
        "area": "管制室",
        "title": "find -type f — ファイルだけを探す",
        "concept": "find -type f",
        "learnTitle": "学ぶ — find -type f — ファイルだけを探す",
        "learnBody": "find -type f は、ファイルだけを探す形だ。-type の後ろに f（file）を書くとファイルだけ、d（directory）を書くとフォルダだけが見つかる。探すものが多すぎるとき、種類で絞れる。",
        "learnExample": "例：$ find . -type f → ./app.log、./config.txt",
        "learnWhy": "実務で役立つ理由：フォルダの中にファイルとフォルダが混ざっているとき、ファイルだけを対象にしたいことがある。-type f で絞れば、余計なものが入らない。",
        "predictNote": "まず、答えを出す前に予測してみよう。ここでは、最終的な答えではなく、コマンドの意味を予測する。",
        "predictQuestion": "find -type f の f は、何を表すと思う？",
        "predictChoices": [
          "ファイル（file）",
          "フォルダ（folder）",
          "速い（fast）",
          "見つける（find）"
        ],
        "predictCorrect": 0,
        "clues": [
          {
            "label": "端末",
            "x": 80,
            "y": 120,
            "text": "端末の履歴：$ find . -type f"
          },
          {
            "label": "画面",
            "x": 240,
            "y": 120,
            "text": "画面に表示された文字：\n./app.log\n./config.txt"
          },
          {
            "label": "メモ",
            "x": 400,
            "y": 120,
            "text": "調査員のメモ：「ファイルだけを探したい。find . -type f と打ってみよう」"
          }
        ],
        "intro": "管制室の端末が止まっている。手がかりを3つ集めて、何が起きたか確かめよう。",
        "material": "$ find . -type f",
        "materialText": "find . -type f を打つと、今いるフォルダとその下から、ファイルだけが見つかる。",
        "question": "find . -type f を打ったあと、見つかるのはどれか。",
        "choices": [
          "ファイルだけ",
          "フォルダだけ",
          "ファイルとフォルダの両方",
          "何も見つからない"
        ],
        "correct": 0,
        "analysisQuestion": "予測の根拠として、一番大事なのはコマンドのどの部分か。",
        "analysisChoices": [
          "-type f という部分",
          "find という言葉",
          ". という部分",
          "「$」の記号"
        ],
        "analysisCorrect": 0,
        "analysisExplanation": "-type f という部分が決め手だ。-type は種類で絞るという意味で、f は file、つまりファイルだけを表す。",
        "hints": [
          "find は、ファイルやフォルダを探す命令だ。",
          "-type は、種類で絞るという意味だ。",
          "f はファイル、d はフォルダを表す。"
        ],
        "explanation": "正解は「ファイルだけ」。-type f はファイルだけを探すという意味だ。d を書けばフォルダだけが見つかる。種類で絞れば、余計なものが入らない。",
        "applyQuestion": "応用：フォルダだけを探したいとき、打つのはどれか。",
        "applyChoices": [
          "find . -type d",
          "find . -type f",
          "find . -type x",
          "find . -type a"
        ],
        "applyCorrect": 0,
        "applyExplanation": "正解は「find . -type d」。d は directory、つまりフォルダを表す。"
      },
      {
        "id": 25,
        "level": 2,
        "area": "管制室",
        "title": "find -mtime — 最近変わったものを探す",
        "concept": "find -mtime",
        "learnTitle": "学ぶ — find -mtime — 最近変わったものを探す",
        "learnBody": "find -mtime -7 は、7日以内に変わったものを探す形だ。-mtime は「何日前に変わったか」で探すオプションで、-7 は「7日以内」という意味だ。+7 なら「7日より前」になる。",
        "learnExample": "例：$ find . -mtime -7 → ./app.log（3日前に更新）",
        "learnWhy": "実務で役立つ理由：トラブルが起きたのは最近のはずだ。最近変わったファイルだけを探せば、原因のファイルに早くたどり着ける。",
        "predictNote": "まず、答えを出す前に予測してみよう。ここでは、最終的な答えではなく、コマンドの意味を予測する。",
        "predictQuestion": "find -mtime -7 の -7 は、何を意味すると思う？",
        "predictChoices": [
          "7日以内に変わったもの",
          "7日より前に変わったもの",
          "7個のファイル",
          "7日後に変わるもの"
        ],
        "predictCorrect": 0,
        "clues": [
          {
            "label": "端末",
            "x": 80,
            "y": 120,
            "text": "端末の履歴：$ find . -mtime -7"
          },
          {
            "label": "画面",
            "x": 240,
            "y": 120,
            "text": "画面に表示された文字：\n./app.log（3日前に更新）"
          },
          {
            "label": "メモ",
            "x": 400,
            "y": 120,
            "text": "調査員のメモ：「7日以内に変わったファイルを探したい。find . -mtime -7 と打ってみよう」"
          }
        ],
        "intro": "管制室の端末が止まっている。手がかりを3つ集めて、何が起きたか確かめよう。",
        "material": "$ find . -mtime -7",
        "materialText": "find . -mtime -7 を打つと、7日以内に変わったファイルが見つかる。",
        "question": "find . -mtime -7 を打ったあと、見つかるのはどれか。",
        "choices": [
          "7日以内に変わったファイル",
          "7日より前に変わったファイル",
          "すべてのファイル",
          "7個のファイル"
        ],
        "correct": 0,
        "analysisQuestion": "予測の根拠として、一番大事なのはコマンドのどの部分か。",
        "analysisChoices": [
          "-mtime -7 という部分",
          "find という言葉",
          ". という部分",
          "「$」の記号"
        ],
        "analysisCorrect": 0,
        "analysisExplanation": "-mtime -7 という部分が決め手だ。-mtime は変わった日時で探すという意味で、-7 は7日以内という意味だ。",
        "hints": [
          "find は、ファイルやフォルダを探す命令だ。",
          "-mtime は、変わった日時で探すという意味だ。",
          "-7 は7日以内、+7 は7日より前という意味だ。"
        ],
        "explanation": "正解は「7日以内に変わったファイル」。-mtime -7 は、7日以内に変わったものを探す。+7 なら7日より前に変わったものになる。最近変わったものだけを探せば、原因に早くたどり着ける。",
        "applyQuestion": "応用：1日以内に変わったファイルを探したいとき、打つのはどれか。",
        "applyChoices": [
          "find . -mtime -1",
          "find . -mtime +1",
          "find . -mtime 1",
          "find . -mtime -7"
        ],
        "applyCorrect": 0,
        "applyExplanation": "正解は「find . -mtime -1」。-1 は1日以内という意味だ。"
      },
      {
        "id": 26,
        "level": 3,
        "area": "管制室",
        "title": "find -exec — 見つけたものに命令を出す",
        "concept": "find -exec",
        "learnTitle": "学ぶ — find -exec — 見つけたものに命令を出す",
        "learnBody": "find -exec は、見つけたファイルに命令を出す形だ。{} は「見つけたファイル」という意味で、\\; は命令の終わりを表す。find で .log を探し、その1つ1つに grep をかける、という使い方ができる。",
        "learnExample": "例：$ find . -name \"*.log\" -exec grep \"error\" {} \\; → 見つかった .log の中から、error の行だけが表示される",
        "learnWhy": "実務で役立つ理由：ログが何十個もあるとき、1つずつ grep するのは大変だ。find -exec を使えば、見つけたファイルすべてに、まとめて命令を出せる。",
        "predictNote": "まず、答えを出す前に予測してみよう。ここでは、最終的な答えではなく、コマンドの意味を予測する。",
        "predictQuestion": "find -exec の {} は、何を表すと思う？",
        "predictChoices": [
          "見つけたファイル",
          "ファイルの名前",
          "命令の終わり",
          "探す場所"
        ],
        "predictCorrect": 0,
        "clues": [
          {
            "label": "端末",
            "x": 80,
            "y": 120,
            "text": "端末の履歴：$ find . -name \"*.log\" -exec grep \"error\" {} \\;"
          },
          {
            "label": "画面",
            "x": 240,
            "y": 120,
            "text": "画面に表示された文字：\nERROR 接続に失敗しました\nERROR 時間切れになりました"
          },
          {
            "label": "メモ",
            "x": 400,
            "y": 120,
            "text": "調査員のメモ：「.log のファイルすべてから error の行を探したい。find . -name \"*.log\" -exec grep \"error\" {} \\; と打ってみよう」"
          }
        ],
        "intro": "管制室の端末が止まっている。手がかりを3つ集めて、何が起きたか確かめよう。",
        "material": "$ find . -name \"*.log\" -exec grep \"error\" {} \\;",
        "materialText": "find . -name \"*.log\" -exec grep \"error\" {} \\; を打つと、見つかった .log すべてから error の行が表示される。",
        "question": "find -exec を打ったあと、grep がかけられるのはどれか。",
        "choices": [
          "見つかった .log すべて",
          "app.log だけ",
          "1つのファイルだけ",
          "フォルダだけ"
        ],
        "correct": 0,
        "analysisQuestion": "予測の根拠として、一番大事なのはコマンドのどの部分か。",
        "analysisChoices": [
          "-exec という部分",
          "find という言葉",
          "{} という部分",
          "\"*.log\" という部分"
        ],
        "analysisCorrect": 0,
        "analysisExplanation": "-exec という部分が決め手だ。-exec は見つけたものに命令を出すという意味で、{} が見つけたファイル、\\; が命令の終わりを表す。",
        "hints": [
          "-exec は、見つけたものに命令を出すという意味だ。",
          "{} は見つけたファイルを表す。",
          "\\; は命令の終わりを表す。"
        ],
        "explanation": "正解は「見つかった .log すべて」。-exec は見つけたものに命令を出すという意味で、{} が見つけたファイルを表す。find で探して、そのまま命令を出せる。",
        "applyQuestion": "応用：見つかった .txt すべてから hello を探したいとき、打つのはどれか。",
        "applyChoices": [
          "find . -name \"*.txt\" -exec grep \"hello\" {} \\;",
          "find . -name \"*.txt\" grep \"hello\"",
          "grep \"hello\" *.txt",
          "find . -name \"*.txt\" | grep \"hello\""
        ],
        "applyCorrect": 0,
        "applyExplanation": "正解は「find . -name \"*.txt\" -exec grep \"hello\" {} \\;」。-exec で、見つけたファイルすべてに grep をかけられる。"
      },
      {
        "id": 27,
        "level": 3,
        "area": "管制室",
        "title": "find | xargs — 見つけたものを渡して使う",
        "concept": "find | xargs",
        "learnTitle": "学ぶ — find | xargs — 見つけたものを渡して使う",
        "learnBody": "xargs は、受け取ったものを命令の引数として渡す命令だ。find の結果をパイプで xargs に渡すと、見つけたファイルの名前が grep の後ろに並ぶ。find -exec と同じことができる、もう1つの書き方だ。",
        "learnExample": "例：$ find . -name \"*.log\" | xargs grep \"error\" → 見つかった .log の中から、error の行だけが表示される",
        "learnWhy": "実務で役立つ理由：find の結果を、別の命令に渡したいときに使う。xargs を知っていると、探す・使うをパイプでつなげられる。",
        "predictNote": "まず、答えを出す前に予測してみよう。ここでは、最終的な答えではなく、コマンドの意味を予測する。",
        "predictQuestion": "xargs は、何をする命令だと思う？",
        "predictChoices": [
          "受け取ったものを、命令の引数として渡す",
          "ファイルを探す",
          "ファイルの中身を表示する",
          "ファイルを削除する"
        ],
        "predictCorrect": 0,
        "clues": [
          {
            "label": "端末",
            "x": 80,
            "y": 120,
            "text": "端末の履歴：$ find . -name \"*.log\" | xargs grep \"error\""
          },
          {
            "label": "画面",
            "x": 240,
            "y": 120,
            "text": "画面に表示された文字：\nERROR 接続に失敗しました\nERROR 時間切れになりました"
          },
          {
            "label": "メモ",
            "x": 400,
            "y": 120,
            "text": "調査員のメモ：「.log のファイルすべてから error の行を探したい。find . -name \"*.log\" | xargs grep \"error\" と打ってみよう」"
          }
        ],
        "intro": "管制室の端末が止まっている。手がかりを3つ集めて、何が起きたか確かめよう。",
        "material": "$ find . -name \"*.log\" | xargs grep \"error\"",
        "materialText": "find . -name \"*.log\" | xargs grep \"error\" を打つと、見つかった .log すべてから error の行が表示される。",
        "question": "find | xargs grep を打ったあと、grep がかけられるのはどれか。",
        "choices": [
          "見つかった .log すべて",
          "app.log だけ",
          "1つのファイルだけ",
          "フォルダだけ"
        ],
        "correct": 0,
        "analysisQuestion": "予測の根拠として、一番大事なのはコマンドのどの部分か。",
        "analysisChoices": [
          "xargs という言葉",
          "find という言葉",
          "| という記号",
          "\"*.log\" という部分"
        ],
        "analysisCorrect": 0,
        "analysisExplanation": "xargs という言葉が決め手だ。xargs は受け取ったものを命令の引数として渡す命令で、find の結果を grep へ渡す。",
        "hints": [
          "xargs は、受け取ったものを命令の引数として渡す命令だ。",
          "| は左の命令の出力を右の命令へつなげる。",
          "find -exec と同じことができる、もう1つの書き方だ。"
        ],
        "explanation": "正解は「見つかった .log すべて」。xargs は受け取ったファイルの名前を、grep の引数として渡す。find で探して、パイプで渡して、grep で調べる、という流れだ。",
        "applyQuestion": "応用：見つかった .txt すべてを削除したいとき、使うのはどれか。",
        "applyChoices": [
          "find . -name \"*.txt\" | xargs rm",
          "find . -name \"*.txt\" | grep rm",
          "xargs find . -name \"*.txt\"",
          "find . -name \"*.txt\" rm"
        ],
        "applyCorrect": 0,
        "applyExplanation": "正解は「find . -name \"*.txt\" | xargs rm」。xargs が、見つかったファイルの名前を rm へ渡す。"
      },
      {
        "id": 28,
        "level": 2,
        "area": "管制室",
        "title": "cp — ファイルをコピーする",
        "concept": "cp",
        "learnTitle": "学ぶ — cp — ファイルをコピーする",
        "learnBody": "cp は copy の略で、ファイルをコピーする命令だ。後ろに元のファイルと、新しいファイルの名前を書く。元のファイルは残ったまま、新しいファイルができる。",
        "learnExample": "例：$ cp app.log app-backup.log → app.log と app-backup.log の両方がある",
        "learnWhy": "実務で役立つ理由：大事なファイルを変える前に、cp でコピーを取っておく。失敗しても、コピーから戻せる。",
        "predictNote": "まず、答えを出す前に予測してみよう。ここでは、最終的な答えではなく、コマンドの意味を予測する。",
        "predictQuestion": "cp は、何をする命令だと思う？",
        "predictChoices": [
          "ファイルをコピーする",
          "ファイルを移動する",
          "ファイルを削除する",
          "ファイルの中身を表示する"
        ],
        "predictCorrect": 0,
        "clues": [
          {
            "label": "端末",
            "x": 80,
            "y": 120,
            "text": "端末の履歴：$ cp app.log app-backup.log"
          },
          {
            "label": "画面",
            "x": 240,
            "y": 120,
            "text": "画面に表示された文字：\napp.log  app-backup.log"
          },
          {
            "label": "メモ",
            "x": 400,
            "y": 120,
            "text": "調査員のメモ：「app.log のコピーを取りたい。cp app.log app-backup.log と打ってみよう」"
          }
        ],
        "intro": "管制室の端末が止まっている。手がかりを3つ集めて、何が起きたか確かめよう。",
        "material": "$ cp app.log app-backup.log",
        "materialText": "cp app.log app-backup.log を打つと、app.log と同じ中身の app-backup.log ができる。",
        "question": "cp app.log app-backup.log を打ったあと、app.log はどうなるか。",
        "choices": [
          "残ったまま",
          "消える",
          "名前が変わる",
          "中身が空になる"
        ],
        "correct": 0,
        "analysisQuestion": "予測の根拠として、一番大事なのはコマンドのどの部分か。",
        "analysisChoices": [
          "cp という言葉",
          "app.log という名前",
          "app-backup.log という名前",
          "「$」の記号"
        ],
        "analysisCorrect": 0,
        "analysisExplanation": "cp という言葉が決め手だ。cp は copy の略で、「コピーする」という意味だ。",
        "hints": [
          "cp は、ファイルをコピーする命令だ。",
          "cp の後ろの言葉は、元と新しいファイルの名前だ。",
          "cp は、元のファイルを消さない。"
        ],
        "explanation": "正解は「残ったまま」。cp は copy の略で、元のファイルを残したまま、新しいファイルを作る。変える前にコピーを取っておくと、失敗しても戻せる。",
        "applyQuestion": "応用：config.txt を config-backup.txt としてコピーしたいとき、打つのはどれか。",
        "applyChoices": [
          "cp config.txt config-backup.txt",
          "mv config.txt config-backup.txt",
          "rm config.txt",
          "cat config.txt config-backup.txt"
        ],
        "applyCorrect": 0,
        "applyExplanation": "正解は「cp config.txt config-backup.txt」。cp は元のファイルを残したままコピーする。"
      },
      {
        "id": 29,
        "level": 2,
        "area": "管制室",
        "title": "mv — ファイルを移動する・名前を変える",
        "concept": "mv",
        "learnTitle": "学ぶ — mv — ファイルを移動する・名前を変える",
        "learnBody": "mv は move の略で、ファイルを移動する命令だ。同じフォルダの中で使えば、名前を変えることになる。元のファイルは消え、新しい名前のファイルだけが残る。",
        "learnExample": "例：$ mv old.log archive.log → archive.log だけが残る",
        "learnWhy": "実務で役立つ理由：ファイルの名前を変えたいときや、別のフォルダへ移したいときに使う。cp と違って、元は残らない。",
        "predictNote": "まず、答えを出す前に予測してみよう。ここでは、最終的な答えではなく、コマンドの意味を予測する。",
        "predictQuestion": "mv は、cp と比べて何が違うと思う？",
        "predictChoices": [
          "元のファイルが消える",
          "元のファイルが残る",
          "ファイルが2つできる",
          "何も変わらない"
        ],
        "predictCorrect": 0,
        "clues": [
          {
            "label": "端末",
            "x": 80,
            "y": 120,
            "text": "端末の履歴：$ mv old.log archive.log"
          },
          {
            "label": "画面",
            "x": 240,
            "y": 120,
            "text": "画面に表示された文字：\narchive.log"
          },
          {
            "label": "メモ",
            "x": 400,
            "y": 120,
            "text": "調査員のメモ：「old.log の名前を archive.log に変えたい。mv old.log archive.log と打ってみよう」"
          }
        ],
        "intro": "管制室の端末が止まっている。手がかりを3つ集めて、何が起きたか確かめよう。",
        "material": "$ mv old.log archive.log",
        "materialText": "mv old.log archive.log を打つと、old.log は消え、archive.log だけが残る。",
        "question": "mv old.log archive.log を打ったあと、old.log はどうなるか。",
        "choices": [
          "消える",
          "残ったまま",
          "中身が空になる",
          "コピーができる"
        ],
        "correct": 0,
        "analysisQuestion": "予測の根拠として、一番大事なのはコマンドのどの部分か。",
        "analysisChoices": [
          "mv という言葉",
          "old.log という名前",
          "archive.log という名前",
          "「$」の記号"
        ],
        "analysisCorrect": 0,
        "analysisExplanation": "mv という言葉が決め手だ。mv は move の略で、「移動する」という意味だ。移動すれば、元はなくなる。",
        "hints": [
          "mv は、ファイルを移動する命令だ。",
          "同じフォルダで使えば、名前を変えることになる。",
          "mv は、元のファイルを残さない。"
        ],
        "explanation": "正解は「消える」。mv は move の略で、ファイルを移動する。同じフォルダで使えば名前が変わり、元の名前のファイルはなくなる。cp と違って、元は残らない。",
        "applyQuestion": "応用：a.txt を b.txt に名前を変えたいとき、打つのはどれか。",
        "applyChoices": [
          "mv a.txt b.txt",
          "cp a.txt b.txt",
          "rm a.txt",
          "cat a.txt b.txt"
        ],
        "applyCorrect": 0,
        "applyExplanation": "正解は「mv a.txt b.txt」。mv は移動・名前変更で、元は残らない。"
      },
      {
        "id": 30,
        "level": 2,
        "area": "管制室",
        "title": "mkdir — フォルダを作る",
        "concept": "mkdir",
        "learnTitle": "学ぶ — mkdir — フォルダを作る",
        "learnBody": "mkdir は make directory の略で、フォルダを作る命令だ。後ろにフォルダの名前を書く。-p をつけると、親のフォルダも一緒に作れる。",
        "learnExample": "例：$ mkdir archive → archive フォルダができる",
        "learnWhy": "実務で役立つ理由：ログを整理するとき、フォルダを作って分ける。フォルダを作るのが、整理の最初の一歩だ。",
        "predictNote": "まず、答えを出す前に予測してみよう。ここでは、最終的な答えではなく、コマンドの意味を予測する。",
        "predictQuestion": "mkdir は、何をする命令だと思う？",
        "predictChoices": [
          "フォルダを作る",
          "ファイルを作る",
          "フォルダを削除する",
          "フォルダへ移動する"
        ],
        "predictCorrect": 0,
        "clues": [
          {
            "label": "端末",
            "x": 80,
            "y": 120,
            "text": "端末の履歴：$ mkdir archive"
          },
          {
            "label": "画面",
            "x": 240,
            "y": 120,
            "text": "画面に表示された文字：\napp.log  archive  config.txt"
          },
          {
            "label": "メモ",
            "x": 400,
            "y": 120,
            "text": "調査員のメモ：「ログを入れるフォルダを作りたい。mkdir archive と打ってみよう」"
          }
        ],
        "intro": "管制室の端末が止まっている。手がかりを3つ集めて、何が起きたか確かめよう。",
        "material": "$ mkdir archive",
        "materialText": "mkdir archive を打つと、archive フォルダができる。",
        "question": "mkdir archive を打ったあと、どうなるか。",
        "choices": [
          "archive フォルダができる",
          "archive ファイルができる",
          "archive が消える",
          "今いる場所が archive になる"
        ],
        "correct": 0,
        "analysisQuestion": "予測の根拠として、一番大事なのはコマンドのどの部分か。",
        "analysisChoices": [
          "mkdir という言葉",
          "archive という名前",
          "「$」の記号",
          "画面の色"
        ],
        "analysisCorrect": 0,
        "analysisExplanation": "mkdir という言葉が決め手だ。mkdir は make directory の略で、「フォルダを作る」という意味だ。",
        "hints": [
          "mkdir は、フォルダを作る命令だ。",
          "mkdir の後ろの言葉は、作るフォルダの名前だ。",
          "mkdir は、フォルダへ移動する命令ではない。"
        ],
        "explanation": "正解は「archive フォルダができる」。mkdir は make directory の略で、フォルダを作る。フォルダを作るのが、整理の最初の一歩だ。",
        "applyQuestion": "応用：logs というフォルダを作りたいとき、打つのはどれか。",
        "applyChoices": [
          "mkdir logs",
          "cd logs",
          "rm logs",
          "ls logs"
        ],
        "applyCorrect": 0,
        "applyExplanation": "正解は「mkdir logs」。mkdir はフォルダを作る。"
      },
      {
        "id": 31,
        "level": 2,
        "area": "管制室",
        "title": "touch — 空のファイルを作る",
        "concept": "touch",
        "learnTitle": "学ぶ — touch — 空のファイルを作る",
        "learnBody": "touch は、空のファイルを作る命令だ。ファイルがすでにあるときは、中身は変わらず、更新された日時だけが新しくなる。メモ用の空ファイルを作るときに使う。",
        "learnExample": "例：$ touch memo.txt → 空の memo.txt ができる",
        "learnWhy": "実務で役立つ理由：これから書くファイルの場所だけ先に作っておきたいときや、ファイルの日時を新しくしたいときに使う。",
        "predictNote": "まず、答えを出す前に予測してみよう。ここでは、最終的な答えではなく、コマンドの意味を予測する。",
        "predictQuestion": "touch は、何をする命令だと思う？",
        "predictChoices": [
          "空のファイルを作る",
          "ファイルの中身を表示する",
          "ファイルを削除する",
          "フォルダを作る"
        ],
        "predictCorrect": 0,
        "clues": [
          {
            "label": "端末",
            "x": 80,
            "y": 120,
            "text": "端末の履歴：$ touch memo.txt"
          },
          {
            "label": "画面",
            "x": 240,
            "y": 120,
            "text": "画面に表示された文字：\nmemo.txt（0バイト）"
          },
          {
            "label": "メモ",
            "x": 400,
            "y": 120,
            "text": "調査員のメモ：「空のメモファイルを作りたい。touch memo.txt と打ってみよう」"
          }
        ],
        "intro": "管制室の端末が止まっている。手がかりを3つ集めて、何が起きたか確かめよう。",
        "material": "$ touch memo.txt",
        "materialText": "touch memo.txt を打つと、空の memo.txt ができる。",
        "question": "touch memo.txt を打ったあと、memo.txt の中身はどうなるか。",
        "choices": [
          "空っぽ",
          "「memo.txt」と書かれている",
          "消える",
          "フォルダになる"
        ],
        "correct": 0,
        "analysisQuestion": "予測の根拠として、一番大事なのはコマンドのどの部分か。",
        "analysisChoices": [
          "touch という言葉",
          "memo.txt という名前",
          "「$」の記号",
          "画面の色"
        ],
        "analysisCorrect": 0,
        "analysisExplanation": "touch という言葉が決め手だ。touch は「触る」という意味で、空のファイルを作る命令だ。",
        "hints": [
          "touch は、空のファイルを作る命令だ。",
          "ファイルがすでにあるときは、日時だけが新しくなる。",
          "touch は、フォルダを作る命令ではない。"
        ],
        "explanation": "正解は「空っぽ」。touch は空のファイルを作る。ファイルがすでにあるときは、中身は変わらず、更新された日時だけが新しくなる。",
        "applyQuestion": "応用：空の a.txt を作りたいとき、打つのはどれか。",
        "applyChoices": [
          "touch a.txt",
          "mkdir a.txt",
          "cat a.txt",
          "rm a.txt"
        ],
        "applyCorrect": 0,
        "applyExplanation": "正解は「touch a.txt」。touch は空のファイルを作る。"
      },
      {
        "id": 32,
        "level": 2,
        "area": "管制室",
        "title": "rm — ファイルを削除する",
        "concept": "rm",
        "learnTitle": "学ぶ — rm — ファイルを削除する",
        "learnBody": "rm は remove の略で、ファイルを削除する命令だ。削除したファイルは、ごみ箱には入らず、そのまま消える。-r をつけると、フォルダの中身ごと削除できる。だから、rm は打つ前に確かめるのが決まりだ。",
        "learnExample": "例：$ rm old.log → old.log が消える",
        "learnWhy": "実務で役立つ理由：いらないファイルを消すときに使う。ただし、消したものは戻らない。だから、消す前に ls で確かめ、cp でコピーを取っておくのが安全だ。",
        "predictNote": "まず、答えを出す前に予測してみよう。ここでは、最終的な答えではなく、コマンドの意味を予測する。",
        "predictQuestion": "rm は、何をする命令だと思う？",
        "predictChoices": [
          "ファイルを削除する",
          "ファイルをコピーする",
          "ファイルを移動する",
          "ファイルの中身を表示する"
        ],
        "predictCorrect": 0,
        "clues": [
          {
            "label": "端末",
            "x": 80,
            "y": 120,
            "text": "端末の履歴：$ rm old.log"
          },
          {
            "label": "画面",
            "x": 240,
            "y": 120,
            "text": "画面に表示された文字：\napp.log  config.txt（old.log はない）"
          },
          {
            "label": "メモ",
            "x": 400,
            "y": 120,
            "text": "調査員のメモ：「いらない old.log を消したい。rm old.log と打ってみよう」"
          }
        ],
        "intro": "管制室の端末が止まっている。手がかりを3つ集めて、何が起きたか確かめよう。",
        "material": "$ rm old.log",
        "materialText": "rm old.log を打つと、old.log が消える。",
        "question": "rm old.log を打ったあと、old.log はどうなるか。",
        "choices": [
          "消えて、戻らない",
          "ごみ箱に入る",
          "名前が変わる",
          "コピーができる"
        ],
        "correct": 0,
        "analysisQuestion": "予測の根拠として、一番大事なのはコマンドのどの部分か。",
        "analysisChoices": [
          "rm という言葉",
          "old.log という名前",
          "「$」の記号",
          "画面の色"
        ],
        "analysisCorrect": 0,
        "analysisExplanation": "rm という言葉が決め手だ。rm は remove の略で、「削除する」という意味だ。",
        "hints": [
          "rm は、ファイルを削除する命令だ。",
          "rm で消したファイルは、ごみ箱に入らず戻らない。",
          "rm は、打つ前に確かめるのが決まりだ。"
        ],
        "explanation": "正解は「消えて、戻らない」。rm は remove の略で、ファイルを削除する。削除したものはごみ箱に入らず、そのまま消える。だから、消す前に ls で確かめ、cp でコピーを取っておくのが安全だ。",
        "applyQuestion": "応用：a.txt を削除したいとき、打つのはどれか。",
        "applyChoices": [
          "rm a.txt",
          "cp a.txt",
          "mv a.txt",
          "cat a.txt"
        ],
        "applyCorrect": 0,
        "applyExplanation": "正解は「rm a.txt」。rm はファイルを削除する。"
      },
      {
        "id": 33,
        "level": 3,
        "area": "管制室",
        "title": "chmod — ファイルの権限を変える",
        "concept": "chmod",
        "learnTitle": "学ぶ — chmod — ファイルの権限を変える",
        "learnBody": "chmod は change mode の略で、ファイルの権限を変える命令だ。+x をつけると「実行できる」権限がつき、スクリプトを動かせるようになる。ls -l で見える -rwxr-xr-x のような文字が、権限を表している。",
        "learnExample": "例：$ chmod +x run.sh → run.sh が実行できるようになる",
        "learnWhy": "実務で役立つ理由：作ったスクリプトが「実行できません」と言われたとき、chmod +x で権限をつける。権限が分かると、なぜ動かないかが読める。",
        "predictNote": "まず、答えを出す前に予測してみよう。ここでは、最終的な答えではなく、コマンドの意味を予測する。",
        "predictQuestion": "chmod +x の +x は、何を意味すると思う？",
        "predictChoices": [
          "実行できる権限をつける",
          "ファイルを削除する",
          "ファイルをコピーする",
          "ファイルを読む権限を消す"
        ],
        "predictCorrect": 0,
        "clues": [
          {
            "label": "端末",
            "x": 80,
            "y": 120,
            "text": "端末の履歴：$ chmod +x run.sh"
          },
          {
            "label": "画面",
            "x": 240,
            "y": 120,
            "text": "画面に表示された文字：\n-rwxr-xr-x run.sh（前は -rw-r--r--）"
          },
          {
            "label": "メモ",
            "x": 400,
            "y": 120,
            "text": "調査員のメモ：「run.sh を実行できるようにしたい。chmod +x run.sh と打ってみよう」"
          }
        ],
        "intro": "管制室の端末が止まっている。手がかりを3つ集めて、何が起きたか確かめよう。",
        "material": "$ chmod +x run.sh",
        "materialText": "chmod +x run.sh を打つと、run.sh に実行できる権限がつく。",
        "question": "chmod +x run.sh を打ったあと、run.sh はどうなるか。",
        "choices": [
          "実行できるようになる",
          "削除される",
          "中身が変わる",
          "名前が変わる"
        ],
        "correct": 0,
        "analysisQuestion": "予測の根拠として、一番大事なのはコマンドのどの部分か。",
        "analysisChoices": [
          "+x という部分",
          "chmod という言葉",
          "run.sh という名前",
          "「$」の記号"
        ],
        "analysisCorrect": 0,
        "analysisExplanation": "+x という部分が決め手だ。+x は「実行できる権限をつける」という意味だ。chmod は権限を変える命令だ。",
        "hints": [
          "chmod は、ファイルの権限を変える命令だ。",
          "+x は実行できる権限をつけるという意味だ。",
          "ls -l で見える文字が、権限を表している。"
        ],
        "explanation": "正解は「実行できるようになる」。chmod は change mode の略で、+x をつけると実行できる権限がつく。ls -l で見える -rwxr-xr-x のような文字が、権限を表している。",
        "applyQuestion": "応用：スクリプトが「実行できません」と言われたとき、使うのはどれか。",
        "applyChoices": [
          "chmod +x",
          "chmod -x",
          "rm",
          "cat"
        ],
        "applyCorrect": 0,
        "applyExplanation": "正解は「chmod +x」。+x は実行できる権限をつける。"
      },
      {
        "id": 34,
        "level": 3,
        "area": "管制室",
        "title": "ps — 動いているプログラムを見る",
        "concept": "ps",
        "learnTitle": "学ぶ — ps — 動いているプログラムを見る",
        "learnBody": "ps は process status の略で、今動いているプログラムの一覧を表示する命令だ。プログラムが止まらないとき、まず ps で何が動いているか確かめる。",
        "learnExample": "例：$ ps → 動いているプログラムの一覧が表示される",
        "learnWhy": "実務で役立つ理由：プログラムが止まらない、重い、というとき、ps で何が動いているか見る。動いているものが分かれば、次に何をすればいいか分かる。",
        "predictNote": "まず、答えを出す前に予測してみよう。ここでは、最終的な答えではなく、コマンドの意味を予測する。",
        "predictQuestion": "ps は、何をする命令だと思う？",
        "predictChoices": [
          "今動いているプログラムの一覧を表示する",
          "ファイルの一覧を表示する",
          "プログラムを止める",
          "プログラムを動かす"
        ],
        "predictCorrect": 0,
        "clues": [
          {
            "label": "端末",
            "x": 80,
            "y": 120,
            "text": "端末の履歴：$ ps"
          },
          {
            "label": "画面",
            "x": 240,
            "y": 120,
            "text": "画面に表示された文字：\nPID  TTY  TIME  CMD\n123  ?  00:01  app"
          },
          {
            "label": "メモ",
            "x": 400,
            "y": 120,
            "text": "調査員のメモ：「今動いているプログラムを見たい。ps と打ってみよう」"
          }
        ],
        "intro": "管制室の端末が止まっている。手がかりを3つ集めて、何が起きたか確かめよう。",
        "material": "$ ps",
        "materialText": "ps を打つと、今動いているプログラムの一覧が表示される。",
        "question": "ps を打ったあと、表示されるのは何か。",
        "choices": [
          "今動いているプログラムの一覧",
          "ファイルの一覧",
          "今いる場所",
          "今日の日付"
        ],
        "correct": 0,
        "analysisQuestion": "予測の根拠として、一番大事なのはコマンドのどの部分か。",
        "analysisChoices": [
          "ps という言葉",
          "「$」の記号",
          "画面の色",
          "プログラムの数"
        ],
        "analysisCorrect": 0,
        "analysisExplanation": "ps という言葉が決め手だ。ps は process status の略で、「動いているプログラムの状態」という意味だ。",
        "hints": [
          "ps は、今動いているプログラムの一覧を表示する命令だ。",
          "ps は、プログラムを止める命令ではない。",
          "ps は、ファイルの一覧を表示する命令ではない。"
        ],
        "explanation": "正解は「今動いているプログラムの一覧」。ps は process status の略で、今動いているプログラムの一覧を表示する。プログラムが止まらないとき、まず ps で確かめる。",
        "applyQuestion": "応用：今動いているプログラムを見たいとき、使うのはどれか。",
        "applyChoices": [
          "ps",
          "ls",
          "cat",
          "pwd"
        ],
        "applyCorrect": 0,
        "applyExplanation": "正解は「ps」。ps は今動いているプログラムの一覧を表示する。"
      },
      {
        "id": 35,
        "level": 3,
        "area": "管制室",
        "title": "df — ディスクの空きを見る",
        "concept": "df",
        "learnTitle": "学ぶ — df — ディスクの空きを見る",
        "learnBody": "df は disk free の略で、ディスクの空き容量を表示する命令だ。-h をつけると、GB や MB という読みやすい単位で表示される。ディスクがいっぱいになると、プログラムが動かなくなる。",
        "learnExample": "例：$ df -h → /dev/sda1  20G  15G  5G  75%",
        "learnWhy": "実務で役立つ理由：ログがたまってディスクがいっぱいになると、システムが止まる。df で空きを確かめ、いっぱいになる前に気づく。",
        "predictNote": "まず、答えを出す前に予測してみよう。ここでは、最終的な答えではなく、コマンドの意味を予測する。",
        "predictQuestion": "df -h の -h は、何を意味すると思う？",
        "predictChoices": [
          "読みやすい単位で表示する",
          "速く表示する",
          "詳しく表示する",
          "隠す"
        ],
        "predictCorrect": 0,
        "clues": [
          {
            "label": "端末",
            "x": 80,
            "y": 120,
            "text": "端末の履歴：$ df -h"
          },
          {
            "label": "画面",
            "x": 240,
            "y": 120,
            "text": "画面に表示された文字：\n/dev/sda1  20G  15G  5G  75%"
          },
          {
            "label": "メモ",
            "x": 400,
            "y": 120,
            "text": "調査員のメモ：「ディスクの空きを知りたい。df -h と打ってみよう」"
          }
        ],
        "intro": "管制室の端末が止まっている。手がかりを3つ集めて、何が起きたか確かめよう。",
        "material": "$ df -h",
        "materialText": "df -h を打つと、ディスクの空き容量が表示される。",
        "question": "df -h を打ったあと、表示されるのは何か。",
        "choices": [
          "ディスクの空き容量",
          "ファイルの一覧",
          "今いる場所",
          "プログラムの一覧"
        ],
        "correct": 0,
        "analysisQuestion": "予測の根拠として、一番大事なのはコマンドのどの部分か。",
        "analysisChoices": [
          "df という言葉",
          "-h という後ろの言葉",
          "「$」の記号",
          "画面の色"
        ],
        "analysisCorrect": 0,
        "analysisExplanation": "df という言葉が決め手だ。df は disk free の略で、「ディスクの空き」という意味だ。-h は human readable、読みやすい単位という意味だ。",
        "hints": [
          "df は、ディスクの空き容量を表示する命令だ。",
          "-h は読みやすい単位で表示するという意味だ。",
          "df は、ファイルの一覧を表示する命令ではない。"
        ],
        "explanation": "正解は「ディスクの空き容量」。df は disk free の略で、ディスクの空き容量を表示する。-h をつけると、GB や MB という読みやすい単位になる。ディスクがいっぱいになると、システムが止まる。",
        "applyQuestion": "応用：ディスクの空き容量を見たいとき、使うのはどれか。",
        "applyChoices": [
          "df -h",
          "du -h",
          "ls -l",
          "ps"
        ],
        "applyCorrect": 0,
        "applyExplanation": "正解は「df -h」。df はディスクの空き容量を表示する。"
      },
      {
        "id": 36,
        "level": 3,
        "area": "管制室",
        "title": "du — フォルダの大きさを見る",
        "concept": "du",
        "learnTitle": "学ぶ — du — フォルダの大きさを見る",
        "learnBody": "du は disk usage の略で、フォルダやファイルがどれくらいディスクを使っているかを表示する命令だ。-h をつけると、読みやすい単位で表示される。どのフォルダが大きいか分かれば、どこを片付ければいいか分かる。",
        "learnExample": "例：$ du -h logs → 1.2G logs",
        "learnWhy": "実務で役立つ理由：ディスクがいっぱいのとき、du で大きいフォルダを探す。ログのフォルダが大きければ、古いログを消す、という判断ができる。",
        "predictNote": "まず、答えを出す前に予測してみよう。ここでは、最終的な答えではなく、コマンドの意味を予測する。",
        "predictQuestion": "du は、何をする命令だと思う？",
        "predictChoices": [
          "フォルダやファイルがどれくらいディスクを使っているか表示する",
          "ディスクの空き容量を表示する",
          "ファイルの一覧を表示する",
          "ファイルを削除する"
        ],
        "predictCorrect": 0,
        "clues": [
          {
            "label": "端末",
            "x": 80,
            "y": 120,
            "text": "端末の履歴：$ du -h logs"
          },
          {
            "label": "画面",
            "x": 240,
            "y": 120,
            "text": "画面に表示された文字：\n1.2G logs"
          },
          {
            "label": "メモ",
            "x": 400,
            "y": 120,
            "text": "調査員のメモ：「logs フォルダの大きさを知りたい。du -h logs と打ってみよう」"
          }
        ],
        "intro": "管制室の端末が止まっている。手がかりを3つ集めて、何が起きたか確かめよう。",
        "material": "$ du -h logs",
        "materialText": "du -h logs を打つと、logs フォルダの大きさが表示される。",
        "question": "du -h logs を打ったあと、表示されるのは何か。",
        "choices": [
          "logs フォルダの大きさ",
          "ディスクの空き容量",
          "logs の中身",
          "logs の名前だけ"
        ],
        "correct": 0,
        "analysisQuestion": "予測の根拠として、一番大事なのはコマンドのどの部分か。",
        "analysisChoices": [
          "du という言葉",
          "logs という名前",
          "-h という後ろの言葉",
          "「$」の記号"
        ],
        "analysisCorrect": 0,
        "analysisExplanation": "du という言葉が決め手だ。du は disk usage の略で、「ディスクの使い方」という意味だ。",
        "hints": [
          "du は、フォルダやファイルの大きさを表示する命令だ。",
          "df は空き容量、du は使っている量を表示する。",
          "-h は読みやすい単位で表示するという意味だ。"
        ],
        "explanation": "正解は「logs フォルダの大きさ」。du は disk usage の略で、フォルダやファイルがどれくらいディスクを使っているかを表示する。df が空き容量なのに対し、du は使っている量だ。",
        "applyQuestion": "応用：どのフォルダが大きいか知りたいとき、使うのはどれか。",
        "applyChoices": [
          "du -h",
          "df -h",
          "ls -l",
          "ps"
        ],
        "applyCorrect": 0,
        "applyExplanation": "正解は「du -h」。du はフォルダやファイルの大きさを表示する。"
      },
      {
        "id": 37,
        "level": 3,
        "area": "管制室",
        "title": "man / --help — 命令の使い方を調べる",
        "concept": "man / --help",
        "learnTitle": "学ぶ — man / --help — 命令の使い方を調べる",
        "learnBody": "man は manual（説明書）の略で、命令の使い方を詳しく表示する。--help は、命令の簡単な使い方を表示する。分からない命令があっても、man や --help で調べれば、暗記しなくても使える。",
        "learnExample": "例：$ grep --help → grep の使い方とオプションの一覧が表示される",
        "learnWhy": "実務で役立つ理由：命令は全部覚えなくていい。分からないときは --help で調べるのが、実務の当たり前のやり方だ。",
        "predictNote": "まず、答えを出す前に予測してみよう。ここでは、最終的な答えではなく、コマンドの意味を予測する。",
        "predictQuestion": "--help は、何をするものだと思う？",
        "predictChoices": [
          "命令の簡単な使い方を表示する",
          "命令を実行する",
          "命令を削除する",
          "命令を作る"
        ],
        "predictCorrect": 0,
        "clues": [
          {
            "label": "端末",
            "x": 80,
            "y": 120,
            "text": "端末の履歴：$ grep --help"
          },
          {
            "label": "画面",
            "x": 240,
            "y": 120,
            "text": "画面に表示された文字：\n使い方：grep [オプション] パターン [ファイル...]"
          },
          {
            "label": "メモ",
            "x": 400,
            "y": 120,
            "text": "調査員のメモ：「grep の使い方を知りたい。grep --help と打ってみよう」"
          }
        ],
        "intro": "管制室の端末が止まっている。手がかりを3つ集めて、何が起きたか確かめよう。",
        "material": "$ grep --help",
        "materialText": "grep --help を打つと、grep の使い方とオプションの一覧が表示される。",
        "question": "grep --help を打ったあと、表示されるのは何か。",
        "choices": [
          "grep の使い方とオプションの一覧",
          "grep の結果",
          "grep の中身",
          "何も表示されない"
        ],
        "correct": 0,
        "analysisQuestion": "予測の根拠として、一番大事なのはコマンドのどの部分か。",
        "analysisChoices": [
          "--help という後ろの言葉",
          "grep という言葉",
          "「$」の記号",
          "画面の色"
        ],
        "analysisCorrect": 0,
        "analysisExplanation": "--help という後ろの言葉が決め手だ。--help は「助けて・使い方を教えて」という意味のオプションだ。",
        "hints": [
          "--help は、命令の簡単な使い方を表示する。",
          "man は、命令の詳しい説明書を表示する。",
          "分からない命令は、--help で調べればいい。"
        ],
        "explanation": "正解は「grep の使い方とオプションの一覧」。--help は命令の簡単な使い方を表示する。man は詳しい説明書だ。命令は全部覚えなくていい。分からないときは --help で調べるのが、実務の当たり前のやり方だ。",
        "applyQuestion": "応用：ls の使い方を知りたいとき、打つのはどれか。",
        "applyChoices": [
          "ls --help",
          "ls -h",
          "help ls",
          "man ls --help"
        ],
        "applyCorrect": 0,
        "applyExplanation": "正解は「ls --help」。--help は命令の簡単な使い方を表示する。"
      },
      {
        "id": 38,
        "level": 3,
        "area": "管制室",
        "title": "最終問題 — ログの謎を解く（複合）",
        "concept": "複合：find | xargs grep | sort | uniq -c",
        "learnTitle": "学ぶ — 最終問題 — ログの謎を解く（複合）",
        "learnBody": "この問題は、これまで学んだ命令を全部つなげる。find で .log を探し、xargs で grep に渡し、error の行だけを取り出し、sort で並べ替え、uniq -c で種類ごとに数を数え、sort -nr で多い順に並べ替え、> で report.txt にまとめる。1つずつ、左から読んでいく。",
        "learnExample": "例：find → xargs grep → sort → uniq -c → sort -nr → > report.txt",
        "learnWhy": "実務で役立つ理由：実務の調査は、1つの命令では終わらない。探す・絞る・並べる・数える・まとめるを組み合わせるのが、実務のやり方だ。",
        "predictNote": "まず、答えを出す前に予測してみよう。ここでは、最終的な答えではなく、コマンドの意味を予測する。",
        "predictQuestion": "uniq -c は、何をするものだと思う？",
        "predictChoices": [
          "重なった行を1つにして、その数を数える",
          "行を並べ替える",
          "行を探す",
          "ファイルを削除する"
        ],
        "predictCorrect": 0,
        "clues": [
          {
            "label": "端末",
            "x": 80,
            "y": 120,
            "text": "端末の履歴：$ find . -name \"*.log\" | xargs grep \"error\" | sort | uniq -c | sort -nr > report.txt"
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
            "text": "調査員のメモ：「管制室の謎を解く最後の問題だ。手がかりを集めて、命令を左から読んでみよう」"
          }
        ],
        "intro": "管制室の端末が止まっている。手がかりを3つ集めて、何が起きたか確かめよう。",
        "material": "find . -name \"*.log\" | xargs grep \"error\" | sort | uniq -c | sort -nr > report.txt",
        "materialText": "find で .log を探し、xargs で grep に渡し、error の行だけを取り出し、sort で並べ替え、uniq -c で種類ごとに数を数え、sort -nr で多い順に並べ替え、> で report.txt にまとめる。手がかりを3つ集めると、この流れが分かる。",
        "question": "このコマンドのあと、report.txt の中身はどうなるか。",
        "choices": [
          "error の種類ごとに数が数えられ、多い順に並ぶ",
          "app.log の中身がすべて入る",
          "error の行が1行だけ入る",
          "何も入らない"
        ],
        "correct": 0,
        "analysisQuestion": "予測の根拠として、一番大事なのはコマンドのどの部分か。",
        "analysisChoices": [
          "uniq -c という部分",
          "find という言葉",
          "sort -nr という部分",
          "\"> report.txt\" という部分"
        ],
        "analysisCorrect": 0,
        "analysisExplanation": "uniq -c という部分が決め手だ。uniq -c は重なった行を1つにして、その数を数える。だから、error の種類ごとに数が数えられる。",
        "hints": [
          "find はファイルを探す命令だ。",
          "xargs は受け取ったものを命令の引数として渡す。",
          "uniq -c は重なりを1つにして、その数を数える。"
        ],
        "explanation": "正解は「error の種類ごとに数が数えられ、多い順に並ぶ」。find で .log を探し、xargs grep で error の行だけを取り出し、sort で並べ替え、uniq -c で種類ごとに数を数え、sort -nr で多い順に並べ替え、> で report.txt にまとめる。1つずつ左から読めば、長い命令でも意味が分かる。",
        "applyQuestion": "応用：WARNING の種類ごとに数を数え、多い順にまとめたいとき、使うのはどれか。",
        "applyChoices": [
          "find . -name \"*.log\" | xargs grep \"WARNING\" | sort | uniq -c | sort -nr > report.txt",
          "grep \"WARNING\" app.log > report.txt",
          "find . -name \"*.log\" | sort > report.txt",
          "cat app.log | uniq -c > report.txt"
        ],
        "applyCorrect": 0,
        "applyExplanation": "正解は「find . -name \"*.log\" | xargs grep \"WARNING\" | sort | uniq -c | sort -nr > report.txt」。探す言葉を WARNING に変えるだけで、同じ流れが使える。命令の組み合わせを覚えれば、違う問題にも使える。"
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
