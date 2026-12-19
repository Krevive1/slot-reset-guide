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

const slug = "basilisk-4-ichimaiyaku-settei-sa-sns-topic";
const title =
  "バジリスク4「1枚役に特大設定差」投稿が30万表示超｜公開解析では全設定共通";
const description =
  "2026年12月19日、スマスロ バジリスク～甲賀忍法帖～Ⅳの「1枚役に特大設定差」とする投稿がXで30万回以上表示されました。一方、一撃とちょんぼりすたの公開解析では1枚役は全設定共通とされています。投稿の主張と公開解析を照合し、現時点で確認できることとできないことを整理します。";
const url = `${SITE_URL}/articles/${slug}`;
const heroImage = `/images/articles/${slug}.webp`;
const publishedAt = "2026-12-19";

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

export default function Basilisk4IchimaiyakuSetteiSaSnsTopicPage() {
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
            alt="バジリスク4の1枚役の設定差について、投稿を公開解析と照合するワンチャンくんのイメージ"
            fill
            sizes="(max-width: 720px) 100vw, 720px"
            style={{ objectFit: "cover" }}
          />
        </div>

        <p>
          2026年12月19日の午前、「スマスロ バジリスク～甲賀忍法帖～Ⅳ」の<strong>1枚役に特大の設定差がある</strong>とする投稿がXに出て、30万回以上表示されました。
          導入日は12月21日で、投稿はその2日前です。
          この記事では、<strong>投稿の内容と、一撃・ちょんぼりすたの公開解析を照らし合わせた結果</strong>を整理します。
          投稿が誤りだと断定する記事ではありません。「現時点で、主要な解析では確認できていない」という報告です。
        </p>

        <h2>投稿の主張</h2>
        <p>
          「スロット優良情報大拡散『まいちゃん』覚醒」さんが12月19日10時36分に投稿した内容は、次のとおりです。
          30万5千回以上表示され、いいねは2,142件、リポストは162件、ブックマークは1,026件でした（12月19日の確認時点）。
        </p>
        <TweetEmbed
          tweetUrl="https://x.com/god_072/status/2134100427071516997"
          authorName="スロット優良情報大拡散『まいちゃん』覚醒"
        />
        <ul>
          <li>「バジリスク4」の1枚役に設定差があるとしている</li>
          <li>確率として、設定1は1/40、設定4は1/29、設定5は1/25、設定6は1/23と書いている（設定2・3の数字は書かれていない）</li>
          <li>「中段ベ-ベ-リ」「中段リ-ベ-ベ」「中段リ-リ-チェ」の出目を、通常時・AT中ともにカウントできるとしている</li>
          <li>「モンキー並に設定判別スピードが早い」としている</li>
        </ul>
        <p className="section-note">
          投稿には、数字の出どころ（公式資料や実戦データなど）を示す説明や画像は付いていません。
        </p>

        <h2>公開解析との照合</h2>
        <p>
          当サイトで確認できた解析サイトは次のとおりです。いずれも、<strong>1枚役の確率は全設定共通</strong>として掲載しています。
        </p>
        <ul>
          <li>
            <strong>一撃</strong>（小役確率ページ、2026年12月18日更新）：「小役確率【全設定共通】」として、1枚役Aは1/4.4、1枚役Bは1/40.9。
          </li>
          <li>
            <strong>ちょんぼりすた</strong>：「小役確率（全設定共通）」として、1枚Aは1/4.4、1枚Bは1/40.9。
          </li>
        </ul>
        <p>
          設定差があると掲載されている項目は、別のところにあります。
          一撃では<strong>バジリスクタイム（AT）確率とCZ出現率（偶数設定かつ高設定ほど優遇）、終了画面、ユニバプレート</strong>など、
          ちょんぼりすたでは<strong>CZ確率、BT初当り確率、ループストック率</strong>などです。
          どちらの解析にも、1枚役の設定差は載っていません。
        </p>
        <p className="section-note">
          ちょんぼりすたでは、巻物・強ベルのCZ当選率と、強チェリー・強ベルのBT直撃当選率にも設定差があるとみられると書かれています（設定1の数値のみ判明、ほかは調査中）。
          これらも1枚役の確率ではありません。
        </p>

        <h2>確認できていないこと</h2>
        <ul>
          <li>
            <strong>投稿にある数字の根拠</strong>：公開されている解析や、メーカー・公式の資料では確認できていません。
          </li>
          <li>
            <strong>投稿の出目（中段ベ-ベ-リなど）</strong>：当サイトが確認した解析サイトには記載がありません。ただし、「見つからない」ことは「存在しない」ことの証明ではありません。
          </li>
          <li>
            <strong>同じ主張の他の投稿</strong>：Xで「バジリスク4 1枚役 設定差」を検索しましたが、同じ内容を述べた別の投稿は見つかりませんでした（12月19日確認）。
          </li>
        </ul>
        <p>
          なお、投稿の「設定1：1/40」は、解析サイトが全設定共通として載せている1枚役Bの確率（1/40.9）に近い数字です。
          これは並べて見られる事実であり、数字の由来について当サイトが推測するものではありません。
        </p>

        <h2>投稿者のアカウントについて</h2>
        <p>
          このアカウントの返信欄やほかの投稿には、有料サロンを紹介するnote記事へ誘導する投稿が並んでいます（12月19日確認）。
          当サイトは、その内容や運営について評価をしていません。事実として、有料情報への誘導が行われている、とだけお伝えします。
          どの情報を信頼するかは、読者の皆さんの判断でお願いします。
        </p>

        <h2>導入後は解析が変わる可能性もあります</h2>
        <p>
          バジリスク4は12月21日に導入されます。
          導入後は、ホールでの実戦データや新しい解析が出て、設定差の情報が追加・更新されることがあります。
          現時点では、12月18日に更新された一撃と、ちょんぼりすたの解析が「1枚役は全設定共通」で一致しています。
          新しい情報が確認できたら、続報としてお伝えします。
        </p>

        <WanchankunComment>
          <span className="wanchankun-comment-para">
            「設定差発覚」って言われると気になるよね、ワン🐶 でも、いまの公開解析では1枚役は全設定共通だったよ。
            導入前の情報は、出どころをいっしょに確認するのがおすすめだワン。
          </span>
          <span className="wanchankun-comment-para">
            みんなは、導入前の「設定差」情報を見かけたとき、どうやって確かめてる？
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
          <li><Link href="/articles/basilisk-4-news">バジリスク4の導入に関する記事</Link></li>
        </ul>

        <h2>参考情報</h2>
        <p className="section-note">
          本記事は、以下のXポストと解析ページを参考に作成しました。埋め込みポストの内容は投稿者自身の発言であり、本記事の見解ではありません。
        </p>
        <ul>
          <li>
            <a href="https://x.com/god_072/status/2134100427071516997" target="_blank" rel="noopener noreferrer nofollow">
              スロット優良情報大拡散『まいちゃん』覚醒（Xの投稿）
            </a>
          </li>
          <li>
            <a href="https://1geki.jp/slot/l_basirisk4/4/" target="_blank" rel="noopener noreferrer nofollow">
              一撃：バジリスク4（スマスロ）小役確率・通常時のベース
            </a>
          </li>
          <li>
            <a href="https://1geki.jp/slot/l_basirisk4/0/" target="_blank" rel="noopener noreferrer nofollow">
              一撃：バジリスク4（スマスロ）設定差・終了画面・判別要素まとめ
            </a>
          </li>
          <li>
            <a href="https://chonborista.com/slot/universal-slot/269375/" target="_blank" rel="noopener noreferrer nofollow">
              ちょんぼりすた：スマスロ バジリスク4 甲賀忍法帖Ⅳ（設定判別・小役確率）
            </a>
          </li>
        </ul>

        <ShareButtons url={url} title={title} />
        <LineCta />
      </div>
    </article>
  );
}
