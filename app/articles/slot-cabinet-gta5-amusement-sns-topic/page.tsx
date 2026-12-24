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

const slug = "slot-cabinet-gta5-amusement-sns-topic";
const title =
  "スロット風筐体でGTA5が動作？ SNSで話題に｜アミューズメント用との指摘も";
const description =
  "「パチスロ機にWindowsを入れてGTA5を操作できるようにした」と紹介するXの投稿が2026年12月23日に公開され、約17.4万回表示されています。返信では「アミューズメント向けの筐体では」という指摘も。投稿で言われていることと、確認できたことを分けて整理します。";
const url = `${SITE_URL}/articles/${slug}`;
const heroImage = `/images/articles/${slug}.webp`;
const publishedAt = "2026-12-25";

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

export default function SlotCabinetGta5AmusementSnsTopicPage() {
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
            alt="スロット風の筐体でパソコンの画面が動いていることが話題になっていると知らせるワンチャンくんのイメージ"
            fill
            sizes="(max-width: 720px) 100vw, 720px"
            style={{ objectFit: "cover" }}
          />
        </div>

        <p>
          2026年12月23日、Xで「パチスロ機にWindowsのOSを入れて、GTA5を操作できるようにした」と紹介する投稿が公開され、話題になっています。
          約17.4万回表示、約800件のいいねを集めています（12月24日確認時点）。
          この記事では、投稿で言われていることと、当サイトで確認できたことを分けて整理します。
        </p>
        <p className="section-note">
          投稿者は動画を紹介している立場で、動画を作った人かどうかは確認できていません。元の制作者も、当サイトでは特定できませんでした。
        </p>

        <h2>話題になっている投稿</h2>
        <TweetEmbed
          tweetUrl="https://x.com/shitaure/status/2135555988120031586"
          authorName="現役パチプロニキ"
        />
        <p>
          投稿には約1分20秒の動画が付いていて、縦長の画面を持つスロット風の筐体に、パソコンの画面が映る様子が確認できます。
        </p>

        <h2>返信では「アミューズメント向けの筐体では」という指摘</h2>
        <p>この投稿の返信欄には、次のような指摘が寄せられています（いずれも投稿者個人の見解です）。</p>
        <ul>
          <li>コナミの「フィーチャープレミアム」という筐体で、中身はパソコンであり、もともとWindowsが入っている</li>
          <li>パチスロの形をしたアミューズメント向けの筐体で、パチンコ店のパチスロ機とは別のもの</li>
        </ul>
        <p>
          投稿者は指摘の返信に「そうでしたか」と応じています。
        </p>

        <h2>当サイトで確認できたこと・できていないこと</h2>
        <ul>
          <li>確認できたこと：「フィーチャープレミアム」は、コナミがアミューズメント施設向けに展開しているメダルゲームのシリーズです。</li>
          <li>確認できていないこと：動画の筐体が、その「フィーチャープレミアム」かどうか。</li>
          <li>確認できていないこと：Windowsがもともと入っていたのか、あとから入れたのか。</li>
        </ul>
        <p>
          少なくとも、この動画だけを根拠に「ホールのパチスロ機がパソコンになる」とは言えません。
          見た目がパチスロに似ていても、ゲームセンターなどで遊ぶメダル機は、ホールの遊技機とは別のものです。
        </p>

        <WanchankunComment>
          <span className="wanchankun-comment-para">
            スロットみたいな筐体でパソコンの画面が動くのは、びっくりするワン🐶
            でも返信を見ると、アミューズメント向けの筐体かもしれないんだって。話題の投稿は、返信まで読むと見え方が変わることがあるね。
          </span>
          <span className="wanchankun-comment-para">
            みんなは、ゲームセンターでパチスロ型のメダル機を打ったことはあるかな？ 思い出があれば教えてほしいワン。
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
          埋め込みポストの内容は投稿者自身の発言であり、本記事の見解ではありません。表示回数といいね数は12月24日の確認時点です。
        </p>
        <ul>
          <li>
            <a href="https://x.com/shitaure/status/2135555988120031586" target="_blank" rel="noopener noreferrer nofollow">
              現役パチプロニキ：話題の投稿（X）
            </a>
          </li>
          <li>
            <a href="https://www.konami.com/amusement/corporate/ja/topics/20211215/" target="_blank" rel="noopener noreferrer nofollow">
              コナミアミューズメント：「フィーチャープレミアム」の稼働開始のお知らせ
            </a>
          </li>
        </ul>

        <ShareButtons url={url} title={title} />
        <LineCta />
      </div>
    </article>
  );
}
