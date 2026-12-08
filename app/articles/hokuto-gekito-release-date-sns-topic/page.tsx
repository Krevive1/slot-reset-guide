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

const slug = "hokuto-gekito-release-date-sns-topic";
const title =
  "スマスロ北斗の拳 激闘、導入日は2027年3月1日に決定｜サミーが発売を正式発表、基本スペックにも反響";
const description =
  "サミーが2026年12月7日、「スマスロ北斗の拳 激闘」の発売を正式発表し、「2027年3月1日より全国のホール様にて導入開始予定」と明記しました。製品サイト・ティザームービーも公開され、業界メディアが紹介した基本情報が50万回以上表示されています。公式で確認できることと、まだ発表されていないことを整理します。";
const url = `${SITE_URL}/articles/${slug}`;
const heroImage = `/images/articles/${slug}.webp`;
const publishedAt = "2026-12-08";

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

export default function HokutoGekitoReleaseDateSnsTopicPage() {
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
            alt="スマスロ北斗の拳 激闘の導入日が2027年3月1日に決まったことを知らせるワンチャンくんのイメージ"
            fill
            sizes="(max-width: 720px) 100vw, 720px"
            style={{ objectFit: "cover" }}
          />
        </div>

        <div className="article-link-box">
          <p>
            <strong>前回の記事：</strong>
            <Link href="/articles/hokuto-gekito-teaser-sns-topic">
              スマスロ北斗の拳 激闘の導入日はいつ？2027年3月予定｜超ティザー・適合情報
            </Link>
          </p>
          <p>
            11月26日にサミーが超ティザー映像を公開し、公式YouTubeの概要欄で「2027年3月導入予定」と案内された時点の情報です。適合の速報や、Xの「覇権」「また北斗？」といった反響も整理しています。
          </p>
        </div>

        <p>
          前回の記事で取り上げた「スマスロ 北斗の拳 激闘」に続報がありました。
          2026年12月7日、サミーが公式サイトのニュースリリースで発売を発表し、導入日が2027年3月1日（予定）と明記されました。
          この記事では、公式で確認できることと、業界メディアが紹介した基本情報、まだ発表されていないことを分けて整理します。
        </p>

        <h2>サミーが発売を正式発表、導入日は2027年3月1日に</h2>
        <p>
          ニュースリリースには「当機種は2027年3月1日より全国のホール様にて導入開始予定です」と書かれています。
          超ティザー公開時点の「2027年3月導入予定」という月単位の案内から、日付まで決まった形です（地域により異なる場合があります）。
          同じ日に、製品サイトとティザームービーも公開されました。
        </p>
        <TweetEmbed
          tweetUrl="https://x.com/sammy_corp/status/2129803089343606921"
          authorName="サミー株式会社"
        />

        <h2>業界メディアの基本情報まとめが50万回以上表示</h2>
        <p>
          発表を受けて、業界情報アカウント「パチンコ・パチスロ.com」が、製品サイトの記載をもとにした基本情報のまとめを投稿し、約55万回表示されています（12月8日確認時点）。
          紹介されている主な内容は次のとおりです。
        </p>
        <ul>
          <li>ベースは約32.7G、中押し可能、純増4枚の差枚数管理AT機</li>
          <li>AT確率は1/358.1〜1/270.7、出玉率は97.9%〜113.0%</li>
          <li>通常時のステージは4種類</li>
          <li>AT「激闘乱舞」で7勝すると、上位AT「闘神乱舞」へ移行</li>
        </ul>
        <TweetEmbed
          tweetUrl="https://x.com/pachicom777/status/2129821670517195244"
          authorName="パチンコ・パチスロ.com"
        />
        <p className="section-note">
          上の数値は、同アカウントによる紹介内容です。当サイトでは製品サイトの記載をすべて直接確認できていないため、断定はしません。
        </p>

        <h2>まだ発表されていないこと</h2>
        <p>12月8日時点で、公式・業界媒体とも発表されていない情報は次のとおりです。</p>
        <ul>
          <li>天井のゲーム数・条件</li>
          <li>設定変更時（朝一）のリセット恩恵や、据え置き時の挙動</li>
          <li>やめどきの目安</li>
        </ul>
        <p>
          発表され次第、新しい記事や機種ページで整理します。
          なお、サミーからはパチンコの「e 北斗の拳 激闘」も発表されていますが、今回のスマスロとは別の機種です。
        </p>

        <WanchankunComment>
          <span className="wanchankun-comment-para">
            北斗の新しいスマスロ、導入日が2027年3月1日に決まったワン🐶
            ベースや出玉率は業界メディアの紹介という形だから、天井や朝一のリセット恩恵が発表されるまでは、まだ参考情報として見ておいてね。
          </span>
          <span className="wanchankun-comment-para">
            みんなは、3月の導入日に打ちに行く予定かな？ 発表された内容で気になったところがあれば、よかったら教えてほしいワン。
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

        <h2>北斗シリーズの関連ページ</h2>
        <p className="section-note">
          現在ホールで稼働している北斗シリーズの朝イチ情報は、次のページにまとめています。
        </p>
        <ul>
          <li><Link href="/machines/hokuto-no-ken-smart-slot">スマスロ北斗の拳の機種ページ</Link></li>
          <li><Link href="/machines/hokuto-no-ken-tensei-2">Lスマスロ北斗の拳 転生の章2の機種ページ</Link></li>
        </ul>

        <h2>参考情報</h2>
        <p className="section-note">
          本記事は、以下の公式発表・Xポストを参考に作成しました。埋め込みポストの内容は各アカウント自身の発言であり、本記事の見解ではありません。
        </p>
        <ul>
          <li>
            <a href="https://www.sammy.co.jp/japanese/news/detail/?id=329" target="_blank" rel="noopener noreferrer nofollow">
              サミー株式会社：新機種「スマスロ 北斗の拳 激闘」発売のお知らせ（公式ニュースリリース）
            </a>
          </li>
          <li>
            <a href="https://www.sammy.co.jp/japanese/product/pachislot/sp_hok_ke_gekitoh/" target="_blank" rel="noopener noreferrer nofollow">
              サミー株式会社：「スマスロ 北斗の拳 激闘」製品サイト
            </a>
          </li>
          <li>
            <a href="https://x.com/sammy_corp/status/2129803089343606921" target="_blank" rel="noopener noreferrer nofollow">
              サミー株式会社：製品サイト＆ティザームービー公開（Xの投稿）
            </a>
          </li>
          <li>
            <a href="https://x.com/pachicom777/status/2129821670517195244" target="_blank" rel="noopener noreferrer nofollow">
              パチンコ・パチスロ.com：製品情報から判明した点まとめ（Xの投稿）
            </a>
          </li>
        </ul>

        <ShareButtons url={url} title={title} />
        <LineCta />
      </div>
    </article>
  );
}
