# 脱出ゲーム 毎日の作り方（YouTube「脱出ゲーム」UCmPacIue9lNDXsszb5meijQ だけ。インスタはなし）

毎日1話。地下室に閉じこめられた主人公が、1話で1部屋ずつ脱出していく3Dショート（30〜40秒）。
話のつづきと答えは `dasshutsu/state.json`。毎回読んで、終わったら更新して push。

## 1話の形
1. 最初の1秒：大きな文字で状況（例「閉じこめられた。」）。主人公の全身が見える絵から始める。
2. 前の話の答え合わせ（2話目から）：前回のキーパッドに答えを打つ → ピッ → ドアが開く → 階段/通路を歩いて次の部屋へ。コメントに正解があれば「コメントで正解が出た」と言う（名前は出さない）。なければ答えだけ見せて進む。
3. 新しい部屋で、新しいカギと手がかり（メモ・時計・数字・色・順番など）。主人公が歩いて調べるところを見せる（キャラが動かないのはNG）。
4. 最後：問題を大きく出して「わかったらコメントで」→ 終わりのカード（rend.py の end）。毎回1つ「次も見たくなる」ナゾを残す（足音、だれかのメモ、物音など）。state.json の clues_left から使ったら消す、新しく足したら書く。
- 答えは画面の手がかりだけで解けること。むずかしすぎない（中学生が10秒考えればわかる）。
- プレゼントや特典はなし（登録・コメントのごほうびは言わない）。

## ファイル（tools/dasshutsu）
- `scene2.js`：three.js の部屋と人（person）。`window.SHOT(name,p,t)` にショットを足す。新しい部屋は関数を足して作る（地下室と同じくコンクリ・暗い・電球ちらつき）。人の形・顔は変えない。pose() は y を上書きするので、高さは `const hy=hero.g.position.y; ...; hero.g.position.y+=hy;` のように直す。階段は stepTop のように段ごとの高さで（地面にめりこまないか必ず見る）。
- `plan.json`：ショットの並び（shot, dur, cap「行1／行2」, capY, big, voice=声の番号, end:1）。dur は声の長さ+0.4秒くらい。
- `rend.py`：`python3 rend.py 0 0 pv 1.0,5.5,...`（その秒の静止画 pv_*.jpg）／`python3 rend.py A B seg.mp4`（フレーム A〜B）。
- `mix.py`：voice.raw＋lens.json＋amb.wav から mix.wav（足音・ピッ・最後の低い音も自動）。
- 作業は /home/claude/dasshutsu_work などにこのフォルダをコピーしてやる。

## 声（VOICEVOX、話者13、ユーザーのパソコンのブラウザ経由）
- 内蔵ブラウザで studio.youtube.com のタブから http://localhost:50021 に fetch（CORS ok）。`/audio_query?speaker=13` → `/synthesis`（speedScale 1.15、intonationScale 1.2、outputSamplingRate 24000）。
- 各セリフの int16 データをつなげて、長さの配列が lens.json、全部が voice.raw（24000Hz モノラル）。
- 大きいので base64 を約60万文字ずつ `'#NNN#'+chunk+'#END#'` で返す（結果は /tmp/claude-tool-results に保存される。新しい順に集めて番号でつなぐ）。
- VOICEVOX が動いていなかったら、声なし・字幕だけで作る（説明欄の VOICEVOX 表記も消す）。

## 動画
1. 全ショットを pv で1枚ずつ見る（キャラが見えるか、めりこみ、字幕が顔にかぶらないか、字幕は y 1240 付近で上下右の端に置かない）。
2. 2〜3分割で並列に録画（run_in_background）→ concat → `ffmpeg -i v.mp4 -i mix.wav -af loudnorm=I=-14:TP=-1.5:LRA=11 -c:v libx264 -crf 24 -preset veryfast -c:a aac -b:a 160k -ar 48000 -shortest -movflags +faststart dasshutsu/epNN.mp4`
3. リポジトリに dasshutsu/epNN.mp4 と tools/dasshutsu の変更を push。
4. パソコンの C:\Users\syuns\Downloads\youtube\dasshutsu\dasshutsu_epNN.mp4 に保存（device_commit_files）。古い ep は消してよい（最新の2本だけ残す）。

## YouTube アップロード
- Studio 右上アイコン → Switch account → 脱出ゲーム（javascript で1回ずつ。2回押すとメニューが閉じる）。JS でメニューが出ないときは screenshot を撮って座標クリック（アイコン→Switch account→チャンネル名）。
- 予約日時：日付は入力欄に打っても変わらないので、カレンダーを開いて日をクリック。時間は入力欄を triple_click して「5:00 PM」と type → Enter。
- https://studio.youtube.com/channel/UCmPacIue9lNDXsszb5meijQ/videos/upload?d=ud → raw.githubusercontent.com/sunyouliulai129-beep/chiisanashima/<commit>/dasshutsu/epNN.mp4 を fetch → input[type=file]。
- タイトル：find で「Add a title」→ triple_click → ctrl+a Delete → type。形「（一言のフック）【脱出ゲーム #N】 #shorts」。
- 説明（#textbox 2つ目に execCommand insertText）：あらすじ2〜3行／問題と「わかったらコメントで。」／「※映像・音声はAIツールで作っています」／「VOICEVOX:青山龍星」／#脱出ゲーム #謎解き #shorts。
- VIDEO_MADE_FOR_KIDS_NOT_MFK → next×3。公開時間は17:00：可能なら「Schedule（スケジュール設定）」で当日17:00 JSTにする。うまくいかなければ PUBLIC。
- 「Checks complete」が出るまで待ってから done（先に押すと下書きのまま残る）。コンテンツ一覧で Public / Scheduled になっているか確認。下書きなら「Edit draft」からやり直し。
- 終わったら必ず Studio を「ちいさな島から世界へ」にもどす。

## コメントの読み方
- 前の話の動画のコメントは YouTube Studio の Comments（脱出ゲームのチャンネル）か、動画ページで読む。答えが合っている人がいるかだけ見る。返信・いいねはしない。
