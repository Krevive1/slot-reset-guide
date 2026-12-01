import Link from "next/link";
import Image from "next/image";
import type { Metadata } from "next";
import JsonLd from "@/components/seo/JsonLd";
import Breadcrumbs from "@/components/site/Breadcrumbs";
import LineCta from "@/components/site/LineCta";
import ShareButtons from "@/components/site/ShareButtons";
import AffiliateProductBox from "@/components/site/AffiliateProductBox";
import Comments from "@/components/machine/Comments";
import WanchankunComment from "@/components/machine/WanchankunComment";
import { getActiveAffiliateOffer } from "@/lib/affiliate/offers";
import { buildBreadcrumbJsonLd, buildGenericArticleJsonLd } from "@/lib/seo/jsonld";
import { SITE_URL } from "@/lib/site";

const slug = "goul-enen-3700-column";
const title = "「今日は行かないでおこう」と3回唱えた日に、東京喰種と炎炎で3700枚出た話";
const description =
  "スロ仲間とのモーニングから始まり、「今日は行かないでおこう」と自問自答した末に、気づけばいつものホールへ。東京喰種のバトル天井、ジャグラーでの寄り道、初打ちの炎炎ノ消防隊2で上位ATに遅れて気づく事件を経て、最後は残り4枚から有馬に勝利。運営者の実践記録コラムです。";
const url = `${SITE_URL}/articles/${slug}`;
const heroImage = `/images/articles/${slug}.webp`;
const publishedAt = "2026-12-02";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: url },
  openGraph: {
    title,
    description,
    url,
    type: "article",
    images: [{ url: heroImage }],
  },
  twitter: {
    card: "summary_large_image",
    title,
    description,
    images: [heroImage],
  },
};

function ArticlePhoto({
  src,
  alt,
  caption,
  width,
  height,
}: {
  src: string;
  alt: string;
  caption: string;
  width: number;
  height: number;
}) {
  return (
    <figure style={{ margin: "24px 0" }}>
      <Image
        unoptimized
        src={src}
        alt={alt}
        width={width}
        height={height}
        sizes="(max-width: 720px) 100vw, 720px"
        style={{ width: "100%", height: "auto" }}
      />
      <figcaption className="section-note" style={{ marginTop: "8px" }}>
        {caption}
      </figcaption>
    </figure>
  );
}

export default function GoulEnen3700ColumnPage() {
  const batteryOffer = getActiveAffiliateOffer("mobileBatteryCable");
  const articleJsonLd = buildGenericArticleJsonLd({ headline: title, description, url });
  const breadcrumbJsonLd = buildBreadcrumbJsonLd([
    { name: "トップ", url: SITE_URL },
    { name: title, url },
  ]);

  return (
    <article>
      <JsonLd data={articleJsonLd} />
      <JsonLd data={breadcrumbJsonLd} />
      <Breadcrumbs items={[{ name: "トップ", href: "/" }, { name: title, href: `/articles/${slug}` }]} />

      <div className="article">
        <h1 className="page-title">{title}</h1>
        <p className="updated-at">公開日：{publishedAt}</p>

        <div className="thumbnail">
          <Image
            unoptimized
            src={heroImage}
            alt="行かないつもりが東京喰種と炎炎ノ消防隊2で3700枚出た実践記録"
            fill
            sizes="(max-width: 720px) 100vw, 720px"
            style={{ objectFit: "cover" }}
          />
        </div>

        <p>先に結果だけ言っておきます。</p>
        <p>この日、私は<strong>3700枚</strong>出しました。</p>
        <p>ただ、その日の朝。</p>
        <p>私は「今日は行かないでおこう」と、少なくとも3回は心に誓っています。</p>
        <p>この記事は、その誓いが<strong>どのように破られたか</strong>の記録です。</p>

        <h2>ホットケーキという最後の理性</h2>
        <p>ある日の朝。</p>
        <p>スロ仲間の先輩・後輩と、3人でモーニングを食べに行きました。</p>
        <p>ただ、私は前日の夜に<strong>焼肉きんぐの食べ放題</strong>で、吐く寸前まで食べています。</p>
        <p>お腹はまったく空いていません。</p>
        <p>胃袋はまだ、前日の夜を生きていました。</p>
        <p>なので、頼んだのはホットケーキ。</p>
        <p>うん。おいしい。</p>
        <p>この日の私が、まともな判断をしたのは、たぶんこのホットケーキが最後です。</p>

        <h2>「先に待ってるで」</h2>
        <p>この日、私は用事があったので、ここで別行動。</p>
        <p>先輩と後輩は、朝から抽選を受けにパチ屋へ向かいます。</p>
        <p>別れ際、一言だけ添えられました。</p>
        <p><strong>「先に待ってるで」</strong></p>
        <p>なんでしょう、この一言。</p>
        <p>約束はしていません。</p>
        <p>行くとも言っていません。</p>
        <p>でも、すでに待たれています。</p>
        <p>予約した覚えのないお店から、「お席ご用意してます」と言われた気分です。</p>

        <h2>自問自答、そして気づけば運転席</h2>
        <p>用事が終わったのは、10時半すぎ。</p>
        <p>ここからの私の頭の中は、こうです。</p>
        <p>「今日は行かないでおこう」</p>
        <p>「今日は行かないでおこう」</p>
        <p>「でも、行こうかな」</p>
        <p>「どうしよう」</p>
        <p>「やっぱやめよう」</p>
        <p>強い意志で、いったん帰宅しました。</p>
        <p>えらい。</p>
        <p>ここだけ切り取れば、とてもえらい。</p>
        <p>家でやることも済ませて、時刻は11時半。</p>
        <p>そして、<strong>気がつけば車に乗っていました。</strong></p>
        <p>行き先は、いつものパチ屋です。</p>
        <p>また来ちまったよ。</p>
        <p>あの自問自答は、いったい何だったのか。</p>
        <p>結論は最初から出ていて、頭の中で会議だけ開いていた気がします。</p>
        <p>まるで会社で上司がやっている退屈な会議だぜ。</p>
        <p>議事録には「行く」としか書いてありません。</p>
        <p>だって、私を待ってる人が居るんだから。</p>

        <h2>いつもの東京喰種の島へ</h2>
        <p>
          向かったのは、もちろんいつもの<Link href="/machines/tokyo-ghoul">L東京喰種</Link>の島。
        </p>
        <p>「いつもの」と自然に書いてしまうあたりに、もう答えが出ています。</p>
        <p>うろうろしていると、1台だけ<strong>朝イチCZスルー台</strong>がありました。</p>
        <p>着席。</p>
        <p>迷いはありません。</p>
        <p>さっきまで、あれだけ迷っていたのに。</p>
        <p>すぐにCZに当たって突破、AT。</p>
        <p>……からの駆け抜け。</p>
        <p>終了画面は、<strong>高設定示唆（弱）</strong>。</p>
        <p>弱い。</p>
        <p>弱いけど、いいじゃない。</p>
        <p>続いて100G以内に強レア役を引いて、CZ突破、AT。</p>
        <p>……からの、また駆け抜け。</p>
        <p>終了画面は、また<strong>高設定示唆（弱）</strong>。</p>
        <p>いいじゃない。</p>
        <p>弱い示唆でも、2回続けば、気持ちだけは強くなってきます。</p>
        <p>弱い×2で、私の中では「中」くらいになっていました。</p>
        <p>そういう計算ではありません。</p>
        <p>そして、この駆け抜けのあとに引き戻し。またATへ。</p>
        <p>ここからBITESを3戦、4戦と突破して、5戦目。</p>
        <p><strong>有馬、乱入。</strong></p>
        <p>時は来た。それだけだ。</p>

        <h2>初めてのバトル天井</h2>
        <p>その有馬戦、まさかの<strong>バトル天井150G</strong>。</p>

        <ArticlePhoto
          src={`/images/articles/${slug}-01-arima-battle-ceiling.webp`}
          alt="東京喰種の有馬戦でバトル天井150Gに到達した画面"
          caption="有馬とのバトルが150Gに到達。喰種でバトル天井は初めてでした。"
          width={900}
          height={1597}
        />

        <p>喰種は何度も打っていますが、バトル天井まで行ったのは初めてです。</p>
        <p>150G、ずっと有馬と向き合っていました。</p>
        <p>ほぼお見合いです。</p>
        <p>あまりに長く見つめ合ったので、途中から少し情が湧いてきました。</p>
        <p>でも最後は、しっかりリプレイを引いて勝利。</p>
        <p>情より出玉です。</p>

        <ArticlePhoto
          src={`/images/articles/${slug}-02-arima-judgement-right.webp`}
          alt="東京喰種で有馬ジャッジメントの権利を獲得した画面"
          caption="有馬に勝って、有馬ジャッジメントの権利を獲得。"
          width={900}
          height={1587}
        />

        <p><strong>有馬ジャッジメントの権利を獲得。</strong></p>
        <p>そのあとは赫眼を引いて不利益に行くも、通せず。</p>
        <p>いろいろありつつ、気づけば<strong>2700枚</strong>。</p>
        <p>そして、有馬ジャッジメントへ突入。</p>
        <p>ここは私の得意分野です。</p>
        <p>……でしたが、今回は通せず。</p>
        <p>得意分野とは。</p>
        <p>天国をフォローして、AT当選するも駆け抜け。</p>
        <p>200Gまで回してやめました。</p>
        <p><strong>ここでやめていれば、きれいな話でした。</strong></p>

        <h2>「少しジャグ連してから帰ろう」</h2>
        <p>2700枚を持って、向かったのはジャグラーの島。</p>
        <p>「少しジャグ連してから帰ろう」</p>
        <p>そんな軽い気持ちでした。</p>
        <p>この「少し」という言葉ほど、パチ屋で信用できないものはありません。</p>
        <p>まだ1回も当たっていない台に座って、当たらず。</p>
        <p>移動して、また当たらず。</p>
        <p>GOGO！ランプは、最後まで静かでした。</p>
        <p>気づけば<strong>500枚</strong>使っていました。</p>
        <p>なんて愚かなことをしたんだ……。</p>
        <p>後悔しながら、トボトボとまた喰種の島へ戻ります。</p>
        <p>この辺から、自分でも気づいていました。</p>
        <p><strong>また精神世界の中に入っていることに。</strong></p>

        <h2>誰か盗った？</h2>
        <p>後輩が打っていた台の隣に、AT後700Gでやめてある台がありました。</p>
        <p>座って打つと、すぐに当たります。</p>
        <p>……駆け抜け。</p>
        <p>持ち玉を見ると、<strong>1900枚</strong>。</p>
        <p>なんで？</p>
        <p>めっちゃ減ってるやん。</p>
        <p>誰か盗った？</p>
        <p>防犯カメラを確認したいところですが、映っているのはたぶん私です。</p>
        <p>（盗ったのは私です）</p>

        <h2>僕はグールじゃない。カバネだ</h2>
        <p>
          次に座ったのは、<Link href="/machines/kabaneri-kaimon-kessen">カバネリ 海門決戦</Link>。
        </p>
        <p>朝イチ160Gで捨ててあったので、拾いました。</p>
        <p>僕はグールじゃない。</p>
        <p><strong>カバネだ。</strong></p>
        <p>種族を変えても、やることは同じです。</p>
        <p>すると、まさかの朝イチ天井手前<strong>570G</strong>でAT。</p>
        <p>ほぼ天井。</p>
        <p>天井に「ちょっと待って」と言われて、手前で止められた感じです。</p>
        <p>それが4連して、少し減らして、持ち玉は<strong>1700枚</strong>。</p>
        <p>なんで？</p>
        <p>めっちゃ減ってるやん。</p>
        <p>さっき2700枚あったのに。</p>
        <p>当たっているのに減っている。</p>
        <p>この日いちばんの謎です。</p>

        <h2>打ってみたかっただけツアー</h2>
        <p>
          次は、<Link href="/machines/gojira-vs-evangelion-2">ゴジラ対エヴァンゲリオン2</Link>。
        </p>
        <p>これは、ただ打ってみたかった。</p>
        <p>100Gで捨ててあった台で、250Gにゾーンがあるらしいので、そこまで打って当たらず、やめ。</p>
        <p>ゴジラにもエヴァにも会えませんでした。</p>
        <p>
          次は、<Link href="/machines/juoh">獣王</Link>。
        </p>
        <p>これも打ってみたかってん。</p>
        <p>130Gまで回されていた台を、330Gまで回して当たらず、やめ。</p>
        <p>サバンナにも行けませんでした。</p>
        <p>この時間帯の私は、立ち回りというより、<strong>観光</strong>をしていました。</p>
        <p>しかも、どの名所にも入れていません。</p>
        <p>その後、私の座った獣王は上手な飼い主の元へと移り、</p>
        <p>万枚を出させられていました。可哀想です。やめてあげて。</p>

        <h2>「炎炎は面白いから打っちゃう」</h2>
        <p>次に見つけたのが、炎炎ノ消防隊2。</p>
        <p>朝イチから750G、RB3回スルー。</p>
        <p>ただ、私はこの台を打ったことがありません。</p>
        <p>なので、友達にLINEしました。</p>
        <p>「この台が捨ててあったら打つ？」</p>
        <p>返ってきたのは、</p>
        <p><strong>「炎炎は面白いから打っちゃう」</strong></p>
        <p>期待値の話は、一文字も出てきませんでした。</p>
        <p>判断基準は「面白いかどうか」。</p>
        <p>なのに、なぜか背中を押されて着席。</p>
        <p>人は、正しい理由より、楽しそうな理由で動く生き物です。</p>
        <p>訳も分からず400Gほど回して、エピソードボーナスが当たり、ATへ。</p>
        <p>そのATで炎炎ブーストを引くも、3連で終了。</p>
        <p>でも119Gで引き戻し。</p>
        <p>そこから、訳も分からず4連ぐらい。</p>
        <p>この台について分かっていることは、まだほぼゼロです。</p>
        <p>すると、なんだか<strong>雰囲気の違うAT</strong>になりました。</p>
        <p>なんだろう、と思いながら炎炎ブーストを引いて、それが10連ぐらい続いていたところに、LINEを送った友達が登場。</p>
        <p>「打ってるやん！」</p>
        <p>そりゃ打ってます。</p>
        <p>あなたが「打っちゃう」と言ったので。</p>
        <p>普段からノリ打ちしては、足を引っ張ってばかりの私。</p>
        <p>ここで恩を返すチャンスです。</p>
        <p>「ノリ打ちにする？」</p>
        <p>こうして、ノリ打ちが成立しました。</p>

        <h2>初打ちあるある</h2>
        <p>炎炎ブーストは15連ぐらいで終了。</p>
        <p>ATに戻ったところで、友達が画面を見て言いました。</p>
        <p><strong>「炎炎ラッシュ入ってるやん！なんで？」</strong></p>
        <p>初打ちの私は、こう答えました。</p>
        <p><strong>「何が？」</strong></p>
        <p>「これ、上位やで」</p>
        <p>……上位？</p>
        <p>自分が上位ATを打っていることに、ここで初めて気づきました。</p>
        <p>本人だけが知らないサプライズパーティーです。</p>
        <p>初打ちあるあるを、全力でかましました。</p>
        <p>さっきの「雰囲気の違うAT」は、どうやらそういうことだったようです。</p>
        <p>雰囲気で打っていたら、雰囲気の違うATに入っていました。</p>

        <ArticlePhoto
          src={`/images/articles/${slug}-03-enen-rush.webp`}
          alt="炎炎ノ消防隊2の炎炎ラッシュ突入画面"
          caption="初打ちで入っていた炎炎ラッシュ。本人は友達に言われるまで気づいていませんでした。"
          width={900}
          height={1200}
        />

        <h2>「もう疲れたから帰りたい……」</h2>
        <p>気づけば持ち玉は<strong>3000枚</strong>ぐらい。</p>
        <p>時刻は19時すぎ。</p>
        <p>肩も頭も痛いので、さあ帰ろう。</p>
        <p>そう思ったところで、友達が一言。</p>
        <p><strong>「グール行こうか」</strong></p>
        <p>「もう疲れたから帰りたい……」</p>
        <p>と言いながら、足はちゃんと喰種の島へ向かっていました。</p>
        <p>口と足が、別の人格です。</p>
        <p>なお、決定権は足にあります。</p>
        <p>気づけば並びで2台確保。</p>
        <p>どちらもAT後200Gほど回された台です。</p>
        <p>2台とも、600G（CZ間天井）まで打つことにしました。</p>

        <h2>初戦有馬、何回引いたことある？</h2>
        <p>先に友達がCZ突破、AT。</p>
        <p>私は隣で聞きました。</p>
        <p>「初戦有馬って、何回引いたことある？」</p>
        <p>「何回もあるで」</p>
        <p>「俺、1回しか引いたことない」</p>
        <p>そんな会話をしていた、そのあとです。</p>
        <p>私の台もCZを突破して、その初戦。</p>
        <p><strong>有馬が出ました。</strong></p>
        <p>フラグの回収が早すぎます。</p>
        <p>2人で目を合わせて、</p>
        <p>きたっ！</p>
        <p>……となったものの、その有馬が強い。強い。</p>
        <p>バトルも勝てず、ATは<strong>ラスト4枚</strong>。</p>
        <p>ああ……もう終わる……。</p>
        <p>隣の友達の顔も、だんだん「お疲れさま」の顔になっていきます。</p>

        <h2>残り4枚からの有馬</h2>
        <p>その時、リゼルーレットが来て、<strong>強チェリー</strong>。</p>
        <p>上乗せは30枚。</p>
        <p>ただ、バトルの煽りがないので、バトルは取れていない……。</p>
        <p>延命はしたけど、治療はできていない状態です。</p>
        <p>ところが次のゲーム。</p>
        <p><strong>弱チェリー</strong>を引いて、バトルの煽りが来ました。</p>
        <p>とりあえず、バトルは取った！</p>
        <p>そのバトルで、リプレイを引いて<strong>赤カットイン</strong>。</p>
        <p>もう、勝ち確ですね。こんなの。</p>
        <p><strong>残り4枚から、奇跡の有馬勝利。</strong></p>
        <p>隣で2人、声にならない声が出ていました。</p>
        <p>……そのBITESは、50枚で終了。</p>
        <p>奇跡のわりに、ご褒美は控えめの有馬あるあるでした。</p>
        <p>そして、ATもすぐに終わり、<strong>有馬ジャッジメント</strong>へ。</p>

        <h2>得意の有馬ジャッジメント</h2>
        <p>私の得意な有馬ジャッジメント。</p>
        <p>もちろん、<strong>3ゲーム目にリプレイで通します。</strong></p>
        <p>簡単、簡単。</p>
        <p>（昼の有馬ジャッジメントは、なかったことにしています）</p>
        <p>リプレイで<strong>1000枚</strong>を獲得。</p>
        <p>裏は、なし。</p>
        <p>そして、気づけば私の持ち玉は<strong>3700枚</strong>ほど。</p>

        <ArticlePhoto
          src={`/images/articles/${slug}-04-mukade-860.webp`}
          alt="東京喰種のTOTAL+860枚表示の画面"
          caption="ムカデでTOTAL+860枚。"
          width={900}
          height={1200}
        />

        <p>友達と合わせて、<strong>5100枚</strong>ほどになりました。</p>

        <h2>この日の持ち玉の推移</h2>
        <p>せっかくなので、この日の私の持ち玉を振り返っておきます。</p>
        <ul>
          <li>喰種の有馬ジャッジメント前：<strong>2700枚</strong></li>
          <li>ジャグラーで500枚使って：<strong>約2200枚</strong></li>
          <li>喰種で駆け抜けて：<strong>1900枚</strong>（誰か盗った？）</li>
          <li>カバネリで4連したのに：<strong>1700枚</strong>（なんで？）</li>
          <li>炎炎の上位AT（ノリ打ち）：<strong>約3000枚</strong></li>
          <li>最後の喰種で有馬に勝って：<strong>約3700枚</strong>（友達と合わせて約5100枚）</li>
        </ul>
        <p>ジェットコースターです。</p>
        <p>しかも、乗っている本人がいちばん状況を分かっていません。</p>

        <h2>大勝ち。ただし、全身が痛い</h2>
        <p>大勝ちです。</p>
        <p>久しぶりの勝ちで、最高にうれしい。</p>
        <p>ただ、頭、肩、腰、足。</p>
        <p><strong>全部痛い。</strong></p>
        <p>出玉と引き換えに、体のあちこちを差し出しました。</p>
        <p>気づけば21時でした。</p>
        <p>11時半に「行かないでおこう」と言っていた男が、21時まで打っていたことになります。</p>
        <p>これは一日で起きた出来事です。本当にあった怖い話。</p>
        <p>帰りに、すき家を食べて帰りました。</p>
        <p>グールになり、カバネになり、最後にすき家で、ようやく人間に戻りました。</p>
        <p>朝はホットケーキ、昼はガム。夜はすき家。</p>
        <p>前の日は焼肉きんぐ。</p>
        <p>スロットより、食べ物の記録のほうが詳しくなってきた気がします。</p>
        <p>次の日の朝、私はたぶん、また言うと思います。</p>
        <p><strong>「今日は行かないでおこう」</strong></p>

        <WanchankunComment>
          <span className="wanchankun-comment-para">
            「行かないでおこう」の自問自答、打つ人ならみんな経験があるはずだワン🐶 今回は最後の残り4枚から有馬に勝てたけど、ジャグラーで500枚減らしたところみたいに、寄り道で出玉が減る日もあるよね。長時間打つ日は、体もしっかり休めてね！
          </span>
          <span className="wanchankun-comment-para">
            みんなは「今日は行かないでおこう」と思った日に、結局行ってしまったことはある？ そのときの結果も、ぜひ教えてほしい！
          </span>
        </WanchankunComment>

        {batteryOffer && (
          <section className="card" aria-labelledby="battery-heading">
            <h2 id="battery-heading">長時間の実戦のお供に</h2>
            <p>
              今回は11時半から21時まで、友達とのLINEや写真・動画の撮影でスマホも一日フル稼働でした。長く打つ日は、スマホの電池切れにも気をつけたいところです。
            </p>
            <div className="product-box-grid">
              <AffiliateProductBox
                provider={batteryOffer.provider}
                name={batteryOffer.serviceName}
                note={batteryOffer.description ?? "詳細はリンク先でご確認ください。"}
                ctaLabel={batteryOffer.ctaLabel}
                ctaHref={batteryOffer.href}
                disclosure={batteryOffer.disclosure}
                offerType={batteryOffer.offerType}
                serviceName={batteryOffer.serviceName}
                imageSrc={batteryOffer.imageSrc}
                placement="conclusion"
                affiliateProgram={batteryOffer.programName}
              />
            </div>
          </section>
        )}

        <div className="article-link-box">
          <p>
            前回のコラムはこちら：
            <Link href="/articles/tokyo-ghoul-jiro-8586-column">二郎系ラーメンを食べに遠征したら、東京喰種で8586枚出た話</Link>
          </p>
        </div>

        <ShareButtons url={url} title={title} />
        <Comments slug={slug} title={title} />
        <LineCta />
      </div>
    </article>
  );
}
