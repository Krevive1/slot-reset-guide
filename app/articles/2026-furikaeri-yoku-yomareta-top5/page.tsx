import Link from "next/link";
import Image from "next/image";
import type { Metadata } from "next";
import JsonLd from "@/components/seo/JsonLd";
import Breadcrumbs from "@/components/site/Breadcrumbs";
import LineCta from "@/components/site/LineCta";
import ShareButtons from "@/components/site/ShareButtons";
import AffiliateProductBox from "@/components/site/AffiliateProductBox";
import StickyBottomBanner from "@/components/site/StickyBottomBanner";
import { buildBreadcrumbJsonLd, buildGenericArticleJsonLd } from "@/lib/seo/jsonld";
import { getActiveAffiliateOffer } from "@/lib/affiliate/offers";
import { SITE_URL } from "@/lib/site";
import WanchankunComment from "@/components/machine/WanchankunComment";

const slug = "2026-furikaeri-yoku-yomareta-top5";
const title =
  "2026年振り返り｜ワンチャンくんでよく読まれたパチスロ記事TOP5";
const description =
  "2026年にワンチャンくんでよく読まれた記事を、アクセス数の多い順に5本紹介します。モンキーターンREDの導入日、獣王や東京喰種の冷遇説、バジリスク4の設定差の話題などを振り返ります。";
const url = `${SITE_URL}/articles/${slug}`;
const heroImage = `/images/articles/${slug}.webp`;
const publishedAt = "2026-12-31";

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

export default function Furikaeri2026Top5Page() {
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
            alt="2026年の人気記事を振り返るワンチャンくんのイメージ"
            fill
            sizes="(max-width: 720px) 100vw, 720px"
            style={{ objectFit: "cover" }}
          />
        </div>

        <p>
          2026年も「ワンチャンくん」を読んでいただき、ありがとうございました。
          今年よく読まれた記事を<strong>閲覧数の多い順に5本</strong>紹介します。
        </p>
        <p className="section-note">
          集計期間はアクセスの計測を始めた2026年7月12日から12月31日午後まで。機種ページを除く記事ページが対象です。
        </p>

        <h2>第1位：モンキーターンREDの導入日・新台情報</h2>
        <p>スマスロ「モンキーターンRED」の導入日やAT確率、ゲームフローをまとめた記事です。導入は2027年1月12日の予定です（媒体で表記に差があります）。天井と朝イチの情報は、調査中として扱っています。</p>
        <p>
          <Link href="/articles/monkey-turn-red-news">この記事を読む</Link>
        </p>

        <h2>第2位：獣王の「設定6でも沈む」報告と冷遇説</h2>
        <p>設定6とする実戦で大きく沈んだという報告を取り上げました。当サイトで確認した解析媒体には冷遇区間の記載がなく、個人の報告と確認できる情報を分けて整理しています。</p>
        <p>
          <Link href="/articles/juoh-setting6-sinking-sns-topic">この記事を読む</Link>
        </p>

        <h2>第3位：東京喰種の有馬ジャッジメント後の冷遇説を調査</h2>
        <p>有馬貴将ジャッジメント失敗後は約2000G冷遇に入る、という説を調べた記事です。傾向を示す実戦報告はあるものの、確定しているとまでは言えない、というのが結論です。</p>
        <p>
          <Link href="/articles/tokyo-ghoul-arima-judgment-reigu-research">この記事を読む</Link>
        </p>

        <h2>第4位：バジリスク4の「1枚役に特大設定差」投稿</h2>
        <p>30万回以上表示された投稿を、公開されている解析と照らし合わせました。確認した解析サイトでは、1枚役の確率は全設定共通とされています。</p>
        <p>
          <Link href="/articles/basilisk-4-ichimaiyaku-settei-sa-sns-topic">この記事を読む</Link>
        </p>

        <h2>第5位：モンハンサンブレイクの評価が割れる理由</h2>
        <p>通常時のCZやゲーム性への厳しい声と、設定5で大きく出たという実戦報告の両方を、個人の感想として整理しました。</p>
        <p>
          <Link href="/articles/monster-hunter-sunbreak-hyouka-wareru-sns-topic">この記事を読む</Link>
        </p>

        <WanchankunComment>
          <span className="wanchankun-comment-para">
            今年もたくさん読んでくれてありがとうだワン🐶
          </span>
          <span className="wanchankun-comment-para">
            情報は記事を書いた時点のものだから、打つ前に最新の情報も確認してね。来年もよろしくワン！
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

        <ShareButtons url={url} title={title} />
        <LineCta />
      </div>
    </article>
  );
}
