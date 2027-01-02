export type ArticleCategory = "petit-news" | "new-machine-news" | "column";

export type ArticleMeta = {
  slug: string;
  title: string;
  description: string;
  category: ArticleCategory;
  publishedAt: string;
  updatedAt?: string;
  heroImage: string;
  // 新台NEWS用。導入日を過ぎるとトップの「注目の新台NEWS」から自動で外れる。
  releaseDate?: string;
  // 導入後、記事冒頭の案内からリンクする機種ページ。
  releasedMachineSlug?: string;
};

// 日本時間で導入日当日以降なら導入済み。
export function isReleased(article: Pick<ArticleMeta, "releaseDate">): boolean {
  if (!article.releaseDate) return false;
  const todayJst = new Date(Date.now() + 9 * 60 * 60 * 1000).toISOString().slice(0, 10);
  return todayJst >= article.releaseDate;
}

export const ARTICLE_CATEGORY_INFO: Record<
  ArticleCategory,
  { label: string; description: string; path: string }
> = {
  "petit-news": {
    label: "プチニュース",
    description: "既存機種の新解析・SNSで話題になっている出来事など、気になる最新情報をまとめています。",
    path: "/articles/petit-news",
  },
  "new-machine-news": {
    label: "注目の新台NEWS",
    description: "検定通過・公式特報など、今後登場が期待される注目機種の最新情報をまとめています。",
    path: "/articles/new-machine-news",
  },
  column: {
    label: "実践記録・コラム",
    description: "運営者自身の実践記録や失敗談、コラムを掲載しています。",
    path: "/articles/columns",
  },
};

// 新しい記事を公開したら、この配列へ1件追加する。
// 本文は各記事の app/articles/<slug>/page.tsx に独立して存在し、ここでは一覧表示用のメタデータだけを管理する。
export const articles: ArticleMeta[] = [
  {
    slug: "maruhan-shinjuku-toho-ganjitsu-degami-sns-topic",
    title: "マルハン新宿東宝ビル店、元日の総差枚約189万枚｜664台の出玉データがSNSで話題",
    description:
      "2027年1月1日、マルハン新宿東宝ビル店の全664台分の公開台データが集計アカウントの投稿でXで話題になっています。総差枚+1,895,500枚・勝率524/664（約78.9%）という結果と、話題になった機種を整理します。「全台が設定6だった」という情報はSNS上の推測であり、店舗側の公式発表ではありません。",
    category: "petit-news",
    publishedAt: "2027-01-02",
    heroImage: "/images/articles/maruhan-shinjuku-toho-ganjitsu-degami-sns-topic.webp",
  },
  {
    slug: "2026-furikaeri-yoku-yomareta-top5",
    title: "2026年振り返り｜ワンチャンくんでよく読まれたパチスロ記事TOP5",
    description:
      "2026年にワンチャンくんでよく読まれた記事を、アクセス数の多い順に5本紹介します。モンキーターンREDの導入日、獣王や東京喰種の冷遇説、バジリスク4の設定差の話題などを振り返ります。",
    category: "column",
    publishedAt: "2026-12-31",
    heroImage: "/images/articles/2026-furikaeri-yoku-yomareta-top5.webp",
  },
  {
    slug: "koihime2-comiket109-tenji-sns-topic",
    title: "スマスロ戦国†恋姫2がコミケ109で最速展示｜藤商事が公式告知",
    description:
      "藤商事がコミックマーケット109の企業ブースNo.1122で「スマスロ 戦国†恋姫2」を最速展示すると公式Xで告知しました。展示のみで試打は不可、18歳以上が対象です。会期とブースの内容を整理します。",
    category: "petit-news",
    publishedAt: "2026-12-30",
    heroImage: "/images/articles/koihime2-comiket109-tenji-sns-topic.webp",
  },
  {
    slug: "hidan-no-aria-donyu-kokuchi-sns-topic",
    title: "スマスロ緋弾のアリア～緋緋神降臨～は2027年1月12日から順次導入｜藤商事が公式告知",
    description:
      "藤商事の開発ブログ「開発室の独り言」が2026年12月28日、「スマスロ緋弾のアリア～緋緋神降臨～」は2027年1月12日から順次導入されると改めて告知しました。告知で分かることと、まだ分からないことを整理します。",
    category: "petit-news",
    publishedAt: "2026-12-28",
    heroImage: "/images/articles/hidan-no-aria-donyu-kokuchi-sns-topic.webp",
  },
  {
    slug: "pachislot-taisho-2026-kabaneri-sns-topic",
    title: "キングオブパチンコ・パチスロ大賞2026結果発表｜カバネリ 海門決戦がパチスロ部門1位",
    description:
      "パチマガスロマガMobile公式Xが2026年12月25日、ファン投票「キングオブパチンコ・パチスロ大賞2026」の結果を発表しました。パチスロ部門1位は「スマスロ甲鉄城のカバネリ 海門（うなと）決戦」。PiDEA AWARDやP-WORLDアワードとの違いも含めて整理します。",
    category: "petit-news",
    publishedAt: "2026-12-26",
    heroImage: "/images/articles/pachislot-taisho-2026-kabaneri-sns-topic.webp",
  },
  {
    slug: "garo-freeze-isomaru-sns-topic",
    title: "スマスロ『牙狼』でフリーズの話をした直後にフリーズ発生｜いそまる氏の実戦映像が話題",
    description:
      "ホールで「牙狼のフリーズの契機って何だろう」と話していた直後、話していた本人の台でフリーズが発生する映像がXで話題になっています。人気実戦者・いそまる氏の様子を撮影した投稿で確認できる内容を整理しました。",
    category: "petit-news",
    publishedAt: "2026-12-27",
    heroImage: "/images/articles/garo-freeze-isomaru-sns-topic.webp",
  },
  {
    slug: "slot-cabinet-gta5-amusement-sns-topic",
    title: "スロット風筐体でGTA5が動作？ SNSで話題に｜アミューズメント用との指摘も",
    description:
      "「パチスロ機にWindowsを入れてGTA5を操作できるようにした」と紹介するXの投稿が2026年12月23日に公開され、約17.4万回表示されています。返信では「アミューズメント向けの筐体では」という指摘も。投稿で言われていることと、確認できたことを分けて整理します。",
    category: "petit-news",
    publishedAt: "2026-12-25",
    heroImage: "/images/articles/slot-cabinet-gta5-amusement-sns-topic.webp",
  },
  {
    slug: "twin-angel-2-setting-analysis-update-sns-topic",
    title: "ツインエンジェル2、設定判別解析を大幅更新｜小役・超MB・サミートロフィーなど判明",
    description:
      "解析サイト「ちょんぼりすた」の管理人が2026年12月22〜23日、「スマスロ快盗天使ツインエンジェル2」の設定判別情報を大幅更新したとXで紹介し、1,000件超のいいねを集めています。小役確率・特殊ボーナス昇格率・サミートロフィーの出現率など、追加された項目を整理します。",
    category: "petit-news",
    publishedAt: "2026-12-23",
    heroImage: "/images/articles/twin-angel-2-setting-analysis-update-sns-topic.webp",
  },
  {
    slug: "basilisk-4-shonichi-data-sns-topic",
    title: "スマスロ バジリスク4、導入初日の大量データが話題｜ある店舗の推定設定6情報と94店の天井狙い目試算",
    description:
      "2026年12月21日に導入された「スマスロ バジリスク～甲賀忍法帖～Ⅳ」の初日データがXで話題です。ある店舗の全53台が「推定設定6」だったという情報と、94店舗・725台を調べた狙い目の試算を、それぞれ別の話として整理します。",
    category: "petit-news",
    publishedAt: "2026-12-22",
    heroImage: "/images/articles/basilisk-4-shonichi-data-sns-topic.webp",
  },
  {
    slug: "tokyo-ghoul-arima-judgment-setting-diff-sns-topic",
    title: "スマスロ東京喰種｜有馬貴将ジャッジメントの突破率・成功期待度に設定差",
    description:
      "スマスロ東京喰種の上位CZ『有馬貴将ジャッジメント』は、最終ゲームの成立役別突破率と成功期待度（設定1で61.2%、設定6で71.9%）に設定差があります。ちょんぼりすた・なな徹・一撃の3媒体で数値が一致しており、現時点で確認できていることを整理しました。",
    category: "petit-news",
    publishedAt: "2026-12-20",
    heroImage: "/images/articles/tokyo-ghoul-arima-judgment-setting-diff-sns-topic.webp",
  },
  {
    slug: "basilisk-4-ichimaiyaku-settei-sa-sns-topic",
    title: "バジリスク4「1枚役に特大設定差」投稿が30万表示超｜公開解析では全設定共通",
    description:
      "2026年12月19日、スマスロ バジリスク～甲賀忍法帖～Ⅳの「1枚役に特大設定差」とする投稿がXで30万回以上表示されました。一方、一撃とちょんぼりすたの公開解析では1枚役は全設定共通とされています。投稿の主張と公開解析を照合し、現時点で確認できることとできないことを整理します。",
    category: "petit-news",
    publishedAt: "2026-12-19",
    heroImage: "/images/articles/basilisk-4-ichimaiyaku-settei-sa-sns-topic.webp",
  },
  {
    slug: "maou-gakuin-pv-raise-sns-topic",
    title: "「L魔王学院の不適合者」PV第1弾公開｜新システム『RAISE』搭載、2027年3月登場",
    description:
      "スパイキーの新機種「L魔王学院の不適合者」のプロモーションムービー第1弾が公開され、新システム『RAISE』の搭載と2027年3月の導入予定が判明しました。12月12日の検定通過記事の続報として、PVで確認できる範囲の情報と、まだ確認できていないことを整理します。",
    category: "petit-news",
    publishedAt: "2026-12-19",
    heroImage: "/images/articles/maou-gakuin-pv-raise-sns-topic.webp",
  },
  {
    slug: "vcr-story-hotaru-no-hikari-sax-sns-topic",
    title: "閉店の「蛍の光」がサックス生演奏｜VCR STORYのゲーム内パチスロ店が話題",
    description:
      "配信イベント「VCR STORY」のゲーム内パチスロ店で、閉店時に「蛍の光」が電子サックスで生演奏される場面がXで話題になっています。実在のホールではなくゲーム内の出来事です。投稿で確認できる内容を整理しました。",
    category: "petit-news",
    publishedAt: "2026-12-17",
    heroImage: "/images/articles/vcr-story-hotaru-no-hikari-sax-sns-topic.webp",
  },
  {
    slug: "twin-angel-2-yome-freeze-sammy-answer-news",
    title: "ツインエンジェル2の嫁フリーズ、発生契機をサミー公式が回答｜MB中の白7揃いも抽選",
    description:
      "サミー公式の「開発ボイス」が2026年12月16日、スマスロ「快盗天使ツインエンジェル2」の嫁フリーズに関する質問への回答を公開しました。フリーズの発生契機は4つで、5号機と違い今作はMB中も白7揃いを抽選していると説明されています。公式ページの回答で確認できることを整理しました。",
    category: "petit-news",
    publishedAt: "2026-12-16",
    heroImage: "/images/articles/twin-angel-2-yome-freeze-sammy-answer-news.webp",
  },
  {
    slug: "pidea-award-2026-sao2-sns-topic",
    title: "PiDEA AWARD 2026 結果発表｜パチスロ部門はSAO2がゲーム性・出玉性能で二冠",
    description:
      "パチンコ・パチスロ情報サイトPiDEAの公式Xが、ファン1,128人の投票による「PiDEA AWARD 2026」の結果を発表し、話題になっています。パチスロ部門はスロット ソードアート・オンラインⅡがゲーム性・出玉性能の2部門で1位でした。投稿で確認できる結果を整理しました。",
    category: "petit-news",
    publishedAt: "2026-12-15",
    heroImage: "/images/articles/pidea-award-2026-sao2-sns-topic.webp",
  },
  {
    slug: "onimusha-issen-teaser-sns-topic",
    title: "スマスロ「鬼武者 一閃」予告映像公開｜新機軸「一閃システム」とは",
    description:
      "エンターライズが公式Xで新機種「スマートパチスロ 鬼武者 一閃」の予告映像を公開し、話題になっています。「新機軸“一閃システム”搭載」とだけ伝えられており、スペック・導入日は本稿執筆時点で未発表です。公式で分かったことを中心に整理しました。",
    category: "petit-news",
    publishedAt: "2026-12-15",
    heroImage: "/images/articles/onimusha-issen-teaser-sns-topic.webp",
  },
  {
    slug: "pachinko-data-koukai-kisei-news",
    title: "パチンコ・パチスロの出玉データ公開に新ルール｜広告宣伝ガイドライン第4版で何が変わる？",
    description:
      "ホール関係4団体が2026年12月11日に発出した「広告宣伝ガイドライン第4版」で、差枚数・スランプグラフなどの出玉データを店舗の建物外で公開することが禁止されました。法律改正ではなく業界団体の自主規制です。何が・いつから変わるのかを、初心者向けに中立に整理します。",
    category: "petit-news",
    publishedAt: "2026-12-14",
    heroImage: "/images/articles/pachinko-data-koukai-kisei-news.webp",
  },
  {
    slug: "twin-angel-2-yuri-kukan-stock-sns-topic",
    title: "スマスロ快盗天使ツインエンジェル2、有利区間切れでストック消滅？ 実戦報告が話題",
    description:
      "2026年12月7日に導入された「スマスロ 快盗天使ツインエンジェル2」で、差枚が大きく伸びた後にエンディングとなり、通常時へ戻ったという実戦報告がXで話題です。業界メディアの記事は約27万回、実戦動画の投稿は約17万回表示。報告されている内容と、公式に確認できていないことを整理します。",
    category: "petit-news",
    publishedAt: "2026-12-11",
    updatedAt: "2026-12-17",
    heroImage: "/images/articles/twin-angel-2-yuri-kukan-stock-sns-topic.webp",
  },
  {
    slug: "sengoku-otome-5-reel-lock-analysis-sns-topic",
    title: "スマスロ戦国乙女5の新解析まとめ｜ちょんぼりすた掲載のリールロック3段階・剣聖チャンス終了条件",
    description:
      "解析サイト「ちょんぼりすた」の管理人が2026年12月9日、「スマスロ戦国乙女5」の新しい解析情報をXで紹介し、約20万回表示されています。通常時のリールロック3段階濃厚演出、前兆中のハルルナプレミア、剣聖チャンスの終了条件、出陣チャンスの「隠れ乙女」について、投稿と解析ページで確認できる範囲を整理します。",
    category: "petit-news",
    publishedAt: "2026-12-10",
    heroImage: "/images/articles/sengoku-otome-5-reel-lock-analysis-sns-topic.webp",
  },
  {
    slug: "sao2-death-gun-week-sns-topic",
    title: "スマスロSAO2『デス・ガン撃破WEEK』開催中｜大都技研公式が毎日「撃破法則」を公開",
    description:
      "大都技研の公式X（@DAITOGIKEN_JP・@Daito_SABO）が、2026年12月7日〜14日の期間限定で「デス・ガン撃破WEEK」を開催。スマスロ『ソードアート・オンラインⅡ』の撃破数と、AT中の出現パターンを毎日1つずつ公開しています。公式発表の内容を中立に整理しました。",
    category: "petit-news",
    publishedAt: "2026-12-09",
    heroImage: "/images/articles/sao2-death-gun-week-sns-topic.webp",
  },
  {
    slug: "valvrave-harakiri-drive-14000-sns-topic",
    title: "革命機ヴァルヴレイヴで一撃14000枚？ ハラキリドライブの実戦動画が45万表示、Xで話題に",
    description:
      "2026年12月6日夜、Xで「ヴァルヴレイヴのハラキリドライブで一撃14000枚が確定する瞬間」とする実戦動画が投稿され、約45万回表示されています。投稿の内容と、確認できていないことを、中立に整理しました。",
    category: "petit-news",
    publishedAt: "2026-12-07",
    heroImage: "/images/articles/valvrave-harakiri-drive-14000-sns-topic.webp",
  },
  {
    slug: "maruhan-takajo-isomaru-asaichi-crowd-sns-topic",
    title: "マルハン高城店のいそまるさん来店で朝イチ大混雑｜抽選は930名で締め切り、周辺の渋滞や駐車を巡る投稿がXで話題に",
    description:
      "2026年12月6日、大分のマルハン高城店で19周年イベントとして行われたいそまるさんの実践来店。朝イチから大勢が並び、周辺の混雑や駐車を巡る投稿が広がっています。店舗の告知とXの投稿を、確認できる範囲で中立に整理しました。",
    category: "petit-news",
    publishedAt: "2026-12-06",
    heroImage: "/images/articles/maruhan-takajo-isomaru-asaichi-crowd-sns-topic.webp",
  },
  {
    slug: "magical-halloween-9-official-release-sns-topic",
    title: "コナミが「マジカルハロウィン９」を正式発表｜セット管理を継承、新状態「ドデカボゾーン」「心鬼闘祓」を搭載し導入は2027年3月予定",
    description:
      "コナミアミューズメントが2026年12月4日、スマスロ「マジカルハロウィン９」の発売を正式に発表しました。公式ニュースリリースで確認できるゲーム性の概要と導入時期、SNSで紹介されているスペック数値、まだ確認できていない情報を分けて整理します。",
    category: "petit-news",
    publishedAt: "2026-12-05",
    heroImage: "/images/articles/magical-halloween-9-official-release-sns-topic.webp",
  },
  {
    slug: "magical-halloween-9-teaser-pv-sns-topic",
    title: "「マジカルハロウィン９」ティザーPV公開｜20周年記念タイトル、機種名が判明し筐体画像も話題に",
    description:
      "コナミアミューズメント公式が2026年12月4日、スマスロ「マジカルハロウィン９」のティザーPVを公開しました。12月1日の記事で「機種名は未公表」だった新タイトルの名前が判明した形です。公式投稿で確認できること、筐体画像への反応、検定通過の報告、まだ発表されていない情報を分けて整理します。",
    category: "petit-news",
    publishedAt: "2026-12-04",
    heroImage: "/images/articles/magical-halloween-9-teaser-pv-sns-topic.webp",
  },
  {
    slug: "koukaku-tachikoma-7200-sns-topic",
    title: "スマスロ攻殻機動隊「タチコマ大暴走」で+7200枚？｜実戦画像が42万表示、「この記録超えれる方いますか」と話題",
    description:
      "2026年11月29日、スマスロ攻殻機動隊の画面に「TOTAL +7200」と表示された実戦画像がXに投稿され、約42万回表示されています。投稿で確認できることと、電脳RUSHの公開されている仕様、SNSの反応を分けて整理します。",
    category: "petit-news",
    publishedAt: "2026-12-02",
    heroImage: "/images/articles/koukaku-tachikoma-7200-sns-topic.webp",
  },
  {
    slug: "goul-enen-3700-column",
    title: "「今日は行かないでおこう」と3回唱えた日に、東京喰種と炎炎で3700枚出た話",
    description:
      "「今日は行かないでおこう」と自問自答した末に、気づけばいつものホールへ。東京喰種のバトル天井、初打ちの炎炎ノ消防隊2で上位ATに遅れて気づく事件を経て、最後は残り4枚から有馬に勝利した実践記録です。",
    category: "column",
    publishedAt: "2026-12-02",
    heroImage: "/images/articles/goul-enen-3700-column.webp",
  },
  {
    slug: "magical-halloween-new-title-sns-topic",
    title: "マジカルハロウィン新タイトルが型式試験の「本命スペック」に適合｜コナミ公式「今度のマジハロは超デカい」、機種名は未公表",
    description:
      "コナミアミューズメント公式が2026年11月30日、パチスロ「マジカルハロウィン」シリーズの新タイトルが型式試験の本命スペックに適合したとXで発表しました。「今度のマジハロは超デカい」というコメントと「マジカルハロウィン20周年」のハッシュタグが添えられていますが、機種名・導入時期・スペックの詳細はまだ公表されていません。公式投稿の内容と、Xでの反応を分けて整理します。",
    category: "petit-news",
    publishedAt: "2026-12-01",
    heroImage: "/images/articles/magical-halloween-new-title-sns-topic.webp",
  },
  {
    slug: "excel-japan-tekken6-shuushi-sns-topic",
    title: "エクセルジャパン班長が鉄拳6の収支を公開｜58,508件・約9,780万円と本人が報告",
    description:
      "エクセルジャパン班長のまるこーさんが2026年10月25日、スマスロ鉄拳6の収支として件数58,508件・収支97,802,144円・機械割104.130%をXに投稿しました。本人が公開した数値と、確認できていること・できていないこと、当サイトの鉄拳6の狙い目との関係を整理しました。",
    category: "petit-news",
    publishedAt: "2026-10-27",
    heroImage: "/images/articles/excel-japan-tekken6-shuushi-sns-topic.webp",
  },
  {
    slug: "juoh-setting6-sinking-sns-topic",
    title: "獣王「設定6でも大きく沈む」実戦報告が話題｜“冷遇”説はどこまで確認できる？",
    description:
      "スマスロ獣王の設定6とする実戦報告（逆万枚・7〜8000ゲームの冷遇）がXで話題に。ちょんぼりすた・なな徹では冷遇区間の記載は確認できず（11/27再確認）、単発後のSP高確の有無や設定別の初当り確率・機械割と合わせて、個人の報告と確認できる情報を分けて整理します。",
    category: "petit-news",
    publishedAt: "2026-10-12",
    updatedAt: "2026-11-27",
    heroImage: "/images/articles/juoh-setting6-sinking-sns-topic.webp",
  },
  {
    slug: "sankyo-monogatari-senkou-eizou-sns-topic",
    title: "Lパチスロ もののがたり先行映像が話題｜「からくり×ヴヴヴ？」との声も、スペック情報は未確認",
    description:
      "SANKYOは2026年10月7日、新台「Lパチスロ もののがたり」の先行映像を公開しました。Xではホールアカウントが「純増7枚」「からくり×ヴヴヴ的」などと投稿して25万表示を集めています。公式で確認できていることと、SNS上の未確認情報を分けて整理しました。",
    category: "petit-news",
    publishedAt: "2026-10-09",
    heroImage: "/images/articles/sankyo-monogatari-senkou-eizou-sns-topic.webp",
  },
  {
    slug: "monster-hunter-sunbreak-hyouka-wareru-sns-topic",
    title: "モンハンサンブレイクはなぜ評価が割れる？通常時CZへの不満と万枚実戦をXの投稿から整理",
    description:
      "2026年10月5日に導入されたスマスロ モンハンサンブレイクについて、Xでは通常時のCZやゲーム性に厳しい声が目立つ一方、設定5で約1.3万枚を回収したという報告も出ています。評価が分かれている理由を、複数の投稿をもとに個人の感想として整理しました。",
    category: "petit-news",
    publishedAt: "2026-10-09",
    heroImage: "/images/articles/monster-hunter-sunbreak-hyouka-wareru-sns-topic.webp",
  },
  {
    slug: "juoh-0through-100g-zone-sns-topic",
    title: "スマスロ獣王「0スルーの100Gゾーン狙い」がXで話題｜57万表示の投稿に「朝は強くない」「サバ連後のみ」と補足も",
    description:
      "2026年10月6日、スマスロ獣王の「0スルーの100Gゾーン狙い」を高く評価する投稿がXで約57万表示を集めました。同じ投稿者は「朝はまったく強くない」「サバ連後のみ」「出玉次第で性能が変わる」と補足しています。投稿内容と反応を、個人の見立てとして整理しました。",
    category: "petit-news",
    publishedAt: "2026-10-07",
    heroImage: "/images/articles/juoh-0through-100g-zone-sns-topic.webp",
  },
  {
    slug: "garei-zero-re-junbichu-sns-topic",
    title: "喰霊-零-Reの「準備中のメダル減り」にXで賛否｜「昔のART機はこんなもの」の擁護と「REGがマイナス」の不満",
    description:
      "2026年8月17日導入の「Lパチスロ 喰霊‐零‐Re」で、ART準備中にメダルが減る点についてXで賛否が広がっています。「むかしのART機はほとんどそう」と擁護する投稿は約29万表示。「準備中の減りは少し異常」「REGがマイナスボーナス」という不満の声も含め、投稿内容を整理しました。",
    category: "petit-news",
    publishedAt: "2026-10-07",
    heroImage: "/images/articles/garei-zero-re-junbichu-sns-topic.webp",
  },
  {
    slug: "juoh-tenjo-setting-change-sns-topic",
    title: "スマスロ獣王、設定変更で天井は599G＋αに短縮｜導入日に分かっていること整理",
    description:
      "2026年10月5日導入のスマスロ獣王は、通常時の天井が999G＋α、設定変更時は599G＋αに短縮されサバ連に突入するまで継続するとちょんぼりすたが掲載しています。Xでも「新台期間は拾えそう」との声が出ています。導入日時点の情報を整理しました。",
    category: "petit-news",
    publishedAt: "2026-10-03",
    heroImage: "/images/articles/juoh-se-sns-topic.webp",
  },
  {
    slug: "symphogear5-teaser-rumor-sns-topic",
    title: "シンフォギア5の超先行映像が話題｜約1/399の噂に賛否、公式で分かったことと噂を整理",
    description:
      "SANKYOが2026年9月30日に「戦姫絶唱シンフォギア」シリーズ最新作の超先行映像を公開し、「5W」の検定通過も伝えられました。10月にはXで約1/399・デカヘソなどの噂に賛否が出ています。公式で分かったことと噂の段階のものを分けて整理しました。",
    category: "petit-news",
    publishedAt: "2026-10-03",
    heroImage: "/images/machines/senki-zesshou-symphogear.webp",
  },
  {
    slug: "haiena-kitsui-sns-topic",
    title: "「ハイエナきつくない？」Xで立ち回り議論｜朝一リセット狙い・設定狙いへ移る声も",
    description:
      "「ハイエナキツない？」という投稿をきっかけに、X上で実戦勢による立ち回りの議論が広がっています。エナが厳しくなったという声、情報格差が縮まったことが原因という分析、朝一リセット狙い・設定狙いへ軸足を移す声などを整理しました。",
    category: "petit-news",
    publishedAt: "2026-10-01",
    heroImage: "/images/articles/haiena-kitsui-sns-topic.webp",
  },
  {
    slug: "sao2-glass-damage-sns-topic",
    title: "スマスロSAO2、筐体ガラス破損が再びXで話題｜「まさかヘカートIIで台パン？」役物原因説も浮上",
    description:
      "スマスロ『ソードアート・オンラインⅡ』の筐体ガラスが割られた写真がXに投稿され、表示回数480万回超の反響に。8月にも2件の同様の破損が話題になっており、「また？」という反応が広がっています。誰が・なぜ割ったのかは明らかになっていません。",
    category: "petit-news",
    publishedAt: "2026-10-01",
    heroImage: "/images/articles/sao2-glass-damage-sns-topic.webp",
  },
  {
    slug: "kanojo-okarishimasu-reg-mizugi-pattern",
    title: "L彼女、お借りします、REGULAR BONUS中の「水着キャラ」出現に公式が言及｜1〜5人目のどこで出るかがポイント",
    description:
      "パチスロ『彼女、お借りします』のSANKYO公式「開発こぼれ話」で、REGULAR BONUS中に水着キャラが出現するタイミングが重要というヒントと、2〜5人目全てが水着キャラになるスペシャルパターンの存在が明かされました。公式が公開した内容を整理しました。",
    category: "petit-news",
    publishedAt: "2026-09-29",
    heroImage: "/images/articles/kanojo-okarishimasu-reg-mizugi-pattern.webp",
  },
  {
    slug: "vegasvegas-cm-apology-sns-topic",
    title: "「ベガスベガス！」連呼でXトレンド入り｜ボクシング配信CMに視聴者困惑、企業が異例の謝罪",
    description:
      "2026年9月27日のボクシング世界戦Prime Video配信で、パチンコホール「ベガスベガス」のCMがラウンド間に何度も流れ、Xで「ベガスベガス」がトレンド入りしました。視聴者の反応と、企業側の謝罪までの経緯を整理しています。",
    category: "petit-news",
    publishedAt: "2026-09-28",
    heroImage: "/images/articles/vegasvegas-cm-apology-sns-topic.webp",
  },
  {
    slug: "daipan-official-response-sns-topic",
    title: "台パン注意への公式Xの返信が話題｜強い表現に賛否、ホール公式アカウントの言葉選びを考える",
    description:
      "「台パン（台を叩く行為）を黙認しているのか」というXでの質問に対し、あるホールの公式アカウントがかなり強い言葉を使って回答し、賛否の反応が広がっています。何が起きたのか、現時点で確認できている内容を整理しました。",
    category: "petit-news",
    publishedAt: "2026-09-28",
    heroImage: "/images/articles/daipan-official-response-sns-topic.webp",
  },
  {
    slug: "juoh-se-sns-topic",
    title: "スマスロ獣王、公式試打動画にサバチャン突入音への声も｜超サバのレインボー演出には称賛",
    description:
      "サミーが2026年9月18日に公開したスマスロ獣王の最速解説動画・デジタル小冊子をきっかけに、Xでは「サバチャン突入時のSEが気になる」という声と、超サバのレインボー演出を評価する声の両方が上がっています。10月5日の導入前に、現時点で分かっている内容と話題の反応を整理しました。",
    category: "petit-news",
    publishedAt: "2026-09-27",
    heroImage: "/images/articles/juoh-se-sns-topic.webp",
  },
  {
    slug: "rio-tojyo-magicbird2-sns-topic",
    title: "東城りおさん来店でファン対応整理券が配布終了｜マジックバード2に多くのファン",
    description:
      "麻雀プロの東城りおさんが大阪・マジックバード2に来店した際、ファン対応整理券が早い時間に配布終了したとの投稿がXで話題になっています。当日の投稿内容を整理しました。",
    category: "petit-news",
    publishedAt: "2026-09-24",
    heroImage: "/images/articles/rio-tojyo-magicbird2-sns-topic.webp",
  },
  {
    slug: "lycoris-recoil-yuuri-giri-himitsu-sns-topic",
    title: "Lリコリス・リコイル「有利切りの秘密」を公式が公開｜条件は6つ、明確に分かるのは2つだけ",
    description:
      "サミー開発ボイスが「リコスロ3DAYS」企画の一環として、スマスロ リコリス・リコイルの有利区間リセット（通称：有利切り）の条件を公式に公開しました。条件は6パターンあるとされ、実戦上プレイヤーが明確に判別できるのは2パターンのみと紹介されています。公式投稿の内容を整理しました。",
    category: "petit-news",
    publishedAt: "2026-09-24",
    heroImage: "/images/articles/lycoris-recoil-yuuri-giri-himitsu-sns-topic.webp",
  },
  {
    slug: "minpachi-slosami-2026-trouble-sns-topic",
    title: "「みんパチ・スロサミ2026」で物販・くじにアクセス集中｜SNSでは長時間待機の声も",
    description:
      "業界公式のファン感謝祭「みんパチ・スロサミ2026」（2026年9月22日開催）で、物販・くじコーナーにアクセスが集中し、主催側が新規整列とくじコーナーを一時中止しました。現地参加者のSNS投稿と、公式が案内した内容を整理しました。",
    category: "petit-news",
    publishedAt: "2026-09-23",
    heroImage: "/images/articles/minpachi-slosami-2026-trouble-sns-topic.webp",
  },
  {
    slug: "rinseki-fuda-trouble-sns-topic",
    title: "「離席札を置かずに席を立ったら…」ホールでの台確保トラブル投稿がXで話題に",
    description:
      "パチンコホールで「離席札を置かずに席を立った人」と「その後に座った人」がもめたという体験談投稿がXで話題になっています。台の確保はどこまで有効なのか、投稿内容と一般的な考え方を整理しました。",
    category: "petit-news",
    publishedAt: "2026-09-21",
    heroImage: "/images/articles/rinseki-fuda-trouble-sns-topic.webp",
  },
  {
    slug: "uma-musume-pachislot-sns-topic",
    title:
      "ウマ娘のパチスロ化｜京楽産業.が「ぱちスロ ウマ娘 プリティーダービー」を発表、2027年導入予定・専用筐体は3種のパネル",
    description:
      "京楽産業.が10月14日に「ぱちスロ ウマ娘 プリティーダービー」を発表しました。2027年導入予定、専用の新設計筐体（パネル3種）、育成型ATの内容を整理。天井・設定変更時の挙動・機械割は未発表です。導入月やパチンコ版はSNS上の情報で、公式には確認できていません（2026年10月31日時点）。9月以降のSNSの反応も残しています。",
    category: "petit-news",
    publishedAt: "2026-09-18",
    updatedAt: "2026-10-31",
    heroImage: "/images/articles/uma-musume-pachislot-sns-topic.webp",
  },
  {
    slug: "god-arm-hokuto-sns-topic",
    title: "「ゴッドアーム」問題でSNS議論拡大｜演者による「他人の台への関与」を巡り意見分かれる",
    description:
      "パチスロ来店演者「ゴッドアームほくと」氏を巡り、ファンから応援を頼まれた際に台へ関与する「ゴッドアーム」がSNSで話題に。代行遊技にあたるのではとの指摘や業界人の異なる意見が相次ぎ、その後は台に触れず声援を送る「ゴッドエール」へ移行しています。",
    category: "petit-news",
    publishedAt: "2026-09-18",
    heroImage: "/images/articles/god-arm-hokuto-sns-topic.webp",
  },
  {
    slug: "lycoris-recoil-sns-topic",
    title: "Lリコリス・リコイルで「間違い探し」が話題｜別機種パーツらしき個体・高稼働の声も",
    description:
      "2026年9月7日導入のスマスロ リコリス・リコイルで、他機種のパーツが付いているように見える個体の投稿がXで拡散し「間違い探し」として話題になっています。話題になっている投稿と、現時点で確認できていることを整理しました。",
    category: "petit-news",
    publishedAt: "2026-09-15",
    heroImage: "/images/articles/lycoris-recoil-sns-topic.webp",
  },
  {
    slug: "mieruko-chan-cz-rate-setting-diff",
    title: "L見える子ちゃん、弱レア役CZに最大3倍差｜終了画面にも設定4以上・設定6濃厚パターン",
    description:
      "パチスロ見える子ちゃんで、通常時の弱レア役からのCZ当選率に設定1と設定6で3倍の差があるとする解析情報を、すろぱちくえすと・一撃の両サイトで確認しました。ボーナス終了画面の設定示唆パターンとあわせて、確認できていること・まだ確認できていないことを整理しました。",
    category: "petit-news",
    publishedAt: "2026-09-10",
    heroImage: "/images/articles/mieruko-chan-cz-rate-setting-diff.webp",
  },
  {
    slug: "monkey-turn-v-ex-item-rate",
    title: "モンキーターンVの激走チャージEXアイテムとは？弱レア役からの獲得率に設定差",
    description:
      "スマスロモンキーターンVの激走チャージ中に成立するレア役から、EXアイテムを獲得できるかどうかに設定差があるとされています。ボート・弱チェリーなど弱レア役からの獲得率を中心に、非公式に流通している設定別参考値を整理しました。",
    category: "petit-news",
    publishedAt: "2026-09-04",
    heroImage: "/images/articles/monkey-turn-v-ex-item-rate.webp",
  },
  {
    slug: "tokyo-ghoul-arima-judgment-reigu-research",
    title: "スマスロ東京喰種『有馬ジャッジメント失敗後は約2000G冷遇』説を調査｜実戦報告に傾向はある？",
    description:
      "スマスロ東京喰種で話題になっている「有利区間切断後、有馬貴将ジャッジメント失敗後は約2000Gの冷遇に入る」という説について、公開情報とX上の複数の実戦報告をもとに調査しました。確定情報・観測されている傾向・未確定事項を分けて整理しています。",
    category: "petit-news",
    publishedAt: "2026-09-04",
    updatedAt: "2026-10-07",
    heroImage: "/images/articles/tokyo-ghoul-arima-judgment-reigu-research.webp",
  },
  {
    slug: "bancho-banzuke-news",
    releaseDate: "2026-12-07",
    releasedMachineSlug: "banchou-banzuke",
    title: "スマスロ『押忍！番長番付』の導入日は2026年12月7日｜ティザーPV・V図柄・最新情報",
    description:
      "大都技研の番長シリーズ最新作『押忍！番長番付』は2026年12月7日に導入されました。ティザーPV公開時のV図柄採用情報など、分かっていたこと・その後判明した情報を整理してまとめます。天井・リセット恩恵は機種ページで随時更新中です。",
    category: "new-machine-news",
    publishedAt: "2026-09-04",
    updatedAt: "2026-12-03",
    heroImage: "/images/articles/bancho-banzuke-news.webp",
  },
  {
    slug: "new-slot-schedule-dec-jan",
    title: "スロット新台 12月・1月導入スケジュール｜12/7・12/21・1/12の機種一覧【11月20日時点】",
    description:
      "2026年12月7日・12月21日、2027年1月12日に導入予定のスロット新台を日程別に一覧化。公表されている機械割と合わせて整理します。導入日は予定です。",
    category: "new-machine-news",
    publishedAt: "2026-11-20",
    updatedAt: "2026-11-20",
    heroImage: "/images/articles/bancho-banzuke-news.webp",
  },
  {
    slug: "bancho-banzuke-first-day-freeze-sns-topic",
    title: "押忍！番長番付、導入初日からフリーズ報告が続々｜「日本最短ゲーム数」動画が63万表示",
    description:
      "2026年12月7日に導入された「押忍！番長番付」で、導入初日からフリーズの動画や報告がXに相次いで投稿されています。「日本最短ゲーム数」とうたう動画は約63万回表示。5,000ゲーム打った感想の投稿もあわせて、投稿で語られていることを整理します。",
    category: "petit-news",
    publishedAt: "2026-12-08",
    heroImage: "/images/articles/bancho-banzuke-first-day-freeze-sns-topic.webp",
  },
  {
    slug: "bancho-banzuke-cho-bancho-bonus-sns-topic",
    title: "押忍！番長番付『超番長ボーナス』が話題｜期待枚数約3500枚、スロー逆回転フリーズも",
    description:
      "12月7日導入予定の「押忍！番長番付」で、フリーズから突入する「超番長ボーナス」の動画がXで約65万回表示され話題になっています。試打記事では期待枚数約3500枚・獲得約500枚＋αとされる一方、発生条件や確率は公式未発表です。分かっていることと、SNSの反応を分けて整理します。",
    category: "petit-news",
    publishedAt: "2026-11-30",
    heroImage: "/images/articles/bancho-banzuke-cho-bancho-bonus-sns-topic.webp",
  },
  {
    slug: "tokyo-ghoul-bites-rareyaku-video-sns-topic",
    title: "L東京喰種のBITESでレア役連発も終了？｜「不利益」で超BITESならずの実戦動画が248万表示で話題",
    description:
      "L東京喰種の実戦動画が2026年11月28日にXへ投稿され、約249万回表示されています。画面には「決着をつけろ!!」「超BITESに昇格!?」の表示があり、レア役を引いても通らなかった展開に「不利益」「デキレ」などの反応が集まりました。動画で確認できることと、SNSの反応を分けて整理します。",
    category: "petit-news",
    publishedAt: "2026-11-29",
    heroImage: "/images/articles/tokyo-ghoul-bites-rareyaku-video-sns-topic.webp",
  },
  {
    slug: "spiky-bites-teaser-sns-topic",
    title: "スパイキーが新機種の特報映像を公開｜「BITES」「ついに魔王降臨」に“東京喰種2？”とSNSで予想が過熱",
    description:
      "スパイキー・クロスアルファブランド公式が2026年11月27日、機種名を伏せたパチスロ最新機種の特報映像を公開しました。映像には「BITES」「2年の時を越え正統進化」「ついに魔王降臨」などの文字が登場し、Xでは東京喰種の続編ではないかという予想が広がっています。公式で確認できることと、まだ発表されていないことを分けて整理します。",
    category: "petit-news",
    publishedAt: "2026-11-28",
    heroImage: "/images/articles/spiky-bites-teaser-sns-topic.webp",
  },
  {
    slug: "maou-gakuin-futekigousha-kentei-sns-topic",
    title: "「L魔王学院の不適合者ST」が検定通過｜スパイキーの新機種と判明、11月の「BITES」予想が的中？",
    description:
      "スパイキーの新機種「L魔王学院の不適合者ST」が2026年12月11日付で型式試験（検定）通過したと、業界専門誌『遊技日本』が報じました。11月27日の「BITES」特報でXユーザーが予想していた機種名と一致しており、SNSでは「東京喰種の上位版」との声も広がっています。公式で確認できることと、まだ確認できていない情報を分けて整理します。",
    category: "petit-news",
    publishedAt: "2026-12-12",
    heroImage: "/images/articles/maou-gakuin-futekigousha-kentei-sns-topic.webp",
  },
  {
    slug: "hokuto-gekito-release-date-sns-topic",
    title: "スマスロ北斗の拳 激闘、導入日は2027年3月1日に決定｜サミーが発売を正式発表、基本スペックにも反響",
    description:
      "サミーが2026年12月7日、「スマスロ北斗の拳 激闘」の発売を正式発表し、「2027年3月1日より全国のホール様にて導入開始予定」と明記しました。製品サイト・ティザームービーも公開され、業界メディアが紹介した基本情報が50万回以上表示されています。公式で確認できることと、まだ発表されていないことを整理します。",
    category: "petit-news",
    publishedAt: "2026-12-08",
    heroImage: "/images/articles/hokuto-gekito-release-date-sns-topic.webp",
  },
  {
    slug: "hokuto-gekito-teaser-sns-topic",
    title: "スマスロ北斗の拳 激闘の導入日はいつ？2027年3月予定｜超ティザー・適合情報",
    description:
      "サミーが2026年11月26日、「スマスロ北斗の拳 激闘」の超ティザー映像を公開。導入日は公式YouTubeの概要欄で2027年3月予定とされ、同日には適合の速報も広がりました。公式で確認できることと、まだ発表されていないこと、Xの反響を整理します。",
    category: "petit-news",
    publishedAt: "2026-11-27",
    heroImage: "/images/articles/hokuto-gekito-teaser-sns-topic.webp",
  },
  {
    slug: "tokyo-ghoul-2nd-anniversary-panel-sns-topic",
    title: "L東京喰種「2nd ANNIVERSARY MODEL」発表｜2027年1月25日から登場予定、パネル違いにSNSで賛否",
    description:
      "スパイキー・クロスアルファブランド公式が、L東京喰種の導入2周年記念パネル「2nd ANNIVERSARY MODEL」を発表しました。2027年1月25日から全国のホールに登場予定です。新機種ではなくパネル違いであることと、Xで出た賛否の声を中立的に整理します。",
    category: "petit-news",
    publishedAt: "2026-11-25",
    heroImage: "/images/articles/tokyo-ghoul-2nd-anniversary-panel-sns-topic.webp",
  },
  {
    slug: "senran-kagura-burst-tension-sns-topic",
    title: "「LBパチスロ閃乱カグラ Burst Tension」PV公開｜オーイズミBT機第3弾、2027年2月導入予定",
    description:
      "オーイズミ公式が「LBパチスロ閃乱カグラ Burst Tension」のプロモーションムービーを公開しました。BT機第三弾で、導入は2027年2月予定と発表されています。公式の発表内容とXでの反響を、確認できた範囲で整理します。",
    category: "petit-news",
    publishedAt: "2026-11-24",
    heroImage: "/images/articles/senran-kagura-burst-tension-sns-topic.webp",
  },
  {
    slug: "ryodai-2026-sns-topic",
    title: "「2026年の良台は？」がXで話題｜戦国乙女5・SAO2・真打吉宗など、挙がった機種と賛否を整理",
    description:
      "パチンコ・パチスロ.comの「2026年に出た良台は？」という投稿に、返信で多くの機種名が挙がっています。どの機種がよく名前を挙げられ、どんな賛否があったかを、特定の機種を評価・断定しない形で整理しました。",
    category: "petit-news",
    publishedAt: "2026-11-23",
    heroImage: "/images/articles/ryodai-2026-sns-topic.webp",
  },
  {
    slug: "mizuki-aya-7zugara-quiz-followup-sns-topic",
    title: "水樹あやさんの7図柄クイズ【続報】公式アカウントが「あれは…、プリン？」と投稿｜本人は「人の炎上したやつで遊ぶんじゃねぇ」と返信",
    description:
      "水樹あやさんの7図柄当てクイズを巡る話題の続報です。11月22日、公式アカウントが「あれは…、プリン？」と投稿し、本人が引用して返信しました。何が投稿され、SNSでどう受け止められたかを中立的に整理します。",
    category: "petit-news",
    publishedAt: "2026-11-23",
    heroImage: "/images/articles/mizuki-aya-7zugara-quiz-followup-sns-topic.webp",
  },
  {
    slug: "mizuki-aya-7zugara-quiz-sns-topic",
    title: "水樹あやさんの「7図柄クイズ」がXで話題｜本人は「モニターが遠くて見えなかった」と説明",
    description:
      "ABEMA「パーラーカチ盛り」の7図柄当てクイズを巡り、X上で批判と擁護の声が広がっています。何が起きたのか、本人と寺井一択さんの説明、SNSの反応を中立的に整理しました。",
    category: "petit-news",
    publishedAt: "2026-11-22",
    heroImage: "/images/articles/mizuki-aya-7zugara-quiz-sns-topic.webp",
  },
  {
    slug: "zenmen-kinen-pachinko-25ten-sns-topic",
    title: "全面禁煙のパチンコ店は5743店中25店？Xの集計が話題｜全国一律の全面禁煙は決まったのか",
    description:
      "「全面禁煙のパチンコ店は全国に25店舗くらいしかない模様」というXの投稿と「5743店中わずか25店」とするまとめ投稿が話題になっています。集計の注意点と、喫煙環境を巡る現時点の動きを整理しました。",
    category: "petit-news",
    publishedAt: "2026-11-21",
    heroImage: "/images/articles/zenmen-kinen-pachinko-25ten-sns-topic.webp",
  },
  {
    slug: "monkey-turn-red-news",
    releaseDate: "2027-01-12",
    title: "モンキーターンRED 導入日はいつ？2027年1月12日予定｜AT確率・機械割・ゲームフロー｜山佐ネクスト新台ニュース",
    description:
      "スマスロ「モンキーターンRED」の導入日（2027年1月12日予定、媒体で表記差あり）・AT確率・機械割・純増・ゲームフローを早見表で整理。天井・朝イチは調査中です。",
    category: "new-machine-news",
    publishedAt: "2026-08-22",
    updatedAt: "2026-11-17",
    heroImage: "/images/articles/monkey-turn-red-news.webp",
  },
  {
    slug: "basilisk-4-news",
    releaseDate: "2026-12-21",
    releasedMachineSlug: "basilisk-4",
    title:
      "スマスロ バジリスク～甲賀忍法帖～Ⅳ 導入日は2026年12月21日｜ユニバーサル新台ニュース",
    description:
      "ユニバーサルエンターテインメントが2026年9月7日に正式発表した「スマスロ バジリスク～甲賀忍法帖～Ⅳ」は、2026年12月21日に導入されました。新ゲームフロー「胎動の刻」「死合」などの概要と、天井・リセット恩恵の最新情報は機種ページでまとめています。",
    category: "new-machine-news",
    publishedAt: "2026-08-22",
    updatedAt: "2026-12-25",
    heroImage: "/images/articles/basilisk-4-news.webp",
  },
  {
    slug: "tokyo-ghoul-jiro-8586-column",
    title: "二郎系ラーメンを食べに遠征したら、東京喰種で8586枚出た話",
    description:
      "ジャグラーで少し勝って帰るはずが、東京喰種の周りをグールグール5周。乗り打ちで最終8586枚となった二郎系ラーメン遠征の実践記録です。",
    category: "column",
    publishedAt: "2026-08-03",
    heroImage: "/images/articles/tokyo-ghoul-jiro-8586-column.webp",
  },
  {
    slug: "monkey-paramount-neighbor-column",
    title: "隣のパラマウント打ちに「表出ろ」と言われた結果、まさかの正体が判明した",
    description:
      "スマスロモンキーターンVを打っていたら、右隣で「パラマウントベッド打ち」をしていた男に「表出ろ」と言われた実体験コラムです。もめた相手の正体が判明するまでの顛末をまとめました。",
    category: "column",
    publishedAt: "2026-07-28",
    heroImage: "/images/articles/monkey-paramount-neighbor-column.webp",
  },
  {
    slug: "soundcore-liberty-4-hall-noise-column",
    title: "モンキーターン・東京喰種・北斗の爆音から耳を守りたい｜ホールでSoundcore Liberty 4を使ってみた",
    description:
      "パチスロホールで隣台がうるさいときの騒音対策を、Soundcore Liberty 4の実体験をもとに解説。爆音は消えなくても、耳への負担はかなり和らぎました。",
    category: "column",
    publishedAt: "2026-07-24",
    heroImage: "/images/articles/soundcore-liberty-4-hall-noise-column.webp",
  },
  {
    slug: "hokuto-loud-neighbor-column",
    title: "スマスロ北斗の拳で隣に音量MAXの男が座った話｜収支は負けたが謎の勝負には勝った",
    description:
      "スマスロ北斗の拳で音量MAXと大きな貧乏ゆすりの隣人に遭遇し、自分も奇妙な方法で対抗してしまった実体験コラムです。",
    category: "column",
    publishedAt: "2026-07-21",
    heroImage: "/images/articles/hokuto-loud-neighbor-column.webp",
  },
  {
    slug: "tokyo-ghoul-trophy-misugoshi",
    title: "スマスロ東京喰種 実践記録｜トロフィーを確認せず5万円使い切った7月7日",
    description:
      "2026年7月7日、大型イベントでスマスロ東京喰種に着席。左隣の設定6確定演出とトロフィー出現がありながら、色を確認しないまま消化してしまい、お小遣い5万円を使い切った実践記録です。反省点を正直にまとめています。",
    category: "column",
    publishedAt: "2026-07-19",
    heroImage: "/images/articles/tokyo-ghoul-trophy-misugoshi.webp",
  },
];

export function getArticlesByCategory(category: ArticleCategory): ArticleMeta[] {
  return articles
    .filter((article) => article.category === category)
    .sort((a, b) => (b.updatedAt ?? b.publishedAt).localeCompare(a.updatedAt ?? a.publishedAt));
}
