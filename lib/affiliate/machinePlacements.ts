import type { AffiliateOfferId } from "@/lib/affiliate/offers";

export type RelatedReadingItem = {
  href: string;
  label: string;
};

export type MachineAffiliatePlacement = {
  offerIds?: AffiliateOfferId[];
  originalWorkOfferIds?: AffiliateOfferId[];
  relatedReadings?: RelatedReadingItem[];
  // Trial (2026-11-13): show only the first N offers; the rest go into a collapsed list.
  gearFeaturedCount?: number;
  originalWorkFeaturedCount?: number;
};

// Only explicitly listed slugs receive affiliate products or extra reading.
// Array order is the display order on the machine page.
export const machineAffiliatePlacements: Record<string, MachineAffiliatePlacement> = {
  "raiza-no-atelier": {
    relatedReadings: [
      {
        href: "/articles/new-slot-schedule-dec-jan",
        label: "12月・1月導入のスロット新台スケジュール一覧（1/12導入4機種）",
      },
    ],
  },
  "garo-yami-wo-terasu-mono": {
    relatedReadings: [
      {
        href: "/articles/garo-freeze-isomaru-sns-topic",
        label: "フリーズの話をした直後にフリーズ発生｜いそまる氏の実戦映像が話題",
      },
    ],
  },
  "basilisk-4": {
    relatedReadings: [
      {
        href: "/articles/basilisk-4-news",
        label: "バジリスク4の導入日・PV・新ゲームフロー「胎動の刻」「死合」まとめ",
      },
      {
        href: "/articles/basilisk-4-ichimaiyaku-settei-sa-sns-topic",
        label: "「1枚役に特大設定差」という投稿を公開解析と照合した記事",
      },
      {
        href: "/articles/basilisk-4-shonichi-data-sns-topic",
        label: "導入初日の大量データが話題｜ある店舗の推定設定6情報と94店の天井狙い目試算",
      },
      {
        href: "/articles/maruhan-shinjuku-toho-ganjitsu-degami-sns-topic",
        label: "マルハン新宿東宝ビル店の元日664台データが話題｜総差枚約189万枚",
      },
    ],
  },
  "monkey-turn-v": {
    gearFeaturedCount: 1,
    originalWorkFeaturedCount: 2,
    offerIds: ["soundcoreLiberty4", "mobileBatteryCable"],
    originalWorkOfferIds: ["bookwalkerMonkeyTurn", "mangazenkanMonkeyTurn30", "dmmBooksMonkeyTurn"],
    relatedReadings: [
      {
        href: "/articles/monkey-turn-red-news",
        label: "次作「スマスロ モンキーターンRED」の導入日（1/12予定）・AT確率・機械割・ゲームフロー",
      },
      {
        href: "/articles/monkey-turn-v-ex-item-rate",
        label: "激走チャージEXアイテムとは？弱レア役からの獲得率に設定差",
      },
      {
        href: "/articles/monkey-turn-v-5mai-yaku",
        label: "モンキーターンVの5枚役とは？設定差・数え方・計算方法",
      },
    ],
  },
  "tokyo-ghoul": {
    gearFeaturedCount: 1,
    originalWorkFeaturedCount: 2,
    offerIds: ["soundcoreLiberty4", "wowowOnDemand"],
    originalWorkOfferIds: ["bookwalkerTokyoGhoul", "mangazenkanTokyoGhoul30", "rentaTokyoGhoul", "dmmBooksTokyoGhoul"],
    relatedReadings: [
      {
        href: "/articles/tokyo-ghoul-arima-judgment-setting-diff-sns-topic",
        label: "有馬貴将ジャッジメントの成功期待度に設定差｜解析サイトが新データを公開",
      },
      {
        href: "/articles/goul-enen-3700-column",
        label: "実践記録：「今日は行かないでおこう」と3回唱えた日に、東京喰種と炎炎で3700枚出た話",
      },
      {
        href: "/articles/tokyo-ghoul-bites-rareyaku-video-sns-topic",
        label: "L東京喰種のBITESでレア役連発も終了？「不利益」で超BITESならずの実戦動画が話題",
      },
      {
        href: "/articles/spiky-bites-teaser-sns-topic",
        label: "スパイキーが新機種の特報映像を公開｜「BITES」「魔王降臨」に“東京喰種2？”の声",
      },
      {
        href: "/articles/tokyo-ghoul-arima-judgment-reigu-research",
        label: "『有馬ジャッジメント失敗後は約2000G冷遇』説を調査｜実戦報告に傾向はある？",
      },
      {
        href: "/articles/tokyo-ghoul-trophy-misugoshi",
        label: "実践記録：トロフィーを確認せず5万円使い切った7月7日",
      },
      {
        href: "/articles/tokyo-ghoul-manga-reading-order",
        label: "東京喰種の漫画を読む順番｜無印14巻と:re16巻を解説",
      },
    ],
  },
  "hokuto-no-ken-smart-slot": {
    offerIds: ["soundcoreLiberty4"],
    originalWorkOfferIds: ["bookwalkerHokutoNoKen"],
    relatedReadings: [
      {
        href: "/articles/hokuto-loud-neighbor-column",
        label: "隣に音量MAXの男が座った話｜収支は負けたが謎の勝負には勝った",
      },
      {
        href: "/articles/hokuto-gekito-release-date-sns-topic",
        label: "スマスロ北斗の拳 激闘、導入日は2027年3月1日に決定｜発売を正式発表",
      },
      {
        href: "/articles/hokuto-gekito-teaser-sns-topic",
        label: "「スマスロ 北斗の拳 激闘」超ティザー映像公開｜2027年3月導入予定",
      },
    ],
  },
  "street-fighter-6": {
    offerIds: ["soundcoreLiberty4", "mobileBatteryCable"],
  },
  // Group B: no identifiable manga/anime/game source material — common goods
  // (earphones + mobile battery) only. Added 2026-09-09 per ChatGPT + user
  // review; see DECISIONS.md affiliate policy.
  "okidoki-black": { offerIds: ["soundcoreLiberty4", "mobileBatteryCable"] },
  "okidoki-gold-30": { offerIds: ["soundcoreLiberty4", "mobileBatteryCable"] },
  "okidoki-gorgeous-30": { offerIds: ["soundcoreLiberty4", "mobileBatteryCable"] },
  "iza-bancho": {
    offerIds: ["soundcoreLiberty4", "mobileBatteryCable"],
    relatedReadings: [
      {
        href: "/articles/bancho-banzuke-cho-bancho-bonus-sns-topic",
        label: "番長番付『超番長ボーナス』が話題｜期待枚数約3500枚、スロー逆回転フリーズも",
      },
      {
        href: "/articles/bancho-banzuke-news",
        label: "新台ニュース：番長番付、2026年12月導入予定｜ティザーPV・V図柄",
      },
    ],
  },
  "banchou-banzuke": {
    offerIds: ["soundcoreLiberty4", "mobileBatteryCable"],
    relatedReadings: [
      {
        href: "/articles/bancho-banzuke-first-day-freeze-sns-topic",
        label: "番長番付、導入初日からフリーズ報告が続々｜「日本最短ゲーム数」動画が63万表示",
      },
      {
        href: "/articles/bancho-banzuke-cho-bancho-bonus-sns-topic",
        label: "番長番付『超番長ボーナス』が話題｜期待枚数約3500枚、スロー逆回転フリーズも",
      },
      {
        href: "/articles/bancho-banzuke-news",
        label: "新台ニュース：番長番付、2026年12月導入予定｜ティザーPV・V図柄",
      },
    ],
  },
  "banchou-3": {
    offerIds: ["soundcoreLiberty4", "mobileBatteryCable"],
    relatedReadings: [
      {
        href: "/articles/bancho-banzuke-cho-bancho-bonus-sns-topic",
        label: "番長番付『超番長ボーナス』が話題｜期待枚数約3500枚、スロー逆回転フリーズも",
      },
      {
        href: "/articles/bancho-banzuke-news",
        label: "新台ニュース：番長番付、2026年12月導入予定｜ティザーPV・V図柄",
      },
    ],
  },
  "juoh": {
    offerIds: ["soundcoreLiberty4", "mobileBatteryCable"],
    relatedReadings: [
      {
        href: "/articles/juoh-setting6-sinking-sns-topic",
        label: "「設定6でも大きく沈む」実戦報告が話題｜“冷遇”説はどこまで確認できる？",
      },
      {
        href: "/articles/juoh-0through-100g-zone-sns-topic",
        label: "「0スルーの100Gゾーン狙い」がXで話題｜57万表示の投稿に「サバ連後のみ」と補足も",
      },
      {
        href: "/articles/juoh-tenjo-setting-change-sns-topic",
        label: "設定変更で天井は599G＋αに短縮｜導入日に分かっていること整理",
      },
      {
        href: "/articles/juoh-se-sns-topic",
        label: "公式試打動画にサバチャン突入音への声も｜超サバのレインボー演出には称賛",
      },
    ],
  },
  "hihouden": { offerIds: ["soundcoreLiberty4", "mobileBatteryCable"] },
  "nangoku-sodachi-special": { offerIds: ["soundcoreLiberty4", "mobileBatteryCable"] },
  "yoshimune": { offerIds: ["soundcoreLiberty4", "mobileBatteryCable"] },
  "shinuchi-yoshimune": {
    offerIds: ["soundcoreLiberty4", "mobileBatteryCable"],
    relatedReadings: [
      {
        href: "/articles/ryodai-2026-sns-topic",
        label: "「2026年の良台は？」がXで話題｜挙がった機種と賛否を整理",
      },
      {
        href: "/articles/maruhan-shinjuku-toho-ganjitsu-degami-sns-topic",
        label: "マルハン新宿東宝ビル店の元日664台データが話題｜総差枚約189万枚",
      },
    ],
  },
  "super-rio-ace-2": { offerIds: ["soundcoreLiberty4", "mobileBatteryCable"] },
  "million-god-kamigami-no-kiseki": {
    offerIds: ["soundcoreLiberty4", "mobileBatteryCable"],
    relatedReadings: [
      {
        href: "/articles/maruhan-shinjuku-toho-ganjitsu-degami-sns-topic",
        label: "マルハン新宿東宝ビル店の元日664台データが話題｜総差枚約189万枚",
      },
    ],
  },
  "tacoslot": { offerIds: ["soundcoreLiberty4", "mobileBatteryCable"] },
  "yabachiba": { offerIds: ["soundcoreLiberty4", "mobileBatteryCable"] },
  "yajikita-dochuki-mairu": { offerIds: ["soundcoreLiberty4", "mobileBatteryCable"] },
  "mogumogu-furinkazan-daikaisen": { offerIds: ["soundcoreLiberty4", "mobileBatteryCable"] },
  "animal-slot-dotch": { offerIds: ["soundcoreLiberty4", "mobileBatteryCable"] },
  "big-dream-golden-pusher": { offerIds: ["soundcoreLiberty4", "mobileBatteryCable"] },
  "chibariyo-2": { offerIds: ["soundcoreLiberty4", "mobileBatteryCable"] },
  "magical-halloween-8": {
    offerIds: ["soundcoreLiberty4", "mobileBatteryCable"],
    relatedReadings: [
      {
        href: "/articles/magical-halloween-new-title-sns-topic",
        label: "マジカルハロウィン新タイトルが型式試験の「本命スペック」に適合｜コナミ公式が発表",
      },
      {
        href: "/articles/magical-halloween-9-teaser-pv-sns-topic",
        label: "「マジカルハロウィン９」ティザーPV公開｜20周年記念タイトル、機種名が判明",
      },
      {
        href: "/articles/magical-halloween-9-official-release-sns-topic",
        label: "コナミが「マジカルハロウィン９」を正式発表｜導入は2027年3月予定",
      },
    ],
  },
  "zettai-shougeki-4": { offerIds: ["soundcoreLiberty4", "mobileBatteryCable"] },
  "lotis": { offerIds: ["soundcoreLiberty4", "mobileBatteryCable"] },
  // Group A (original-work-linked), phase 1 of the follow-up rollout. Common
  // goods box included per the two-layer model (common goods on every
  // machine page + original-work box only where a source work exists).
  "saki-choujou-kessen": {
    offerIds: ["soundcoreLiberty4", "mobileBatteryCable"],
    originalWorkOfferIds: ["bookwalkerSaki", "mangazenkanSaki27", "dmmBooksSaki"],
  },
  "koukaku-kidoutai-sac-2045": {
    offerIds: ["soundcoreLiberty4", "mobileBatteryCable"],
    originalWorkOfferIds: ["bookwalkerKoukaku"],
    relatedReadings: [
      {
        href: "/articles/koukaku-tachikoma-7200-sns-topic",
        label: "「タチコマ大暴走」で+7200枚？｜実戦画像が42万表示で話題",
      },
    ],
  },
  "bakemonogatari": {
    offerIds: ["soundcoreLiberty4", "mobileBatteryCable"],
    originalWorkOfferIds: ["bookwalkerBakemonogatari"],
  },
  "lycoris-recoil": {
    offerIds: ["soundcoreLiberty4", "mobileBatteryCable", "wowowOnDemand"],
    originalWorkOfferIds: ["bookwalkerLycorisRecoil"],
    relatedReadings: [
      {
        href: "/articles/lycoris-recoil-yuuri-giri-himitsu-sns-topic",
        label: "「有利切りの秘密」を公式が公開｜条件は6つ、明確に分かるのは2つだけ",
      },
      {
        href: "/articles/lycoris-recoil-sns-topic",
        label: "「間違い探し」が話題｜別機種パーツらしき個体・高稼働の声も",
      },
    ],
  },
  // Group A, phase 2.
  "hokuto-no-ken-tensei-2": {
    offerIds: ["soundcoreLiberty4", "mobileBatteryCable"],
    originalWorkOfferIds: ["bookwalkerHokutoNoKen"],
  },
  "hokuto-tensho": {
    offerIds: ["soundcoreLiberty4", "mobileBatteryCable"],
    originalWorkOfferIds: ["bookwalkerHokutoNoKen"],
  },
  "gundam-seed": {
    offerIds: ["soundcoreLiberty4", "mobileBatteryCable"],
    originalWorkOfferIds: ["amazonGundamSeed"],
  },
  "gundam-unicorn-kakusei-drive": {
    offerIds: ["soundcoreLiberty4", "mobileBatteryCable"],
    originalWorkOfferIds: ["bookwalkerGundamUC"],
  },
  "tokyo-revengers": {
    offerIds: ["soundcoreLiberty4", "mobileBatteryCable"],
    originalWorkOfferIds: ["bookwalkerTokyoRevengers"],
  },
  "one-punch-man": {
    offerIds: ["soundcoreLiberty4", "mobileBatteryCable"],
    originalWorkOfferIds: ["bookwalkerOnePunchMan"],
  },
  "kanojo-okarishimasu": {
    gearFeaturedCount: 1,
    originalWorkFeaturedCount: 2,
    offerIds: ["soundcoreLiberty4", "mobileBatteryCable"],
    originalWorkOfferIds: ["bookwalkerKanojoOkarishimasu", "mangazenkanKanojoOkarishimasu45"],
    relatedReadings: [
      {
        href: "/articles/kanojo-okarishimasu-reg-mizugi-pattern",
        label: "REGULAR BONUS中の「水着キャラ」出現タイミングに関する公式言及はこちら",
      },
    ],
  },
  "golden-kamuy": {
    offerIds: ["soundcoreLiberty4", "mobileBatteryCable"],
    originalWorkOfferIds: ["bookwalkerGoldenKamuy"],
  },
  // Group A, phase 3.
  "kaidoumokushiroku-kaiji": {
    offerIds: ["soundcoreLiberty4", "mobileBatteryCable"],
    originalWorkOfferIds: ["bookwalkerKaiji"],
  },
  "kinnikuman-7akuma": {
    offerIds: ["soundcoreLiberty4", "mobileBatteryCable"],
    originalWorkOfferIds: ["bookwalkerKinnikuman"],
  },
  "hanma-baki": {
    offerIds: ["soundcoreLiberty4", "mobileBatteryCable"],
    originalWorkOfferIds: ["bookwalkerHanmaBaki"],
  },
  "karakuri-circus": {
    offerIds: ["soundcoreLiberty4", "mobileBatteryCable"],
    originalWorkOfferIds: ["bookwalkerKarakuriCircus"],
  },
  "karakuri-circus-2": {
    offerIds: ["soundcoreLiberty4", "mobileBatteryCable"],
    originalWorkOfferIds: ["bookwalkerKarakuriCircus"],
    relatedReadings: [
      {
        href: "/articles/maruhan-shinjuku-toho-ganjitsu-degami-sns-topic",
        label: "マルハン新宿東宝ビル店の元日664台データが話題｜総差枚約189万枚",
      },
    ],
  },
  "kyokou-suiri": {
    offerIds: ["soundcoreLiberty4", "mobileBatteryCable"],
    originalWorkOfferIds: ["bookwalkerKyokouSuiri"],
  },
  "kaguya-sama-wa-kokurasetai": {
    offerIds: ["soundcoreLiberty4", "mobileBatteryCable"],
    originalWorkOfferIds: ["bookwalkerKaguyaSama", "mangazenkanKaguyaSama28"],
  },
  "shaman-king": {
    offerIds: ["soundcoreLiberty4", "mobileBatteryCable"],
    originalWorkOfferIds: ["bookwalkerShamanKing"],
  },
  "mushoku-tensei": {
    offerIds: ["soundcoreLiberty4", "mobileBatteryCable"],
    originalWorkOfferIds: ["bookwalkerMushokuTensei"],
  },
  // Group A, phase 4.
  "basilisk-kizuna-2-tenzen-black": {
    offerIds: ["soundcoreLiberty4", "mobileBatteryCable"],
    originalWorkOfferIds: ["bookwalkerBasilisk"],
    relatedReadings: [
      {
        href: "/articles/basilisk-4-news",
        label: "新台ニュース：バジリスクⅣ、2026年12月導入予定｜「胎動の刻」「死合」",
      },
    ],
  },
  "goblin-slayer-2": {
    offerIds: ["soundcoreLiberty4", "mobileBatteryCable"],
    originalWorkOfferIds: ["bookwalkerGoblinSlayer"],
  },
  "godzilla": {
    offerIds: ["soundcoreLiberty4", "mobileBatteryCable"],
    originalWorkOfferIds: ["amazonGodzilla"],
  },
  "tekken-6": {
    offerIds: ["soundcoreLiberty4", "mobileBatteryCable"],
    originalWorkOfferIds: ["amazonTekken"],
    relatedReadings: [
      {
        href: "/articles/excel-japan-tekken6-shuushi-sns-topic",
        label: "話題：エクセルジャパン班長が鉄拳6の収支を公開（本人報告の数値を整理）",
      },
    ],
  },
  "code-geass-fukkatsu-no-lelouch": {
    offerIds: ["soundcoreLiberty4", "mobileBatteryCable"],
    originalWorkOfferIds: ["bookwalkerCodeGeass"],
  },
  "dumbbell-nan-kilo-moteru": {
    offerIds: ["soundcoreLiberty4", "mobileBatteryCable"],
    originalWorkOfferIds: ["bookwalkerDumbbell"],
  },
  "en-en-no-shouboutai-2": {
    offerIds: ["soundcoreLiberty4", "mobileBatteryCable"],
    originalWorkOfferIds: ["bookwalkerFireForce"],
  },
  "garei-zero-re": {
    offerIds: ["soundcoreLiberty4", "mobileBatteryCable"],
    originalWorkOfferIds: ["bookwalkerGarei"],
    relatedReadings: [
      {
        href: "/articles/garei-zero-re-junbichu-sns-topic",
        label: "「準備中のメダル減り」にXで賛否｜「昔のART機はこんなもの」の擁護と「REGがマイナス」の不満",
      },
    ],
  },
  "god-eater-resurrection": {
    offerIds: ["soundcoreLiberty4", "mobileBatteryCable"],
    originalWorkOfferIds: ["amazonGodEater"],
  },
  // Group A, phase 5.
  "biohazard-5": {
    offerIds: ["soundcoreLiberty4", "mobileBatteryCable"],
    originalWorkOfferIds: ["amazonBiohazard"],
  },
  "biohazard-re3": {
    offerIds: ["soundcoreLiberty4", "mobileBatteryCable"],
    originalWorkOfferIds: ["amazonBiohazard"],
  },
  "monster-hunter-rise": {
    offerIds: ["soundcoreLiberty4", "mobileBatteryCable"],
    originalWorkOfferIds: ["amazonMonsterHunter"],
    relatedReadings: [
      {
        href: "/machines/monster-hunter-rise-sunbreak",
        label: "別機種：スマスロ モンスターハンターライズ：サンブレイクの朝イチ・リセット恩恵はこちら",
      },
    ],
  },
  "monster-hunter-rise-sunbreak": {
    offerIds: ["soundcoreLiberty4", "mobileBatteryCable"],
    originalWorkOfferIds: ["amazonMonsterHunter"],
    relatedReadings: [
      {
        href: "/articles/monster-hunter-sunbreak-hyouka-wareru-sns-topic",
        label: "モンハンサンブレイクはなぜ評価が割れる？通常時CZへの不満と万枚実戦をXの投稿から整理",
      },
    ],
  },
  "devil-may-cry-5-stylish-tribe": {
    offerIds: ["soundcoreLiberty4", "mobileBatteryCable"],
    originalWorkOfferIds: ["amazonDevilMayCry5"],
  },
  "girls-und-panzer-finale": {
    offerIds: ["soundcoreLiberty4", "mobileBatteryCable"],
    originalWorkOfferIds: ["amazonGirlsPanzer"],
  },
  "birdie-wing": {
    offerIds: ["soundcoreLiberty4", "mobileBatteryCable"],
    originalWorkOfferIds: ["amazonBirdieWing"],
  },
  "bofuri": {
    offerIds: ["soundcoreLiberty4", "mobileBatteryCable"],
    originalWorkOfferIds: ["bookwalkerBofuri"],
  },
  "bandori": {
    offerIds: ["soundcoreLiberty4", "mobileBatteryCable"],
    originalWorkOfferIds: ["bookwalkerBandori"],
  },
  "azur-lane-the-animation": {
    offerIds: ["soundcoreLiberty4", "mobileBatteryCable"],
    originalWorkOfferIds: ["bookwalkerAzurLane"],
  },
  // Group A, phase 6.
  "magia-record": {
    offerIds: ["soundcoreLiberty4", "mobileBatteryCable"],
    originalWorkOfferIds: ["bookwalkerMagiaRecord"],
  },
  "million-live": {
    offerIds: ["soundcoreLiberty4", "mobileBatteryCable"],
    originalWorkOfferIds: ["amazonMillionLive"],
  },
  "takt-op-destiny": {
    offerIds: ["soundcoreLiberty4", "mobileBatteryCable"],
    originalWorkOfferIds: ["amazonTaktOp"],
  },
  "arifureta-shokugyou-de-sekai-saikyou": {
    offerIds: ["soundcoreLiberty4", "mobileBatteryCable"],
    originalWorkOfferIds: ["bookwalkerArifureta"],
  },
  "senki-zesshou-symphogear": {
    offerIds: ["soundcoreLiberty4", "mobileBatteryCable"],
    originalWorkOfferIds: ["bookwalkerSymphogear"],
  },
  "kabaneri-kaimon-kessen": {
    offerIds: ["soundcoreLiberty4", "mobileBatteryCable"],
    originalWorkOfferIds: ["bookwalkerKabaneri"],
    relatedReadings: [
      {
        href: "/articles/pachislot-taisho-2026-kabaneri-sns-topic",
        label: "「キングオブパチンコ・パチスロ大賞2026」でパチスロ部門1位を獲得した話題の記事",
      },
    ],
  },
  "kabaneri-koutetsujou": {
    offerIds: ["soundcoreLiberty4", "mobileBatteryCable"],
    originalWorkOfferIds: ["bookwalkerKabaneri"],
  },
  "lupin-iii-daikoukaisha-no-hihou": {
    offerIds: ["soundcoreLiberty4", "mobileBatteryCable"],
    originalWorkOfferIds: ["bookwalkerLupin"],
  },
  "initial-d-2nd": {
    offerIds: ["soundcoreLiberty4", "mobileBatteryCable"],
    originalWorkOfferIds: ["bookwalkerInitialD"],
  },
  // Group A, phase 7.
  "nanatsu-no-maken-ga-shihai-suru": {
    offerIds: ["soundcoreLiberty4", "mobileBatteryCable"],
    originalWorkOfferIds: ["bookwalkerNanatsuNoMaken"],
  },
  "tensei-shitara-ken-deshita": {
    offerIds: ["soundcoreLiberty4", "mobileBatteryCable"],
    originalWorkOfferIds: ["bookwalkerTenseiKen"],
  },
  "tensei-oujo-to-tensai-reijou": {
    offerIds: ["soundcoreLiberty4", "mobileBatteryCable"],
    originalWorkOfferIds: ["bookwalkerTenseiOujo"],
  },
  "re-zero-season2": {
    offerIds: ["soundcoreLiberty4", "mobileBatteryCable"],
    originalWorkOfferIds: ["bookwalkerRezero"],
  },
  "seishun-buta-yaro": {
    offerIds: ["soundcoreLiberty4", "mobileBatteryCable"],
    originalWorkOfferIds: ["bookwalkerSeishunButaYaro"],
  },
  "seiya-kaiou-custom-edition": {
    offerIds: ["soundcoreLiberty4", "mobileBatteryCable"],
    originalWorkOfferIds: ["bookwalkerSeiya"],
  },
  "shin-ikki-tousen": {
    offerIds: ["soundcoreLiberty4", "mobileBatteryCable"],
    originalWorkOfferIds: ["bookwalkerIkkiTousen"],
  },
  "shin-onimusha-3": {
    offerIds: ["soundcoreLiberty4", "mobileBatteryCable"],
    originalWorkOfferIds: ["amazonOnimusha"],
    relatedReadings: [
      {
        href: "/articles/onimusha-issen-teaser-sns-topic",
        label: "新シリーズ「スマスロ 鬼武者 一閃」予告映像公開｜新機軸「一閃システム」とは",
      },
    ],
  },
  "valvrave-2": {
    offerIds: ["soundcoreLiberty4", "mobileBatteryCable"],
    originalWorkOfferIds: ["bookwalkerValvrave"],
    relatedReadings: [
      {
        href: "/articles/valvrave-harakiri-drive-14000-sns-topic",
        label: "革命機ヴァルヴレイヴで一撃14000枚？ ハラキリドライブの実戦動画がXで話題に",
      },
    ],
  },
  // Group A, phase 8.
  "toaru-majutsu-no-index": {
    offerIds: ["soundcoreLiberty4", "mobileBatteryCable"],
    originalWorkOfferIds: ["bookwalkerToaruIndex"],
  },
  "toaru-majutsu-no-index-2": {
    offerIds: ["soundcoreLiberty4", "mobileBatteryCable"],
    originalWorkOfferIds: ["bookwalkerToaruIndex"],
    relatedReadings: [
      {
        href: "/articles/ryodai-2026-sns-topic",
        label: "「2026年の良台は？」がXで話題｜挙がった機種と賛否を整理",
      },
    ],
  },
  "toaru-kagaku-no-railgun-2": {
    offerIds: ["soundcoreLiberty4", "mobileBatteryCable"],
    originalWorkOfferIds: ["bookwalkerToaruRailgun"],
  },
  "to-love-ru-darkness": {
    offerIds: ["soundcoreLiberty4", "mobileBatteryCable"],
    originalWorkOfferIds: ["bookwalkerToLoveRu"],
  },
  "to-love-ru-darkness-trance-8-7": {
    offerIds: ["soundcoreLiberty4", "mobileBatteryCable"],
    originalWorkOfferIds: ["bookwalkerToLoveRu"],
  },
  "darling-in-the-franxx": {
    offerIds: ["soundcoreLiberty4", "mobileBatteryCable"],
    originalWorkOfferIds: ["bookwalkerDarlingFranxx"],
  },
  "watashi-no-shiawase-na-kekkon": {
    offerIds: ["soundcoreLiberty4", "mobileBatteryCable"],
    originalWorkOfferIds: ["bookwalkerWatashiNoShiawase"],
  },
  "youkoso-jitsuryoku-shijou-shugi-no-kyoushitsu-e": {
    offerIds: ["soundcoreLiberty4", "mobileBatteryCable"],
    originalWorkOfferIds: ["bookwalkerYokoso"],
  },
  "zombieland-saga": {
    offerIds: ["soundcoreLiberty4", "mobileBatteryCable"],
    originalWorkOfferIds: ["bookwalkerZombielandSaga"],
  },
  // Group A, phase 9 (missed in the initial classification pass).
  "akudama-drive": {
    offerIds: ["soundcoreLiberty4", "mobileBatteryCable"],
    originalWorkOfferIds: ["bookwalkerAkudamaDrive"],
  },
  "dunbine": {
    offerIds: ["soundcoreLiberty4", "mobileBatteryCable"],
    originalWorkOfferIds: ["amazonDunbine"],
  },
  "jashin-chan-dropkick": {
    offerIds: ["soundcoreLiberty4", "mobileBatteryCable"],
    originalWorkOfferIds: ["bookwalkerJashinChan"],
    relatedReadings: [
      {
        href: "/articles/ryodai-2026-sns-topic",
        label: "「2026年の良台は？」がXで話題｜挙がった機種と賛否を整理",
      },
    ],
  },
  "jormungand": {
    offerIds: ["soundcoreLiberty4", "mobileBatteryCable"],
    originalWorkOfferIds: ["bookwalkerJormungand"],
  },
  "mieruko-chan": {
    offerIds: ["soundcoreLiberty4", "mobileBatteryCable"],
    originalWorkOfferIds: ["bookwalkerMierukoChan"],
    relatedReadings: [
      {
        href: "/articles/mieruko-chan-cz-rate-setting-diff",
        label: "見える子ちゃん｜弱レア役CZに最大3倍差、終了画面にも設定示唆パターン",
      },
    ],
  },
  "paripi-koumei": {
    offerIds: ["soundcoreLiberty4", "mobileBatteryCable"],
    originalWorkOfferIds: ["bookwalkerParipiKoumei"],
  },
  "shin-hokuto-musou": {
    offerIds: ["soundcoreLiberty4", "mobileBatteryCable"],
    originalWorkOfferIds: ["amazonShinHokutoMusou"],
  },
  "sword-art-online-2": {
    offerIds: ["soundcoreLiberty4", "mobileBatteryCable"],
    originalWorkOfferIds: ["bookwalkerSAO"],
    relatedReadings: [
      {
        href: "/articles/pidea-award-2026-sao2-sns-topic",
        label: "PiDEA AWARD 2026｜パチスロ部門はSAO2がゲーム性・出玉性能で二冠",
      },
      {
        href: "/articles/sao2-death-gun-week-sns-topic",
        label: "『デス・ガン撃破WEEK』開催中｜大都技研公式が毎日「撃破法則」を公開",
      },
      {
        href: "/articles/ryodai-2026-sns-topic",
        label: "「2026年の良台は？」がXで話題｜挙がった機種と賛否を整理",
      },
    ],
  },
  "ultraman-saishuu-kessen": {
    offerIds: ["soundcoreLiberty4", "mobileBatteryCable"],
    originalWorkOfferIds: ["bookwalkerUltraman"],
  },
  // Group C candidates re-checked: no confident source-work match found, so
  // common goods only (no originalWorkOfferIds) for now.
  "chinjin-gonin-5": { offerIds: ["soundcoreLiberty4", "mobileBatteryCable"] },
  "mahjong-fight-club-kakusei": { offerIds: ["soundcoreLiberty4", "mobileBatteryCable"] },
  // Remaining no-source-work machines: added jinsScreen per ChatGPT + real
  // player-blog research (2026-09-09) as the differentiator for pages with
  // no original-work box.
  "prism-nana": { offerIds: ["soundcoreLiberty4", "mobileBatteryCable", "jinsScreen"] },
  "super-bin-musume": { offerIds: ["soundcoreLiberty4", "mobileBatteryCable", "jinsScreen"] },
  "super-black-jack": { offerIds: ["soundcoreLiberty4", "mobileBatteryCable", "jinsScreen"] },
  "sengoku-collection-6": { offerIds: ["soundcoreLiberty4", "mobileBatteryCable", "jinsScreen"] },
  "sengoku-otome-5": {
    offerIds: ["soundcoreLiberty4", "mobileBatteryCable", "jinsScreen"],
    relatedReadings: [
      {
        href: "/articles/sengoku-otome-5-reel-lock-analysis-sns-topic",
        label: "スマスロ戦国乙女5の新解析が話題｜リールロック3段階濃厚演出・剣聖チャンスの終了条件など",
      },
      {
        href: "/articles/ryodai-2026-sns-topic",
        label: "「2026年の良台は？」がXで話題｜挙がった機種と賛否を整理",
      },
    ],
  },
  "world-dai-star": {
    offerIds: ["soundcoreLiberty4", "mobileBatteryCable", "jinsScreen"],
    relatedReadings: [
      {
        href: "/articles/ryodai-2026-sns-topic",
        label: "「2026年の良台は？」がXで話題｜挙がった機種と賛否を整理",
      },
    ],
  },
  "salaryman-banchou-2": { offerIds: ["soundcoreLiberty4", "mobileBatteryCable", "jinsScreen"] },
  "twin-angel-2": {
    relatedReadings: [
      {
        href: "/articles/twin-angel-2-yome-freeze-sammy-answer-news",
        label: "ツインエンジェル2の嫁フリーズ、発生契機をサミー公式が回答",
      },
      {
        href: "/articles/twin-angel-2-yuri-kukan-stock-sns-topic",
        label: "ツインエンジェル2、有利区間切れでストック消滅？ 実戦報告が話題",
      },
      {
        href: "/articles/twin-angel-2-setting-analysis-update-sns-topic",
        label: "ツインエンジェル2、設定判別解析を大幅更新｜小役・超MB・サミートロフィーなど判明",
      },
    ],
  },
  "maho-akogarete": {
    relatedReadings: [
      {
        href: "/articles/ryodai-2026-sns-topic",
        label: "「2026年の良台は？」がXで話題｜挙がった機種と賛否を整理",
      },
    ],
  },
};
