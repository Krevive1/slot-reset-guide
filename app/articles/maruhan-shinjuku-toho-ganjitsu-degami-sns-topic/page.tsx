import Link from "next/link";
import Image from "next/image";
import type { Metadata } from "next";
import JsonLd from "@/components/seo/JsonLd";
import Breadcrumbs from "@/components/site/Breadcrumbs";
import LineCta from "@/components/site/LineCta";
import ShareButtons from "@/components/site/ShareButtons";
import TweetEmbed from "@/components/site/TweetEmbed";
import AffiliateProductBox from "@/components/site/AffiliateProductBox";
import StickyBottomBanner from "@/components/site/StickyBottomBanner";
import { buildBreadcrumbJsonLd, buildGenericArticleJsonLd } from "@/lib/seo/jsonld";
import { getActiveAffiliateOffer } from "@/lib/affiliate/offers";
import { SITE_URL } from "@/lib/site";
import WanchankunComment from "@/components/machine/WanchankunComment";

const slug = "maruhan-shinjuku-toho-ganjitsu-degami-sns-topic";
const title =
  "マルハン新宿東宝ビル店、元日の総差枚約189万枚｜664台の出玉データがSNSで話題";
const description =
  "2027年1月1日、マルハン新宿東宝ビル店の全664台分の公開台データが集計アカウントの投稿でXで話題になっています。総差枚+1,895,500枚・勝率524/664（約78.9%）という結果と、話題になった機種を整理します。「全台が設定6だった」という情報はSNS上の推測であり、店舗側の公式発表ではありません。";
const url = `${SITE_URL}/articles/${slug}`;
const heroImage = `/images/articles/${slug}.webp`;
const publishedAt = "2027-01-02";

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

export default function MaruhanShinjukuTohoGanjitsuDegamiSnsTopicPage() {
  const foodOffer = getActiveAffiliateOffer("amazonFoodDrink");
  const vodOffer = getActiveAffiliateOffer("abemaPremium");
  const articleJsonLd = buildGenericArticleJsonLd({ headline: title, description, url });
  const breadcrumbJsonLd = buildBreadcrumbJsonLd([
    { name: "トップ", url: SITE_URL },
    { name: title, url },
  ]);

  return (
    <article>
      <JsonLd data={articleJsonLd} />
      <JsonLd data={breadcrumbJsonLd} />
      <Breadcrumbs
        items={[
          { name: "トップ", href: "/" },
          { name: title, href: `/articles/${slug}` },
        ]}
      />

      <div className="article">
        <h1 className="page-title">{title}</h1>
        <p className="updated-at">公開日：{publishedAt}</p>

        <div className="thumbnail">
          <Image unoptimized
            src={heroImage}
            alt="マルハン新宿東宝ビル店の元日の出玉データが話題になっていることを紹介するワンチャンくんのイメージ"
            fill
            sizes="(max-width: 720px) 100vw, 720px"
            style={{ objectFit: "cover" }}
          />
        </div>

        <p>
          2027年1月1日、東京・新宿の「マルハン新宿東宝ビル店」の全664台分の公開台データが、データ集計アカウントの投稿でXに紹介され話題になっています。
          <strong>総差枚+1,895,500枚・平均差枚+2,854枚・勝率524/664（約78.9%）</strong>という結果で、
          一部の投稿では「全台が設定6だった」とも紹介されていますが、<strong>これは投稿者による推測であり、店舗側が設定を公式に発表したものではありません</strong>。
          この記事では、公開されている台データの数値だけを整理して紹介します。
        </p>

        <h2>全体の結果</h2>
        <p>
          データ集計サイト「スロレポ」が公開している同店1月1日のページによると、スロット664台の全体結果は次のとおりです。
        </p>
        <ul>
          <li>総差枚：+1,895,500枚</li>
          <li>平均差枚：+2,854枚</li>
          <li>平均G数：7,155G</li>
          <li>勝率：524/664（約78.9%）</li>
        </ul>
        <TweetEmbed
          tweetUrl="https://x.com/slorepo/status/2139139927925567758"
          authorName="スロレポ"
        />
        <p className="section-note">
          元日はホールが「御祝儀営業」として設定を奮発する傾向が毎年話題になりますが、664台という台数規模と勝率8割近くという結果の大きさから、今回は特に大きな反響になっています。
        </p>

        <h2>当サイトで扱う機種の結果（平均差枚、上位から抜粋）</h2>
        <p>
          スロレポの機種別データのうち、当サイトで機種ページを扱っているものを平均差枚の大きい順に抜粋します（台数が少ない機種は参考程度にご覧ください）。
        </p>
        <ul>
          <li><Link href="/machines/karakuri-circus-2">Lパチスロからくりサーカス2</Link>：平均+8,680枚（5台中5台プラス）</li>
          <li><Link href="/machines/sao-alternative-ggo">ソードアート・オンライン オルタナティブ ガンゲイル・オンライン</Link>：平均+8,250枚（4台中3台プラス）</li>
          <li><Link href="/machines/chibariyo-2">チバリヨ2</Link>：平均+7,600枚（3台中3台プラス）</li>
          <li><Link href="/machines/toaru-majutsu-no-index-2">スマスロ とある魔術の禁書目録2</Link>：平均+7,233枚（3台中2台プラス）</li>
          <li><Link href="/machines/tokyo-ghoul">L東京喰種</Link>：平均+4,354枚（42台中34台プラス）</li>
          <li><Link href="/machines/juoh">スマスロ獣王</Link>：平均+3,900枚（5台中4台プラス）</li>
          <li><Link href="/machines/sengoku-otome-5">L戦国乙女5 業火を穿つ宿焔の双刃</Link>：平均+3,414枚（14台中10台プラス）</li>
          <li><Link href="/machines/basilisk-4">スマスロ バジリスク～甲賀忍法帖～Ⅳ</Link>：平均+3,213枚（22台中15台プラス）</li>
          <li><Link href="/machines/monkey-turn-v">スマスロモンキーターンV</Link>：平均+3,192枚（14台中11台プラス）</li>
          <li><Link href="/machines/million-god-kamigami-no-kiseki">スマスロ ミリオンゴッド-神々の軌跡-</Link>：平均+3,159枚（22台中15台プラス）</li>
          <li><Link href="/machines/shinuchi-yoshimune">真打 吉宗</Link>：平均+900枚（12台中6台プラス）</li>
        </ul>
        <p className="section-note">
          台数が少ない機種（1〜3台）は、たまたまその日・その台が良かっただけの可能性もあり、機種全体の傾向を示すものではありません。
        </p>

        <h2>確認できていないこと・注意してほしいこと</h2>
        <ul>
          <li>
            「全台が設定6だった」という情報は、公開されている差枚・勝率のデータから投稿者が推測したもので、<strong>マルハン側が設定を公式に発表した事実ではありません</strong>。
          </li>
          <li>
            今回の数値は、あくまで<strong>この1日・この店舗だけのデータ</strong>です。他の日や他の店舗でも同じ傾向になるとは限りません。
          </li>
          <li>
            当サイトでは、店舗の営業方針や意図についての推測は行いません。公開されている台データの紹介にとどめています。
          </li>
        </ul>

        <WanchankunComment>
          <span className="wanchankun-comment-para">
            元日から664台・勝率約79%というのはなかなか見ない規模のデータだワン。からくりサーカス2やとある魔術の禁書目録2みたいに、当サイトで扱ってる機種も名前が挙がってて気になるワン🐶
          </span>
          <span className="wanchankun-comment-para">
            ただ「全台設定6」は投稿者の見立てであって確定情報じゃないから、その日その店の結果として参考程度に見るのがおすすめだワン。みんなの地元のホールは、元日どうだったかな？
          </span>
        </WanchankunComment>
        <div className="product-box-grid product-box-grid--single">
          {foodOffer && (
            <AffiliateProductBox
              provider={foodOffer.provider}
              name={foodOffer.serviceName}
              note={foodOffer.description ?? "詳細はリンク先でご確認ください。"}
              ctaLabel={foodOffer.ctaLabel}
              ctaHref={foodOffer.href}
              disclosure={foodOffer.disclosure}
              offerType={foodOffer.offerType}
              serviceName={foodOffer.serviceName}
              imageSrc={foodOffer.imageSrc}
              placement="mid_article"
              affiliateProgram={foodOffer.programName}
            />
          )}
        </div>
        <StickyBottomBanner offer={vodOffer} />

        <div className="article-link-box">
          <p>
            朝一リセット・リセット恩恵の基礎については、
            <Link href="/beginner">朝一リセットとは？初心者向け解説</Link>
            で整理しています。
          </p>
        </div>

        <h2>関連ページ</h2>
        <ul>
          <li><Link href="/machines/basilisk-4">スマスロ バジリスク～甲賀忍法帖～Ⅳの朝イチ・天井・やめどきまとめ</Link></li>
          <li><Link href="/machines/karakuri-circus-2">Lパチスロからくりサーカス2の朝イチ・天井まとめ</Link></li>
          <li><Link href="/machines/million-god-kamigami-no-kiseki">スマスロ ミリオンゴッド-神々の軌跡-の朝イチ・天井まとめ</Link></li>
        </ul>

        <h2>参考情報</h2>
        <p className="section-note">
          本記事は、以下の情報を参考に作成しました。埋め込みポスト・外部サイトの内容は投稿者・運営者自身の発言であり、本記事の見解ではありません。
        </p>
        <ul>
          <li>
            <a href="https://x.com/slorepo/status/2139139927925567758" target="_blank" rel="noopener noreferrer nofollow">
              スロレポ（Xの投稿）
            </a>
          </li>
          <li>
            <a href="https://www.slorepo.com/hall/3/20270101/" target="_blank" rel="noopener noreferrer nofollow">
              スロレポ「マルハン新宿東宝ビル店」2027/1/1データページ
            </a>
          </li>
        </ul>

        <ShareButtons url={url} title={title} />
        <LineCta />
      </div>
    </article>
  );
}
