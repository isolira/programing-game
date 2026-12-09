# CODE QUEST — PHASE 0：既存環境・プロジェクトの確認

確認日：2026-12-09
状態：提示・承認待ち（GitHub未保存）

## 1. 目的

開発を始める前に、すでにあるプロジェクト資料・リポジトリ・作業環境を確認し、不足や矛盾を洗い出す。

## 2. 既存プロジェクトの確認

### 2-1. 正式リポジトリ

- リポジトリ：`isolira/programing-game`（公開、ブランチ `main`）
- GitHub接続：確認済み（2026-12-09）
- コミット（2026-12-09確認）：
  - `9f1071c8` Initial commit
  - `ffc2668e` Add project overview
  - `4bd98fcb` Add execution roadmap
- GitHub上のファイル：
  - `docs/project-overview.md`
  - `docs/execution-roadmap.md`
  - `README.md`（空ファイルとして存在）
- ソースコード・ゲーム素材：まだない

### 2-2. ローカルにある資料

- `~/workspace/code-quest/01-project-overview.md` — プロジェクト概要書（企画初期案）
- `~/workspace/code-quest/02-execution-roadmap.md` — 実行ロードマップ改訂版
- `~/workspace/code-quest/PROJECT-MASTER-PROMPT-12-15.md` — PROJECT MASTER PROMPT 12〜15
- `~/workspace/programing-game/docs/` — 上記2件のGitHub保存用コピー

### 2-3. 確定済みの基本方針

- CODE QUESTは商用ではなく、aa本人の個人専用教育ゲーム。
- 市場調査・競合分析、ターゲット・ペルソナ設計の工程は削除済み。別名で残さない。
- 学習の最優先はコードリーディング。コードライティングは補助的。
- 開発は無料・小規模で、PCブラウザで遊べる2Dゲームを基本とする。
- 工程は PHASE 0〜13。各工程の完了時に提示し、承認を得てから次へ進む。
- 成果物は原則 `programing-game` に整理・保存する。機密情報はコミットしない。破壊的操作は事前許可。

## 3. 既存環境の確認

Museの作業環境（2026-12-09確認）：

- OS：Linux htch-runtime 7.0.0-56-generic x86_64
- Node.js：v24.22.1、npm 10.9.4
- Python：3.12.3
- Git：2.43.0
- GitHub：接続済み。`isolira/programing-game` への読み取りと書き込みを確認済み。
- ローカルのChrome：なし（エージェント向けChrome DevToolsは見送り中で、Gemini Pro導入時に再検討）

## 4. 不足・未決定・注意点

- 概要書の末尾「今後、対象ユーザー、ペルソナ…を具体化していく」の1行は、ペルソナ設計の削除と矛盾する。まだ修正していない。直す場合は該当箇所だけ直し、再確認を受ける。
- PROJECT MASTER PROMPTの1〜11は、この会話・ワークスペースには見つかっていない。渡されたら12〜15と統合する。
- aaの既存知識・理解度は、設計上必要になった時点で必要な分だけ確認する。推測して学習レベルを決めない。
- 技術選定は PHASE 8で行う。この段階では決めない。
- ゲームの具体的な仕様・画面・ステージは、まだ決まっていない。PHASE 2以降で決める。

## 5. 自己確認

- 概要書とロードマップの方向は、個人専用・コードリーディング最優先・無料・小規模の点で一致している。
- 上記の矛盾1件（概要書末尾のペルソナの行）を除き、資料間の大きな矛盾は見つからなかった。
- このPHASE 0の成果物自体は、まだGitHubに保存していない。

## 6. 次の工程

承認後に `docs/phase-0-environment-check.md` としてGitHubに保存し、PHASE 1（プロジェクト基本方針の確定）へ進む。
