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

const slug = "koihime2-comiket109-tenji-sns-topic";
const title =
  "スマスロ戦国†恋姫2がコミケ109で最速展示｜藤商事が公式告知";
const description =
  "藤商事がコミックマーケット109の企業ブースNo.1122で「スマスロ 戦国†恋姫2」を最速展示すると公式Xで告知しました。展示のみで試打は不可、18歳以上が対象です。会期とブースの内容を整理します。";
const url = `${SITE_URL}/articles/${slug}`;
const heroImage = `/images/articles/${slug}.webp`;
const publishedAt = "2026-12-30";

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

export default function Koihime2Comiket109TenjiSnsTopicPage() {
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
          <Image
            unoptimized
            src={heroImage}
            alt="戦国恋姫2のコミケ展示を伝えるワンチャンくんのイメージ"
            fill
            sizes="(max-width: 720px) 100vw, 720px"
            style={{ objectFit: "cover" }}
          />
        </div>

        <p>
          藤商事の公式Xが2026年12月28日、コミックマーケット109（C109）の企業ブースNo.1122で
          <strong>「スマスロ 戦国†恋姫2」を最速展示する</strong>と告知しました。
          C109は2026年12月29日から31日まで、東京ビッグサイトで開催されています。
        </p>

        <h2>公式の告知投稿</h2>
        <TweetEmbed
          tweetUrl="https://x.com/fujimarukun777/status/2137383037469896837"
          authorName="藤商事"
        />
        <p className="section-note">
          上記は藤商事公式Xの投稿です。「最速展示」は藤商事の告知に基づく表現です。
        </p>

        <h2>ブース展示の内容</h2>
        <div className="article-table-wrap">
          <table>
            <tbody>
              <tr>
                <th>展示機種</th>
                <td>スマスロ 戦国†恋姫2</td>
              </tr>
              <tr>
                <th>場所</th>
                <td>コミックマーケット109 企業ブースNo.1122</td>
              </tr>
              <tr>
                <th>会期</th>
                <td>2026年12月29日〜31日</td>
              </tr>
              <tr>
                <th>対象</th>
                <td>18歳以上</td>
              </tr>
              <tr>
                <th>試打</th>
                <td>できません（展示のみ）</td>
              </tr>
              <tr>
                <th>その他</th>
                <td>ブース限定の特典企画を実施</td>
              </tr>
            </tbody>
          </table>
        </div>
        <p className="section-note">
          導入日や天井、設定変更時の恩恵は、今回の告知には記載がありません。特典企画の詳しい内容や実施状況は、公式の案内をご確認ください。
        </p>

        <WanchankunComment>
          <span className="wanchankun-comment-para">
            コミケでは展示を見られるだけで、打つことはできないんだワン🐶 18歳以上が対象だよ。
          </span>
          <span className="wanchankun-comment-para">
            朝イチの情報は、分かりしだい整理するワン！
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

        <h2>参考情報</h2>
        <p className="section-note">
          本記事は、以下の公式発表と報道を参考に作成しました。内容は2026年12月30日時点の情報です。
        </p>
        <ul>
          <li>
            <a
              href="https://x.com/fujimarukun777/status/2137383037469896837"
              target="_blank"
              rel="noopener noreferrer nofollow"
            >
              藤商事公式X（コミケ109出展の告知投稿）
            </a>
          </li>
          <li>
            <a href="https://kai-you.net/article/94962" target="_blank" rel="noopener noreferrer nofollow">
              KAI-YOU：「コミックマーケット109」の開催日程
            </a>
          </li>
        </ul>

        <ShareButtons url={url} title={title} />
        <LineCta />
      </div>
    </article>
  );
}
