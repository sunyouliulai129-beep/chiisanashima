# にたく学園「あけちゃダメ」毎日の作り方

にたく学園は「あけちゃダメ」1シリーズだけ（ほかの3シリーズはユーザーの指示で 2026-12-07 に廃止）。毎日 PART を1つ進めて、YouTube（にたく学園）とインスタ（@ichinen4kumi_rule）に出す。

## ファイル
- `make.py`：`python3 make.py --audio-only` で音声と timing.json。`python3 make.py x A B seg.mp4` でフレーム A〜B を録画（2つに分けて並列に）。
- `ep.py` / `preview.py`：`python3 preview.py 3@0.6 9@0.9` でその行のその位置の静止画 pv_*.jpg。
- `render.html` + `akecha_gl.js` + `three.min.js`：3D（three.js）。行のシーン名を `'3d'` にして、`'cam'` に SHOTS の名前。
- `sfx.py`：script の META['sfx'] の効果音を mix.wav に足す（make.py のあと、mux の前）。
- `grab.py`：ブラウザから大きな文字列を受けとる道具（下の「声」）。
- `parts/pNN.py`：各 PART の台本（script.py にコピーして使う）。

## 台本（parts/pNN.py）
- 形は parts/p01.py と同じ。CHARS はずっと同じ人と声：カイ（H, 52）、ミク（Y, 8）、先生の声（T, 53）、ナレーション（N, 13）。新しい人を出すときは別の記号と VOICEVOX の声を足す。
- 10〜12行・30〜40秒。最初の行に `hook`（2行の大きな文字）。最後は `choice` の行（A/B、それぞれ一言、foot「いちばん♡の多いコメントで、PART N+1 が決まる」、next「PART N+1 は、あした。」）。
- いちばんドキドキするところで終わる。言葉に合った映像にする（「ドアが開いた」ならドアが開く映像）。必要なら akecha_gl.js に部屋・小道具・カメラ（SHOTS）・動き（v のキー）を足して、preview で確かめる。人の形（person）と顔・まばたき・口パクは変えない。
- META：part、hook、clock、dark:1、rules/panel（わかっていること）、board3d（黒板の字）、boardFrom、kw（色をつける言葉）、sfx、timerLabel:'のこり'。
- 字幕は make が自動で折り返す。声の読みが変になる語は声の文だけひらがなにする。

## 画面の置き方（2026-12-07 からのルール。インスタ・YouTube のボタンや文字とかぶらないため）
1. 画面の上・下・右の端っこに文字や画像を置かない。字やパネルは x 60〜960、y 250〜1480 の中だけ（render.html の hud / choice はこの中におさめてある）。
2. 字幕は一番下や一番上に置かない。胸のあたり（y 1250 前後）に固定。
3. 字幕・パネル・画像を顔にかぶせない。顔のアップは、カメラの t を少し下げて顔が画面の上半分（y 500〜1100）に来るようにする（SHOTS の mikuC / kaiC / miku / kai を参照）。新しいカメラを足したら preview でたしかめる。

## 声（VOICEVOX はユーザーのパソコンのブラウザでしか使えない）
1. 内蔵ブラウザで新しいタブ http://localhost:50021/setting を開く（preview_start）。
2. そのタブで、声のある行（B と C 以外）を `/audio_query` → `/synthesis`（speedScale 1.35、intonationScale 1.25、volumeScale 1.2、prePhonemeLength 0.02、postPhonemeLength 0.05、outputSamplingRate 24000。ノック・ドアノブなど間をとりたいナレーションは 1.15）で作り、WAV の data 部分（int16）をつなげる。各行のサンプル数の配列 AL と、全部を CompressionStream('gzip') して base64 にした AG を window に置く。
3. `'#200#'+AG.slice(0,250000)+'#END#'+'.'.repeat(240000)` のように 25万文字ずつ返す（番号は 200,201,…。'.' を足すと結果がファイルに保存される）。
4. `python3 grab.py` → /tmp/chunks.json。つなげて base64→gzip を戻し、voice_all.wav（24000Hz・モノラル・16bit）と lens.json（AL）を書く。

## 動画
1. `python3 make.py --audio-only` → preview で全行を1枚ずつ見る（字幕のはみ出し、カメラが人の中に入っていないか、言葉と映像が合っているか）。直して見直す。
2. 2分割で録画 → `python3 sfx.py` → concat → `ffmpeg -i video_only.mp4 -i mix.wav -af loudnorm=I=-14:TP=-1.5:LRA=11 -c:v copy -c:a aac -b:a 192k -ar 48000 -shortest -movflags +faststart final.mp4`
3. インスタ用：`ffmpeg -i final.mp4 -c:v libx264 -preset veryfast -b:v 1000k -maxrate 1200k -bufsize 2000k -c:a aac -b:a 128k -movflags +faststart ig.mp4`
4. final.mp4 を `rule/akecha_pNN.mp4`、ig.mp4 を `rule/ig_akecha_pNN.mp4` としてリポジトリに push（ブラウザがここから取る）。parts/pNN.py と akecha_gl.js の変更もいっしょに push。
5. final.mp4 をパソコンの C:\Users\syuns\Downloads\youtube\rule\akecha_pNN.mp4 に保存（device_commit_files）。

## YouTube（にたく学園 UCi2IdOFgxE3FGhNf0qGMZPg）
- Studio の右上アイコン → Switch account → にたく学園 で切りかえ（studio.youtube.com/channel/… を直接開いても 403 になる）。
- https://studio.youtube.com/channel/UCi2IdOFgxE3FGhNf0qGMZPg/videos/upload?d=ud で、`fetch('https://raw.githubusercontent.com/sunyouliulai129-beep/chiisanashima/<commit>/rule/akecha_pNN.mp4')` → File → input[type=file] に入れて change。
- タイトル「（hook の一言）【あけちゃダメ PART N】 #shorts」、説明欄はあらすじ2〜3文＋二択＋「いちばん♡の多いコメントで PART N+1 が決まります。」「フォローして、コメントで教えてね。」＋ハッシュタグ（#にたく学園 #あけちゃダメ #二択 #学校の怪談 #ホラー #shorts）。#textbox 2つに execCommand('insertText')。
- VIDEO_MADE_FOR_KIDS_NOT_MFK → 次へ×3 → PUBLIC → アップロード完了を待って完了。
- 終わったら必ず Studio を「ちいさな島から世界へ」にもどす（ほかの予定タスクが島のチャンネル前提）。

## インスタ（@ichinen4kumi_rule）
- 22:00〜7:00 はスリープモードで投稿できない（ユーザーの設定。外そうとしない）。
- 動画の持ちこみ：studio.youtube.com/robots.txt で ig mp4 を fetch → base64 を 150万文字ずつ IndexedDB に入れ、`location.href='https://www.instagram.com/robots.txt#H:i:n:'+chunk` と studio の robots.txt を行き来して、インスタ側の IndexedDB に集める → Blob にして cs_store/files に保存。javascript_tool は1回ずつ順番に呼ぶ（並べて呼ばない）。
- 1280x900 にして instagram.com →「切り替える」→ ichinen4kumi_rule。＋作成→投稿→ダイアログの input[type=file] に Blob を入れる → 切り取りは「元の比率」→ 次へ×2。
- キャプションは contenteditable に1行ずつ execCommand('insertText') と insertLineBreak。行頭の A/B は全角Ａ/Ｂ。最後の行はハッシュタグにしない（候補が出てじゃまになる）。
- 毎時 :24 と :38 に、ほかの予定タスクがインスタを島のアカウントにもどすことがある。シェアの直前にダイアログに ichinen4kumi_rule と出ているか必ず確かめる。ちがったら閉じて切りかえからやり直す。
- シェアのあと、プロフィールのリールが1本だけ増えたか確かめる。cs_store を消す。インスタを chiisanashima_sekai にもどす。preset desktop。

## しょうかい（招待）ボーナス
- 初めてのコメントに「しょうかい：○○」と書いた新しい島民は `invited_by: "○○のID"` をつける。○○さんに +3ポイント（同じ人は1回分だけ）。
- ○○さんのしょうかい人数が3人になったら、`owned` に `"guide"`（限定アイコン「島の案内人」）を追加し、history に「○日目：しょうかい3人達成」を書く。
