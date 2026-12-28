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

const slug = "hidan-no-aria-donyu-kokuchi-sns-topic";
const title =
  "スマスロ緋弾のアリア～緋緋神降臨～は2027年1月12日から順次導入｜藤商事が公式告知";
const description =
  "藤商事の開発ブログ「開発室の独り言」が2026年12月28日、「スマスロ緋弾のアリア～緋緋神降臨～」は2027年1月12日から順次導入されると改めて告知しました。告知で分かることと、まだ分からないことを整理します。";
const url = `${SITE_URL}/articles/${slug}`;
const heroImage = `/images/articles/${slug}.webp`;
const publishedAt = "2026-12-28";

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

export default function HidanNoAriaDonyuKokuchiSnsTopicPage() {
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
            alt="緋弾のアリアの導入告知を伝えるワンチャンくんのイメージ"
            fill
            sizes="(max-width: 720px) 100vw, 720px"
            style={{ objectFit: "cover" }}
          />
        </div>

        <p>
          藤商事の開発ブログ「開発室の独り言」の公式Xが2026年12月28日、「スマスロ緋弾のアリア～緋緋神降臨～」の導入を告知しました。
          <strong>2027年1月12日から、全国のホールへ順次導入される予定です。</strong>
          順次導入のため、すべての店舗に同じ日に設置されるとは限りません。
        </p>

        <h2>公式の告知投稿</h2>
        <TweetEmbed
          tweetUrl="https://x.com/fuji_kaihatsu/status/2137458536766460294"
          authorName="藤商事『開発室の独り言』"
        />
        <p className="section-note">
          上記は藤商事の開発ブログ公式Xの投稿です。導入日は以前から公表されていた日程で、今回は開発ブログによる改めての告知です。
        </p>

        <h2>今回の告知で分かること・分からないこと</h2>
        <div className="article-table-wrap">
          <table>
            <tbody>
              <tr>
                <th>機種名</th>
                <td>スマスロ緋弾のアリア～緋緋神降臨～</td>
              </tr>
              <tr>
                <th>導入時期</th>
                <td>2027年1月12日から順次</td>
              </tr>
              <tr>
                <th>今後の予定</th>
                <td>楽しむための情報や注目ポイントを開発ブログで届けていくと予告</td>
              </tr>
              <tr>
                <th>天井・朝イチ恩恵</th>
                <td>今回の告知には記載なし</td>
              </tr>
            </tbody>
          </table>
        </div>
        <p className="section-note">
          当サイトでは、天井や設定変更時の恩恵を複数の情報源で確認できた段階で、機種ページにまとめる予定です。
        </p>

        <WanchankunComment>
          <span className="wanchankun-comment-para">
            導入は1月12日からの予定だワン🐶 お店によって入る日や台数が違うかもしれないから、行く前に確認してね。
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

        <div className="article-link-box">
          <p>同じ時期の新台はこちらで整理しています。</p>
          <ul>
            <li>
              <Link href="/articles/new-slot-schedule-dec-jan">
                12月・1月の新台導入スケジュールを見る
              </Link>
            </li>
          </ul>
        </div>

        <h2>参考情報</h2>
        <p className="section-note">
          本記事は、以下の公式発表を参考に作成しました。内容は2026年12月28日時点の告知です。
        </p>
        <ul>
          <li>
            <a
              href="https://x.com/fuji_kaihatsu/status/2137458536766460294"
              target="_blank"
              rel="noopener noreferrer nofollow"
            >
              藤商事『開発室の独り言』公式X（導入告知の投稿）
            </a>
          </li>
          <li>
            <a
              href="https://hitorigoto-fujimarukun.co.jp/category/l-ariathescarletammo/"
              target="_blank"
              rel="noopener noreferrer nofollow"
            >
              開発室の独り言：緋弾のアリアの記事一覧
            </a>
          </li>
        </ul>

        <ShareButtons url={url} title={title} />
        <LineCta />
      </div>
    </article>
  );
}
