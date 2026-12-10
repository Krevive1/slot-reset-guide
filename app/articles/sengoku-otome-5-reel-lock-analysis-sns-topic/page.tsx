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

const slug = "sengoku-otome-5-reel-lock-analysis-sns-topic";
const title =
  "スマスロ戦国乙女5の新解析が話題｜リールロック3段階濃厚演出・剣聖チャンスの終了条件などが判明";
const description =
  "解析サイト「ちょんぼりすた」の管理人が2026年12月9日、「スマスロ戦国乙女5」の新しい解析情報をXで紹介し、約20万回表示されています。通常時のリールロック3段階濃厚演出、前兆中のハルルナプレミア、剣聖チャンスの終了条件、出陣チャンスの「隠れ乙女」について、投稿と解析ページで確認できる範囲を整理します。";
const url = `${SITE_URL}/articles/${slug}`;
const heroImage = `/images/articles/${slug}.webp`;
const publishedAt = "2026-12-10";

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

export default function SengokuOtome5ReelLockAnalysisSnsTopicPage() {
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
            alt="スマスロ戦国乙女5の新しい解析情報が話題になっていることを知らせるワンチャンくんのイメージ"
            fill
            sizes="(max-width: 720px) 100vw, 720px"
            style={{ objectFit: "cover" }}
          />
        </div>

        <p>
          2026年12月9日、解析サイト「ちょんぼりすた」の管理人（@chonbo7771）が、「スマスロ戦国乙女5」の新しい解析情報をXで紹介しました。
          この投稿は約20万回表示、約1,000件のいいねを集めています（12月10日確認時点）。
          この記事では、投稿と、投稿から案内されている解析ページで確認できる内容を整理します。
        </p>
        <p className="section-note">
          本記事は、SNSで話題になっている解析情報を紹介するものです。メーカーの公式発表ではなく、現時点で当サイトが確認できたのは「ちょんぼりすた」の投稿と解析ページのみです（2媒体以上での一致は確認できていません）。
          内容は今後の更新・訂正で変わる可能性があります。
        </p>

        <h2>投稿で紹介されている4つのポイント</h2>
        <TweetEmbed
          tweetUrl="https://x.com/chonbo7771/status/2130469097611940052"
          authorName="ちょんぼ@ちょんぼりすた管理人"
        />
        <p>投稿には、次の4点が挙げられています（いずれも投稿者の表現です）。</p>
        <ul>
          <li>通常時のリールロック3段階濃厚演出</li>
          <li>前兆中のハルルナプレミアは、AT＋剣聖CHANCE、戦国乙女BONUS、お風呂アタックのいずれか濃厚</li>
          <li>剣聖チャンスは、ゲーム数表示が「？」の状態でハズレ目になると約25%で終了</li>
          <li>出陣チャンスには、表示と別の乙女が出陣する「隠れ乙女」がある</li>
        </ul>

        <h2>解析ページに書かれていること</h2>
        <p>
          投稿からリンクされている「ちょんぼりすた」の戦国乙女5の解析ページには、12月9日付で、これらの項目が追加されたと記載されています。
          ページ上では、通常時にリールロック3段階（同ページでは「夢幻の如くフリーズ」と表記）濃厚となる演出の例として、次のようなものが挙げられていました。
        </p>
        <ul>
          <li>レバーONでPUSH演出が発生</li>
          <li>リールロック中に先バレ告知（ランプの点滅・消灯）が発生</li>
          <li>液晶上部のランプが虹色に点滅</li>
        </ul>
        <p className="section-note">
          上記は同ページの記載の一部を抜き出したもので、すべての条件や例外は網羅していません。詳細な条件は、元の解析ページでご確認ください。
        </p>

        <h2>「濃厚」の表現と、気をつけたいこと</h2>
        <ul>
          <li>「濃厚」は解析サイト側の表現です。当サイトで実機の挙動を検証したものではありません。</li>
          <li>約25%などの数値も、現時点では同サイトの解析情報として紹介します。</li>
          <li>投稿の反応が大きいことは、解析の正確さを裏づけるものではありません。</li>
        </ul>
        <p>
          ほかの解析サイトやメーカー側の情報で、同じ内容が確認できた場合は、この記事や機種ページで更新します。
        </p>

        <h2>機種ページの解析情報は次回更新でまとめて反映します</h2>
        <p>
          戦国乙女5の天井・朝イチ・やめどきなどは、
          <Link href="/machines/sengoku-otome-5">スマスロ戦国乙女5の朝イチ・天井・リセット恩恵まとめ</Link>
          で整理しています。今回の新解析は、ほかの媒体でも確認できた段階で、機種ページにまとめて反映する予定です。
        </p>

        <WanchankunComment>
          <span className="wanchankun-comment-para">
            戦国乙女5に、新しい解析が出ていたワン🐶
            リールロック3段階が分かる演出や、剣聖チャンスの終了条件が出てきたのは気になるところだね。
            ただ、今のところは1つの解析サイトの情報だから、まずは「そう書かれている」という参考情報として見てほしいワン。
          </span>
          <span className="wanchankun-comment-para">
            みんなは、戦国乙女5で3段階の演出を見たことはあるかな？ 打ってみた感想があれば、よかったら教えてほしいワン。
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

        <h2>参考情報</h2>
        <p className="section-note">
          本記事は、以下のXポストと解析ページを参考に作成しました。埋め込みポストの内容は投稿者自身の発言であり、本記事の見解ではありません。表示回数は12月10日の確認時点です。
        </p>
        <ul>
          <li>
            <a href="https://x.com/chonbo7771/status/2130469097611940052" target="_blank" rel="noopener noreferrer nofollow">
              ちょんぼ＠ちょんぼりすた管理人：スマスロ戦国乙女5の新解析（Xの投稿）
            </a>
          </li>
          <li>
            <a href="https://chonborista.com/slot/orinpia-slot/256147/" target="_blank" rel="noopener noreferrer nofollow">
              ちょんぼりすた：スマスロ戦国乙女5の解析ページ
            </a>
          </li>
        </ul>

        <ShareButtons url={url} title={title} />
        <LineCta />
      </div>
    </article>
  );
}
