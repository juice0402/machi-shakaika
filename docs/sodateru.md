# 育てる山（夜の作業が上から1つずつ取る）
しょーくんが OK したものだけ。順番は上から（11/4 しょーくんが5つとも OK。11/6 に連絡 C-025「買いに来る理由」の2つを OK し、残りのいちばん上に入れた。claude/sodatsu-spec.md）。
1つの項目が、そのまま夜の issue の本文になる。夜は誰にも聞けないので、決まっていないことは書かない。

## 山

### [x] 備えの知識の棚を見やすく（読みものが30本になっても迷わない並べ方）（#59）
- やること：/sonae/ の一覧（`src/pages/sonae.mjs` の `<ul class="list">`。今は手で書いた `<li>` が15）を、見出しで分けた並べ方にし、読みものの一覧を `YOMIMONO`（`src/pages/sonae-yomimono.mjs`）・`SOTO`（`src/pages/sonae-soto.mjs`）と冬の停電から作る形にする。`YOMIMONO`・`SOTO` の各行に `group` を足す。読みものの末尾 `tail()` の「ほかの読みもの」は、同じ group の読みもの（4つまで）だけにする。最後に `docs/yomimono-neta.md` の「足す所」の5（/sonae/ の一覧に `<li>` を足す）を消し、1の行に `group` を書くことを足す
- できあがりの条件：`npm run check` が緑。/sonae/ に今と同じページが全部出る（YOMIMONO・SOTO・冬の停電・備蓄の量のめやす・ローリングストック・携帯トイレ・道具とクイズの全部に /sonae/ からリンクがあることをテストで見張る）。YOMIMONO に group つきで1行足すだけで、一覧と末尾に出る。スマホとパソコンのスクショを PR に（1画面めは今と同じ）
- 決まったこと：見出し（h2）は5つ。「量と品目」（備蓄の量のめやす・ローリングストック・携帯トイレの備え・品目ごとのめやす）／「災害の前に」（地震・冬の停電と寒さ・これから足す台風や大雨など）／「家族と住まい」（赤ちゃん・高齢の家族・ひとり暮らし・マンション・在宅避難）／「家の外」（職場と通勤・車の大雪）／「道具とクイズ」（計算・チェックリスト・期限メモ・防災カルテ・備えの数字クイズ）。見た目は今の h2（木の印）と `ul.list` のまま。新しい部品やカードは作らない。トップの「備えの知識」の8つはそのまま
- 迷ったら：どの見出しか迷う読みものは、災害の種類の名前が題にあれば「災害の前に」、家族や住まいの形が題にあれば「家族と住まい」、それ以外は「量と品目」
- 読むファイル：CLAUDE.md・docs/yomimono-neta.md・src/pages/sonae.mjs・src/pages/sonae-yomimono.mjs・src/pages/sonae-soto.mjs・src/pages/sonae-fuyu.mjs
- マージ：する

### [x] 地震の見張り：最大震度6弱以上で issue を立てる（#61）
- やること：`.github/workflows/jishin.yml` と `scripts/jishin.mjs` を新しく作る。10分ごと（cron `*/10 * * * *`）に気象庁の地震の一覧 JSON を読み、最大震度が6弱以上の地震があれば issue を1つ立てる（ラベル `jishin`。なければ作る）。同じ地震（`eid`）で2つ立てない（開いている・閉じた jishin の issue の本文に eid を書いておき、それを見る）。workflow_dispatch に dry_run（issue を立てずに結果だけ出す）
- 読む URL：https://www.jma.go.jp/bosai/quake/data/list.json （1件ごとに `ttl` 情報の題・`at` 時刻・`anm` 震源の地名・`mag` マグニチュード・`maxi` 最大震度・`eid` 地震の ID。`maxi` の書き方〔"6-" "6+" "7" など〕は開いて確かめ、テストに写す）
- issue の題と本文：題「震度◯（最大）：◯◯（月/日 時:分）」。本文に「災害時モードにするかは、しょーくんが決める（ボタン https://github.com/juice0402/machi-shakaika/actions/workflows/saigai.yml → Run workflow）」「気象庁 https://www.jma.go.jp/bosai/ 」と eid。災害時モードは切りかえない
- 読めないとき：1回の失敗では知らせない。3回続けて読めない・JSON の形が変わったときは workflow を失敗にし、`mihari.yml` の `WATCH` に足して mihari の issue で知らせる（docs/shikumi.md の「見張り」）
- できあがりの条件：`npm run check` が緑。`tests/jishin.test.mjs` で、最大震度6弱・6強・7 のときは立て、5強以下・同じ eid・形のおかしい行では立てないことを見張る。dry_run で動いた結果を PR に書く
- 決まったこと：しきいは最大震度6弱以上（引き継ぎの「もっと先」の案「震度6弱以上で Issue だけ立てる」。11/4 しょーくんが山に OK）。災害を見て自動で切りかえない（CLAUDE.md）。ページには何も出さない。見張りだけの Claude の予約タスクは作らない（連絡 C-023）。公開リポジトリなので Actions の分数は枠外
- 迷ったら：「震度速報」と「震源・震度情報」のどちらでも、最大震度が6弱以上なら立てる（同じ eid は1つ）。GitHub の schedule が数分おくれるのは気にしない
- 読むファイル：CLAUDE.md・scripts/mihari.mjs・.github/workflows/mihari.yml・docs/shikumi.md の「見張り」・.github/workflows/saigai.yml
- マージ：する

### [x] 備えのごよみ：季節で変わる「いまの備え」の1行とカレンダーの購読（連絡 C-025 案B）（#64）
- やること
  - `data/koyomi.yml` を新しく作る。1年を24の期間（各月の1〜15日と16日〜月末）に分け、1期間1行（`from`・`to`〔MM-DD〕・`theme`・`item`〔items.yml の `hinmoku: true` の id〕・`text`・`links`・`sources`）。期間とテーマと品目は下の表のとおり
  - `text` は「なぜ今か」の1文（全角60字まで）。品目の数字は items.yml から差しこむ（例 `{gas}` → 農林水産省の例のボンベ6本、`{mizu}` → 1人1日3L）。yml の `text` に数字を直接書かない（月日だけはよい）
  - `src/koyomi.mjs`：日付（日本時間）から今の期間をえらぶ関数と、文の差しこみ。ビルドは毎朝6:17に動くので、その日の期間でページを作る（ブラウザの JS は足さない）
  - 新しいページ /koyomi/（`src/pages/koyomi.mjs`）「備えのごよみ」：1画面めに今の期間の1行（`HAN` の朱のはんこ）と品目ページへのリンク、カレンダーの購読のリンク2つ（iPhone は `webcal://machi-shakaika.com/koyomi/koyomi.ics`、Google カレンダーは `https://calendar.google.com/calendar/render?cid=webcal%3A%2F%2Fmachi-shakaika.com%2Fkoyomi%2Fkoyomi.ics`。今の `a.go` の形で縦に並べる）。その下に1年の表（24行：期間・テーマ・品目へのリンク。今の行に朱のはんこ）と出典。本文600字以上。AdSense はほかの読みものと同じ。A8 は置かない
  - `/koyomi/koyomi.ics`：今年と来年の48期間を、始まりの日の終日の予定にする（SUMMARY「いまの備え：<テーマ>」、DESCRIPTION に text と品目ページの URL。通知 VALARM は入れない）。.ics の部品は `src/kigen-core.mjs` の `kEsc`・`kFold` を使う。UID は `koyomi-<年>-<MM-DD>@machi-shakaika.com`
  - 今の期間の1行を出す所：トップ（`h2('備えの知識')` のすぐ下）・品目ページ（今の期間の item と同じ品目のページだけ、量のめやすの下）・期限メモ（theme が「期限の見直し」の期間だけ、一覧の下）。/sonae/ の見出し「道具とクイズ」に /koyomi/ を1行。サイトマップに /koyomi/
  - 市区町村ページ：柱の「この街の備え」の最後に1行出す形をためしにビルドし、型の割合（`scripts/honbun.mjs`）の最大と中央が今より上がらなければ出す。上がるなら市区町村ページには出さず、PR にその数字を書く
- 表（24期間。links は品目ページのほかに足すページ）

| 期間 | theme | item | links |
| --- | --- | --- | --- |
| 01-01〜01-15 | 冬の停電と寒さ | gas | /sonae/fuyu-teiden/ |
| 01-16〜01-31 | 1/17 防災とボランティアの日：期限の見直し | mizu | /dougu/kigen/ |
| 02-01〜02-14 | 冬の停電と寒さ | light | /sonae/fuyu-teiden/ |
| 02-15〜02-末 | 冬の停電と寒さ | battery | /sonae/fuyu-teiden/ |
| 03-01〜03-15 | 3/11：備蓄の量の見直し | mizu | /sonae/bichiku/ |
| 03-16〜03-31 | 新生活：ひとり暮らしの備え | shushoku | /sonae/hitorigurashi/ |
| 04-01〜04-15 | 新生活：ひとり暮らしの備え | keitai-toilet | /sonae/hitorigurashi/ |
| 04-16〜04-30 | ローリングストック | shushoku | /sonae/rolling-stock/ |
| 05-01〜05-15 | 大雨の前 | light | |
| 05-16〜05-31 | 大雨の前 | battery | |
| 06-01〜06-15 | 大雨の前 | keitai-toilet | /sonae/keitai-toilet/ |
| 06-16〜06-30 | 大雨の前 | mizu | /sonae/bichiku/ |
| 07-01〜07-15 | 台風の前 | light | |
| 07-16〜07-31 | 台風の前 | mizu | /sonae/bichiku/ |
| 08-01〜08-15 | 台風の前 | battery | |
| 08-16〜08-31 | 9/1 防災の日の前：期限の見直し | mizu | /dougu/kigen/ |
| 09-01〜09-15 | 9/1 防災の日：備蓄の量の見直し | shushoku | /sonae/bichiku/ |
| 09-16〜09-30 | 台風の前 | gas | |
| 10-01〜10-15 | 台風の前 | keitai-toilet | /sonae/keitai-toilet/ |
| 10-16〜10-31 | ローリングストック | shushoku | /sonae/rolling-stock/ |
| 11-01〜11-15 | 冬の前：冬の停電と寒さ | gas | /sonae/fuyu-teiden/ |
| 11-16〜11-30 | 11/19 備蓄の日：期限の見直し | mizu | /dougu/kigen/ |
| 12-01〜12-15 | 冬の停電と寒さ | light | /sonae/fuyu-teiden/ |
| 12-16〜12-31 | 冬の停電と寒さ | battery | /sonae/fuyu-teiden/ |

- 季節と行事の出典：11/19 は sources.yml の `tokyo-bichiku`（東京都の「備蓄の日」）。冬の停電は /sonae/fuyu-teiden/ と同じ出典。1/17・3/11・9/1 と、大雨・台風の時期は、WebSearch で内閣府・気象庁の公式ページを探して開き、about にある事実だけを書く（sources.yml に足す。title は開いた題そのまま、checked は開いた日）
- できあがりの条件：`npm run check` が緑。`tests/koyomi.test.mjs` で、24期間が1年（うるう年の2/29も）をすき間・重なりなく埋める・item がみな `hinmoku: true`・text に数字の直書きがない・全角60字まで・下の使わない言葉がない・sources が sources.yml にある・.ics が今年と来年の48件で75オクテットで折られている、を見張る。/koyomi/・トップ・品目ページ1つのスクショ（スマホとパソコン）を並べて1枚で PR に。市区町村ページの型の割合（249街の最小・中央・最大）を PR に
- 決まったこと：C-025「買いに来る理由がある人を集める」の案B（11/6 しょーくん OK・案Aより先）。楽しさは「来るたびに季節で変わる・カレンダーから呼び戻す」、買う理由は「季節の備えと買いかえの時期」。クイズ・今日の1問・まなびプリント・街あつめ帳・防災カルテ・冷蔵庫に貼る紙には出さない（子どもも使う）。新しい売り場のページは作らない（商品は今の品目ページ6つの楽天のまま。楽天を呼ぶ回数はふやさない）。あおらない（「今すぐ」「手遅れ」・赤と黄を使わない）。使わない言葉：〜しましょう・ぜひ・便利・簡単・安心・おすすめ・お得・ポイント・コツ・最安値・定価・ダッシュ・絵文字。災害が起きているときの動きは書かない。災害時モードのとき（`src/mode.mjs` の `SAIGAI`）は1行を出さない（/koyomi/ の表はそのまま）
- 迷ったら：出典が見つからない・開けない行事や季節は、その名前を書かず、theme を「ローリングストック」（/sonae/rolling-stock/ と同じ出典）にして item はそのまま。期間の区切りは日本時間の0時。1行に入れる数字は1つか2つ
- 読むファイル：CLAUDE.md・data/items.yml・data/sources.yml の頭の決まり・src/pages/top.mjs・src/pages/hinmoku.mjs・src/pages/kigen.mjs・src/kigen-core.mjs の .ics の所・src/pages/sonae.mjs・src/pages/sonae-fuyu.mjs・src/mode.mjs・scripts/honbun.mjs
- マージ：する

### [x] わが家の防災カルテに「家にある数」：そろった分に色がつく（連絡 C-025 案A）（#67）
- やること
  - /dougu/karte/（`src/pages/karte.mjs`・`src/karte-core.mjs`）の入力のすぐ下に、たたんだ1行「家にある数を入れる」（details と summary）を足し、開くと水（2Lのボトルの本数）・主食（食）・携帯トイレ（回分）の3つの数の欄。欄の見た目は期限メモの数の欄（`.kf` の input）と同じ。0〜999
  - 紙（`kaSheet`）の絵で、ある分のボトルとマスを中までぬる（色は今の線の色。新しい色は足さない）。足りない分は今のまま白
  - 品目ごとに、足りないときは「水 あと6本（2L）で7日分」のような1行と、その品目ページ（/hinmoku/mizu/ など）へのリンク。足りているときは、その行に今の日数ボタンと同じ朱のはんこ（`HAN`）と「7日分そろった」
  - 期限メモの .ics（`src/kigen-core.mjs` の `kIcs`）の DESCRIPTION に、品目ページがある品目だけ「品目のめやす https://machi-shakaika.com/hinmoku/<id>/」の1行を足す（期限の30日前の知らせから品目ページへ）
  - 入れた数は、今と同じく URL の ? と localStorage（karte）だけ。プライバシーポリシー（`src/pages/info.mjs` の防災カルテとまなびプリントの段落）に「家にある数」を足す
- できあがりの条件：`npm run check` が緑。テストで、足りない数（水は必要な L を2で割って切り上げた本数から、ある本数を引く。0より小さければ0）・そろったときのはんこ・kIcs の説明の品目の URL を見張る。家にある数を入れていないときは、紙は今と同じ（main のビルドと、playwright の 390×660・1280×800 と印刷の PDF を画素までくらべる。画面は「家にある数を入れる」の1行がふえるだけ）。スクショ（数を入れたとき・入れないとき・紙、スマホとパソコン）を並べて1枚で PR に
- 決まったこと：C-025「買いに来る理由がある人を集める」の案A（11/6 しょーくん OK）。楽しさは「ある分に色がたまる・そろうとはんこ」、買う理由は「わが家の足りない数と期限」。カルテは AdSense・A8 を置かないまま（品目ページへの内部リンクだけ）。必要な量の計算（`kaAmounts`。2週間分の人も）は今のまま。紙は A4縦1枚におさめる。使わない言葉とあおらない決まりは上の「備えのごよみ」と同じ
- 迷ったら：主食と携帯トイレのマスは、1マスが何食・何回分かの今の決まり（1・2・5・10）に合わせ、ある数をマスの数に直してぬる（半端は切り捨て。ぬりすぎない）。「あと◯」の行で紙が A4 をはみ出すなら、その行は画面だけに出す
- 読むファイル：CLAUDE.md・src/pages/karte.mjs・src/karte-core.mjs・src/kigen-core.mjs の .ics の所・src/pages/kigen.mjs・src/pages/info.mjs・tools/karte/
- 順番：「備えのごよみ」のあと（そのブランチがマージ待ちなら、その上に作る）
- マージ：する

### [x] 足した146市の「市の備蓄のページ」を探して1行リンクに（人口の多い順に50市）（夜 #71 に移した：249の街ぜんぶと、わかることの1文に広げた。11/8 AdSense のやり直し）
- やること：`src/areas.mjs` の種類 `shi`（PR #56 で足した人口10万人以上の市）を人口の多い順にならべ、上から50市について、市が自分のホームページで出している備蓄の状況や一覧のページを WebSearch で探す（「◯◯市 備蓄 公表」「◯◯市 災害用備蓄品 一覧」など）。見つかった市だけ `data/bichiku.yml` に足す（市区町村ページの「この街の備え」に1行のリンクが出る）
- できあがりの条件：`npm run check` が緑（`checkBichiku`）。PR に、調べた50市・見つかった数・見つからなかった市の一覧
- 決まったこと（data/bichiku.yml の頭の決まり）：市の公式ページだけ。題は開いて確かめたまま（サイト名の部分は除く）。避難所などの市の備蓄の状況や一覧のページだけ（県・国のページ、防災のトップ、家庭の備えだけのページは入れない）。checked は開いた日。並びは CITIES の順。見つからない市は書かない
- 迷ったら：HTML のページがあればそちら。PDF しかなければ、市の公式サイトの中の PDF でよい（題は PDF の1ページめの題）。古い年度のページしかない市は入れない（ここ2年のものだけ）
- 順番：PR #56 のマージのあと（`shi` の市が areas.mjs にないときは始めない）
- 読むファイル：CLAUDE.md・data/bichiku.yml・src/areas.mjs
- マージ：する

### [x] 小さい街でも、その街だけの文が出るように（5万人以上へ広げる準備）（#85）
- 11/8：今の249の街の分は、AdSense のやり直しの夜 #70（避難場所の顔ぶれ・言い回しのえらび分け。めあては型の割合 中央55%・最大60%）でする。この項目は #70 のマージのあとに、5万人以上のためしの分だけを進める（65%の線は #70 のめあてに読みかえる）
- やること：市区町村ページの「どの街も同じ文」（`scripts/honbun.mjs` の型の割合）を下げる。ためしに `src/areas.mjs` に人口5万人以上の市（町村と政令市の区は入れない。ページを作る条件5・6をみたすもの、約+339）を足してビルドし、65%をこえる街を0にする。ためしの街は PR に入れない（ためしの英字は重ならなければ何でもよい。例 `c` と市区町村コード）
- 方法：半分以上の街に出る8字の切れはしを、多いものから見る。その文を、数字の条件で言い回しをえらび分ける形に直す（`src/stats.mjs`）。今のデータ（国勢調査の数字・避難場所の種類ごとの数・似てる街・県内の位置）から、その街だけの数字を1文足すのはよい
- 11/4 のためしの数字：5万人以上（+339 → 442街）で、型の割合は中央63%・最大67%・65%をこえる50（249街では中央61%・最大65%・こえる0）
- できあがりの条件：`npm run check` が緑。PR に「249街のとき」と「ためしの442街のとき」の最小・中央・最大・65%をこえる数。今の249も65%以下のまま
- 決まったこと：1画面めと街クイズの文は変えない（10/31 しょーくん）。水増ししない。データにない事実（地名の由来・名所など）を書かない。1文は全角60字まで（tests/machi-yomidokoro.test.mjs が全国の1,741で見張る）。「ワースト」「住みにくい」・減り方や高齢化の順位は書かない。避難場所の数は人口あたり・順位・街どうしのくらべに使わない
- 迷ったら：65%を切れない街が少し残ったら、その街の名前と割合を PR に書いて、止めずにできあがりにする
- 読むファイル：CLAUDE.md・scripts/honbun.mjs・src/stats.mjs・src/pages/city.mjs・src/areas.mjs の頭のコメント
- マージ：する

### [x] ページを作る街を、データの条件で自動にえらぶしくみ（#87）
- やること
  - `src/areas.mjs` に `AUTO_MIN_POP = 100000` と `slugOf(読みがな)` を足す。slugOf は読みがな（data/yomi.json）からヘボン式・長音は書かない（ou・oo→o、uu→u）・末尾の「し」「く」を外す。テストで CITIES の全部の英字と一致させる
  - `data/auto-cities.json`（`[[市区町村コード, 都道府県の英字, 英字], ...]`）を作り、`resolveCities()` が CITIES とこのファイルを合わせて返す（種類 `auto`）
  - `scripts/pick-cities.mjs`：CITIES と auto-cities.json にない市（レベル4。町村と政令市の区は入れない）で、人口が AUTO_MIN_POP 以上・条件5（`sonaeLinks()` に why がある）・条件6（data/hinan/counts.json に数がある）をみたす街を候補にする。候補をふくめた型の割合（`scripts/honbun.mjs` の関数）を測り、65%をこえる候補を外して、残りを auto-cities.json に足す
  - `.github/workflows/update.yml`：避難場所の取得（fetch-hinan）の前に pick-cities を動かし、auto-cities.json が変わったら、ほかのデータと同じコミットに入れる（足した街の避難場所の一覧も同じ回にできる）
- できあがりの条件：`npm run check` が緑。AUTO_MIN_POP が10万のままでは auto-cities.json は空（PR #56 の249と同じページ）。ためしに5万で pick-cities を動かすと、65%をこえる街が入らず、全部の市区町村ページが65%以下になること（数を PR に）
- 決まったこと：しょーくんが「5万人以上にして」と言ったら AUTO_MIN_POP を変えるだけで広がる形にする（5万人以上は AdSense の審査に通ってから。11/4 しょーくん）。一度 auto-cities.json に入った街は、条件から外れても消さない・英字を変えない。ページを消す自動は作らない。英字が同じ県の中で重なったら、その街は足さずに workflow の注記に出す
- 迷ったら：ビルドを2回するのが重ければ、候補をふくめた本文だけを作って測ってよい
- 順番：「小さい街でも、その街だけの文が出るように」のあと（そのブランチがマージ待ちなら、その上に作る）
- 読むファイル：CLAUDE.md・src/areas.mjs・src/stats.mjs・scripts/fetch-hinan.mjs・src/lib/hinan.mjs・.github/workflows/update.yml・scripts/honbun.mjs
- マージ：する

### [x] 備蓄の量のめやす（/sonae/bichiku/）で、わが家の人数の量をその場で出す（連絡 C-026）（#91）
- やること：/sonae/bichiku/（`src/pages/sonae.mjs` の `path: '/sonae/bichiku/'`）の1つめの段落のすぐ下（h2「1人1日の量」の前）に、計算のページと同じ計算カード `calcHtml(cc)` を置き、ページに `script: CALC_JS` を足す（prose の div はカードの前で閉じて、あとで開き直す）。早見表の下の `<a class="go" href="/dougu/keisan/">わが家の人数で計算する</a>` は、計算のページと同じ `<a class="go" data-keep href="/dougu/check/">この人数でチェックリストを見る</a>` に置きかえる（カードの人数と日数がチェックリストに引きつがれる）。ほかの文・早見表・出典は変えない
- できあがりの条件：`npm run check` が緑（作業場から e-Stat・国土地理院にはつながらないので `ALLOW_MISSING_HINAN_LIST=1 npm run check`。データは Actions が取って data/ にコミットしたものを使う）。テストで、/sonae/bichiku/ に `id="calc"` が1つだけあり、`CALC_JS` が入っていることを見張る（ビルドの結果を見ている今のテストの形をまねる）。スマホ 390×660 で計算の答えの行（水・食事・携帯トイレ）が1画面めに入る。`?n=2&d=7` で開くと2人・7日分の数になる。地の文の字数（`node scripts/honbun.mjs dist --pages`）がめやすの900字を下回らない。スマホとパソコンのスクショを並べて1枚で PR に
- 決まったこと：連絡 C-026（11/6）の machi の行「備え（/sonae/bichiku/ 7位）は自分の家の人数で量を出す形を」。答えのページは消さない・下げない（C-026）。1行で済む答えはページの上に書いてよく、そのすぐ下に道具を置く（site-principles「AIの検索の答えに負けない作り」）。/sonae/bichiku/ は検索で表示の多い備えのページ（search-data-machi.md 11/6 の回：6表示・7.17位）。計算の部品と数字は今の `calcHtml`・`CALC_JS` と data/items.yml のまま（数字を本文に直接書かない・CLAUDE.md）。AdSense の置き場所は今のまま（新しい置き場所は合格のあと・machi-adsense-plan.md）。利用者のデータを集めない（CLAUDE.md）ので、入れた人数と日数は URL の ? だけ
- 迷ったら：カードを1つめの段落の下に置くと答えの行が1画面めに入らないときは、h1 のすぐ下（段落の前）に置く。カードの問いの文は `calcHtml` のはじめからの文のまま。人数と日数のはじめの値も `calcHtml` のはじめの値（4人・最低の日数）のまま
- 読むファイル：CLAUDE.md・src/pages/sonae.mjs の /sonae/bichiku/ と /dougu/keisan/ の所・src/calc.mjs・scripts/honbun.mjs
- マージ：する
- 足した：育てる山の補充（自動・2026-11-10）

### [x] 品目ページ（水・主食・携帯トイレ）に、わが家の人数の量と2Lボトルの本数（#93）
- やること
  - `calc: true` の品目ページ3つ（/hinmoku/mizu/・shushoku/・keitai-toilet/。`src/pages/hinmoku.mjs`）の上の `<p><a class="go" href="/dougu/keisan/">わが家の人数で計算</a></p>` を、計算カード `calcHtml(cc, { ans: false })` と、その品目だけの答えの1行（`<p class="ans">`。水は「水 ◯L（2Lボトル◯本）」、主食は「主食 ◯食」、携帯トイレは「携帯トイレ ◯回分」）に置きかえる。`cc` は `scripts/build.mjs` の `calcConf(items)` の値を、`hinmokuPages({ ... })` の引数に足して渡す。ページの script は、商品があるときは `SHOP_JS + CALC_JS`、ないときも `CALC_JS` を入れる
  - ボトルの本数は、L を items.yml の `bottle.liters` で割って切り上げた数（防災カルテの「あと◯本」と同じ数え方）。`CALC_JS` に、`data-ceil` のような印のついた出力だけ切り上げて書く形を小さく足す（今の出力の数え方は変えない）
  - 計算のページ（/dougu/keisan/）の「この人数でチェックリストを見る」の下に、3つの品目ページへの `data-keep` のリンクを1行（「備蓄の水」「備蓄の主食」「携帯トイレ」）。/sonae/bichiku/ のいちばん下の3つの品目のリンクにも `data-keep` をつける（人数と日数をつけたまま品目ページが開く）
- できあがりの条件：`npm run check` が緑（作業場から e-Stat・国土地理院にはつながらないので `ALLOW_MISSING_HINAN_LIST=1 npm run check`。データは Actions が取って data/ にコミットしたものを使う。楽天の商品はない形でビルドされる）。テストで、本数（例：4人・3日なら水36Lで18本、1人・7日なら21Lで11本）と、3つの品目ページに `id="calc"` が1つだけあること、品目ページに楽天以外の外のリンクが増えていないことを見張る。/dougu/keisan/ で人数と日数を変えてから水のリンクを押すと、品目ページに同じ人数と日数の量が出る。gas・light・battery のページは今と同じ。スマホとパソコンのスクショ（水のページ・計算のページ）を並べて1枚で PR に
- 決まったこと：二大テーマの両方に当たるもの（遊びに来た人に、いまの買う理由を渡す・site-principles「買いに来る理由がある人を集める」11/6）。買う理由は「わが家に要る数」。新しい売り場のページは作らず、今の品目ページ6つへの内部リンクだけ。楽天を呼ぶ回数・A8・AdSense の置き場所は今のまま（引き継ぎの「買いに来る理由」C-025 の決め）。品目ページは AdSense なし・楽天以外へのリンクなし・「おすすめ」「最安値」「定価」は使わない・商品名を本文に書かない（CLAUDE.md・machi-adsense-plan.md）。利用者のデータを集めない（CLAUDE.md）ので、入れた人数と日数は URL の ? だけ
- 迷ったら：答えの1行の言い方は、ページの上の `p.feat` の量の書き方（単位）に合わせる。calc: false の品目（カセットコンロ・明かり・電池）には何も足さない（家族の人数での数え方を出典で確かめていないため・`shelfText` の文）。カードで品目ページの1画面めがのびても、商品の並びは今の場所のまま（早見表の上下を入れかえない）。災害時モード（`SAIGAI`）のときも計算はそのまま出す（商品が出ないだけ）
- 順番：「備蓄の量のめやす（/sonae/bichiku/）で、わが家の人数の量をその場で出す」のあと（そのブランチがマージ待ちなら、その上に作る）
- 読むファイル：CLAUDE.md・src/pages/hinmoku.mjs・src/calc.mjs・src/pages/sonae.mjs の /dougu/keisan/ と /sonae/bichiku/ の所・src/karte-core.mjs の本数の数え方・data/items.yml の mizu
- マージ：する
- 足した：育てる山の補充（自動・2026-11-10）

### [x] 市区町村と都道府県のページの最後に、同じ県・同じ地方のページへ進む道（連絡 C-027 案A「県の中を歩く」）（#98）
- やること
  - 市区町村ページ（`src/pages/city.mjs` の `cityPage`）：柱の section（`class="sonae side"`）のすぐ後ろ、本文のいちばん最後に `<section>` を1つ足す（パソコンでは左の列のいちばん下、スマホでは「この街の備え」の下に出る）。見出しは `h2('<県名>のほかの街')`。中身は `<ul class="list">` で、同じ県のくわしく見られる街（`urlOf(x.code)` がある街・自分を除く）を、人口の差が小さい順に4つまで。1行は `<li><a href="<その街のパス>">枚方市</a><small class="sub">人口 397,681人</small></li>`（人口は `fmt`、今の「人口が近い街」の表と同じ数字）。その下に `<p><a class="go" href="/<県の英字>/">大阪府の市区町村をぜんぶ見る</a></p>`
  - 同じ県の候補が2つより少ないとき（くわしく見られる街が県に1つか2つの県。11/12 は1つが7県・2つが11県）は、見出しを `h2('<地方>のほかの街')` にし、同じ地方（`src/quiz-core.mjs` の `qChiho`・`qChihoName`。8つ、沖縄は「九州・沖縄」）のくわしく見られる街から、同じ県の街を先に、そのあと人口の差が小さい順に、あわせて4つまで。地方から足した行の `<small class="sub">` は県名も入れる（例「高知県・人口 …人」）。「<県名>の市区町村をぜんぶ見る」の行はそのまま出す
  - 都道府県ページ（`src/pages/pref.mjs` の `prefPage`）：本文のいちばん最後（「県内の街の幅」の後ろ。幅がない県は最後の section の後ろ）に `h2('<地方>のほかの都道府県')` と `<ul class="list cols">`（今の「くわしく見られる街」と同じ2段）。同じ地方のほかの都道府県を、県のコードの順に名前だけ（数字は出さない）。北海道は地方にほかの県がないので、見出しを `h2('東北の県')` にして東北の6県
  - 新しいデータ・ブラウザの JS・画像は足さない（ビルドで作る文字とリンクだけ）。1画面め・街クイズ・柱の「この街の備え」の中身・AdSense と A8 の置き場所は変えない
- できあがりの条件：`npm run check` が緑（作業場から e-Stat・国土地理院にはつながらないので `ALLOW_MISSING_HINAN_LIST=1 npm run check`。データは Actions が取って data/ にコミットしたものを使う）。`tests/` に1つ足す（ビルドの結果を見ている今のテストの形をまねる）：市区町村249ページ全部に新しい section があり、街へのリンクが2〜4つ・自分へのリンクがない・県のページへのリンクがある／都道府県47ページ全部に地方の section があり、自分の県へのリンクがない／北海道は東北の6県。`node scripts/honbun.mjs dist` の型の割合を、足す前と足したあとで PR に書く（11/12 の main：市区町村 46/52/56%・都道府県 24/49/59%）。市区町村 中央55%・最大60%、都道府県 最大60% をこえない（verify-dist が止める）。スマホ 390×660 とパソコン 1280×800 で、/osaka/takatsuki/・/kochi/kochi/（地方に広げる例）・/osaka/・/hokkaido/ のいちばん下のスクショを並べて1枚で PR に
- 決まったこと：連絡 C-027（11/12）「サイトの中の沼を深くする」。行き止まりを数えたら、検索の入口の9割の市区町村249と都道府県47が、読み終えたところでほかの街・県へ進めなかった（市区町村はスマホで「この街の備え」で終わり、ほかの街へのリンクはまんなかの4つだけで全部ほかの県。都道府県は「幅の見方」で終わり）。しょーくんが案A「県の中を歩く」を選んだ（案B「クイズで街めぐり」は選ばず）。サイトの中だけで渡り歩く道で、ほかのサイトへのリンクは作らない。関連の理由が分かる形（見出しの県・地方の名前と人口の数字）にし、数は4つまで。となり合う街のデータはないので「となり」とは書かない。今ある部品（`h2`・`ul.list`・`a.go`）だけで、C-001 の「同じ四角いボタンを並べた切りかえ」「右はしの小さな見る」は使わない。表示の速さを落とさない。1訪問あたりのページ数は、2週間ほどあとに司令塔が Web Analytics でくらべる
- 迷ったら：型の割合が上の線をこえるときは、市区町村の行の `<small class="sub">` の人口を外して名前だけにし、見出しのすぐ下に `<p class="note">人口が近い順</p>` を足す（それでもこえるなら「ぜんぶ見る」の行を「<県名>のページ」に短くする）。人口の差が同じ街は人口の多い方を先に。ページの中ほどの「人口が近い街」「数字が似ている街」と同じ街が出てもよい。東京都の23区と市はまとめて「東京都のほかの街」でよい
- 読むファイル：CLAUDE.md・src/pages/city.mjs・src/pages/pref.mjs・src/quiz-core.mjs の qChiho と qChihoName・scripts/build.mjs の cityPage と prefPage を呼ぶ所・scripts/honbun.mjs
- マージ：する
- 足した：連絡 C-027（2026-11-12 しょーくんが案A を選んだ）

### [x] 備えの読みものの新着を RSS で（呼び戻せる入口）（#102）
- やること
  - `src/pages/sonae-yomimono.mjs` の `YOMIMONO`、`src/pages/sonae-soto.mjs` の `SOTO`、`src/pages/sonae-fuyu.mjs` の `FUYU` の各行に `date: 'YYYY-MM-DD'` を足す。日付は、その読みものの path が main に初めて入った日（`git fetch --unshallow` のあと `git log --reverse --format=%cs -S"<path>" origin/main -- src/pages` のいちばん上）
  - ビルド（`scripts/build.mjs`。`/robots.txt` を書く `out()` と同じ形）で `/sonae/feed.xml` を作る。RSS 2.0。channel は title「まちの社会科 備えの読みもの」・link `${SITE.url}/sonae/`・description 1文・language ja。item は `allYomimono()` の全部を date の新しい順に、title（name）・link と guid（`${SITE.url}${path}`）・pubDate（date の日本時間0時、+0900）・description（そのページの meta description。`build.mjs` で作ったページの一覧から path で引く）。& < > はエスケープする
  - /sonae/ と読みもののページ全部の head に `<link rel="alternate" type="application/rss+xml" title="まちの社会科 備えの読みもの" href="/sonae/feed.xml">`。/sonae/ の出典の見出しのすぐ前に1行 `<p><a href="/sonae/feed.xml">読みものの新着をRSSで受け取る</a></p>`
  - `docs/yomimono-neta.md` の「足す所」の1の `{ key, path, name, group }` を `{ key, path, name, group, date }` にし、date は PR を作る日と書き足す。docs/files.md の sonae-yomimono の行に、feed.xml を作ることを1文
- できあがりの条件：`npm run check` が緑（作業場から e-Stat・国土地理院にはつながらないので `ALLOW_MISSING_HINAN_LIST=1 npm run check`。データは Actions が取って data/ にコミットしたものを使う）。テストで、`allYomimono()` の全部に date（YYYY-MM-DD）があること、feed.xml の item の数が `allYomimono()` と同じで新しい順なこと、エスケープされていることを見張る。同じデータで2回ビルドしたとき feed.xml が1バイトも変わらない（毎朝のビルドで本番の fingerprint が変わらないように）。サイトマップには入れない。PR に feed.xml の頭の数行
- 決まったこと：呼び戻せる入口はホーム画面に追加・カレンダーの購読（.ics）・RSS。運営の SNS の発信はしない（site-principles「楽しさで、わざわざ来てもらう」・連絡 C-016 の②）。machi はホーム画面（街あつめ帳）とカレンダー（備えのごよみ）は済で、RSS はまだない。読みものは予約タスク「読みもの書き」が火・土に1本ずつ足す（docs/yomimono-neta.md）。本番は fingerprint が同じなら公開しない（docs/shikumi.md の「公開と運用」）。外のスクリプトや数える画像は入れない（利用者のデータを集めない・CLAUDE.md）
- 迷ったら：`lastBuildDate` は入れない（ビルドのたびに変わるため）。日付が git で分からない読みものは、/sonae/ の棚に出ている今の読みものの中でいちばん古い日にそろえ、PR にその名前を書く。品目ページ・道具・市区町村ページは feed に入れない（読みものだけ）。head の link を入れるのが難しいページがあれば、/sonae/ だけでよい
- 読むファイル：CLAUDE.md・docs/yomimono-neta.md の「足す所」・src/pages/sonae-yomimono.mjs・src/pages/sonae-soto.mjs・src/pages/sonae-fuyu.mjs・src/pages/sonae.mjs の /sonae/ の所・scripts/build.mjs の robots.txt と sitemap の所・docs/shikumi.md の「公開と運用」
- マージ：する
- 足した：育てる山の補充（自動・2026-11-10）

### [x] 携帯トイレの備えとローリングストックでも、わが家の人数の量をその場で出す（#104）
- やること：/sonae/keitai-toilet/ と /sonae/rolling-stock/（どちらも `src/pages/sonae.mjs`）の1つめの段落のすぐ下（最初の h2 の前）に、計算のページと同じ計算カード `calcHtml(cc)` を置き、2ページに `script: CALC_JS` を足す（prose の div はカードの前で閉じて、あとで開き直す）。2ページの `<p><a class="go" href="/dougu/keisan/">わが家の人数で計算する</a></p>` は、計算のページと同じ `<p><a class="go" data-keep href="/dougu/check/">この人数でチェックリストを見る</a></p>` に置きかえる。/sonae/keitai-toilet/ の `<a href="/hinmoku/keitai-toilet/">携帯トイレの品目と商品</a>` には `data-keep` をつける（人数と日数をつけたまま開く。ボンベのページは人数で数えない品目なのでつけない）。ほかの文・早見表・A8 の広告・出典は変えない
- できあがりの条件：`npm run check` が緑（作業場から e-Stat・国土地理院にはつながらないので `ALLOW_MISSING_HINAN_LIST=1 npm run check`。データは Actions が取って data/ にコミットしたものを使う）。テストで、2ページに `id="calc"` が1つだけあり `CALC_JS` が入っていること、/sonae/keitai-toilet/ の A8 の広告が1つのままなことを見張る（ビルドの結果を見ている今のテストの形をまねる）。スマホ 390×660 で計算の答えの行（水・食事・携帯トイレ）が1画面めに入る。`?n=2&d=7` で開くと2人・7日分の数になる。地の文の字数（`node scripts/honbun.mjs dist --pages`）が2ページともめやすの900字を下回らない。2ページのスマホとパソコンのスクショを並べて1枚で PR に
- 決まったこと：連絡 C-026（11/6）の決まり「表示の多い答えのページから順に、来る理由を足しつづける」の③「自分で計算できる・自分の数字が残る」。答えのページは消さない・下げない（C-026）。1行で済む答えはページの上に書いてよく、そのすぐ下に道具を置く（site-principles「AIの検索の答えに負けない作り」）。/sonae/ のページは検索の順位がよいまとまり（search-data-machi.md 11/6 の回：/sonae/ 4ページ・9表示・21.4位、11/2 の回の見立て「順位がよいのは備え」）。計算の部品と数字は今の `calcHtml`・`CALC_JS` と data/items.yml のまま（数字を本文に直接書かない・CLAUDE.md）。A8 は1ページ1つ・答えのあと（引き継ぎの A8 の決めごと）、AdSense の置き場所は今のまま（新しい置き場所は合格のあと・machi-adsense-plan.md）。入れた人数と日数は URL の ? だけ（利用者のデータを集めない・CLAUDE.md）
- 迷ったら：カードを1つめの段落の下に置くと答えの行が1画面めに入らないときは、h1 のすぐ下（段落の前）に置く。カードの問いの文・はじめの人数と日数は `calcHtml` のはじめのまま（携帯トイレだけの形にしない）。A8 の広告はカードの近くに動かさず、今の場所のまま
- 順番：「備蓄の量のめやす（/sonae/bichiku/）で、わが家の人数の量をその場で出す」のあと（同じ置き方をまねる。そのブランチがマージ待ちなら、その上に作る）。前の項目の PR がまだなく、置き方の見本がないときは、/dougu/keisan/ の calcHtml の置き方をまねて進める。前の項目の PR とファイルがぶつかったら、こちらを後に回して PR の本文に書く
- 読むファイル：CLAUDE.md・src/pages/sonae.mjs の /sonae/keitai-toilet/・/sonae/rolling-stock/・/dougu/keisan/ の所・src/calc.mjs・src/a8.mjs・scripts/honbun.mjs
- マージ：する
- 足した：育てる山の補充（自動・2026-11-11）

### [x] チェックリストで、まだの品目から品目ページへ・そろったら朱のはんこ（#106）
- やること
  - /dougu/check/（`src/pages/dougu.mjs`）の「家に置く備え」の一覧（`<ul class="ckl">`）のすぐ下に1行 `<p class="mada" data-mada>` を足す。中身は、その一覧で品目ページがある行（items.yml の checklists の `item` があり、その品目が `hinmoku: true`。今は水・主食・携帯トイレ・ボンベの4つ）の品目ページへのリンク（`<a data-keep href="/hinmoku/<id>/">` と items.yml の `page` の名前を「・」でつなぐ）を、はじめから HTML に書いておく
  - `CHECK_JS` で、チェックした行の品目のリンクには `hidden` をつけ、外したら戻す。品目ページのある行が全部チェックされたら、リンクの代わりに防災カルテの「◯日分そろった」と同じ朱のはんこ（`HAN` と、`src/pages/karte.mjs` の `.ok` と同じ見た目）で「品目がそろった」の1行にする。リンクは HTML に書いておくので、カードの人数と日数を変えると `CALC_JS` が `data-keep` の URL を書きかえる
  - 行の頭のことばは「まだの品目：」。持ち出す袋の一覧には足さない
- できあがりの条件：`npm run check` が緑（`ALLOW_MISSING_HINAN_LIST=1 npm run check`）。テストで、/dougu/check/ の data-mada の行に、家に置く備えの品目ページのある行の数だけリンクがあり、どれも /hinmoku/ の中で `data-keep` がついていることを見張る（items.yml から数えて、数を手で書かない）。playwright で、4つをチェックすると「まだの品目」が消えてはんこが出る・1つ外すとその品目のリンクが戻る・開き直してもチェックに合った形で出る、を確かめる。何もチェックしていないときのスマホ 390×660 の1画面めは今と同じ（main のビルドと画素までくらべる）。スクショ（チェックなし・一部・全部、スマホとパソコン）を並べて1枚で PR に
- 決まったこと：二大テーマの両方に当たるもの（site-principles「買いに来る理由がある人を集める」11/6）。楽しさは「積み上がる」（チェックが端末に残り、そろうとはんこ）、買う理由は「わが家にまだない品目」。防災カルテの「家にある数」（連絡 C-025 案A）と同じ形（そろうと朱のはんこ・足りない品目は品目ページへ）。新しい売り場のページは作らず、今の品目ページへの内部リンクだけ。楽天を呼ぶ回数・A8（このページの防災セットの1つ）・AdSense の置き場所は今のまま（引き継ぎの C-025 の決め・A8 は1ページ1つ）。チェックは今と同じく localStorage（`machi-check-v1`）だけで、どこにも送らない（CLAUDE.md）。使わない言葉（〜しましょう・ぜひ・便利・簡単・安心・おすすめ・お得・ポイント・コツ・最安値・定価・ダッシュ・絵文字）とあおらない決まり（「今すぐ」「手遅れ」・赤と黄を使わない）は CLAUDE.md と site-principles のまま。「まだの品目：」「品目がそろった」の文言は、この項目で決めた設計（資料の決めごとではない）なので、しょーくんの確認は PR で受ける
- 迷ったら：品目ページのない行（生活用水・缶詰・トイレットペーパー・マッチ・乾電池）は「まだの品目」に出さず、はんこの数えにも入れない（乾電池は品目ページ「モバイルバッテリー」とは別の品目なので、items.yml の `item` は足さない）。はんこの文は「品目がそろった」の1つだけにし、一覧の全部がそろったかは今の「◯/◯」の数のままで見せる。「チェックをすべて消す」を押したら、リンクは全部戻す。はんこの見た目がこのページで出ないときは、karte.mjs の `.ok` の CSS をこのページの CSS にも入れる（新しい色は足さない）
- 読むファイル：CLAUDE.md・src/pages/dougu.mjs・src/calc.mjs の data-keep の所・src/data.mjs の checkEntries・data/items.yml の checklists と各品目の page・src/pages/karte.mjs の .ok・src/karte-core.mjs の「そろった」の所・src/layout.mjs の HAN
- マージ：する
- 足した：育てる山の補充（自動・2026-11-11）

### [x] 県と市の備蓄のページの確かめ残し（群馬・富山の県のページと、1文のない8つの街）（#110）
- やること
  - `data/ken-bichiku.yml` の群馬県（「群馬県防災レシピ」について）と富山県（県の広報の特集のページ）を、WebSearch で出たそのページを開いて確かめ直す（どちらも checked は 2026-11-09）。題と note が今のページと一致するなら、そのままにして PR に「一致」と書く。題が今のままか、ファイルの頭の決まり（県の備蓄の状況のページか、家庭に呼びかけている備えのページ）に合うかを見る。合っていれば checked を開いた日にし、note を開いて読んだことの1文に直す（同じでよければそのまま）。合わないときは、同じ県のホームページで決まりに合うページを WebSearch で探して差しかえる
  - `data/bichiku.yml` で note のない8つの街（文京区・目黒区・世田谷区・荒川区・大津市・山口市・北九州市・那覇市）のページを WebSearch から開き、ページに書いてあることの1文の note を足し、checked を開いた日にする
  - 夜 #72 で見つからなかった秋田県・岡山県・鹿児島県も、もう一度だけ WebSearch で探す（見つかれば決まりのとおり足す）
- できあがりの条件：`npm run check` が緑（`ALLOW_MISSING_HINAN_LIST=1 npm run check`。`checkBichiku` と note の決まり〔全角60字まで・「。」で終わる1文・使わない言葉なし〕が見張る）。PR に、確かめた県と街ごとの結果（そのまま・直した・差しかえた・開けなかった）と、足した note の文の一覧
- 決まったこと：data/bichiku.yml と data/ken-bichiku.yml の頭の決まりのまま（公式ページだけ・題は開いて確かめたまま〔サイト名の部分は除く〕・checked は開いた日・note はそのページに書いてあることを1文で、開いて読んだことだけ・評価やくらべは書かない・数字は1つまでページにあるまま）。県のページは PDF だけのものは入れない（ken-bichiku.yml の頭）。市のページは古い年度のものしかない街は入れない（ここ2年。育てる山「足した146市の…」の迷ったら）。報告ファイル claude/reports/machi.md に残っているもの：夜 #72 の行（「2026-11-09 夜の作業」と「2026-11-10 朝の作業」）の「群馬と富山の title・note を確かめ直す」「見つからなかった県は秋田・岡山・鹿児島」と、夜 #71 の行（「2026-11-09 夜の作業」）の「note なしの文京・目黒・世田谷・荒川・大津・山口・北九州・那覇は確かめられないまま」
- 迷ったら：開けないページ（承認が要る・断られる）と、WebSearch の回数の上限で探せなかったものは、今の行のまま変えず、PR にその名前を書く。県や街の行を消すことはしない（今のページが決まりに合わないと分かっても、差しかえ先が見つからなければ今のまま残し、PR に「合わないかもしれない」と理由を書く）。note にできる1文がページにないときは note を足さない。WebSearch は、8つの街と群馬・富山は1つにつき2回まで、秋田・岡山・鹿児島は1県1回ずつにする
- 読むファイル：CLAUDE.md・data/ken-bichiku.yml と data/bichiku.yml の頭の決まり・src/data.mjs の noteErrors と checkBichiku
- マージ：する
- 足した：育てる山の補充（自動・2026-11-11）

### [x] リンクの点検で消えた出典2つを差しかえる（issue #90：品川区と東京都の携帯トイレの PDF）（#112）
- やること
  - issue #90「リンクの点検：消えたリンクがあります」（2026-11-11 の点検）の消えた2つを、同じ発行元の新しいページに差しかえる（CLAUDE.md「消えたリンクは同じ発行元の新しいページに差しかえる」）。どちらも `data/sources.yml` の行で、ページは id で指している
  - `tokyo-bichiku-toilet`（東京都「携帯トイレ・簡易トイレ」lief_r5_8.pdf・404）：使っている所は `src/pages/hinmoku.mjs` の携帯トイレのページ（「そろえる数は家族の人数や住まいでちがう」の1文と afterSrc）と、`data/items.yml` の akachan・hitori・minaoshi の sources。11/12 に WebSearch で見つけた差しかえの候補は、東京都防災ホームページの https://www.bousai.metro.tokyo.lg.jp/_res/common/bichiku/pamph_r6_7.pdf （令和6年7月版。11/12 に開いて、表紙に「必要な備蓄品・数量は家族構成やお住まいにより異なります。」、本文に断水でトイレが流せないことと携帯トイレ・簡易トイレの用意があった。11月19日の「備蓄の日」の記述はなかった）。このPDFを開き直して、title は1ページめの題そのもの・about は開いて読んだことだけ・checked は開いた日に直す
  - 11月19日の「備蓄の日」の出典は、すでにある `tokyo-bichiku`（東京備蓄ナビ。about が「11月19日を「備蓄の日」としている」。備えのごよみの 11/16〜30 もこれ）に寄せる：`data/items.yml` の minaoshi の sources と、その上のコメント「bichiku：東京都の備蓄の日（tokyo-bichiku-toilet）」、`src/pages/sonae-yomimono.mjs` の見直しの日のコメントを `tokyo-bichiku` にする。ページの文で tokyo-bichiku-toilet を出典にして備蓄の日を書いている所があれば、そこも `tokyo-bichiku` に
  - `shinagawa-toilet`（品川区「携帯トイレの使用方法」20240621153952_1.pdf・404）：使っている所は `src/pages/hinmoku.mjs` の携帯トイレのページの「汚物を入れる袋は使うたびに替えます。固める薬は、便器の中に直接入れません。」の1文と afterSrc。品川区のホームページの中で、同じことが書いてあるページを WebSearch で探す（11/12 に見た品川区の 20240621153952_5.pdf と「品川区災害時トイレ確保・管理計画」20250328141204_2.pdf には、凝固剤を便器に直接入れないことの記述はなかった）
  - 断られた3つ（松山市・今治市・愛媛県。どれも 403）は、WebFetch で開けるかだけ見る。開けて中身が今の行と同じなら変えない
- できあがりの条件：`npm run check` が緑（`ALLOW_MISSING_HINAN_LIST=1 npm run check`）。`node scripts/check-links.mjs --list` で、差しかえたURLが点検の対象に入っている。PR の check（リンクの点検）の注記で、差しかえた出典が「消えた」に出ない。地の文の字数（`node scripts/honbun.mjs dist --pages`）で、携帯トイレの品目ページ・赤ちゃんと高齢の家族・ひとり暮らし・年に2回の見直しがめやすの900字を下回らない。PR の本文に、出典ごとの結果（差しかえた先の URL と題・見つからなかった・断られたままで変えなかった）と「refs #90」（closes にしない）
- 決まったこと：消えたリンクは同じ発行元の新しいページに差しかえる・403・429 は消えたとは限らない（CLAUDE.md の「リンクの点検」）。出典は `data/sources.yml`。title はページの題そのもの・checked は開いて確かめた日・出典の about にない事実は書かない（CLAUDE.md「データの決まり」・引き継ぎ「大事な決めごと」）。備えの数字は `data/items.yml` だけ（数字を本文に直接書かない）。WebFetch は検索結果に出た URL だけ開ける（引き継ぎ）
- 迷ったら：品川区のページで同じことが見つからないときは、品川区の行は今のまま残し、hinmoku.mjs の1文は、同じ発行元でなくても今の `data/sources.yml` にある公的な出典（`kanagawa-toilet`・`hiroshima-toilet` など）の about に書いてあることだけに言いかえて、その id を出典にする。about に合う1文がなければ、その1文を外す（地の文が900字を下回るときは外さずに今のまま残し、PR に「見つからなかった」と書く）。今の行のままにした出典の id は消さない。東京都の候補の PDF が開けないときは、東京都防災ホームページの中で家庭の備蓄の案内（携帯トイレをふくむもの）を WebSearch で1回だけ探し、なければ今の行のまま PR に書く。WebSearch は1つの出典につき2回まで
- 読むファイル：CLAUDE.md・data/sources.yml の頭の決まりと tokyo-bichiku・tokyo-bichiku-toilet・shinagawa-toilet・kanagawa-toilet・hiroshima-toilet の行・data/items.yml の akachan・hitori・minaoshi・src/pages/hinmoku.mjs の携帯トイレの所・src/pages/sonae-yomimono.mjs の見直しの所・scripts/check-links.mjs の頭のコメント・issue #90 の本文
- マージ：する
- 足した：育てる山の補充（自動・2026-11-12）

### [x] 品目ページの「期限メモ」のリンクから、その品目をえらんだ形で期限メモを開く（#114）
- やること
  - 期限メモ（/dougu/kigen/。`src/pages/kigen.mjs` の `KIGEN_JS`）で、URL の `?k=<記号>`（items.yml の checklists の `kigen` の記号。w 水・s 主食・k 缶詰・t 携帯トイレ・g カセットボンベ・d 乾電池 など）で開いたら、品目の欄にその名前を入れ、並んだ品目の札（`.kw button`）の同じ名前に丸をつける（今の札を押したときの動き `nm.value=…;pick()` と同じ）。知らない記号は何もしない。メモの中身（# の後ろ・localStorage）は読みも書きもしない（期限は使う人が入れる）
  - 品目ページ（`src/pages/hinmoku.mjs` の `kigen()` と、ライトのページの乾電池の1文）の `<a href="/dougu/kigen/">期限メモ</a>` を、その品目の記号つき（`/dougu/kigen/?k=w` など）にする。記号は items.yml の checklists から引く（`kigenChoices()` と同じ引き方。手で書かない）。品目に記号がないときは今のリンクのまま
- 順番：「品目ページ（水・主食・携帯トイレ）に、わが家の人数の量と2Lボトルの本数」（PR #94）のあと（同じ hinmoku.mjs をさわるので、マージ待ちならその枝の上に作る）
- できあがりの条件：`npm run check` が緑（`ALLOW_MISSING_HINAN_LIST=1 npm run check`）。テストで、品目ページの期限メモのリンクの記号が items.yml の checklists の kigen と合っていること、/dougu/kigen/ の HTML が `KIGEN_JS` の所のほかは今と同じことを見張る（今のテストの形をまねる）。playwright で、/hinmoku/mizu/ の期限メモのリンクを押すと品目の欄が「水」になって札に丸がつく・`?k=zz` では何も起きない・# つきのメモの URL に `?k=w` をつけて開いてもメモが今と同じに読める、を確かめる。スマホ 390×660 の /dougu/kigen/ の1画面めは、`?k=` なしでは今と同じ（main のビルドと画素までくらべる）。スクショ（水のページから開いたとき、スマホとパソコン）を並べて1枚で PR に
- 決まったこと：二大テーマの両方に当たるもの（site-principles「買いに来る理由がある人を集める」11/6）。買う理由は「季節の備えと買いかえの時期」（site-principles の買う理由の例）、楽しさは「積み上がる」（期限のメモが端末に残る・site-principles「楽しさで、わざわざ来てもらう」）。期限メモのメモは localStorage と URL の # の後ろだけで、どこにも送らない（kigen.mjs の頭のコメント・CLAUDE.md「利用者のデータを集めない」）。期限メモに AdSense は置かない（kigen.mjs の頭のコメント）。お知らせは30日前（引き継ぎ「期限メモ（10/26 しょーくん）」）。品目ページは楽天以外へのリンクなし・AdSense なし（CLAUDE.md）で、足すのは内部リンクだけ。入れかえの時期の数字は書かない（kigen.mjs の「公的な目安が見つからない」）
- 迷ったら：品目の札がない品目（名前だけの記号）は、欄に名前を入れるだけにする。`?k=` で開いたあと、URL から `?k=` を消すかは、「URLを送る」で作る URL に `?k=` が入らない（今の `link()` は pathname だけ）なら消さない。品目ページの文は変えず、href だけを変える。ライトのページの乾電池は、乾電池の記号（d）にする（品目ページ「モバイルバッテリー」とは別の品目なので、items.yml は変えない）
- 読むファイル：CLAUDE.md・src/pages/kigen.mjs（kigenChoices と KIGEN_JS の pick・load の所）・src/pages/hinmoku.mjs の kigen() と乾電池の所・data/items.yml の checklists・tests/kigen.test.mjs
- マージ：する
- 足した：育てる山の補充（自動・2026-11-12）

### [x] 防災カルテを ? つきの URL で開いても、この端末に覚えた「家にある数」を消さない（#117）
- やること
  - 防災カルテ（/dougu/karte/。`src/pages/karte.mjs` の `KARTE_JS`）は、URL に `?m=` などがあると、URL の値だけで `o` を作り、はじめの `draw()` で `localStorage` の `karte` をその URL の値で上書きする（`moved=true` のため）。そのため、市区町村ページの「<街>のわが家の防災カルテを作る」（`src/pages/city.mjs` の `/dougu/karte/?m=<コード>`）から開くと、前に入れた「家にある数」（w・f・t）と住まい（s）・2週間分の人（y）が消える
  - URL に値があるときは、まずこの端末に覚えた値（`localStorage` の `karte`）を読み、その上に URL にある値だけを重ねて `o` を作る（URL にないキーは覚えた値のまま）。URL がないとき・覚えた値がないときの動きは今のまま
  - 「URLを送る」などで作る URL（`qs()`）・紙の中身・計算（`src/karte-core.mjs`）は変えない
- できあがりの条件：`npm run check` が緑（作業場から e-Stat・国土地理院にはつながらないので `ALLOW_MISSING_HINAN_LIST=1 npm run check`。データは Actions が取って data/ にコミットしたものを使う）。playwright で、(1) /dougu/karte/ で家にある数（水・主食・携帯トイレ）と住まいを入れる → (2) `/dougu/karte/?m=<くわしく見られる街のコード>` を開く → 街が入り、家にある数と住まいが (1) のままで、紙の絵のぬりも同じ → (3) 開き直しても同じ、を確かめる。`?n=2&d=7` で開くと人数と日数だけが変わり、家にある数は残る。URL なしで開いたときのスマホ 390×660 の1画面めは今と同じ（main のビルドと画素までくらべる）。PR に (1)〜(3) のスクショを並べて1枚
- 決まったこと：カルテに入れたものはブラウザの中だけ（URL の ? とこの端末におぼえるだけ。送らない。karte.mjs の頭のコメント・CLAUDE.md「利用者のデータを集めない」）。家にある数は連絡 C-025 案A（11/6 しょーくん。引き継ぎ「大事な決めごと」の「買いに来る理由」）で入れたもの。12/1 までは技術の直しはしてよい（連絡 C-028・sodatsu-spec「検索が落ちたあいだの決まり」）
- 迷ったら：送られてきた URL に w・f・t がないときは、受け取った人の端末に覚えた家にある数を出す（家にある数はその家のものなので、それでよい）。URL に w・f・t があるときは URL の値を使う。覚えた値が読めない（localStorage が使えない）ときは、今と同じく URL の値だけで作る。直しは `KARTE_JS` の `o` を作る1か所だけにし、ほかのページ（まなびプリントの同じ形の `KS`）はさわらない
- 読むファイル：CLAUDE.md・src/pages/karte.mjs の KARTE_JS（o を作る所と draw の保存）・src/karte-core.mjs の kaState・src/pages/city.mjs の /dougu/karte/?m= の行・tests/karte.test.mjs
- マージ：する
- 足した：育てる山の補充（自動・2026-11-14）

### [x] 備蓄の量を計算する（/dougu/keisan/）から、同じ人数と日数で防災カルテへ（#119）
- やること：/dougu/keisan/（`src/pages/sonae.mjs` の `calcHtml(cc)` と `<p class="src">` の次の `<p><a class="go" data-keep href="/dougu/check/">この人数でチェックリストを見る</a>…`）の「この人数でチェックリストを見る」の次の行に `<a class="go" data-keep href="/dougu/karte/">この人数で防災カルテを作る</a>` を足す（`<br>` でつなぐ）。カードの人数と日数を変えると、`CALC_JS` が `data-keep` の URL を `?n=&d=` つきに書きかえる。ほかの文・リンク・早見表・出典は変えない
- 順番：「防災カルテを ? つきの URL で開いても、この端末に覚えた「家にある数」を消さない」のあと（その直しがないと、このリンクから開くと家にある数が消える。そのブランチがマージ待ちなら、その上に作る）
- できあがりの条件：`npm run check` が緑（`ALLOW_MISSING_HINAN_LIST=1 npm run check`）。テストで、/dougu/keisan/ に `data-keep` つきの /dougu/karte/ へのリンクが1つあることを見張る（ビルドの結果か、ページを作る関数の出力を見る今のテストの形をまねる）。playwright で、計算のカードを2人・7日にしてリンクを押すと、カルテの人数が2・日数が7日になる。カルテに家にある数を入れておいてから押しても、家にある数が残る。スマホ 390×660 で計算の答えの行が今と同じく1画面めに入る（足したリンクで押し出さない）。地の文の字数（`node scripts/honbun.mjs dist --pages`）が今より減らない。スクショ（計算のページの下と、開いたカルテ。スマホとパソコン）を並べて1枚で PR に
- 決まったこと：連絡 C-026（11/6）③「自分で計算できる・自分の数字が残る」と連絡 C-027（11/12）「サイトの中だけで渡り歩ける道・関連の理由が分かる形」。カルテは `?n=&d=` を読める（karte.mjs の `KS`）。日数のえらび方はカルテも計算も data/items.yml の `days.choices`（3・7）、人数は1〜10で同じ。人数と日数は URL の ? だけ（CLAUDE.md「利用者のデータを集めない」）。カルテは AdSense なし（karte.mjs の頭のコメント）で、AdSense と A8 の置き場所は今のまま（引き継ぎ「大事な決めごと」）。今ある部品（`a.go`）だけ
- 迷ったら：/sonae/bichiku/ など、ほかの計算カードのページには足さない（この項目は /dougu/keisan/ だけ。1回1つの小さな足し・連絡 C-028）。リンクの文は「この人数で防災カルテを作る」のまま。カルテのはじめの人数（kaState の 3）は変えない
- 読むファイル：CLAUDE.md・src/pages/sonae.mjs の /dougu/keisan/ の所・src/calc.mjs の CALC_JS（data-keep）・src/pages/karte.mjs の KARTE_JS の KS・src/karte-core.mjs の kaState
- マージ：する
- 足した：育てる山の補充（自動・2026-11-14）

### [x] 計算カードのはじめの人数（4人）を1か所に（品目ページの直書きをなくす）（#122）
- やること：`src/pages/hinmoku.mjs` の `calcPart()` の `const n = 4;` は、`src/calc.mjs` の `calcHtml` のはじめの値 `n = 4` と同じ数の直書き。`src/calc.mjs` に `export const CALC_N = 4;`（はじめの人数）を置き、`calcHtml` の既定値と `calcPart()` の両方でそれを使う。ページの見た目・HTML の出力は1文字も変えない
- できあがりの条件：`npm run check` が緑（`ALLOW_MISSING_HINAN_LIST=1 npm run check`）。直す前の main と直したあとで dist を作り、全ページの HTML が同じ（`diff -r` で差がない。fingerprint.json もふくめて同じ）ことを PR に書く。`grep -n "= 4" src/pages/hinmoku.mjs` で人数の直書きが残っていない
- 決まったこと：引き継ぎ claude/machi-handoff.md の「夜のメモ」の「気になる点」と報告ファイル claude/reports/machi.md の「2026-11-12 朝の作業」（夜 #93 の点検の気づき「hinmoku.mjs の人数の既定値 4 は calc.mjs の既定値と同じ直書き」）。備えの数字は data/items.yml の1か所だけ（CLAUDE.md）。12/1 までは技術の直しはしてよい（連絡 C-028）
- 迷ったら：はじめの人数を data/items.yml に移すことはしない（items.yml は出典つきの備えの数字の置き場で、人数のはじめの値は出典のある数字ではない）。防災カルテのはじめの人数（`src/karte-core.mjs` の kaState の 3）はカルテの紙の決めなので変えない。ブラウザ側の `CALC_JS` は `data-n` から読むので変えない
- 読むファイル：CLAUDE.md・src/calc.mjs・src/pages/hinmoku.mjs の calcPart
- マージ：する
- 足した：育てる山の補充（自動・2026-11-14）

### [x] 人口が増えた市区町村（/ranking/jinko/）のいちばん下に「ほかの道具」（#124）
- やること：/ranking/jinko/（`src/pages/ranking.mjs`）の本文のいちばん最後（「増えた街のようす」の段落と `srcKokusei(munis)` の後ろ）に、/kurabe/ と /niteru/ の最後と同じ形で `${h2('ほかの道具')}<ul class="list"><li><a href="/kurabe/">2つの街の数字をくらべる</a></li><li><a href="/niteru/">数字が似ている街をさがす</a></li></ul>` を足す。表・文・1画面め・説明文は変えない
- できあがりの条件：`npm run check` が緑（`ALLOW_MISSING_HINAN_LIST=1 npm run check`）。テストで、/ranking/jinko/ の最後の h2 が「ほかの道具」で、/kurabe/ と /niteru/ へのリンクがあることを見張る（今のテストの形をまねる）。スマホ 390×660 の1画面めは今と同じ（main のビルドと画素までくらべる）。いちばん下のスクショ（スマホとパソコン）を並べて1枚で PR に
- 決まったこと：連絡 C-027（11/12）「ページを読み終えた人が「戻る」を押さずに、関連の次のページへ進めるようにする・サイトの中だけ・数はしぼる・今ある部品だけ・表示の速さを落とさない」。11/14 の補充で main（7a9c6f5）を数えたら、/ranking/jinko/ は最後の見出し「増えた街のようす」のあとにリンクがなく（表の街へのリンクだけ）、/kurabe/ と /niteru/ はおたがいとランキングへ「ほかの道具」で進めるのに、ランキングからは戻れなかった。ランキングは増えた街だけ・「ワースト」を作らない（CLAUDE.md）。C-001 の「同じ四角いボタンを並べた切りかえ」「右はしの小さな見る」は使わない（`ul.list` の文字のリンク）
- 迷ったら：クイズや備えのページへのリンクは足さない（2つだけ。/kurabe/・/niteru/ の「ほかの道具」と同じ数）。「ほかの道具」が出典の行より後ろになるのは /kurabe/・/niteru/ と同じなので、そのままでよい
- 読むファイル：CLAUDE.md・src/pages/ranking.mjs の /ranking/jinko/ の body・src/pages/kurabe.mjs の「ほかの道具」の行
- マージ：する
- 足した：育てる山の補充（自動・2026-11-14）

### [x] わが家の防災カルテ（/dougu/karte/）の下に「しくみ」「使う場面の例」「よくある問い」（#127）
- やること
  - 防災カルテ（`src/pages/karte.mjs` の body）は、紙と「冷蔵庫に貼るチェックリスト」「賞味期限をメモする」のリンクのあと、すぐ `h2('出典')` になっていて、道具の下に読む中身がない。2週間分の人・住まい・家にある数・A4 の紙の説明が、ページのどこにもない（/dougu/keisan/ には「量のめやすのもと・しくみ・使う場面の例・例・よくある問い」がある）。リンクの行（`<p><a class="go" href="/dougu/print/">…`）と `h2('出典')` のあいだに、`<div class="prose">` で `h2('しくみ')`・`h2('使う場面の例')`・`h2('よくある問い')` の3つを足す（/dougu/keisan/ の `src/pages/sonae.mjs` の同じ節の形をまねる）
  - しくみ：量は「1人1日の量 ×（ほかの人数 × 日数 ＋ 2週間分の人数 × yohairyo_days）」（`src/karte-core.mjs` の `kaAmounts`）であること、水は2Lのボトルの本数（多いときは箱）で絵にすること、街をえらぶと街の数字（65歳以上・ひとり暮らし・共同住宅の割合）が紙に入ること、住まいと人数で紙の下の1行の読みものが変わること（`kaLines`）、「家にある数を入れる」で、ある分の絵に色がつき足りない数が出ること（画面だけで紙の A4 はそのまま）を、地の文で書く
  - 使う場面の例：数字はすべて `kaAmounts` と `conf.per`・`conf.yd`・`cc.days` から計算して入れる（手で書かない）。例は2つから3つ：4人で日数 `cc.days.min` 日分、そのうち1人が2週間分の人のとき（今の説明文の `a4` と同じ）／ひとり暮らしで日数 `cc.days.choices` の大きいほう／家にある水のボトルの本数から足りない本数を出す例（`kaLack` と同じ計算）
  - よくある問い（h3 と答え1〜2文）：入れたものは送られるか（送らない・この端末のブラウザにだけおぼえる）／印刷するとこの説明も出るか（出ない。紙だけが A4 1枚）／2週間分の人とは（入力の欄の言葉どおり「赤ちゃん・高齢の家族・持病など」）
  - 1画面め（街・家族・日数・住まい・家にある数・印刷のボタン・紙）と `KARTE_JS`・`src/karte-core.mjs`・紙の中身は変えない
- 順番：「防災カルテを ? つきの URL で開いても、この端末に覚えた「家にある数」を消さない」のあと（同じ karte.mjs をさわるので、マージ待ちならその枝の上に作る）
- できあがりの条件：`npm run check` が緑（作業場から e-Stat・国土地理院にはつながらないので `ALLOW_MISSING_HINAN_LIST=1 npm run check`）。`tests/karte.test.mjs` に1つ足す：/dougu/karte/ に「しくみ」「使う場面の例」「よくある問い」の h2 が出典の前にある・使う場面の例の数字が `kaAmounts` で出した値と同じ（items.yml の per_day を変えても合う形）・`NaN`・`undefined` がない。`node scripts/honbun.mjs dist --pages` の /dougu/karte/ の地の文を、足す前と足したあとで PR に書く。印刷（playwright の `emulate_media('print')` か `page.pdf`）で、紙だけが A4 1枚に出て足した文が出ないこと、スマホ 390×660 の1画面めが今と同じ（main のビルドと画素までくらべる）ことを確かめる。足した所のスクショ（スマホとパソコン）を並べて1枚で PR に
- 決まったこと：連絡 C-026（11/6）の②「ページ・記事のボリューム（水増しはしない）」と③「自分で計算できる・自分の数字が残る」。search-data-machi.md の 11/11 の回で「我が家の防災カルテ」が7位（1表示）。カルテは AdSense なし・入れたものは URL の ? とこの端末におぼえるだけで送らない・量は items.yml の per_day・yohairyo_days だけで計算（karte.mjs の頭のコメント）。備えの数字は data/items.yml の1か所だけで、本文に直接書かない（CLAUDE.md「データの決まり」）。印刷は `main>:not(.sheetwrap)` を出さない（karte.mjs の PRINT_CSS）。12/1 までは1回1つの小さな足しはしてよい・字数を満たすための書き足しはしない（連絡 C-028）。machi はくらべ役で作りを大きく変えない（C-028）
- 迷ったら：カルテは地の文のめやすのないページ（`scripts/honbun.mjs` の `jinobunMeyasu` が null）なので、めやすの一覧（`MEYASU_600`）には入れない。必要なことを書いたら終わり。字数は目標にしない（C-028）。/dougu/keisan/ の文を写さず、カルテにしかないこと（2週間分の人・住まい・家にある数・街の数字・A4 の紙）を書く。URL の ? で開いたときの動きと「URLを送る」は、よくある問いに書かない（前の項目で動きが変わるため）。使わない言葉（CLAUDE.md・site-principles の「文章」）と、あおる言い方（「今すぐ」「手遅れ」）は使わない。出典の about にない事実は書かない
- 読むファイル：CLAUDE.md・src/pages/karte.mjs（karteConf と body と PRINT_CSS）・src/karte-core.mjs（kaState・kaAmounts・kaLack・kaLines）・src/pages/sonae.mjs の /dougu/keisan/ の「しくみ」「使う場面の例」「よくある問い」・tests/karte.test.mjs・scripts/honbun.mjs の jinobunMeyasu
- マージ：する
- 足した：育てる山の補充（自動・2026-11-16）

### [x] 冷蔵庫に貼る紙（/dougu/print/）の下に「しくみ」「よくある問い」（#130）
- やること
  - 冷蔵庫に貼る紙（`src/pages/print.mjs` の body）も、紙と3つのリンク（画面でチェックする・わが家の防災カルテ・賞味期限をメモする）のあと、すぐ `h2('出典')` になっていて、紙の見方や使いどころの説明がページのどこにもない。リンクの行と `h2('出典')` のあいだに、`<div class="prose">` で `h2('しくみ')` と `h2('よくある問い')` の2つを足す（前の項目のカルテと同じ形）
  - しくみ：紙は A4 縦1枚で、家に置く備え（`b.entries.length` 品目に丸の欄、そのうち `kigenN` 品目に期限を書く欄）と持ち出す袋（`m.entries.length` 品目に丸の欄）の2つの表であること（表の並び方は今の紙を見て、そのとおりに書く）、品目と数字は items.yml の checklists から作ること、期限の欄は items.yml で kigen のある品目だけであること、を地の文で書く。数は今の説明文（description）と同じ変数から入れる（手で書かない）
  - よくある問い（h3 と答え1〜2文）：画面の上でチェックしたいときは（/dougu/check/ へ）／期限を画面に残したいときは（/dougu/kigen/ へ）／印刷するとこの説明も出るか（出ない。紙だけが A4 1枚）
  - 1画面め（印刷のボタンと紙）・紙の中身・スクリプトは変えない
- 順番：前の項目（防災カルテの「しくみ」「使う場面の例」「よくある問い」）のあと（同じ形をまねるため。そのブランチがマージ待ちなら、その上に作る）
- できあがりの条件：`npm run check` が緑（`ALLOW_MISSING_HINAN_LIST=1 npm run check`）。`tests/print.test.mjs` に1つ足す：/dougu/print/ に「しくみ」「よくある問い」の h2 が出典の前にある・しくみの品目の数が items.yml の checklists と合う（今のテストの形をまねる）。`node scripts/honbun.mjs dist --pages` の /dougu/print/ の地の文を、足す前と足したあとで PR に書く。印刷（`page.pdf` を pdftoppm で画像に）で、紙が今と同じ A4 1枚で足した文が出ないこと（main のビルドと画素までくらべる）、スマホ 390×660 の1画面めが今と同じことを確かめる。足した所のスクショ（スマホとパソコン）を並べて1枚で PR に
- 決まったこと：連絡 C-026（11/6）の②「ボリューム（水増しはしない）」。冷蔵庫に貼る紙は案1・挿絵なし・品目と数字と出典は items.yml・sources.yml から（手で打たない）・AdSense なし（print.mjs の頭のコメント・引き継ぎ「冷蔵庫に貼る紙」）。印刷は `main>:not(.sheetwrap)` を出さない（print.mjs の @media print）。12/1 までは1回1つの小さな足しはしてよい・字数を満たすための書き足しはしない（連絡 C-028）
- 迷ったら：めやすの一覧（`MEYASU_600`）には入れない（めやすのないページのまま）。必要なことを書いたら終わり。字数は目標にしない（C-028）。「使う場面の例」の節は作らない（紙の使い方を出典なしで書くことになるため）。年に2回の見直しや入れかえの時期の数字は書かない（kigen.mjs の「公的な目安が見つからない」と同じ）。リンクは今ある /dougu/check/・/dougu/kigen/ だけで、品目ページや楽天へのリンクは足さない
- 読むファイル：CLAUDE.md・src/pages/print.mjs（body・description の変数・@media print）・前の項目で足したカルテの節・tests/print.test.mjs
- マージ：する
- 足した：育てる山の補充（自動・2026-11-16）

### [x] クイズ5つ（どっちが多い？・ドボン・この街はどこ？・ならべる・ヒントで街あて）のいちばん下に「ほかのクイズ」（#132）
- やること
  - `src/pages/quiz.mjs` の `quizPages` で、/quiz/docchi/・/quiz/dobon/・/quiz/doko/・/quiz/narabe/・/quiz/hint/ の body のいちばん最後（`docchiMore`・`dobonMore`・`dokoMore`・`narabeMore`・`hintMore` の「よくある問い」の後ろ）に `${h2('ほかのクイズ')}<ul class="list">…</ul>` を足す。1行は /quiz/ の一覧の行と同じ形（`<li><a href="/quiz/…/">名前</a><small class="sub">説明</small></li>`）で、説明の文は /quiz/ の一覧の `small.sub` と同じ文を1か所から使う（直書きを2か所にしない）
  - 並べるのは2つ：docchi はドボンクイズ・ならべる／dobon はどっちが多い？・この街はどこ？／doko はヒントで街あて・ドボンクイズ／narabe はどっちが多い？・ドボンクイズ／hint はこの街はどこ？・ならべる（doko・narabe・hint は今の結果の箱の2つと同じ。docchi の結果の箱の「人口が増えた市区町村」はクイズでないので入れない。dobon の結果の箱にはほかのクイズのリンクがない）
  - 1画面め・クイズの問題と結果の箱・スクリプト・/quiz/kyou/ と /quiz/sonae/ と /atsume/ は変えない
- できあがりの条件：`npm run check` が緑（`ALLOW_MISSING_HINAN_LIST=1 npm run check`）。`tests/quiz.test.mjs` に1つ足す：5ページとも最後の h2 が「ほかのクイズ」で、クイズへのリンクが2つ・自分へのリンクがない・説明の文が /quiz/ の一覧と同じ。スマホ 390×660 の1画面めは5ページとも今と同じ（main のビルドと画素までくらべる。`context.add_init_script` で Math.random を固定してから）。いちばん下のスクショ（/quiz/dobon/ のスマホとパソコン）を並べて1枚で PR に
- 決まったこと：連絡 C-027（11/12）「自分のサイトの中だけで渡り歩ける道を、理由の分かる形で、数をしぼって・今ある部品だけ・表示の速さを落とさない」（連絡板では machi は済で「決まりは続く」）。11/16 の補充で main（0f52289）を数えたら、5ページとも最後の見出しは「よくある問い」でそのあとにリンクがなく、/quiz/dobon/ のページの中のリンクはトップとクイズの一覧の2つだけだった。クイズは AdSense なし・回答は送らない・ページの文は小学生にも読める言葉（引き継ぎ「大事な決めごと」のクイズ）。楽天の品目ページへのリンクはクイズに出さない（子どもも使う・C-025 の決めごと）。「同じ四角いボタンを並べた切りかえ」「右はしの小さな見る」は使わない（`ul.list` の文字のリンク・C-001）。/ranking/jinko/ の「ほかの道具」（育てる山の前の項目）と同じ形
- 迷ったら：リンクは2つのまま（3つ以上にしない）。今日の1問・備えの数字クイズ・街あつめ帳へのリンクは足さない。/quiz/ の一覧の説明の文を1か所にするとき、/quiz/ のページの HTML は1文字も変えない（ビルドの結果をくらべて同じ）。「ほかのクイズ」が出典の行より後ろになる所があっても、/kurabe/・/niteru/ の「ほかの道具」と同じなのでそのままでよい
- 読むファイル：CLAUDE.md・src/pages/quiz.mjs の quizPages（/quiz/ の一覧と5ページの body）と resBox・tests/quiz.test.mjs
- マージ：する
- 足した：育てる山の補充（自動・2026-11-16）

### [x] チェックリスト（/dougu/check/）のはじめの人数（4人）も CALC_N に（#135）
- やること：`src/pages/dougu.mjs` の `douguPages()` の `const n = 4;` は、/dougu/check/ の計算カード（`calcHtml(cc, { n, d, … })`）と品目の量の行（`need(per, n, d)`）と地の文（「はじめは${n}人の${d}日分です」）のはじめの人数で、計算カードのはじめの人数と同じ数の直書き。前の項目で `src/calc.mjs` に置く `CALC_N` を import して `const n = CALC_N;` にする（import は今の `import { calcHtml, CALC_JS, need } from '../calc.mjs';` の行に足す）。ページの見た目・HTML の出力は1文字も変えない
- 順番：「計算カードのはじめの人数（4人）を1か所に（品目ページの直書きをなくす）」（PR #123）のあと（`CALC_N` はその PR で入る。マージ待ちならその枝の上に作る）
- できあがりの条件：`npm run check` が緑（作業場から e-Stat・国土地理院にはつながらないので `ALLOW_MISSING_HINAN_LIST=1 npm run check`）。直す前と直したあとで dist を作り、全ページの HTML が同じ（`diff -r` で差がない。fingerprint.json もふくめて同じ）ことを PR に書く。`grep -n "const n = 4" src/pages/dougu.mjs` が0件
- 決まったこと：報告ファイル claude/reports/machi.md の「2026-11-17 夜の作業」（夜 #122 の気づき「dougu.mjs・quiz.mjs・karte.mjs にも同じ4人の直書きが残る（受けもちの外。次の山の候補）」）。前の項目の決めごと（はじめの人数は data/items.yml に移さない・出典のある数字ではない）。machi は連絡 C-028 の「くらべ役」で、作りを大きく変えない小さな直し・足しはしてよい（連絡板 C-028・sodatsu-spec「検索が落ちたあいだの決まり」）
- 迷ったら：`src/pages/quiz.mjs` の `sonaeMore` の `const n = 4;`（「たとえば「4人家族の…」という問題なら」の例）と `src/pages/karte.mjs` の `a4`（`{ n: 4, … }`。カルテの説明文の例）と `src/pages/hinmoku.mjs` の「4人家族」の文は、計算カードのはじめの人数ではなく文の中の例なので変えない（カルテのはじめの人数は kaState の 3 で別の決め）。dougu.mjs のほかの行はさわらない
- 読むファイル：CLAUDE.md・src/calc.mjs（CALC_N）・src/pages/dougu.mjs の douguPages の頭と n を使う所
- マージ：する
- 足した：育てる山の補充（自動・2026-11-18）

### [x] まなびプリント（/dougu/manabi/）の下に「しくみ」「よくある問い」（#137）
- やること
  - まなびプリント（`src/pages/manabi.mjs` の `manabiPages` の body）も、紙と「わが家の防災カルテ（A4）」のリンクのあと、すぐ `h2('出典')` になっていて、紙の中身やえらび方の説明がページのどこにもない（11/18 の補充で main 79cab7b を数えたら、地の文は /dougu/manabi/ 179字・/dougu/karte/ 85字・/dougu/print/ 44字。/dougu/keisan/ は621字）。`<p><a class="go" href="/dougu/karte/">…` の行と `h2('出典')` のあいだに、`<div class="prose">` で `h2('しくみ')` と `h2('よくある問い')` の2つを足す（前の項目のカルテ・冷蔵庫に貼る紙と同じ形）
  - しくみ：種類は「1つの街」（A）と「2つの街」（B）の2つ（`KINDS`）、段階は小学生・中学生・高校生以上の3つ（`GRADES`）で、段階で問題の出し方が変わること（今の紙を3段階とも見て、そのとおりに書く）、「答えもつける」で2枚目に答えと考え方が出ること、数字は国勢調査（`srcKokusei` と同じ調査の名前と時点）で、街をえらんだときだけ街の数字を読むこと（頭のコメントの /kurabe/kazu.json・b.json）、はじめに見える紙は見本の街（`DEF` の街。名前はデータから入れる）であることを、地の文で書く。名前・段階の名・調査の名前と時点は変数から入れる（手で書かない）
  - よくある問い（h3 と答え1〜2文）：入れたものは送られるか（送らない・この端末のブラウザにだけおぼえる。今の `.note` の文と同じ中身）／印刷するとこの説明も出るか（出ない。紙だけ。答えをつけたときは2枚）／どの街をえらべるか（全国の市区町村。えらべる数と見本の街は conf・kazu から入れる）
  - 1画面め（街・種類・段階・答えもつける・印刷のボタン・紙）と `MANABI_JS`・`src/manabi-core.mjs`・紙の中身・説明文（description）は変えない
- 順番：「冷蔵庫に貼る紙（/dougu/print/）の下に「しくみ」「よくある問い」」のあと（同じ形をまねるため。そのブランチがマージ待ちなら、その上に作る）
- できあがりの条件：`npm run check` が緑（`ALLOW_MISSING_HINAN_LIST=1 npm run check`）。`tests/manabi.test.mjs` に1つ足す：/dougu/manabi/ に「しくみ」「よくある問い」の h2 が出典の前にある・`NaN`・`undefined` がない・段階の名前が `GRADES` と合う（今のテストの形をまねる）。`node scripts/honbun.mjs dist --pages` の /dougu/manabi/ の地の文を、足す前と足したあとで PR に書く（やることの 179字などの数字は 11/18 の補充で測ったものなので、作業のときに main で測り直す）。印刷（`page.pdf` を pdftoppm で画像に）で、紙が今と同じ枚数で足した文が出ないこと（main のビルドと画素までくらべる）、スマホ 390×660 の1画面めが今と同じことを確かめる。足した所のスクショ（スマホとパソコン）を並べて1枚で PR に
- 決まったこと：連絡 C-026（11/6）の②「ページ・記事のボリューム（水増しはしない）」。まなびプリントは A「1つの街を読む」と B「2つの街をくらべる」・小中高の段階・答えは2枚目（えらべる）・小学生の紙のカードに「65歳以上」「5年の増減」は出さない（引き継ぎ claude/machi-handoff.md「大事な決めごと」のまなびプリント 10/29）。AdSense なし・入れたものは URL の ? とこの端末におぼえるだけ（manabi.mjs の頭のコメント・引き継ぎの「返事待ち」の AdSense なしの一覧）。印刷は `main>:not(.sheetwrap)` を出さない（manabi.mjs の PRINT_CSS）。machi は連絡 C-028 の「くらべ役」で、作りを大きく変えないふだんの足しはしてよい（連絡板 C-028）。水増しはしない（C-026 ②・CLAUDE.md「めやすを下げない・水増ししない」）
- 迷ったら：めやすの一覧（`MEYASU_600`）には入れない（めやすのないページのまま）。必要なことを書いたら終わり。字数は目標にしない（水増ししない・CLAUDE.md）。A の小学生の紙のヒントの文（「マンションは停電でポンプの給水が…」）とその出典は、引き継ぎの「気になる点」でしょーくんに聞いてからの話なので、この項目ではさわらず、しくみにも書かない。「使う場面の例」の節は作らない（授業や家での使い方を出典なしで書くことになるため）。/kurabe/ の「しくみ」の文を写さず、プリントにしかないこと（段階・答えの2枚目・A4 の紙）を書く。ページの文は小学生の保護者や先生が読む前提で、使わない言葉（CLAUDE.md・site-principles の「文章」）は使わない。出典の about にない事実は書かない
- 読むファイル：CLAUDE.md・src/pages/manabi.mjs（頭のコメント・KINDS・GRADES・DEF・manabiConf・manabiPages の body・PRINT_CSS）・src/manabi-core.mjs の mbQuizA と mbSheetA の頭（段階ごとのちがいを見る所だけ）・前の項目で足したカルテと冷蔵庫に貼る紙の節・tests/manabi.test.mjs
- マージ：する
- 足した：育てる山の補充（自動・2026-11-18）

### [x] 備えの数字クイズ（/quiz/sonae/）のいちばん下に「ほかのクイズ」（#140）
- やること
  - `src/pages/quiz.mjs` の `quizPages` の /quiz/sonae/ の body のいちばん最後（`sonaeMore` の「出典」の後ろ）に、前の項目（クイズ5つの「ほかのクイズ」）と同じ形で `${h2('ほかのクイズ')}<ul class="list">…</ul>` を足す。並べるのは2つ：今日の1問（/quiz/kyou/）・どっちが多い？（/quiz/docchi/）。1行は /quiz/ の一覧の行と同じ形（`<li><a href="/quiz/…/">名前</a><small class="sub">説明</small></li>`）で、名前と説明の文は前の項目で1か所にした /quiz/ の一覧の文から使う（直書きを増やさない）
  - 1画面め・問題と結果の箱（「わが家の人数で計算する」のリンクをふくむ）・スクリプト・「数字のもと」「1問の例」「よくある問い」「出典」の中身は変えない
- 順番：「クイズ5つ（どっちが多い？・ドボン・この街はどこ？・ならべる・ヒントで街あて）のいちばん下に「ほかのクイズ」」のあと（その項目で /quiz/ の一覧の文を1か所にするので、その上に作る。そのブランチがマージ待ちなら、その上に作る）
- できあがりの条件：`npm run check` が緑（`ALLOW_MISSING_HINAN_LIST=1 npm run check`）。`tests/quiz.test.mjs` に1つ足す（前の項目のテストに /quiz/sonae/ を足す形でもよい）：/quiz/sonae/ の最後の h2 が「ほかのクイズ」で、/quiz/kyou/ と /quiz/docchi/ へのリンクの2つ・自分へのリンクがない・説明の文が /quiz/ の一覧と同じ・品目ページ（/hinmoku/）へのリンクがない。スマホ 390×660 の1画面めは今と同じ（main のビルドと画素までくらべる。`context.add_init_script` で Math.random を固定してから）。/quiz/ のページの HTML は1文字も変わらない（ビルドの結果をくらべる）。いちばん下のスクショ（スマホとパソコン）を並べて1枚で PR に
- 決まったこと：連絡 C-027（11/12）「自分のサイトの中だけで渡り歩ける道を、理由の分かる形で、数をしぼって・今ある部品だけ・表示の速さを落とさない」（連絡板では「決まりは続く」）。11/18 の補充で main（79cab7b）のビルドを数えたら、/quiz/sonae/ の main の中のリンクはトップ・クイズの一覧と、計算（/dougu/keisan/）への2つ（結果の箱と「よくある問い」の所）だけで、いちばん下は「出典」で終わり、ほかのクイズへの道がなかった。クイズは AdSense なし・回答は送らない・ページの文は小学生にも読める言葉（引き継ぎ claude/machi-handoff.md「大事な決めごと」のクイズ）。楽天の品目ページへのリンクはクイズに出さない（子どもも使う・連絡 C-025 の決めごと・引き継ぎ「買いに来る理由」）。「同じ四角いボタンを並べた切りかえ」「右はしの小さな見る」は使わない（`ul.list` の文字のリンク・C-001）
- 迷ったら：リンクは2つのまま（3つ以上にしない）。2つは今日の1問（毎日入れかわる・呼び戻せる入口）と、/quiz/ の一覧で今日の1問の次に並ぶどっちが多い？にする。備えの読みもの・チェックリスト・品目ページへのリンクは足さない（備えの量へは結果の箱の「わが家の人数で計算する」がある）。「ほかのクイズ」が出典の行より後ろになるのは /kurabe/・/niteru/ の「ほかの道具」と同じなので、そのままでよい。前の項目がまだマージされず /quiz/ の一覧の文が1か所になっていないときは、その枝の上に作る（文を新しく直書きしない）
- 読むファイル：CLAUDE.md・src/pages/quiz.mjs の /quiz/ の一覧と /quiz/sonae/ の body と sonaeMore の最後・前の項目で足した「ほかのクイズ」の所・tests/quiz.test.mjs
- マージ：する
- 足した：育てる山の補充（自動・2026-11-18）

### [x] ローリングストック（/sonae/rolling-stock/）の「この人数でチェックリストを見る」の行に、同じ人数で品目ページ（水・主食）へ（#142）
- やること：/sonae/rolling-stock/（`src/pages/sonae.mjs` の rolling-stock の body）のいちばん下の `<p><a class="go" data-keep href="/dougu/check/">この人数でチェックリストを見る</a></p>`（「配慮のいる家族の食品」の後ろ・`h2('出典')` の前）に、`<br><a data-keep href="/hinmoku/mizu/">備蓄の水</a>・<a data-keep href="/hinmoku/shushoku/">備蓄の主食</a>` を足す（/dougu/keisan/ の同じ行の形をまねる。携帯トイレは入れない）。カードの人数と日数を変えると、`CALC_JS` が `data-keep` の URL を `?n=&d=` つきに書きかえ、品目ページの計算カードが同じ人数と日数で開く。計算カード・ほかの文・リンク・出典・説明文は変えない
- できあがりの条件：`npm run check` が緑（作業場から e-Stat・国土地理院にはつながらないので `ALLOW_MISSING_HINAN_LIST=1 npm run check`）。テストで、/sonae/rolling-stock/ に `data-keep` つきの /hinmoku/mizu/ と /hinmoku/shushoku/ へのリンクが1つずつあることを見張る（ページを作る関数の出力を見る tests/honbun-pages.test.mjs の形をまねる）。playwright で、カードを2人・7日にして「備蓄の水」を押すと、水の品目ページの計算カードが2人・7日になる。スマホ 390×660 の1画面めは今と同じ（main のビルドと画素までくらべる）。`node scripts/honbun.mjs dist --pages` の /sonae/rolling-stock/ の地の文が今より減らない。足した所のスクショ（スマホとパソコン）を並べて1枚で PR に
- 決まったこと：連絡 C-025（11/6）「買いに来る理由がある人を集める」（claude/common-tasks-done.md）。その machi の決めごとは、引き継ぎ claude/machi-handoff.md「大事な決めごと」の買いに来る理由に「新しい売り場のページは作らず、今の品目ページ6つ（楽天）へ内部リンク。楽天を呼ぶ回数・A8・AdSense の置き場所は今のまま。クイズ・今日の1問・まなびプリント・街あつめ帳には出さない（子どもも使う）」とあり、品目ページへの内部リンクを足すのはこの決めごとのとおり。連絡 C-026（11/6）③「自分で計算できる・自分の数字が残る（自分の条件で出す・残す・持ち帰る）」（claude/common-tasks.md）。11/22 の補充で main（4b960cf）を見たら、計算カードのあるページ（トップをのぞく）のうち /sonae/bichiku/・/sonae/keitai-toilet/・/dougu/keisan/ には `data-keep` つきの品目ページへのリンクがあり、/sonae/rolling-stock/ だけが品目ページへのリンクがカセットコンロ（/hinmoku/gas/・`data-keep` なし）だけだった。品目ページは `?n=&d=` を読む（`src/calc.mjs` の CALC_JS・夜 #93）。人数と日数は URL の ? だけ（CLAUDE.md「利用者のデータを集めない」）。12/1 までは1回1つの小さな足し・サイトの中のつなぎはしてよい・machi はくらべ役で作りを大きく変えない（連絡 C-028）
- 迷ったら：リンクは水と主食の2つだけ（ページの中身が食品と水のため。携帯トイレ・ガスは足さない）。リンクの文は品目の名前（「備蓄の水」「備蓄の主食」）にし、/dougu/keisan/ と同じにする。計算カードのすぐ下には置かない（1画面めを変えないため。今のチェックリストの行に足す）。「どれだけ置いておくか」の節の文にはリンクを足さない。A8 の文字の広告はこのページに足さない（A8 は今の3ページだけ・引き継ぎの「大事な決めごと」）
- 読むファイル：CLAUDE.md・src/pages/sonae.mjs の rolling-stock の body と /dougu/keisan/ の `data-keep` の行・src/calc.mjs の CALC_JS（data-keep）・tests/honbun-pages.test.mjs
- マージ：する
- 足した：育てる山の補充（自動・2026-11-22）

### [x] 今日の1問（/quiz/kyou/）のいちばん下に「ほかのクイズ」（#145）
- やること
  - `src/pages/kyou.mjs` の `kyouPage` の body のいちばん最後（`${more({ … })}` の「よくある問い」の後ろ）に、クイズ5つの「ほかのクイズ」（夜 #132・PR #133）と同じ形で `${h2('ほかのクイズ')}<ul class="list">…</ul>` を足す。並べるのは2つ：ドボンクイズ（/quiz/dobon/）・この街はどこ？（/quiz/doko/）
  - 1行は PR #133 で `src/pages/quiz.mjs` に置いた `QUIZ_LIST` の名前と説明の文から作る（直書きを増やさない）。今の行を作る `quizLi` は quiz.mjs の中だけの const なので、`export const quizLi` にして kyou.mjs で import する（kyou.mjs はもう `import { DOCCHI_N } from './quiz.mjs';` があるので、その行に足す）
  - 1画面め・問題と結果の箱（「どっちが多い？を10問」のリンクをふくむ）・わたしの地図・スクリプト・「数字のもと」「題の順番」「1問の読み方」「よくある問い」の中身・/quiz/ の一覧は変えない
- 順番：「クイズ5つ（どっちが多い？・ドボン・この街はどこ？・ならべる・ヒントで街あて）のいちばん下に「ほかのクイズ」」（PR #133）のあと（`QUIZ_LIST` はその PR で入る。マージ待ちならその枝の上に作る）
- できあがりの条件：`npm run check` が緑（`ALLOW_MISSING_HINAN_LIST=1 npm run check`）。`tests/quiz.test.mjs` に1つ足す（#132 のテストの形をまねる）：/quiz/kyou/ の最後の h2 が「ほかのクイズ」で、/quiz/dobon/ と /quiz/doko/ へのリンクの2つ・自分へのリンクがない・説明の文が /quiz/ の一覧と同じ・品目ページ（/hinmoku/）へのリンクがない。/quiz/ のページの HTML は1文字も変わらない（ビルドの結果をくらべる）。スマホ 390×660 の1画面めは今と同じ（main のビルドと画素までくらべる。今日の1問は日付で問題が決まるので、同じ日にビルドした2つをくらべる）。いちばん下のスクショ（スマホとパソコン）を並べて1枚で PR に
- 決まったこと：連絡 C-027（11/12）「決まりは続く：自分のサイトの中だけで渡り歩ける道を、理由の分かる形で、数をしぼって（ほかのサイトへのリンクは作らない）」（claude/common-tasks.md）。引き継ぎ claude/machi-handoff.md「大事な決めごと」のサイトの中の沼に「今ある部品だけ・表示の速さを落とさない」。11/22 の補充で main（4b960cf）のビルドを数えたら、/quiz/kyou/ の main の中のリンクはトップ・クイズの一覧・どっちが多い？（結果の箱とよくある問いの2か所）・街あつめ帳だけで、いちばん下は「よくある問い」で終わっていた。今日の1問は案C「地図で場所も」（引き継ぎ claude/machi-handoff.md「大事な決めごと」）。クイズは AdSense なし・回答は送らない・ページの文は小学生にも読める言葉（引き継ぎ「大事な決めごと」のクイズ）。楽天の品目ページへのリンクはクイズに出さない（子どもも使う・連絡 C-025 の決めごと）。「同じ四角いボタンを並べた切りかえ」「右はしの小さな見る」は使わない（`ul.list` の文字のリンク・C-001）。12/1 までは1回1つの小さな足し・サイトの中のつなぎはしてよい（連絡 C-028）
- 迷ったら：リンクは2つのまま（3つ以上にしない）。どっちが多い？はもう2か所でリンクしているので入れず、今日の1問と同じく地図で答えるドボンクイズとこの街はどこ？にする。街あつめ帳・備えの数字クイズ・ならべる・ヒントで街あてへのリンクは足さない。「ほかのクイズ」が出典の行より後ろになるのは /kurabe/・/niteru/ の「ほかの道具」と同じなので、そのままでよい。PR #133 がまだマージされず `QUIZ_LIST` が main にないときは、その枝の上に作る（文を新しく直書きしない）。import が輪になって動かないときだけ、`QUIZ_LIST` と `quizLi` を quiz.mjs のまま、kyou.mjs で名前と説明を `QUIZ_LIST` から読んで同じ形の行を作る
- 読むファイル：CLAUDE.md・src/pages/kyou.mjs の kyouPage と more・src/pages/quiz.mjs の QUIZ_LIST と quizLi（PR #133 のあと）・tests/quiz.test.mjs の #132 のテスト
- マージ：する
- 足した：育てる山の補充（自動・2026-11-22）

### [x] 備えの品目（/hinmoku/）の「チェックリスト」の行に、わが家の人数で計算する道（#147）
- やること：品目の一覧（`src/pages/hinmoku.mjs` の `hinmokuPages` の path '/hinmoku/' の body）の `<p><a class="go" href="/dougu/check/">チェックリスト</a></p>` を、`<p><a class="go" href="/dougu/check/">チェックリスト</a><br><a class="go" href="/dougu/keisan/">わが家の人数で計算する</a></p>` にする（`<br>` でつなぐ・/dougu/keisan/ の `a.go` の行の形）。一覧の行の量は「4人家族の◯日分」（`amount()`）なので、ほかの人数の量はこのリンクの先で出せる。一覧・`shelfText`・出典・説明文（description）・品目ページ6つは変えない
- できあがりの条件：`npm run check` が緑（`ALLOW_MISSING_HINAN_LIST=1 npm run check`）。tests/honbun-pages.test.mjs に1つ足す（`hinmokuPages(...).find((x) => x.path === '/hinmoku/')` の今の形をまねる）：/hinmoku/ に /dougu/keisan/ へのリンクが1つある・災害時モード（`saigai: true`）でも同じ。/hinmoku/<id>/ の6ページの HTML は1文字も変わらない（ビルドの結果をくらべる）。スマホ 390×660 で品目の一覧の6行が今と同じく1画面めに入る（足した行で押し出さない）。`node scripts/honbun.mjs dist --pages` の /hinmoku/ の地の文が今より減らない。足した所のスクショ（スマホとパソコン）を並べて1枚で PR に
- 決まったこと：連絡 C-026（11/6）③「自分で計算できる・自分の数字が残る（自分の条件で出す・残す・持ち帰る）」と連絡 C-027（11/12）「決まりは続く：自分のサイトの中だけで渡り歩ける道を、理由の分かる形で、数をしぼって（ほかのサイトへのリンクは作らない）」（どちらも claude/common-tasks.md）。引き継ぎ claude/machi-handoff.md「大事な決めごと」のサイトの中の沼に「今ある部品だけ・表示の速さを落とさない」。11/22 の補充で main（4b960cf）のビルドを数えたら、/hinmoku/ の main の中のリンクはトップ・備えの知識・品目6つ・チェックリストだけで、量の計算（/dougu/keisan/）への道がなかった。リンクの文「わが家の人数で計算する」は /quiz/sonae/ の結果の箱と同じ言葉。12/1 までは1回1つの小さな足し・サイトの中のつなぎはしてよい・machi はくらべ役で作りを大きく変えない（連絡 C-028）
- 迷ったら：/hinmoku/ には計算カードを置かない（ページの作りを変えるため。リンクの1行だけ）。一覧の「4人家族の◯日分」の文（`amount()` の `4`）は計算カードのはじめの人数ではなく文の中の例なので変えない（`CALC_N` にしない・人数のはじめの値は data/items.yml にも移さない）。リンクに `data-keep` は付けない（/hinmoku/ には CALC_JS も人数の欄もないため）。/koyomi/ など、ほかのリンクは足さない（1つだけ）。品目ページ（/hinmoku/<id>/）には足さない（もう計算カードがある）
- 読むファイル：CLAUDE.md・src/pages/hinmoku.mjs の amount と hinmokuPages の '/hinmoku/' の body・src/pages/sonae.mjs の /dougu/keisan/ の `a.go` の行・tests/honbun-pages.test.mjs の '/hinmoku/' の所
- マージ：する
- 足した：育てる山の補充（自動・2026-11-22）

### [x] 備蓄の量のめやす（/sonae/bichiku/）の「この人数でチェックリストを見る」の行に、同じ人数と日数で防災カルテへ（#149）
- やること：/sonae/bichiku/（`src/pages/sonae.mjs` の path '/sonae/bichiku/' の body）の早見表の下の `<p><a class="go" data-keep href="/dougu/check/">この人数でチェックリストを見る</a></p>`（`hayami(cc, 'keitai-toilet', '回分')` の次・`h2('高齢の家族や小さな子どもがいる家', 'yohairyo')` の前）に、`<br><a class="go" data-keep href="/dougu/karte/">この人数で防災カルテを作る</a>` を足す（/dougu/keisan/ の同じ行の形・夜 #119）。カードの人数と日数を変えると、`CALC_JS` が `data-keep` の URL を `?n=&d=` つきに書きかえ、カルテが同じ人数と日数で開く。計算カード・早見表・ほかの文とリンク・出典・説明文（description）は変えない
- できあがりの条件：`npm run check` が緑（作業場から e-Stat・国土地理院にはつながらないので `ALLOW_MISSING_HINAN_LIST=1 npm run check`）。tests/honbun-pages.test.mjs の夜 #119 のテスト（「/dougu/keisan/ に data-keep つきの /dougu/karte/ へのリンクが1つ」）を直す：今は /dougu/keisan/ のほかのページに `data-keep href="/dougu/karte/"` がないことを見張っているので、/sonae/bichiku/ もリンクがあってよい側に入れ、/sonae/bichiku/ に同じリンクが1つ・「この人数でチェックリストを見る</a><br>」のすぐ後ろ・`runCalc(本文, '?n=2&d=7').keeps` に '/dougu/karte/?n=2&d=7' が入ることを足す（ほかのページにはないことは残す）。playwright で、カードを2人・7日にしてリンクを押すと、カルテの人数が2・日数が7日になる。スマホ 390×660 の1画面めは今と同じ（main のビルドと画素までくらべる）。`node scripts/honbun.mjs dist --pages` の /sonae/bichiku/ の地の文が今より減らない。足した所のスクショ（スマホとパソコン）を並べて1枚で PR に
- 決まったこと：連絡 C-026（11/6）③「自分で計算できる・自分の数字が残る（自分の条件で出す・残す・持ち帰る）」（claude/common-tasks.md）と、連絡 C-027（11/12）の「決まりは続く：自分のサイトの中だけで渡り歩ける道を、理由の分かる形で、数をしぼって」（claude/common-tasks-done.md）。/sonae/bichiku/ は search-data（claude/search-data-machi.md の 2026-11-11 の回）で備えのページのうちいちばん表示が多い（7表示・17.9位）。11/26 の補充で main（88368d6）のビルドを数えたら、/sonae/bichiku/ の main の中に /dougu/karte/ へのリンクがなかった（/dougu/keisan/ は夜 #119 でカルテへ進める）。夜 #119 の項目の「迷ったら」に「/sonae/bichiku/ など、ほかの計算カードのページには足さない（この項目は /dougu/keisan/ だけ。1回1つの小さな足し・連絡 C-028）」とあり、1ページずつ足す。カルテは `?n=&d=` を読める（karte.mjs の `KS`）・? つきで開いても家にある数を消さない（夜 #117）。人数と日数は URL の ? だけ（CLAUDE.md「利用者のデータを集めない」）。カルテは AdSense なし（karte.mjs の頭のコメント）で、AdSense と A8 の置き場所は今のまま（引き継ぎ claude/machi-handoff.md「大事な決めごと」）。12/1 までは1回1つの小さな足し・サイトの中のつなぎはしてよい・machi はくらべ役で作りを大きく変えない（連絡 C-028）
- 迷ったら：`src/pages/sonae.mjs` には「この人数でチェックリストを見る」の行がほかにもある（/sonae/rolling-stock/ の「配慮のいる家族の食品」の下と、/sonae/keitai-toilet/ のいちばん下）が、どちらもほかのページの body なので変えない。/sonae/bichiku/ の body の中の行は早見表の下の1つだけ（11/26 の補充で dist/sonae/bichiku/ を数えて1つ）なので、そこに足す。テストの「リンクが1つ」は、ページごとの body（/sonae/bichiku/ と /dougu/keisan/ それぞれ）で `data-keep href="/dougu/karte/"` を数えて1つ、という意味にする。リンクの文は「この人数で防災カルテを作る」（/dougu/keisan/ と同じ）。計算カードのすぐ下には置かない（1画面めを変えないため。今のチェックリストの行に足す）。/sonae/keitai-toilet/・/sonae/rolling-stock/ には足さない（この項目は /sonae/bichiku/ だけ）。いちばん下の品目ページ3つの行（「住まいでちがうこと」の後ろ）はさわらない。カルテのはじめの人数（kaState の 3）は変えない
- 読むファイル：CLAUDE.md・src/pages/sonae.mjs の /sonae/bichiku/ の body と /dougu/keisan/ の `data-keep` の行・src/calc.mjs の CALC_JS（data-keep）・src/pages/karte.mjs の KARTE_JS の KS・tests/honbun-pages.test.mjs の夜 #119 のテストと runCalc
- マージ：する
- 足した：育てる山の補充（自動・2026-11-26）

### [x] 携帯トイレの備え（/sonae/keitai-toilet/）の「この人数でチェックリストを見る」の行に、同じ人数と日数で防災カルテへ（#153）
- やること：/sonae/keitai-toilet/（`src/pages/sonae.mjs` の path '/sonae/keitai-toilet/' の body）のいちばん下の `<p><a class="go" data-keep href="/dougu/check/">この人数でチェックリストを見る</a></p>`（「携帯トイレの品目と商品」の行の次・`a8Ad('stoole')` の前）に、`<br><a class="go" data-keep href="/dougu/karte/">この人数で防災カルテを作る</a>` を足す（前の項目と同じ形）。計算カード・ほかの文とリンク・A8 の文字の広告・出典・説明文は変えない
- 順番：前の項目（備蓄の量のめやすから防災カルテへ）のあと（同じテストを直すので、そのブランチがマージ待ちなら、その上に作る）
- できあがりの条件：`npm run check` が緑（`ALLOW_MISSING_HINAN_LIST=1 npm run check`）。tests/honbun-pages.test.mjs の夜 #119 のテスト（前の項目で直したもの）に /sonae/keitai-toilet/ を足す：リンクが1つ・「この人数でチェックリストを見る</a><br>」のすぐ後ろ・`runCalc(本文, '?n=2&d=7').keeps` に '/dougu/karte/?n=2&d=7'・リンクが A8 の広告（`a8Ad('stoole')` の出力）より前。ほかのページにないことは残す。playwright で、カードを2人・7日にしてリンクを押すと、カルテの人数が2・日数が7日になる。スマホ 390×660 の1画面めは今と同じ（main のビルドと画素までくらべる。a8.net は route で止める）。`node scripts/honbun.mjs dist --pages` の /sonae/keitai-toilet/ の地の文が今より減らない。足した所のスクショ（スマホとパソコン）を並べて1枚で PR に
- 決まったこと：連絡 C-026（11/6）③「自分で計算できる・自分の数字が残る」（claude/common-tasks.md）と連絡 C-027 の「決まりは続く」（claude/common-tasks-done.md）。11/26 の補充で main（88368d6）のビルドを数えたら、/sonae/keitai-toilet/ は計算カードがある（夜 #104）のに /dougu/karte/ へのリンクがなかった。カルテは携帯トイレの家にある数も数える（karte.mjs の `HK` の t:'toilet'）。A8 の文字の広告は「1ページ1つ・答えのあと」（引き継ぎ claude/machi-handoff.md「大事な決めごと」の A8）で、今の位置のまま。人数と日数は URL の ? だけ（CLAUDE.md「利用者のデータを集めない」）。12/1 までは1回1つの小さな足し・サイトの中のつなぎはしてよい（連絡 C-028）
- 迷ったら：リンクの文は「この人数で防災カルテを作る」のまま。A8 の広告の前後や中身は変えない（足したリンクを広告のそばにくっつけない。今の `</div>` の中の行に足すだけ）。/sonae/rolling-stock/ には足さない（育てる山の別の項目が同じ行に品目ページを足すため）。「携帯トイレの品目と商品」の行はさわらない
- 読むファイル：CLAUDE.md・src/pages/sonae.mjs の /sonae/keitai-toilet/ の body・前の項目で直した tests/honbun-pages.test.mjs の夜 #119 のテスト・src/pages/karte.mjs の KS と HK
- マージ：する
- 足した：育てる山の補充（自動・2026-11-26）

### [x] 品目ページ（水・ライト・モバイルバッテリー）の「あわせて」に、その品目を書いた読みもの（#155）
- やること
  - 品目ページ（`src/pages/hinmoku.mjs` の `hinmokuPages` の各品目の body）の `${h2('あわせて')}` の `<ul class="list">` は今、チェックリスト・`SONAE[it.id]` の1つ・ほかの品目の3行。ここに、その品目を書いた新しい読みものを1行だけ足す：水（/hinmoku/mizu/）→ 断水の備え（/sonae/dansui/）、ライト（/hinmoku/light/）とモバイルバッテリー（/hinmoku/battery/）→ 非常用持ち出し袋と家の備蓄のちがい（/sonae/mochidashi/）。足す行は `SONAE` の行のすぐ後ろ・「ほかの品目」の前
  - 読みものの名前は `src/pages/sonae-yomimono.mjs` の `YOMIMONO`（key 'dansui'・'mochidashi' の name と path）から入れる（直書きしない）。品目と読みものの組み合わせは hinmoku.mjs に `{ mizu: 'dansui', light: 'mochidashi', battery: 'mochidashi' }` のような小さな表で置く
  - 主食・携帯トイレ・カセットコンロの3ページ・一覧（/hinmoku/）・商品の並び・計算カード・ほかの文・出典・説明文（description）は変えない
- できあがりの条件：`npm run check` が緑（`ALLOW_MISSING_HINAN_LIST=1 npm run check`）。tests/honbun-pages.test.mjs に1つ足す（`hinmokuPages({ items, sources, products: null, saigai: false })` の今の形をまねる）：/hinmoku/mizu/ の「あわせて」に /sonae/dansui/、/hinmoku/light/ と /hinmoku/battery/ に /sonae/mochidashi/ が1つずつあり、名前が `YOMIMONO` と同じ・「ほかの品目」より前。主食・携帯トイレ・カセットコンロの body には /sonae/dansui/ も /sonae/mochidashi/ もない。災害時モード（`saigai: true`）でも同じ。/hinmoku/ のページの HTML は1文字も変わらない（ビルドの結果をくらべる）。`node scripts/honbun.mjs dist --pages` の3ページの地の文が今より減らない。足した所のスクショ（/hinmoku/mizu/ のスマホとパソコン）を並べて1枚で PR に
- 決まったこと：連絡 C-026（11/6）のやること2「答えのページと読みものを相互にリンクする」（claude/common-tasks.md）と、連絡 C-027 の「決まりは続く：自分のサイトの中だけで渡り歩ける道を、理由の分かる形で、数をしぼって」（claude/common-tasks-done.md）。11/26 の補充で main（88368d6）のビルドを数えたら、/sonae/dansui/ は「品目と道具」で水の品目ページへ進めるのに、/hinmoku/mizu/ から断水の備えへの道がなく、/sonae/mochidashi/ に入ってくるサイトの中のリンクは /sonae/ と /sonae/minaoshi/ の2つだけだった。断水の備えの本文は飲み水とくみ置きの水が中心、持ち出し袋の読みものは長崎市の例の懐中電灯・モバイルバッテリーと「家と袋で別々に数える」を書いていて、ライトの品目ページの「どの備えに入るか」（長崎市の例は袋・大阪府の例は家）と同じ話。品目ページは楽天以外へのリンクを置かない（CLAUDE.md の楽天）が、サイトの中のリンクは今も「あわせて」にある。machi の1訪問あたりのページ数は 1.00（11/5〜11/11・claude/common-tasks-done.md の C-027）。12/1 までは1回1つの小さな足し・サイトの中のつなぎはしてよい（連絡 C-028）
- 迷ったら：足すのは1ページに1行だけ（「あわせて」は4行まで）。今の `SONAE` の行（備蓄の量のめやす・冬の停電と寒さの備え）は変えない・入れかえない。ほかの読みもの（火事の備え・家族の連絡のしかた など）は足さない。品目ページの本文の中（「どの備えに入るか」など）にはリンクを足さない（「あわせて」だけ）。hinmoku.mjs から sonae-yomimono.mjs を import して輪になって動かないときだけ、`YOMIMONO` から読む所を build の側で渡す形にする（名前を直書きしない）
- 読むファイル：CLAUDE.md・src/pages/hinmoku.mjs の SONAE と hinmokuPages の「あわせて」の行・src/pages/sonae-yomimono.mjs の YOMIMONO と import の行・tests/honbun-pages.test.mjs の hinmokuPages の所
- マージ：する
- 足した：育てる山の補充（自動・2026-11-26）

### [x] チェックリスト（/dougu/check/）の「まちがえやすいところ」から、持ち出し袋と家の備蓄のちがいへ（#157）
- やること：/dougu/check/（`src/pages/dougu.mjs` の `douguPages` の `more`）の「まちがえやすいところ」の3つめの段落 `<p>${esc(bag.cl.name)}は、${esc(home.cl.name)}とは別にそろえます。携帯トイレが両方に出てくるのは、そのためです。</p>` の最後に、`2つのちがいは<a href="/sonae/mochidashi/">非常用持ち出し袋と家の備蓄のちがい</a>に。` を足す（「使う場面の例」の「見直しの流れは<a href="/sonae/minaoshi/">年に2回の備えの見直し</a>に。」と同じ言い方）。リンクの名前は `src/pages/sonae-yomimono.mjs` の `YOMIMONO` の key 'mochidashi' から入れる（直書きしない）。チェックリストの表・まだの品目・計算カード・ほかの段落・A8 の文字の広告・出典・説明文は変えない
- できあがりの条件：`npm run check` が緑（`ALLOW_MISSING_HINAN_LIST=1 npm run check`）。テストを1つ足す（ページを作る関数の出力を見る tests/honbun-pages.test.mjs の形をまねる）：/dougu/check/ に /sonae/mochidashi/ へのリンクが1つ・名前が `YOMIMONO` と同じ・「まちがえやすいところ」の h2 より後ろで「出典」の h2 より前。スマホ 390×660 の1画面めは今と同じ（main のビルドと画素までくらべる。a8.net は route で止める）。`node scripts/honbun.mjs dist --pages` の /dougu/check/ の地の文が今より減らない。足した所のスクショ（スマホとパソコン）を並べて1枚で PR に
- 決まったこと：連絡 C-027 の「決まりは続く：自分のサイトの中だけで渡り歩ける道を、理由の分かる形で、数をしぼって」（claude/common-tasks-done.md）。11/26 の補充で main（88368d6）のビルドを数えたら、/sonae/mochidashi/ に入ってくるサイトの中のリンクは /sonae/ と /sonae/minaoshi/ の2つだけで、読みものの中で /dougu/check/ の「家に置く備え」と「持ち出す袋」の分け方（水と携帯トイレはどちらにも入る）を説明しているのに、チェックリストからは道がなかった。読みもの『非常用持ち出し袋と家の備蓄のちがい』は 11/23 の週1の点検で ◎（プロジェクトの資料 claude/shireitou-handoff-old.md の「### 週1の整理の結果（2026-11-23 の回）」の「読みもの：8本」の下の「◎ oshi『モバイルバッテリーの選び方』（#113）・machi『非常用持ち出し袋と家の備蓄のちがい』（#121）…」の行）。12/1 までは1回1つの小さな足し・サイトの中のつなぎはしてよい・machi はくらべ役で作りを大きく変えない（連絡 C-028）
- 迷ったら：リンクは1つだけ（段落の文はそのままで、最後に1文足すだけ）。「しくみ」の節や表の見出しにはリンクを足さない。今の夜 #135（`const n = 4;` を `CALC_N` に）の PR がマージ待ちで dougu.mjs の頭が変わっていても、さわる行がちがうのでそのまま main の上に作る（ぶつかったときだけ、その枝の上に作り直す）。冷蔵庫に貼る紙（/dougu/print/）には足さない（紙に出ない所でも、この項目はチェックリストだけ）
- 読むファイル：CLAUDE.md・src/pages/dougu.mjs の douguPages の more・src/pages/sonae-yomimono.mjs の YOMIMONO と mochidashi の body の「両方に入るもの」・tests/honbun-pages.test.mjs
- マージ：する
- 足した：育てる山の補充（自動・2026-11-26）

### [x] 備蓄の量のめやす（/sonae/bichiku/）の「めやすが2つある理由」から、世帯の人数と備蓄の量へ（#159）
- やること：/sonae/bichiku/（`src/pages/sonae.mjs` の path '/sonae/bichiku/' の body）の「めやすが2つある理由」の2つめの段落（「いちばん少ない${days.min}日分でも、4人家族なら…足していく順番で考えられます。」）の最後に、`家族の人数で量がどう変わるかは<a href="/sonae/setai-ninzu/">世帯の人数と備蓄の量</a>に。` を足す（/dougu/check/ の「見直しの流れは<a href="/sonae/minaoshi/">年に2回の備えの見直し</a>に。」と同じ言い方）。リンクの名前と URL は、sonae.mjs がもう import している `allYomimono()` から key 'setaininzu' の name と path で入れる（直書きしない・import の行は増やさない）。計算カード・早見表・「この人数でチェックリストを見る」の行・ほかの段落とリンク・出典・説明文（description）は変えない
- できあがりの条件：`npm run check` が緑（作業場から e-Stat・国土地理院にはつながらないので `ALLOW_MISSING_HINAN_LIST=1 npm run check`）。tests/honbun-pages.test.mjs に1つ足す（`sonaePages({ cc, items, sources }).find((p) => p.path === '/sonae/bichiku/')` の今の形をまねる）：/sonae/bichiku/ に `href="/sonae/setai-ninzu/"` が1つ・名前が `allYomimono()` の 'setaininzu' と同じ・「めやすが2つある理由」の h2 より後ろで「まちがえやすいところ」の h2 より前。スマホ 390×660 の1画面めは今と同じ（main のビルドと画素までくらべる）。`node scripts/honbun.mjs dist --pages` の /sonae/bichiku/ の地の文が今より減らない。足した所のスクショ（スマホとパソコン）を並べて1枚で PR に
- 決まったこと：連絡 C-026（11/6）のやること2「答えのページと読みものを相互にリンクする」と、表示の多い答えのページから順に来る理由を足しつづける決まり（claude/common-tasks.md）。/sonae/bichiku/ は search-data（claude/search-data-machi.md の 2026-11-11 の回）で備えのページのうちいちばん表示が多い（7表示・17.9位）。連絡 C-027 の「決まりは続く：自分のサイトの中だけで渡り歩ける道を、理由の分かる形で、数をしぼって（ほかのサイトへのリンクは作らない）」（claude/common-tasks-done.md）。12/1 の補充で main（52f55db）のビルドを数えたら、読みもの『世帯の人数と備蓄の量』（11/28・PR #144）に入ってくるサイトの中のリンクは /sonae/・/sonae/minaoshi/・/sonae/mochidashi/ の3つだけで、人数×日数で量を出す /sonae/bichiku/ からの道がなかった（読みものの方は「計算」で /dougu/keisan/ へ進める）。読みものは1人・2人・4人の家の量と全国の1世帯の人数（国勢調査）を書いていて、/sonae/bichiku/ の「4人家族なら」の続きになる。連絡 C-028 の「してよいこと」（1回1つの小さな足し・サイトの中のつなぎ）に当たり、machi はくらべ役で作りを大きく変えない（連絡 C-028）
- 迷ったら：リンクは1つだけ（段落の最後に1文足すだけ）。「1人1日の量」の節（計算カードのすぐ下）には足さない（1画面めを変えないため）。「この人数でチェックリストを見る」の行（早見表の下）は夜 #149（PR #150）がさわる行なのでさわらない。PR #150 がマージ待ちでも、さわる行がちがうのでそのまま main の上に作る（tests/honbun-pages.test.mjs がぶつかったときだけ、その枝の上に作り直す）。夜 #147（PR #148）がマージ待ちで tests/honbun-pages.test.mjs がぶつかったときも同じく、その枝の上に作り直す。/dougu/keisan/ やほかの計算カードのページには足さない（この項目は /sonae/bichiku/ だけ）。`allYomimono()` から読んで動かないときだけ、同じ行の import に `YOMIMONO` を足して読む（名前を直書きしない）
- 読むファイル：CLAUDE.md・src/pages/sonae.mjs の import の行と /sonae/bichiku/ の body・src/pages/sonae-yomimono.mjs の YOMIMONO と allYomimono・tests/honbun-pages.test.mjs の sonaePages の所
- マージ：する
- 足した：育てる山の補充（自動・2026-12-01）

### [x] 年に2回の備えの見直し（/sonae/minaoshi/）の「見直す日を決める」から、備えのごよみ（カレンダーの購読）へ（#162）
- やること：読みもの /sonae/minaoshi/（`src/pages/sonae-yomimono.mjs` の path '/sonae/minaoshi/' の body）の「見直す日を決める」の節の2つめの段落（「…${hi.bichiku}に期限を見る例で書きます。」）の次に、`<p>見る日を忘れないように、半月ごとの見直しの予定を<a href="/koyomi/">備えのごよみ</a>からカレンダーに入れておけます。</p>` を足す。リンクの文「備えのごよみ」は `src/koyomi.mjs` の `koyomiLine` と同じ言葉。表・計算カード・ほかの節とリンク・末尾の「品目と道具」・出典・説明文（description）・RSS は変えない
- できあがりの条件：`npm run check` が緑（`ALLOW_MISSING_HINAN_LIST=1 npm run check`）。tests/sonae-yomimono.test.mjs に1つ足す（`yomimonoPages({ cc, items, sources })` の今の形をまねる）：/sonae/minaoshi/ に `href="/koyomi/"` が1つ・「見直す日を決める」の h2 より後ろで次の h2（${hi.bousai}に量を数える）より前・ほかの読みもの（YOMIMONO のほかの10本）の body には /koyomi/ へのリンクがない。「読みものの末尾」のテストは変えずに通る。スマホ 390×660 の1画面めは今と同じ（main のビルドと画素までくらべる）。`node scripts/honbun.mjs dist --pages` の /sonae/minaoshi/ の地の文が今より減らない。足した所のスクショ（スマホとパソコン）を並べて1枚で PR に
- 決まったこと：連絡 C-016（10/30）の楽しさの7つの②「呼び戻せる入口（ホーム画面・カレンダーの購読・RSS。運営の SNS 発信はしない）」（claude/common-tasks.md）。備えのごよみとカレンダーの購読は連絡 C-025 案B（11/6 しょーくん・引き継ぎ claude/machi-handoff.md「大事な決めごと」の買いに来る理由。#65 で公開）。/sonae/minaoshi/ の見直しの日（9/1 と 11/19）は、/sonae/minaoshi/ を作る関数の中のコメントに「備えのごよみ（data/koyomi.yml）の2つのテーマと同じ割りふり」とある。12/1 の補充で main（52f55db）のビルドを数えたら、/koyomi/ に入ってくるサイトの中のリンクはトップ・/sonae/・その日の「いまの備え」の1行が出る品目ページだけで、/sonae/minaoshi/ からはなかった。/koyomi/ の購読は「半月ごとの始まりの日に、1日の予定が入ります」（src/pages/koyomi.mjs の1画面めの note）で、通知はつけていない（同じページのよくある問い）。連絡 C-027 の「決まりは続く」（claude/common-tasks-done.md）。連絡 C-028 の「してよいこと」（1回1つの小さな足し・サイトの中のつなぎ）に当たる
- 迷ったら：足す文は上の1文のまま（「通知が来る」とは書かない・数字を書かない）。購読の URL（webcal・Google カレンダー）をこのページに直接置かない（/koyomi/ へのリンク1つだけ）。「${hi.bichiku}に期限を見る」の節の期限メモのリンクと、末尾の「品目と道具」（`tail`）はさわらない。/koyomi/ の「あわせて」（4行）に /sonae/minaoshi/ は足さない（この項目は読みものの側だけ）。ほかの読みものには足さない
- 読むファイル：CLAUDE.md・src/pages/sonae-yomimono.mjs の /sonae/minaoshi/ の body・src/koyomi.mjs の koyomiLine・src/pages/koyomi.mjs の1画面めとよくある問い・tests/sonae-yomimono.test.mjs
- マージ：する
- 足した：育てる山の補充（自動・2026-12-01）

### [x] 冬の停電と寒さの備え（/sonae/fuyu-teiden/）の「火と発電機の注意」から、火事の備えへ（#165）
- やること：/sonae/fuyu-teiden/（`src/pages/sonae-fuyu.mjs` の `fuyuTeidenPages` の body）の「火と発電機の注意」の `<ul class="cau">…</ul>` の次（`</div>` の前）に、`<p>ストーブのまわりに置かないものと、住宅用火災警報器のことは<a href="/sonae/kasai/">火事の備え</a>に。</p>` を足す（いちばん下の `<p><a href="/sonae/zaitaku-hinan/">在宅避難の備え</a>・…</p>` と同じく、名前はこのファイルに書く）。注意の4行・「計算と品目」・A8 の文字の広告（`a8Ad('jackery')`）・いちばん下の読みもの3つの行・出典・説明文は変えない
- できあがりの条件：`npm run check` が緑（`ALLOW_MISSING_HINAN_LIST=1 npm run check`）。tests/fuyu-teiden.test.mjs に1つ足す（`const [fuyu] = fuyuTeidenPages(...)` の今の形をまねる）：`href="/sonae/kasai/"` が1つ・「火と発電機の注意」の h2 より後ろで「計算と品目」の h2 より前・A8 の広告より前・名前が `YOMIMONO` の 'kasai' の name と同じ（テストの中で `src/pages/sonae-yomimono.mjs` から読んでくらべる）。今の「冬の停電：商品は並べず、リンクは品目ページ・計算・チェックリストだけ。…」のテストは、題がすでに実際のリンク（いちばん下の読みもの3つの行など）と合っていないので、題を今の決まりに合わせて直す（中の確かめは変えずに通す。新しいリンクは「火と発電機の注意」の下の1行だけ）。スマホ 390×660 の1画面めは今と同じ（main のビルドと画素までくらべる。a8.net は route で止める）。`node scripts/honbun.mjs dist --pages` の /sonae/fuyu-teiden/ の地の文が今より減らない。足した所のスクショ（スマホとパソコン）を並べて1枚で PR に
- 決まったこと：連絡 C-027 の「決まりは続く：自分のサイトの中だけで渡り歩ける道を、理由の分かる形で、数をしぼって」（claude/common-tasks-done.md）。12/1 の補充で main（52f55db）のビルドを数えたら、読みもの『火事の備え』（11/10・PR #84）に入ってくるサイトの中のリンクは /sonae/・/sonae/dansui/・/sonae/jishin/ の3つだけだった（火事の備えから冬の停電へのリンクはある）。火事の備えには「火のもとを減らす」（ストーブのそばに洗濯物や布団、スプレー缶を置かない）と住宅用火災警報器の場所と点検が書いてある。備えのごよみ（data/koyomi.yml）は 12/1〜12/31 のテーマが「冬の停電と寒さ」で、/sonae/fuyu-teiden/ にリンクしている。冬の停電のページは「発生中の行動は書かない（命に関わる火と発電機の注意だけ、出典つきで短く）」（sonae-fuyu.mjs の頭のコメント）で、足すのは前の備えへのリンクだけ。A8 は「1ページ1つ・答えのあと」（引き継ぎ claude/machi-handoff.md「大事な決めごと」の A8）で、今の位置のまま。防災はあおらない（CLAUDE.md）。連絡 C-028 の「してよいこと」（1回1つの小さな足し・サイトの中のつなぎ）に当たる
- 迷ったら：sonae-fuyu.mjs からは `YOMIMONO` を import しない（sonae-yomimono.mjs が sonae-fuyu.mjs の `FUYU` を import していて輪になるため。いちばん下の行と同じく名前をこのファイルに書き、テストで `YOMIMONO` とくらべる）。`ul.cau` の中に行を足さない（注意の箇条書きは4行のまま）。いちばん下の読みもの3つの行には足さない（理由の分かる「火と発電機の注意」の下に置く）。文は上の1文のまま（「火事になる」「危ない」のような、あおる言い方を足さない）
- 読むファイル：CLAUDE.md・src/pages/sonae-fuyu.mjs の頭のコメントと body の「火と発電機の注意」〜いちばん下・src/pages/sonae-yomimono.mjs の YOMIMONO の kasai と /sonae/kasai/ の「火のもとを減らす」・tests/fuyu-teiden.test.mjs
- マージ：する
- 足した：育てる山の補充（自動・2026-12-01）

### [x] 期限メモ（/dougu/kigen/）の「使う場面の例」から、年に2回の備えの見直しへ（#167）
- やること：/dougu/kigen/（`src/pages/kigen.mjs` の `more()`）の「使う場面の例」の2つめの段落（「家族で備えを見直す日には、並んだ順に上から確かめます。…使った分を買い足します。」）の最後に、`見直す日の決め方は<a href="/sonae/minaoshi/">年に2回の備えの見直し</a>に。` を足す（/dougu/check/ の「使う場面の例」の「見直しの流れは<a href="/sonae/minaoshi/">年に2回の備えの見直し</a>に。」と同じ形）。リンクの名前と URL は `src/pages/sonae-yomimono.mjs` の `YOMIMONO` の key 'minaoshi' から入れる（kigen.mjs に `import { YOMIMONO } from './sonae-yomimono.mjs';` を1行足す）。入力の欄・一覧・「このメモを残す」・「いまの備え」の1行・ほかの段落・よくある問い・「あわせて」・説明文は変えない
- できあがりの条件：`npm run check` が緑（`ALLOW_MISSING_HINAN_LIST=1 npm run check`）。tests/honbun-pages.test.mjs に1つ足す（`const [kg] = kigenPages({ items });` の今の形をまねる）：/dougu/kigen/ に `href="/sonae/minaoshi/"` が1つ・名前が `YOMIMONO` の 'minaoshi' と同じ・「使う場面の例」の h2 より後ろで「よくある問い」の h2 より前。`kigenPages({ items, ima: … })`（「いまの備え」の1行があるとき）でも1つ。スマホ 390×660 の1画面めは今と同じ（main のビルドと画素までくらべる）。`node scripts/honbun.mjs dist --pages` の /dougu/kigen/ の地の文が今より減らない。足した所のスクショ（スマホとパソコン）を並べて1枚で PR に
- 決まったこと：連絡 C-026（11/6）のやること2「答えのページと読みものを相互にリンクする」（claude/common-tasks.md）と連絡 C-027 の「決まりは続く」（claude/common-tasks-done.md）。12/1 の補充で main（52f55db）のビルドを数えたら、読みもの『年に2回の備えの見直し』は「${hi.bichiku}に期限を見る」の節で期限メモへ進めるのに、/dougu/kigen/ から読みものへの道がなかった（/dougu/check/ からはある）。期限メモの「使う場面の例」は「家族で備えを見直す日には」と見直しの日のことを書いている。期限メモは端末の中だけに残す（送らない・CLAUDE.md「利用者のデータを集めない」）。連絡 C-028 の「してよいこと」（1回1つの小さな足し・サイトの中のつなぎ）に当たり、machi はくらべ役で作りを大きく変えない（連絡 C-028）
- 迷ったら：リンクは1つだけ（段落の最後に1文足すだけ）。「あわせて」の5行には足さない（理由の分かる本文の中に置く）。/koyomi/ へのリンクはこの項目では足さない（「いまの備え」の1行が出る期間にはもう出る）。kigen.mjs から sonae-yomimono.mjs を import して輪になって動かないときだけ、`YOMIMONO` から読む所を build の側（scripts/build.mjs の kigenPages の呼び出し）で渡す形にする（名前を直書きしない）。冷蔵庫に貼る紙（/dougu/print/）・防災カルテには足さない。夜 #147（PR #148）・夜 #149（PR #150）がマージ待ちで tests/honbun-pages.test.mjs がぶつかったときは、main の上に作り、ぶつかったときだけその枝の上に作り直す
- 読むファイル：CLAUDE.md・src/pages/kigen.mjs の import の行と more・src/pages/sonae-yomimono.mjs の YOMIMONO・src/pages/dougu.mjs の「使う場面の例」の /sonae/minaoshi/ の行・tests/honbun-pages.test.mjs の kigenPages の所
- マージ：する
- 足した：育てる山の補充（自動・2026-12-01）

### [x] カセットコンロとボンベ（/hinmoku/gas/）で、家族の人数の1週間分の本数を出す（農林水産省の「1人／1週間当たり約6本」）（#169）
- やること：農林水産省「災害時に備えた食品ストックガイド（7）」（https://www.maff.go.jp/j/zyukyu/foodstock/chapter07.html）を開いて確かめ、data/sources.yml に id `maff-gas` で足す（kind: sonae・publisher: 農林水産省・title はページの題そのまま・checked は開いた日・about に「1人／1週間当たり、カセットボンベ約6本の備蓄が必要」「使用期限にご注意（ボンベ：約7年、コンロ：約10年）」）。data/items.yml の gas に、1人1週間の本数（6・`example_qty` と同じ値なので、新しい数字を足すときも items.yml の中で1か所から読む形に）と期限（ボンベ 約7年・コンロ 約10年。出典の言い方のまま）を足し、about を「1人1週間当たりの本数（maff-gas）なので人数をかけてよい」に直す。/hinmoku/gas/（`src/pages/hinmoku.mjs` の `jimae` の gas）の「出典の例」の段落（「家族の人数での数え方は出典で確かめていないので…」）を、maff-gas の「1人／1週間当たり」をもとにした文に書きかえ、その下に1〜6人×1週間の本数の表（`PEOPLE` と今の `.tbl` の形。列は「1週間分」の1つだけ）を置く。「置き場所と入れかえ」に、ボンベは約7年・コンロは約10年という使用期限のめやすを1文足す（期限メモへの今の1行はそのまま）。/hinmoku/ の「しくみ」の「カセットコンロとボンベは、家族の人数での数え方を出典で確かめていません。…」の文を、1人1週間当たりの本数に人数をかけて出す、という今の事実に合う文に直す。src に maff-gas を足す（ページの下の出典に並ぶ）。1画面め（h1 の下の「農林水産省の大人1人1週間の例では、ボンベ6本」と楽天の商品）・ほかの段落・説明文（description）・ほかのページ（冬の停電・世帯の人数・在宅避難・クイズ）は変えない
- できあがりの条件：`npm run check` が緑（作業場から e-Stat・国土地理院にはつながらないので `ALLOW_MISSING_HINAN_LIST=1 npm run check`）。tests/honbun-pages.test.mjs の gas の所（今は「2・3・4人分の本数を出さない」を見張っている）を、新しい決まりに合わせて書きかえる：/hinmoku/gas/ に1〜6人の1週間分（6・12・18・24・30・36本。数は items.yml から計算してくらべる）の表があり、本数は「出典の例」の h2 より後ろで「使う場面」の h2 より前・「確かめていない」の文がない・maff-gas が出典に並ぶ・ボンベ約7年とコンロ約10年が items.yml の言い方のまま出る。/hinmoku/ の「しくみ」に「数え方を出典で確かめていません」の文がない。data.test.mjs など出典の点検が通る（maff-gas の checked が90日の中）。スマホ 390×660 の1画面めは今と同じ（main のビルドと画素までくらべる）。`node scripts/honbun.mjs dist --pages` の /hinmoku/gas/ と /hinmoku/ の地の文が今より減らない（減るときは文の書きかえの言い方を見直す。水増しはしない）。足した所のスクショ（スマホとパソコン）を並べて1枚で PR に
- 決まったこと：連絡 C-029（12/7）「量より濃さ」の「1ページを濃くする（調べて確かめた情報・自分で計算できる・自分の数字が残る）」と「字数を満たすための書き足しはしない」（claude/common-tasks.md・claude/sodatsu-spec.md の「量より濃さ」）。連絡 C-026 ③「自分で計算できる（自分の条件で出す）」（claude/common-tasks.md）。今のページは items.yml の gas の about「家族の人数での数え方は出典で確かめていないので、品目ページは例の数だけ出す」の決まりで人数をかけていなかったが、12/7 の補充で農林水産省のストックガイド（7）を開いたら「1人／1週間当たり、カセットボンベ約6本の備蓄が必要となります」と人数の単位が書いてあり（使える時間・家族の人数の数え方のほかの説明はない）、確かめた出典で人数をかけられるようになった。「使用期限にご注意（ボンベ：約7年、コンロ：約10年）」も同じページ。備えの数字は data/items.yml の1か所だけ（CLAUDE.md「データの決まり」）。品目ページは楽天以外へのリンクなし・AdSense なし（CLAUDE.md・引き継ぎ claude/machi-handoff.md「大事な決めごと」の楽天）。数字は出典と時点を必ず出す（CLAUDE.md）
- 迷ったら：日数は1週間だけ（3日分などに割り算しない。出典の単位が1週間のため）。「約6本」の「約」は表の上の文に残す（表の数は6の倍数のまま）。計算カード（`calc: true` や `per_day`）にはしない（gas の `calc` は false のまま・CALC_JS はさわらない）。冬の停電・世帯の人数・在宅避難・クイズの「大人1人1週間の例に6本」の文は事実として合っているので変えない（sonae-yomimono.mjs の「掛けない」のコメントもこの項目ではさわらない）。ページを開いて「1人／1週間当たり」の言い方が変わっていた・消えていたら、人数の表は作らずに止めて、PR に開いたときの言い方を書く。期限の文は「めやす」とし、「必ず」「◯年で使えなくなる」とは書かない（製品に書かれた期限で確かめる、と1文添えてよい）
- 読むファイル：CLAUDE.md・data/items.yml の gas・data/sources.yml の maff-sonae の形・src/pages/hinmoku.mjs の `PEOPLE`・`hayami`・`jimae` の gas と /hinmoku/ の「しくみ」・tests/honbun-pages.test.mjs の gas の所
- マージ：する
- 足した：育てる山の補充（自動・2026-12-07）

### [x] 防災用のライト（/hinmoku/light/）に「懐中電灯とランタン」の節（横浜市泉区の資料）（#172）
- やること：横浜市泉区の資料（PDF「アウトドア防災プログラム ４」・ランタンづくり。https://www.city.yokohama.lg.jp/izumi/bosai_bohan/saigai/gakushu-contents.files/lanthanum.pdf 。載っているページは https://www.city.yokohama.lg.jp/izumi/kurashi/bosai-bohan/saigai/gakushu-contents.html の「学習コンテンツ」・泉区役所総務課危機管理・地域防災担当）を開いて確かめ、data/sources.yml に id `izumi-lantern` で足す（publisher: 横浜市泉区・title は PDF の題そのまま・checked は開いた日・about に下の3つ）。/hinmoku/light/（`src/pages/hinmoku.mjs` の `jimae` の light）の「えらび方の目安」の h2 の前に、h2「懐中電灯とランタン」と段落2つほどを足す。中身は資料にあることだけ：①懐中電灯は部屋全体を明るくするのが難しく、食事など日常生活の明かりには向かない ②停電の対策には LED ランタンの備蓄が有効 ③数がそろわないときは、懐中電灯やスマートフォンのライトに水を入れた透明のペットボトルを組み合わせると、部屋に光が広がる（資料では12畳ほど）。src に izumi-lantern を足す。1画面め・ほかの節・「あわせて」・説明文（description）・楽天の商品は変えない
- できあがりの条件：`npm run check` が緑（`ALLOW_MISSING_HINAN_LIST=1 npm run check`）。tests/honbun-pages.test.mjs に1つ足す（品目ページを作る関数の出力を見る今の形をまねる）：/hinmoku/light/ に h2「懐中電灯とランタン」が1つ・「使う場面」「どの備えに入るか」より後ろで「えらび方の目安」より前・izumi-lantern が出典に並ぶ・節の中に外へのリンク（`<a href="http`）がない。出典の点検の注記（PR の check-run）で izumi-lantern の URL が「消えた」になっていない。スマホ 390×660 の1画面めは今と同じ（main のビルドと画素までくらべる）。`node scripts/honbun.mjs dist --pages` の /hinmoku/light/ の地の文が今より減らない。足した所のスクショ（スマホとパソコン）を並べて1枚で PR に
- 決まったこと：連絡 C-029（12/7）「量より濃さ」の「1ページを濃くする（調べて確かめた情報）」（claude/common-tasks.md・claude/sodatsu-spec.md の「量より濃さ」）。連絡 C-026 ①②「答えに関する中身・調べて確かめた情報を芯に」（claude/common-tasks.md）。検索語「懐中電灯 ランタン」が search-data（claude/search-data-machi.md の 10/31・11/2・11/6・11/11 の回）に毎回出ていて（29位）、h1 が「防災用のライト（懐中電灯・ランタン）」なのに、今のページはランタンと懐中電灯のちがいを書いていなかった（12/7 の補充で main f7d6491 のビルドを読んだ）。12/7 の補充で資料を開いた中身が上の①〜③（発行元の名前は PDF の中になく、載っているページで泉区と確かめた）。数の目安は資料にないので書かない（今のページの「何個そろえるかの目安は、公的な資料で確かめていません」のまま）。品目ページは楽天以外へのリンクなし（CLAUDE.md「データの決まり」の楽天）。出典は公的なものだけ・出典の about にない事実は書かない（引き継ぎ claude/machi-handoff.md「大事な決めごと」）
- 迷ったら：メーカー（パナソニックなど）や通販の記事は出典にしない（公的な資料だけ）。「LED ランタンを何個」「明るさ（ルーメン）」は書かない（資料にない）。ペットボトルの工夫は1文で、作り方の手順はくわしく書かない（資料の言い方をなぞらず、自分の言葉で）。「おすすめ」「便利」「ぜひ」は使わない（資料の「ぜひ、覚えておきましょう」を写さない）。PDF が開けない・題や中身が変わっていたら、この節は足さずに止めて PR か issue に開いたときのことを書く。出典の点検で 403（断られた）だけなら、手で開けたことを PR に書いて進めてよい（CLAUDE.md「403・429 は消えたとは限らない」）
- 読むファイル：CLAUDE.md・src/pages/hinmoku.mjs の `jimae` の light・data/sources.yml の osaka-bichiku の形・tests/honbun-pages.test.mjs の品目ページの所
- マージ：する
- 足した：育てる山の補充（自動・2026-12-07）

### [x] 携帯トイレの備え（/sonae/keitai-toilet/）に「使ったあとの袋」の節（堺市・千葉市・新宿区・江東区の案内）（#176）
- やること：次の4つの公的なページを開いて確かめ、data/sources.yml に足す（kind: sonae・publisher は自治体名・title は開いたページや PDF の題そのまま・checked は開いた日・about に下の中身だけ）。①`sakai-toilet-gomi` 堺市「災害時に使用した携帯トイレの捨て方」（https://www.city.sakai.lg.jp/kurashi/gomi/gomi_recy/bunbetsu/news/keitaitoire_sutekata.html 。環境局 環境事業管理課・2026-11-27 更新）：ごみ収集が止まっているあいだは家で保管し、収集が始まったら出す／便袋の空気をできるだけ抜いて口をしっかり結ぶ／無色透明か白色半透明の別の袋に入れて二重にする／ほかの生活ごみと分け、袋に「携帯トイレ」「簡易トイレ」と書く（収集車で押しつぶされると袋が破れて周りを汚すおそれがあるため）／便袋や中身をトイレや排水口に流さない。②`chiba-city-toilet` 千葉市「災害時のトイレ対策」（https://www.city.chiba.jp/sogoseisaku/kikikanri/bosai/saigai-toilet-taisaku.html 。防災対策課・2026-10-02 更新）：千葉市では携帯トイレ（使い捨て簡易トイレ）は可燃ごみとして捨てられる。③`shinjuku-toilet` 新宿区「在宅避難を想定して災害時のトイレ問題に備えましょう！」（https://www.city.shinjuku.lg.jp/anzen/kikikanri01_000001_00199.html 。危機管理課）：災害時は、凝固剤などで固めた汚物（携帯トイレ）を区が可燃ごみとして集める・別の袋に入れて携帯トイレと分かるようにし、ほかの可燃ごみと分けて出す／固めた汚物はトイレや下水に流さない。④`koto-toilet` 江東区「携帯トイレとトイレガイドブック配布のご案内」（PDF https://www.city.koto.lg.jp/bosai-top/documents/20260804170556.pdf 。防災計画課）：災害時に使ったものは、収集が始まるまで各家庭でほかの生活ごみと分けて保管する・始まったあとは腐敗性の燃やすごみとして優先して集められる。そのうえで、/sonae/keitai-toilet/（`src/pages/sonae.mjs` の path '/sonae/keitai-toilet/' の body）の「マンションなど集合住宅の場合」の節のあと・「いっしょに置くもの」の h2 の前に、h2「使ったあとの袋」の節（段落2〜3つ）を足す。中身は、(a) 収集が止まっているあいだは家に置いておき、ほかのごみと分ける（堺市・江東区）、(b) 出し方の例：口を結んで別の袋で二重・「携帯トイレ」と書く（堺市）、(c) 何ごみとして出すかは自治体で分かれる（千葉市は可燃ごみ、新宿区は可燃ごみとして区が集める、堺市はほかの生活ごみと分けて出す）ので、住んでいる自治体の案内で確かめる、(d) トイレや排水口に流さない（堺市・新宿区）。出典の一覧（`sourceList([...])`）に4つの id を足す
- できあがりの条件：`npm run check` が緑（`ALLOW_MISSING_HINAN_LIST=1 npm run check`）。tests/honbun-pages.test.mjs に1つ足す（今の /sonae/keitai-toilet/ の点検 `ps.find((p) => p.path === '/sonae/keitai-toilet/')` の形をまねる）：h2「使ったあとの袋」が1つ・「マンションなど集合住宅の場合」の h2 より後ろで「いっしょに置くもの」の h2 より前・節の中に外へのリンク（`<a href="http`）がない・出典に4つの id が並ぶ。スマホ 390×660 の1画面めは今と同じ（main のビルドと画素までくらべる。a8.net は route で止める）。A8 の広告（`a8Ad('stoole')`）の場所は変わらない。出典の点検の注記（PR の check-run）で4つの URL が「消えた」になっていない
- 決まったこと：連絡 C-029（12/7）「量より濃さ」の「1ページを濃くする（調べて確かめた情報）」と「字数を満たすための書き足しはしない」（claude/common-tasks.md・claude/sodatsu-spec.md の「量より濃さ」）。連絡 C-026 ①「答えに関する中身・調べて確かめた情報を芯に」（claude/common-tasks.md）。今のページには携帯トイレの数え方と集合住宅の注意はあるが、使ったあとの袋をどうするかがない（品目ページ /hinmoku/keitai-toilet/ の「まちがえやすいところ」は「捨て方は、住んでいる自治体の方法に従います。」の1文だけ）。出典の about にない事実は書かない・title は開いて確かめた題そのまま（CLAUDE.md の「データの決まり」・引き継ぎ claude/machi-handoff.md の「大事な決めごと」）。防災はあおらない（CLAUDE.md）
- 迷ったら：においの対策・消臭袋・保管する場所（ベランダなど）は書かない（4つのどの資料にも書いていない・堺市は保管場所の指定なし）。自治体どうしをくらべて「どこがよい」とは書かない（例として並べるだけ）。「必ず可燃ごみ」のように1つに言い切らない。h2 の数をこれより増やさない（節は1つ）。品目ページ /hinmoku/keitai-toilet/ はこの項目ではさわらない（次の項目）。4つのうち開けない・題や中身が変わっていたものは、その資料と、それだけにある文を足さずに進める（2つより少なくなったら節は足さずに止めて報告）
- 読むファイル：CLAUDE.md・src/pages/sonae.mjs の path '/sonae/keitai-toilet/' の body と sourceList の行・data/sources.yml の hiroshima-toilet と shinagawa-toilet の形・tests/honbun-pages.test.mjs の /sonae/keitai-toilet/ の所
- マージ：する
- 足した：育てる山の補充（自動・2026-12-10）

### [ ] 携帯トイレの品目ページ（/hinmoku/keitai-toilet/）に「ためしに使うとき」の節（江東区・新宿区の案内）
- やること：/hinmoku/keitai-toilet/（`src/pages/hinmoku.mjs` の `jimae` の 'keitai-toilet' の `after`）の「えらび方の目安」の節のあと・「まちがえやすいところ」の h2 の前に、h2「ためしに使うとき」の節（段落2〜3つ）を足す。使う出典は前の項目で data/sources.yml に足した `koto-toilet`（江東区の PDF）と `shinjuku-toilet`（新宿区）で、about に次の中身を足す（開き直して確かめ、checked をその日に）。江東区：使い方は、便座を上げて便器カバーを便器にかぶせる（家庭用のごみ袋でも代わりになる）→ 汚物を入れる袋で用を足す → 防臭袋に入れて捨てる／便器カバーは汚れないので毎回は替えなくてよい／使っていないものは燃やすごみの日に、ほかの燃やすごみと同じ袋で出せる／訓練など、ふだんの日に使ったときは、吸収剤を取りのぞいてから便をトイレに流し、残りを燃やすごみの日に出す。新宿区：ふだんの日に使った携帯トイレは区では集められないので、ふだんは凝固剤つきのものを使わない／固めた汚物はトイレや下水に流さない。節の中身は、(a) ふだんの日にためすときの出し方は自治体で分かれる（江東区の流し方と、新宿区の「ふだんは凝固剤つきを使わない」）ことを例として並べ、ためす前に住んでいる自治体の案内を確かめる、と書く、(b) 便器にかぶせる袋（カバー）と汚物を入れる袋のちがい：今の「汚物を入れる袋は使うたびに替えます」（品川区）とならべて、カバーは毎回は替えない（江東区）、(c) 期限が切れた使っていないものの出し方の例（江東区）と、今ある期限メモの行（`kigen('使用期限', …)`）との関係。`afterSrc` に2つの id を足す
- できあがりの条件：`npm run check` が緑（`ALLOW_MISSING_HINAN_LIST=1 npm run check`）。tests/honbun-pages.test.mjs に1つ足す（品目ページを作る関数の出力を見る今の形をまねる）：/hinmoku/keitai-toilet/ に h2「ためしに使うとき」が1つ・「えらび方の目安」より後ろで「まちがえやすいところ」より前・koto-toilet と shinjuku-toilet が出典に並ぶ・節の中に外へのリンクがない。ほかの品目ページ5つの HTML は変わらない。スマホ 390×660 の1画面めは今と同じ（main のビルドと画素までくらべる）。楽天の商品の棚と「PR」・クレジットの場所は変わらない
- 決まったこと：連絡 C-029（12/7）「量より濃さ」の「1ページを濃くする（調べて確かめた情報）」（claude/common-tasks.md・claude/sodatsu-spec.md）。品目ページは AdSense なし・楽天以外へのリンクなし（A8・外の出典へのリンクも本文に置かない。出典は名前だけ）・「おすすめ」「最安値」「定価」は使わない（CLAUDE.md の「データの決まり」）。出典の about にない事実は書かない（引き継ぎ claude/machi-handoff.md の「大事な決めごと」）
- 迷ったら：「ためしておきましょう」「一度は使ってみて」のような勧める言い方はしない（資料に「ためす」ことを勧める文はない。事実だけ）。江東区と新宿区のどちらが正しいとは書かない。手順の細かい図は足さない（文だけ）。今の「えらび方の目安」と「まちがえやすいところ」の文はさわらない。前の項目がまだマージされていなくて koto-toilet・shinjuku-toilet が main にないときは、前の項目の枝の上に作る（PR の本文に「#◯ のあとにマージ」）
- 読むファイル：CLAUDE.md・src/pages/hinmoku.mjs の `jimae` の 'keitai-toilet'・data/sources.yml の koto-toilet と shinjuku-toilet（前の項目で足したもの）・tests/honbun-pages.test.mjs の品目ページの所
- 順番：「携帯トイレの備え（/sonae/keitai-toilet/）に「使ったあとの袋」の節」の項目のあと（同じ出典を使うため）
- マージ：する
- 足した：育てる山の補充（自動・2026-12-10）

### [x] 備蓄の主食（/hinmoku/shushoku/）に「主食のほかに足すもの」の節（農林水産省のストックガイド（3））（#181）
- やること：農林水産省「災害時に備えた食品ストックガイド（3）」（https://www.maff.go.jp/j/zyukyu/foodstock/chapter03.html ）を開いて確かめ、data/sources.yml に id `maff-erabikata` で足す（kind: sonae・publisher: 農林水産省・title はページの題そのまま〔12/10 に見た題は「災害時に備えた食品ストックガイド（3）」。maff-shuno の title と同じ形〕・checked は開いた日・about に下の中身だけ）。中身：災害のすぐあとは炭水化物ばかりになりがちで、栄養のかたよりで体調をくずすことがある／大きな災害のときは野菜が足りず、便秘・口内炎に悩んだという声があった／たんぱく質には魚介や肉の缶詰／日持ちする野菜（じゃがいも・たまねぎ・かぼちゃ）、乾物、野菜ジュース、ドライフルーツ／備える食品の区分：主食・主菜（肉・魚・豆の缶詰、レトルト、充填豆腐など）・副菜（梅干し・漬物、野菜の缶詰・野菜ジュース、のり・ひじき・切干大根などの乾物、インスタントみそ汁）・果物（缶詰・ドライフルーツなど）・ロングライフ牛乳など・菓子・調味料。そのうえで /hinmoku/shushoku/（`src/pages/hinmoku.mjs` の `jimae` の shushoku の `after`）の「えらび方の目安」の節のあと・「まちがえやすいところ」の h2 の前に、h2「主食のほかに足すもの」の節（段落2〜3つ）を足す：(a) 主食だけだと何が足りなくなるか（炭水化物にかたよる・野菜不足で便秘や口内炎）、(b) 主菜・副菜・果物の例（区分ごとに2〜3品まで）、(c) それらは<a href="/dougu/check/">チェックリスト</a>の「おかずになる缶詰など」の行で数える（今の「まちがえやすいところ」の1つめの段落と同じ行のこと）。`afterSrc` に maff-erabikata を足す
- できあがりの条件：`npm run check` が緑（`ALLOW_MISSING_HINAN_LIST=1 npm run check`）。tests/honbun-pages.test.mjs に1つ足す（今の `pages.find((x) => x.path === '/hinmoku/shushoku/')` の形をまねる）：h2「主食のほかに足すもの」が1つ・「えらび方の目安」より後ろで「まちがえやすいところ」より前・maff-erabikata が出典に並ぶ・節の中に外へのリンクがない。ほかの品目ページ5つの HTML は変わらない。スマホ 390×660 の1画面めは今と同じ（main のビルドと画素までくらべる）。出典の点検の注記で maff-erabikata の URL が「消えた」になっていない
- 決まったこと：連絡 C-029（12/7）「量より濃さ」の「1ページを濃くする（調べて確かめた情報）」と「字数を満たすための書き足しはしない」（claude/common-tasks.md・claude/sodatsu-spec.md）。備えの数字は data/items.yml の1か所だけ・数字を本文に直接書かない（CLAUDE.md の「データの決まり」。この節は量の数字を出さない）。品目ページは楽天以外へのリンクなし・「おすすめ」「最安値」「定価」は使わない（CLAUDE.md）。出典の about にない事実は書かない（引き継ぎ claude/machi-handoff.md の「大事な決めごと」）
- 迷ったら：資料の「おすすめ」「あるといいでしょう」「バランス良く備えましょう」を写さない（自分の言葉で、事実だけ）。おかずの量や品数のめやすは書かない（資料にない）。「便秘・口内炎」は「声があった」という資料の言い方のまま（病気を言い切らない）。チェックリスト（data/items.yml の checklists）・期限メモ・ローリングストックのページ（/sonae/rolling-stock/）はさわらない。サイトの中のリンクはチェックリストへの1つだけ。ページが開けない・題や中身が変わっていたら、節は足さずに止めて報告
- 読むファイル：CLAUDE.md・src/pages/hinmoku.mjs の `jimae` の shushoku・data/sources.yml の maff-shuno の形・data/items.yml の checklists の「おかずになる缶詰など」の行・tests/honbun-pages.test.mjs の shushoku の所
- マージ：する
- 足した：育てる山の補充（自動・2026-12-10）

### [ ] モバイルバッテリー（/hinmoku/battery/）に「使えなくなったら」の節（神戸市・福岡市・船橋市の案内）
- やること：次の3つの公的なページを開いて確かめ、data/sources.yml に足す（kind: sonae・publisher は自治体名・title は開いたページの題そのまま・checked は開いた日・about に下の中身だけ）。①`kobe-battery` 神戸市「小型充電式電池（リチウムイオン電池等）・モバイルバッテリー・ボタン電池のごみの出し方」（https://www.city.kobe.lg.jp/a04164/kurashi/recycle/gomi/dashikata/shushushinai/denchi.html 。環境局業務課・2026-08-21 更新）：クリーンステーション（ふだんのごみ）には出せない／区の公共施設の電池類回収ボックスか、JBRC 会員企業の製品なら家電量販店などのリサイクルボックスへ／電極にテープを貼ってから出す／ふくらんだもの・こわれたものはボックスに入れられず、区の環境局事業所に相談して持ちこむ／電池が外せない製品は無理に外さない／収集車や処理施設でつぶされるときに発熱・発火するおそれがある。②`fukuoka-battery` 福岡市「充電式電池を含む小型電子機器はごみ袋で出さないでください」（https://www.city.fukuoka.lg.jp/kankyo/jigyokeigomi/life/katei-bunbetsu/kogatajuudennshikidennchi_syobun.html 。環境局 ごみ減量推進課・2025-12-13 更新）：ごみ袋で出さない（火災の原因になる）／資源物回収ボックスや公共施設の回収ペール缶へ／端子にテープを貼る／分解せず機器ごと持ちこむ／ふくらみ・液もれ・破損のあるものは資源物回収ボックスだけで受け付ける。③`funabashi-battery` 船橋市「小型充電式電池の廃棄」（https://www.city.funabashi.lg.jp/kurashi/gomi/004/p020505.html 。資源循環課・2026-05-28 更新）：リサイクル協力店の「小型充電式電池リサイクルBOX」へ／ふくらんだモバイルバッテリーは協力店でも市の不燃ごみの日でも回収できず、市の施設へ自分で持ちこむ／モバイルバッテリーなどの発火が原因の火災が多い。/hinmoku/battery/（`src/pages/hinmoku.mjs` の `jimae` の battery の `after`）の「置き場所と入れかえ」の節のあと・「まちがえやすいところ」の h2 の前に、h2「使えなくなったら」の節（段落2〜3つ）を足し、afterSrc に3つの id を足す。「まちがえやすいところ」のいまの2つめの段落（「使えなくなったものは、ふつうのごみとして捨てません。…」）はそのまま残す
- できあがりの条件：`npm run check` が緑（`ALLOW_MISSING_HINAN_LIST=1 npm run check`）。tests/honbun-pages.test.mjs に1つ足す（品目ページを作る関数の出力を見る今の形をまねる）：/hinmoku/battery/ に h2「使えなくなったら」が1つ・「置き場所と入れかえ」より後ろで「まちがえやすいところ」より前・3つの id が出典に並ぶ・節の中に外へのリンク（`<a href="http`）がない。ほかの品目ページ5つの HTML は変わらない。出典の点検の注記（PR の check-run）で3つの URL が「消えた」になっていない。スマホ 390×660 の1画面めは今と同じ（main のビルドと画素までくらべる）。楽天の商品の棚と「PR」・クレジットの場所は変わらない
- 決まったこと：連絡 C-029（12/7）「量より濃さ」の「1ページを濃くする（調べて確かめた情報）」と「字数を満たすための書き足しはしない」（claude/common-tasks.md・claude/sodatsu-spec.md の「量より濃さ」）。今のページは「回収の場所や出し方は、住んでいる自治体で確かめます」の1文だけで、どう確かめればよいかの例がない（12/12 の補充で main を読んだ）。品目ページは AdSense なし・楽天以外へのリンクなし（出典は名前だけ）・「おすすめ」「最安値」「定価」は使わない（CLAUDE.md の「データの決まり」）。出典の about にない事実は書かない（引き継ぎ claude/machi-handoff.md の「大事な決めごと」）。中身は 12/12 の補充で3つのページを開いて確かめたもの
- 迷ったら：3つの街の出し方は「たとえば」として並べ、「どこでもこう」と言い切らない（出し方は街でちがう、で結ぶ）。自治体どうしをくらべて「どこがよい」とは書かない。施設の名前・住所・電話・受付の時間は書かない（その街の人だけの話のため）。「JBRC」は1回だけ、何の団体かは資料にある言い方の範囲で（書けなければ「家電量販店などのリサイクルボックス」だけにする）。保管のしかた（神戸市の耐火性の容器など）は書かない（節は捨て方だけ。置き場所は今の節にある）。h2 の数はこれより増やさない（節は1つ）。3つのうち開けない・題や中身が変わっていたものは、その資料と、それだけにある文を足さずに進める（2つより少なくなったら、節は足さずに止めて PR の本文に書く）。出典の点検で 403（断られた）が出たものは、手元で開けたならそのまま
- 読むファイル：CLAUDE.md・src/pages/hinmoku.mjs の `jimae` の battery・data/sources.yml の nishinomiya-battery の形・tests/honbun-pages.test.mjs の品目ページの所
- マージ：する
- 足した：育てる山の補充（自動・2026-12-12）

### [ ] 職場と通勤の備え（/sonae/kitaku-konnan/）に「すぐに帰らない理由と、歩いて帰るとき」の節（埼玉県・京都府の案内）
- やること：次の2つの公的なページを開いて確かめ、data/sources.yml に足す（kind: sonae・publisher は県名・title は開いたページの題そのまま・checked は開いた日・about に下の中身だけ）。①`saitama-kitaku` 埼玉県「帰宅困難者対策～「むやみに移動を開始しない」が基本です～」（https://www.pref.saitama.lg.jp/a0402/kitaku-konnan.html 。危機管理防災部 災害対策課・2026-11-30 掲載）：一斉に歩いて帰ると、路上や駅の近くで大混雑になり集団転倒にまきこまれるおそれ・火災や建物からの落下物でけがのおそれ・救助や消火、救援物資を運ぶ車のさまたげになる・沿道の避難所に水やトイレを求める人が集まり混乱するおそれ／まず家族と家の無事を確かめ、落ち着くのを待って帰る／翌日に帰る・時間をずらして帰ると道の混雑がへる／九都県市がコンビニエンスストア・ファミリーレストラン・ガソリンスタンドなどと協定を結んだ「災害時帰宅支援ステーション」で、水道水・トイレ・地図などの道路の情報・ラジオなどで得た通れる道の情報・近くの避難場所の情報がもらえる。入口などに「災害時帰宅支援ステーションステッカー」／帰る道を地図で確かめ、前に歩いて沿道の様子や休める場所を知っておく。②`kyoto-kitaku` 京都府「帰宅困難者対策～「むやみに移動を開始しない」ことが基本です～」（https://www.pref.kyoto.jp/kikikanri/kitakukonnan.html 。危機管理部災害対策課・2025-09-30 更新）：一斉に帰ると混雑し、火災の近くでは長い時間の大混雑にさらされるおそれ・集団転倒や落下物の危険・応急の対策のさまたげ／勤務中なら混乱が落ち着くまで職場や学校にとどまる／関西広域連合の取り組みで、コンビニエンスストアなどが帰宅支援の協定を結び、水道水・トイレ・道路の情報・避難場所の情報がもらえる（同じステッカー）／携帯ラジオや地図を持ち歩く・歩きやすい靴、懐中電灯、手袋、飲み水、食べ物・帰る道の様子とコンビニやガソリンスタンドの場所を前に確かめる。/sonae/kitaku-konnan/（`src/pages/sonae-soto.mjs` の kitaku の body）の「通勤のバッグに入れるもの」の節のあと・「家族との連絡の決めごと」の h2 の前に、h2「すぐに帰らない理由と、歩いて帰るとき」の節（段落2〜3つ）を足し、data/items.yml の kitaku の sources に2つの id を足す
- できあがりの条件：`npm run check` が緑（`ALLOW_MISSING_HINAN_LIST=1 npm run check`）。tests/sonae-soto.test.mjs に1つ足す（今の `page('/sonae/kitaku-konnan/').body` の形をまねる）：h2「すぐに帰らない理由と、歩いて帰るとき」が1つ・「通勤のバッグに入れるもの」より後ろで「家族との連絡の決めごと」より前・2つの id が出典に並ぶ・節の中に外へのリンク（`<a href="http`）がない。/sonae/kuruma-taisetsu/ の HTML は変わらない。出典の点検の注記で2つの URL が「消えた」になっていない。スマホ 390×660 の1画面めは今と同じ（main のビルドと画素までくらべる）。`node scripts/honbun.mjs dist --pages` の /sonae/kitaku-konnan/ の地の文が今より減らない
- 決まったこと：連絡 C-029（12/7）「量より濃さ」の「1ページを濃くする（調べて確かめた情報）」と「字数を満たすための書き足しはしない」（claude/common-tasks.md・claude/sodatsu-spec.md）。今のページは職場とバッグに置く物と連絡の決めごとだけで、帰れない日にすぐ歩いて帰らない理由と、歩いて帰るときに使える所がない（12/12 の補充で main を読んだ。いまは「帰るか職場にとどまるかは…案内で確かめます」の1行だけ）。職場の備蓄の日数は data/items.yml の kitaku.days の1か所だけで、本文に数字を直接書かない（CLAUDE.md の「データの決まり」。この節は日数を書かない）。防災はあおらない（「今すぐ」「手遅れ」を使わない・CLAUDE.md）。中身は 12/12 の補充で2つのページを開いて確かめたもの
- 迷ったら：とどまる日数は書かない（2つのページに日数がない。職場の備蓄の日数は今の節にある）。「九都県市」「関西広域連合」は、どこの取り組みかの説明に1回ずつだけ使い、ほかの地方にもあるとは書かない（2つの資料にない）。ステッカーの見た目は書かない（資料に絵の説明がない）。「徒歩帰宅の心得7カ条」は書かない（埼玉県のページに中身がない）。歩いて帰るときの持ち物は、今の「通勤のバッグに入れるもの」と重なる物（運動靴・携帯ラジオ・飲み水）を2回並べず、増える物（地図・懐中電灯・手袋）だけを足す。「集団転倒」などの言葉はこわがらせる書き方にせず、理由として1文で。2つのうち開けない・題や中身が変わっていたものは、その資料と、それだけにある文を足さずに進める（2つとも開けなければ止めて PR の本文に書く）
- 読むファイル：CLAUDE.md・src/pages/sonae-soto.mjs の kitaku・data/items.yml の kitaku・data/sources.yml の bousai-kitaku と keishicho-kitaku の形・tests/sonae-soto.test.mjs
- マージ：する
- 足した：育てる山の補充（自動・2026-12-12）

### [x] 赤ちゃん・高齢の家族がいる家の備え（/sonae/akachan-koureisha/）に「液体ミルクを使うとき」の節（消費者庁の資料・川崎市中原区・内閣府と厚生労働省の通知）（#188）
- やること：次の3つの公的な資料を開いて確かめ、data/sources.yml に足す（kind: sonae・title は開いた資料の題そのまま〔題が資料にないときは null〕・checked は開いた日・about に下の中身だけ）。①`caa-ekitai-milk` 消費者庁 食品表示企画課の資料「乳児用液体ミルクってなに？」（名古屋市の健康と食育のページに置かれた PDF https://www.kenko-shokuiku.city.nagoya.jp/pdf/what_liquidmilk.pdf 。12/12 に開いたときは資料全体の題がなく、見出しが「乳児用液体ミルクってなに？」・問い合わせ先が消費者庁食品表示企画課。publisher は「消費者庁」、title は null にして about に見出しを書く）：調乳がいらず、温めずにそのまま飲ませられる／開封前によく振るなど使い方を確かめる・水でうすめない／紙パックや缶は清潔な容器に移して飲ませる／開封したらすぐに使い、飲み残しは飲ませない／容器に破損や膨張、色やにおいにおかしい所があれば使わない／常温で保存でき、直射日光・火の近く・夏の車の中をさける／保存できる期間は容器でちがい、紙パックは約6か月・缶は約1年（賞味期限は表示で確かめる）。②`nakahara-ekitai-milk` 川崎市中原区「乳児用液体ミルクのご紹介」（https://www.city.kawasaki.jp/nakahara/cmsfiles/contents/0000132/132688/ekitaimilk.pdf 。中原区役所地域支援課・令和3年9月）：缶入りと紙パック入りがある／災害のときは調乳やほ乳びんの洗浄・消毒の水が足りなくなることがあり、液体ミルクと専用の乳首があると使える／災害のときに落ち着いて使えるよう、使い方を前に練習しておく。③`naikaku-junyu` 内閣府・厚生労働省「災害時における授乳の支援並びに母子に必要となる物資の備蓄及び活用について」（https://www.mhlw.go.jp/content/10200000/000561611.pdf 。令和元年10月25日）：水などを使わずに授乳できる／備蓄した育児用ミルクはローリングストックで使える。/sonae/akachan-koureisha/（`src/pages/sonae-yomimono.mjs` の path '/sonae/akachan-koureisha/' の body）の「赤ちゃん」の節のあと・「高齢の家族」の h2 の前に、h2「液体ミルクを使うとき」の節（段落2〜3つ）を足し、data/items.yml の akachan の sources に3つの id を足す
- できあがりの条件：`npm run check` が緑（`ALLOW_MISSING_HINAN_LIST=1 npm run check`）。tests/sonae-yomimono.test.mjs に1つ足す（今の `sp.find((p) => p.path === …)` の形をまねる）：/sonae/akachan-koureisha/ に h2「液体ミルクを使うとき」が1つ・「赤ちゃん」より後ろで「高齢の家族」より前・3つの id が出典に並ぶ・節の中に外へのリンク（`<a href="http`）がない。ほかの読みもののページの HTML は変わらない。出典の点検の注記で3つの URL が「消えた」になっていない。スマホ 390×660 の1画面めは今と同じ（main のビルドと画素までくらべる）。`node scripts/honbun.mjs dist --pages` の地の文が今より減らない
- 決まったこと：連絡 C-029（12/7）「量より濃さ」の「1ページを濃くする（調べて確かめた情報）」と「字数を満たすための書き足しはしない」（claude/common-tasks.md・claude/sodatsu-spec.md）。今のページの「赤ちゃん」の節は「粉ミルクや液体ミルク、ほ乳びんを用意します」の1文だけで、液体ミルクをどう使い、どう置くかがない（12/12 の補充で main を読んだ）。出典の about にない事実は書かない（引き継ぎ claude/machi-handoff.md の「大事な決めごと」）。防災はあおらない（CLAUDE.md）。中身は 12/12 の補充で3つの資料を開いて確かめたもの
- 迷ったら：何本・何日分そろえるかの数は書かない（3つの資料にない）。商品の名前・メーカー・乳首の組み立て方の手順は書かない。消費者庁の資料にある「使う前に医師などに相談することが望ましい」は、書くなら資料の言い方のまま1文で（勧める言い方に変えない）。「練習しておく」は川崎市中原区の資料の言い方として書き、自分の言葉で勧めない。「安心」「便利」「おすすめ」「ぜひ」は使わない（資料の「あると安心」を写さない）。粉ミルクとどちらがよいかは書かない。三重県・箕面市など通知にある自治体の備蓄の数は書かない（家の備えの話ではないため）。①の PDF が開けない・中身が変わっていたら、この節は足さずに止めて PR の本文に書く（①が芯のため）。②③が開けないときは、その資料と、それだけにある文を足さずに進める
- 読むファイル：CLAUDE.md・src/pages/sonae-yomimono.mjs の '/sonae/akachan-koureisha/'・data/items.yml の akachan・data/sources.yml の maff-guide と nerima-yohairyo の形・tests/sonae-yomimono.test.mjs
- マージ：する
- 足した：育てる山の補充（自動・2026-12-12）

### [ ] カセットコンロとボンベ（/hinmoku/gas/）に「使い切ったボンベの出し方」の節（福岡市・札幌市・文京区・江東区の案内）
- やること：次の4つの公的なページを開いて確かめ、data/sources.yml に足す（kind: sonae・publisher は自治体名・title は開いたページの題そのまま・checked は開いた日・about に下の中身だけ）。①`fukuoka-bombe` 福岡市「スプレー缶・カセットボンベの捨て方」（https://www.city.fukuoka.lg.jp/kankyo/jigyokeigomi/life/011.html 。環境局 ごみ減量推進課・2022-04-12 更新）：期限内に使い切る／使い切れないときは屋外の風通しのよい火の気のない所でガスを抜き、振って音がしなければ終わり／抜いたあとは燃えないごみの指定袋で出す・穴をあける必要はない／ガスが残ったまま出すと収集や処理工場で火災の原因になる。②`sapporo-bombe` 札幌市「スプレー缶・カセットボンベ」（https://www.city.sapporo.jp/seiso/gomi/spray.html 。環境局 環境事業部 業務課・2024-05-08 更新）：中身を使い切り、穴はあけない／燃やせるごみと同じ日に、指定ごみ袋とは別の透明か半透明の袋で出す（燃やせないごみの日には出せない）／使い切れないものはごみステーションに出せず、清掃事務所・消防署（出張所）などへ持ちこむ／残ったガスが原因の収集車の火災が起きている。③`bunkyo-bombe` 文京区「ガスが残ったスプレー缶をそのまま不燃ごみとして出すのは危険です」（https://www.city.bunkyo.lg.jp/tetsuzuki/recycling/oshirase/bunbetsu2.html 。リサイクル清掃課・2022-05-26 更新）：使い切り、穴はあけずに「資源の日」に出す／使い切れなかったものは、できるだけ不燃ごみの日に収集の人に手渡す・集積所に出すときはほかの不燃ごみと分けて「キケン」と書く／令和4年5月に不燃ごみの収集車の火災があり、スプレー缶が見つかった。④`koto-bombe` 江東区「スプレー缶・カセットボンベ・使い捨てライターの捨て方について」（https://www.city.koto.lg.jp/388010/kurashi/gomi/kate/kasaijikobousi.html 。清掃事務所・2023-12-30 更新）：できるだけ使い切ってから「燃やさないごみ」の日に出す・穴をあける必要はない（危険なため）／中身が残ったままだと清掃車や処理施設の火災の原因になる。/hinmoku/gas/（`src/pages/hinmoku.mjs` の `T.gas.after`）の「えらび方の目安」の節のあと・「まちがえやすいところ」の h2 の前に、h2「使い切ったボンベの出し方」の節（段落2〜3つ）を足し、`afterSrc` に4つの id を足す。中身は、(a) 4つの街とも使い切ってから出し、穴はあけない（文京区・江東区・札幌市・福岡市）、(b) 何ごみの日に出すかは街で分かれる（たとえば札幌市は燃やせるごみの日に別の透明の袋、福岡市は燃えないごみ、江東区は燃やさないごみ、文京区は資源の日）ので、住んでいる自治体の案内で確かめる、(c) 使い切れないときの扱いも街で分かれる（福岡市は屋外でガスを抜く、札幌市はごみステーションに出さず持ちこむ、文京区は収集の人に手渡す）、(d) ガスが残ったまま出すと収集車の火災の原因になる（札幌市・文京区・江東区・福岡市）
- できあがりの条件：`npm run check` が緑（`ALLOW_MISSING_HINAN_LIST=1 npm run check`）。tests/honbun-pages.test.mjs に1つ足す（今の `pages.find((x) => x.path === '/hinmoku/gas/')` の形をまねる）：h2「使い切ったボンベの出し方」が1つ・「えらび方の目安」より後ろで「まちがえやすいところ」より前・4つの id が出典に並ぶ・節の中に外へのリンク（`<a href="http`）がない。ほかの品目ページ5つの HTML は変わらない。出典の点検の注記（PR の check-run）で4つの URL が「消えた」になっていない。スマホ 390×660 の1画面めは今と同じ（main のビルドと画素までくらべる）。楽天の商品の棚と「PR」・クレジットの場所は変わらない
- 決まったこと：連絡 C-029（12/7）「量より濃さ」の「1ページを濃くする（調べて確かめた情報）」と「字数を満たすための書き足しはしない」（claude/common-tasks.md・claude/sodatsu-spec.md）。今のページの捨て方は「最後まで使い切ってから捨てます」（NITE）の1文だけで、何ごみの日か・使い切れないときがない（12/14 の補充で main 5c6f1d9 を読んだ）。品目ページは AdSense なし・楽天以外へのリンクなし（出典は名前だけ）・「おすすめ」「最安値」「定価」は使わない（CLAUDE.md の「データの決まり」）。出典の about にない事実は書かない（引き継ぎ claude/machi-handoff.md の「大事な決めごと」）。中身は 12/14 の補充で4つのページを開いて確かめたもの
- 迷ったら：4つの街の出し方は「たとえば」として並べ、「どこでもこう」と言い切らない（出し方は街でちがう、で結ぶ）。自治体どうしをくらべて「どこがよい」とは書かない。ガス抜きの手順（キャップの使い方・音の確かめ方）はくわしく書かない（1文まで。火を使う作業をすすめる書き方にしない）。電話番号・持ちこむ施設の名前・収集車の値段は書かない。スプレー缶とライターのことは書かない（このページはボンベだけ）。期限（製造から約7年など）は今の「置き場所と入れかえ」の数（items.yml の kigen_bombe）のままで、新しく書かない。h2 の数はこれより増やさない（節は1つ）。4つのうち開けない・題や中身が変わっていたものは、その資料と、それだけにある文を足さずに進める（2つより少なくなったら節は足さずに止めて PR の本文に書く）。出典の点検で 403（断られた）が出たものは、手元で開けたならそのまま
- 読むファイル：CLAUDE.md・src/pages/hinmoku.mjs の `T.gas`・data/sources.yml の nite-bombe と nishinomiya-battery の形・tests/honbun-pages.test.mjs の /hinmoku/gas/ の所
- マージ：する
- 足した：育てる山の補充（自動・2026-12-14）

### [ ] 地震の前に足すもの（/sonae/jishin/）に「器具のえらび方と置き方」の節（東京消防庁の家具転対策ハンドブック・目黒区）
- やること：次の2つの公的な資料を開いて確かめ、data/sources.yml に足す（kind: sonae・title は開いた資料の題そのまま・checked は開いた日・about に下の中身だけ）。①`tfd-kaguten` 東京消防庁（防災部 震災対策課）「家具転対策ハンドブック」（PDF https://www.tfd.metro.tokyo.lg.jp/content/000010472.pdf 。令和6年1月）：近年の地震でけがをした人の約3〜5割は家具類の転倒・落下・移動が原因／L型金具で壁の間柱などにネジでとめるのがいちばん効果が高い／ポール式は天井に強さが要り、家具の奥の両はしにつける／ストッパー式・粘着マット式は1つだけでは効果が小さく、大きな家具には向かない／ポール式とストッパー式（かマット式）を組み合わせると効果が上がり、壁に穴をあけられないときも2つの組み合わせでL型金具に近い効果が期待できる／2段に重ねた家具は上下をつないでから固定する／寝る所・座る所には家具をなるべく置かず、置くなら背の低いもの／出入口や通り道に倒れやすい家具を置かない／重い物を下に入れて重心を低くする／おおむね10階以上では長周期地震動で家具が動くので、移動を防ぐ対策も要る。②`meguro-kaguten` 目黒区「家具類の転倒・落下・移動防止対策をしましょう」（https://www.city.meguro.tokyo.jp/bousai/bousaianzen/bousai/kaguten.html 。防災課・2024-08-09 更新）：家具が倒れると、けが・出入口をふさいで逃げ道がなくなる・ストーブなどの上に倒れて火事の3つの危険／観音開きの戸棚はかんぬきなどで中身が飛び出さないように／キャスターつきの家具は滑り止め／寝室では頭の上に物が落ちてこないか確かめ、ベッドに向けて家具を置かない／玄関は逃げ道なので物を置かない。/sonae/jishin/（`src/pages/sonae-yomimono.mjs` の path '/sonae/jishin/' の body）の「家具とガラス」の節のあと・「火事を防ぐ」の h2 の前に、h2「器具のえらび方と置き方」の節（段落2〜3つ）を足し、data/items.yml の jishin の sources に2つの id を足す。中身は、(a) けがの原因の割合（約3〜5割・東京消防庁）を1文、(b) 器具の強さのちがいと組み合わせ（L型金具／ポール式＋ストッパー式かマット式）、(c) 置き方（寝る所・出入口・重い物を下）と高い階の移動の対策は1文
- できあがりの条件：`npm run check` が緑（`ALLOW_MISSING_HINAN_LIST=1 npm run check`）。tests/sonae-yomimono.test.mjs に1つ足す（今の `sp.find((p) => p.path === …)` の形をまねる）：/sonae/jishin/ に h2「器具のえらび方と置き方」が1つ・「家具とガラス」より後ろで「火事を防ぐ」より前・2つの id が出典に並ぶ・節の中に外へのリンク（`<a href="http`）がない。ほかの読みもののページの HTML は変わらない。出典の点検の注記で2つの URL が「消えた」になっていない。スマホ 390×660 の1画面めは今と同じ（main のビルドと画素までくらべる）。`node scripts/honbun.mjs dist --pages` の /sonae/jishin/ の地の文が今より減らない
- 決まったこと：連絡 C-029（12/7）「量より濃さ」の「1ページを濃くする（調べて確かめた情報）」と「字数を満たすための書き足しはしない」（claude/common-tasks.md・claude/sodatsu-spec.md）。今の「家具とガラス」は「転倒防止の金具で壁や天井に固定します」の1文だけで、どの器具がどれだけ効くか・どこに置くかがない（12/14 の補充で main 5c6f1d9 を読んだ）。出典の about にない事実は書かない（引き継ぎ claude/machi-handoff.md の「大事な決めごと」）。防災はあおらない（CLAUDE.md）。中身は 12/14 の補充で2つの資料を開いて確かめたもの
- 迷ったら：「約3〜5割」は資料の言い方のまま1回だけ（地震ごとの数は書かない）。器具の商品名・メーカー・値段・取りつけの手順は書かない。目黒区の器具のあっせんや区の助成は書かない（その街の人だけの話のため）。資料の「おすすめ」を写さない（「組み合わせると効果が上がる」と事実で書く）。キッチン・リビングの小物（食器の重ね方・鉢など）は書かない（節が長くなるため。1つの節に収める）。マンションのページ（/sonae/mansion/）・一戸建てのページ（/sonae/ikkodate/）の「家具」の文はさわらない。2つのうち①が開けない・中身が変わっていたら、この節は足さずに止めて PR の本文に書く（①が芯のため）。②だけ開けないときは、②だけにある文を足さずに進める
- 読むファイル：CLAUDE.md・src/pages/sonae-yomimono.mjs の '/sonae/jishin/'・data/items.yml の jishin・data/sources.yml の tfd-jishin の形・tests/sonae-yomimono.test.mjs
- マージ：する
- 足した：育てる山の補充（自動・2026-12-14）

### [ ] 在宅避難の備え（/sonae/zaitaku-hinan/）に「家で過ごす人も避難所で受け取れるもの」の節（内閣府の事務連絡・千葉市・名古屋市）
- やること：次の3つの公的な資料を開いて確かめ、data/sources.yml に足す（kind: sonae・title は開いた資料の題そのまま・checked は開いた日・about に下の中身だけ）。①`naikaku-zaitaku-busshi` 内閣府（防災担当）の事務連絡「在宅避難者への物資・情報等の提供について」（PDF https://www.bousai.go.jp/oyakudachi/pdf/siryo_41.pdf 。令和元年10月23日・令和元年台風第19号のとき）：家で避難生活を送る人が避難所に取りに来たときも、避難所で配っている食料・水などの物資（おむつ・生理用品・乳児用ミルクも）を渡す／医師や保健師などの健康相談も同じ／住まいや生活環境の情報も伝える。②`chiba-hinansha-card` 千葉市「避難時は避難者カードを登録しましょう」（https://www.city.chiba.jp/sogoseisaku/kikikanri/bosai/hinansya-card.html 。防災対策課・2026-09-03 更新）：家が安全なら在宅避難でもよい（分散避難の1つ）／指定避難所のほかに避難していても、そのことを避難所で登録すれば支援物資の配給を受けられる／避難者カードは指定避難所でもらえ、ページからも取り出せる。③`nagoya-zaitaku` 名古屋市「在宅避難のすすめ　新型コロナウイルス感染症を踏まえた災害時の行動をチェック！」（PDF https://www.city.nagoya.jp/naka/cmsfiles/contents/0000145/145035/zaitaku.pdf 。作成は防災危機管理局 地域防災室）：在宅避難をしていても、避難所で避難者登録をすれば、原則として避難所で食料などの支給を受けられる。/sonae/zaitaku-hinan/（`src/pages/sonae-yomimono.mjs` の path '/sonae/zaitaku-hinan/' の body）の「何日分か」の節のあと・「まちがえやすいところ」の h2 の前に、h2「家で過ごす人も避難所で受け取れるもの」の節（段落2つほど）を足し、data/items.yml の zaitaku の sources に3つの id を足す。中身は、(a) 在宅避難でも避難所で物資や情報を受け取れる（内閣府の事務連絡の言い方で、どんな物資か）、(b) 受け取るには避難所で登録する例がある（千葉市の避難者カード・名古屋市の避難者登録）ので、住んでいる市区町村の案内で確かめる、(c) それでも家に置いた備えで過ごすのが前提である今の文（「在宅避難は、家に置いた水や食事で過ごすことが前提です」）とつながる1文
- できあがりの条件：`npm run check` が緑（`ALLOW_MISSING_HINAN_LIST=1 npm run check`）。tests/sonae-yomimono.test.mjs に1つ足す（今の `sp.find((p) => p.path === …)` の形をまねる）：/sonae/zaitaku-hinan/ に h2「家で過ごす人も避難所で受け取れるもの」が1つ・「何日分か」より後ろで「まちがえやすいところ」より前・3つの id が出典に並ぶ・節の中に外へのリンク（`<a href="http`）がない。ほかの読みもののページの HTML は変わらない。出典の点検の注記で3つの URL が「消えた」になっていない。スマホ 390×660 の1画面めは今と同じ（main のビルドと画素までくらべる）。`node scripts/honbun.mjs dist --pages` の /sonae/zaitaku-hinan/ の地の文が今より減らない
- 決まったこと：連絡 C-029（12/7）「量より濃さ」の「1ページを濃くする（調べて確かめた情報）」と「字数を満たすための書き足しはしない」（claude/common-tasks.md・claude/sodatsu-spec.md）。今のページは家に置く備えだけで、家で過ごす人が避難所から何を受け取れるかがない（12/14 の補充で main 5c6f1d9 を読んだ）。指定避難所の言葉は /sonae/hinanbasho/ の言い方のまま（国土地理院・防災庁の言葉・items.yml の hinanbasho の注）。出典の about にない事実は書かない（引き継ぎ claude/machi-handoff.md の「大事な決めごと」）。防災はあおらない（CLAUDE.md）。中身は 12/14 の補充で3つの資料を開いて確かめたもの
- 迷ったら：「必ず受け取れる」と言い切らない（内閣府は「取りに来たとき」・名古屋市は「原則」の言い方のまま）。登録のしかたは街でちがう、で結び、「どこでも登録が要る」と書かない。避難者カードの書き方・取り出し先のリンクは書かない（外へのリンクを置かない・出典は名前だけ）。在宅避難にしてよいかの判断は書かない（今のページのいちばん下の1行「家にいてよいかは、市区町村の案内と…」のまま）。「指定避難所」へのリンクを足すなら <a href="/sonae/hinanbasho/">指定緊急避難場所と指定避難所のちがい</a> の1つだけ（名前と URL は `YOMIMONO` の key 'hinanbasho' から入れる）。名古屋市の資料にある感染症の対策と「7日分」は書かない（日数は items.yml の days のまま）。①が開けない・中身が変わっていたら、この節は足さずに止めて PR の本文に書く（①が芯のため）。②③が開けないときは、その資料と、それだけにある文を足さずに進める
- 読むファイル：CLAUDE.md・src/pages/sonae-yomimono.mjs の '/sonae/zaitaku-hinan/' と YOMIMONO・data/items.yml の zaitaku・data/sources.yml の chiba-zaitaku の形・tests/sonae-yomimono.test.mjs
- マージ：する
- 足した：育てる山の補充（自動・2026-12-14）

### [ ] 備蓄の量のめやす（/sonae/bichiku/）に「ペットのいる家」の節（宮城県・環境省・北海道の案内）
- やること：次の3つの公的なページを開いて確かめ、data/sources.yml に足す（kind: sonae・publisher は県名か省の名前・title は開いたページの題そのまま・checked は開いた日・about に下の中身だけ）。①`miyagi-pet` 宮城県「ペットの災害対策について」（https://www.pref.miyagi.jp/soshiki/shoku-k/pet_bousai.html 。食と暮らしの安全推進課・2026-09-25 掲載）：ペットの水とフードは少なくとも5日分、できれば7日分以上／優先度の高いもの：療法食や薬、キャリーバッグやケージ、予備の首輪とリード、ペットシーツ・トイレ用品、食器／首輪と迷子札をつけ、マイクロチップと二重に／キャリーバッグやケージに慣らす。②`env-pet` 環境省「ペットの災害対策」（https://www.env.go.jp/nature/dobutsu/aigo/1_law/disaster.html ）：水や食料を十分に用意し、常備薬も用意する／キャリーバッグやケージに入ることに慣れさせる／同行避難は、ペットといっしょに避難すること。③`hokkaido-pet` 北海道「ペット動物の災害対策について」（https://www.pref.hokkaido.lg.jp/ks/skn/aigo/saigai.html 。自然環境課・2024-04-13 更新）：ライフラインが止まっても数日しのげるよう備蓄する／迷子札やマイクロチップなどの身元の表示／動物を受け入れる避難所を前に確かめる。data/items.yml に、`yohairyo_days` の形をまねて `pet_days`（min: 5・better: 7。注に「宮城県のペットの水とフード」）と `pet_sources: [miyagi-pet, env-pet, hokkaido-pet]` を足す。/sonae/bichiku/（`src/pages/sonae.mjs` の path '/sonae/bichiku/' の body）の「高齢の家族や小さな子どもがいる家」の節のあと・「めやすが2つある理由」の h2 の前に、h2「ペットのいる家」の節（段落2つほど）を足し、出典の一覧（`sourceList([...new Set([...])])`）に `...items.pet_sources` を足す。中身は、(a) ペットの水とフードは人の分とは別に数え、少なくとも `pet_days.min` 日分・できれば `pet_days.better` 日分以上（宮城県。数は items.yml から差しこむ）、(b) フードと水のほかに優先して置くもの（薬や療法食・キャリーバッグかケージ・トイレ用品）と、迷子札やマイクロチップ（宮城県・北海道）、(c) ペットを受け入れる避難所かは前に市区町村で確かめる（北海道・環境省）
- できあがりの条件：`npm run check` が緑（`ALLOW_MISSING_HINAN_LIST=1 npm run check`）。tests/honbun-pages.test.mjs に1つ足す（今の `sonaePages({ cc, items, sources }).find((p) => p.path === '/sonae/bichiku/')` の形をまねる）：h2「ペットのいる家」が1つ・「高齢の家族や小さな子どもがいる家」より後ろで「めやすが2つある理由」より前・3つの id が出典に並ぶ・節の中に外へのリンク（`<a href="http`）がない・節の中の日数が items.yml の pet_days と同じ（items.yml の数を変えるとページも変わる）。早見表・計算・説明文（description）・「この人数で…」の行は変わらない。出典の点検の注記で3つの URL が「消えた」になっていない。スマホ 390×660 の1画面めは今と同じ（main のビルドと画素までくらべる）
- 決まったこと：連絡 C-026 ①「答えのページに、答えに関する中身・調べて確かめた情報を足す」（claude/common-tasks.md・/sonae/bichiku/ は search-data-machi.md の 11/11 の回で表示の多い備えのページ）と連絡 C-029（12/7）「量より濃さ」の「1ページを濃くする」（claude/sodatsu-spec.md）。今のページは人の量だけで、ペットのいる家の分がない（12/14 の補充で main 5c6f1d9 を読んだ）。備えの数字は data/items.yml の1か所だけ・本文に数字を直接書かない（CLAUDE.md の「データの決まり」）。出典の about にない事実は書かない（引き継ぎ claude/machi-handoff.md の「大事な決めごと」）。中身は 12/14 の補充で3つのページを開いて確かめたもの
- 迷ったら：ペットの水やフードの量（1日何g・何mL）は書かない（3つの資料にない）。犬と猫で分けた書き方・しつけの方法・ワクチンは書かない（備えの量のページなので、置く物と日数だけ）。人の早見表の計算・防災カルテ・チェックリストにペットを足さない（この項目は節だけ）。「同行避難」は環境省の言い方で1回だけ。避難所でペットをどう過ごさせるかは書かない（市区町村の案内へ、で結ぶ）。「安心」「ぜひ」「おすすめ」は使わない。①が開けない・5日分と7日分の言い方が変わっていたら、日数の文を足さずに止めて PR の本文に書く（①が日数の芯のため）。②③が開けないときは、その資料と、それだけにある文を足さずに進める
- 読むファイル：CLAUDE.md・src/pages/sonae.mjs の '/sonae/bichiku/'・data/items.yml の yohairyo_days と yohairyo_sources・data/sources.yml の nerima-yohairyo の形・tests/honbun-pages.test.mjs の /sonae/bichiku/ の所
- マージ：する
- 足した：育てる山の補充（自動・2026-12-14）

### [ ] 車の大雪の備え（/sonae/kuruma-taisetsu/）に「車の中で待つとき」の節（福島県・山形県庄内総合支庁・北海道警察の案内）
- やること：今ある出典 `fukushima-ooyuki`（福島県「大雪に備えましょう！」・災害対策課・2025-01-01 更新）を開き直して checked をその日にし、about に「立ち往生したら、排気ガスが車内にたまることがあるのでエンジンを切る。やむを得ずエアコンで暖をとるときは、マフラーが雪でふさがっていないか定期的に確かめ、換気もする」を足す。次の2つを開いて確かめ、data/sources.yml に足す（kind: sonae・title は資料に題がないので null・checked は開いた日・about に下の中身だけ）。①`yamagata-shonai-yuki` 山形県 庄内総合支庁 建設部 道路計画課の資料（PDF https://www.pref.yamagata.jp/documents/50090/jifubukisonaeteimasuka.pdf 。見出し「雪道「もしも」の備え」。about に見出しを書く）：マフラーが雪に埋まると排気が車内に逆流し、一酸化炭素中毒のおそれ／マフラーのまわりを除雪し、窓をあけて換気する／積むもの：スコップ・軍手・長靴・懐中電灯・スノーブラシ・防寒着・タイヤチェーン・ブースターケーブル・けん引ロープ。②`hokkaido-police-tachioujo` 北海道警察 深川警察署の資料（PDF https://www.police.pref.hokkaido.lg.jp/00ps/fukagawa-syo/kakuka/08_chiiki/803_keihatu/pdf/fuyumichi_tachioujyou.PDF 。publisher は「北海道警察」）：排気口が雪でふさがれていないか確かめる／車が雪に埋もれたら窓を少しあけてエンジンを止める／ハザードランプと前照灯をつけて、止まっている車がいることを知らせる／携帯電話を持ち、なるべく車の外に出ずに天候の回復や救助を待つ／積むもの：防寒着・長靴・手袋・スコップ・けん引ロープ・非常食・水・毛布・携帯電話の充電器。/sonae/kuruma-taisetsu/（`src/pages/sonae-soto.mjs` の kuruma の body）の「寒さと水・食べ物・トイレ」の節のあと・「燃料」の h2 の前に、h2「車の中で待つとき」の節（段落2つほど）を足し、data/items.yml の kuruma の sources に2つの id を足す。中身は、(a) マフラーが雪でふさがると排気が車内に入り一酸化炭素中毒のおそれ・エンジンは切る（福島県・北海道警察）、(b) やむを得ず暖房を使うときはマフラーのまわりの雪をこまめにどけ、窓をあけて換気する（福島県・山形県）、(c) ハザードランプと前照灯で止まっていることを知らせ、なるべく車の外に出ない（北海道警察）。節の中で物の名前を出すときは、今の「寒さと水・食べ物・トイレ」と重ならないもの（携帯電話の充電器）だけにする
- できあがりの条件：`npm run check` が緑（`ALLOW_MISSING_HINAN_LIST=1 npm run check`）。tests/sonae-soto.test.mjs に1つ足す（今の `page('/sonae/kuruma-taisetsu/').body` の形をまねる）：h2「車の中で待つとき」が1つ・「寒さと水・食べ物・トイレ」より後ろで「燃料」より前・2つの新しい id が出典に並ぶ・節の中に外へのリンク（`<a href="http`）がない。今ある「車のページは数字を出さない」テスト（`nums(page('/sonae/kuruma-taisetsu/').body)` が空）がそのまま通る。/sonae/kitaku-konnan/ の HTML は変わらない。出典の点検の注記で2つの URL が「消えた」になっていない。スマホ 390×660 の1画面めは今と同じ（main のビルドと画素までくらべる）
- 決まったこと：連絡 C-029（12/7）「量より濃さ」の「1ページを濃くする（調べて確かめた情報）」と「字数を満たすための書き足しはしない」（claude/common-tasks.md・claude/sodatsu-spec.md）。今のページは積む物だけで、エンジンと換気のことはいちばん下の1行で福島県のページへ送っているだけ（12/14 の補充で main 5c6f1d9 を読んだ）。車のページは数字を出さない（data/items.yml の kuruma の注「積んでおく量の目安を公的な資料で確かめていないため」）。防災はあおらない（「今すぐ」「手遅れ」を使わない・CLAUDE.md）。出典の about にない事実は書かない（引き継ぎ claude/machi-handoff.md の「大事な決めごと」）。中身は 12/14 の補充で3つの資料を開いて確かめたもの
- 迷ったら：一酸化炭素の濃さや何分で危ないかの数は書かない（3つの資料になく、車のページは数字を出さない）。JAF・自動車メーカー・ニュースの記事は出典にしない（公的な資料だけ）。「死に至る」のような強い言葉は使わず、「中毒のおそれ」と1文で。いちばん下の「立ち往生したときのエンジンや換気のことは、福島県など…」の1行は、節を足したあとも残す（言い方は変えない）。積む物の一覧を2回並べない（今の節と重なる物は書かない）。①②の PDF の発行元は資料の中と URL のどちらかで確かめた名前のまま。2つのうち開けないものは、その資料と、それだけにある文を足さずに進める（福島県と合わせて2つより少なくなったら、節は足さずに止めて PR の本文に書く）
- 読むファイル：CLAUDE.md・src/pages/sonae-soto.mjs の kuruma・data/items.yml の kuruma・data/sources.yml の fukushima-ooyuki と mlit-ooyuki の形・tests/sonae-soto.test.mjs
- マージ：する
- 足した：育てる山の補充（自動・2026-12-14）
