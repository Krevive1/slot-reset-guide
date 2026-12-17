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

const slug = "twin-angel-2-yuri-kukan-stock-sns-topic";
const title =
  "スマスロ快盗天使ツインエンジェル2、有利区間切れでストック消滅？ 実戦報告が話題";
const description =
  "2026年12月7日に導入された「スマスロ 快盗天使ツインエンジェル2」で、差枚が大きく伸びた後にエンディングとなり、通常時へ戻ったという実戦報告がXで話題です。業界メディアの記事は約27万回、実戦動画の投稿は約17万回表示。報告されている内容と、公式に確認できていないことを整理します。";
const url = `${SITE_URL}/articles/${slug}`;
const heroImage = `/images/articles/${slug}.webp`;
const publishedAt = "2026-12-11";
const updatedAt = "2026-12-17";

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

export default function TwinAngel2YuriKukanStockSnsTopicPage() {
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
        <p className="updated-at">公開日：{publishedAt}（更新日：{updatedAt}）</p>

        <div className="thumbnail">
          <Image
            unoptimized
            src={heroImage}
            alt="スマスロ快盗天使ツインエンジェル2の有利区間切れとストック消滅の報告が話題になっていることを知らせるワンチャンくんのイメージ"
            fill
            sizes="(max-width: 720px) 100vw, 720px"
            style={{ objectFit: "cover" }}
          />
        </div>

        <p>
          2026年12月7日に導入された「スマスロ 快盗天使ツインエンジェル2」について、
          「差枚が大きく伸びたところでエンディングとなり、そのあと通常時に戻った」という実戦報告がXで話題になっています。
          業界メディア「パーラーフルスロットル」の投稿は約27万回表示されました（12月11日確認時点）。
          この記事では、報告されている内容と、まだ確認できていないことを整理します。
        </p>
        <p className="section-note">
          本記事は、SNSや掲示板で話題になっている実戦報告を紹介するものです。「有利区間切れ」「ストック消滅」は報告者・投稿者の推測を含む表現で、メーカーからの公式な説明は、12月11日時点で当サイトでは確認できていません。
        </p>

        <h2>「有利区間切れでストック消滅？」と紹介された記事が約27万回表示</h2>
        <p>
          「パーラーフルスロットル」は、差枚約2000枚でエンディングとなったあとに通常時へ戻った、という実戦報告を紹介しました。
          「ユーザー不利すぎ」「エンディング後は即ヤメが正解？」といった議論が出ている、という内容です。
        </p>
        <TweetEmbed
          tweetUrl="https://x.com/parlourful/status/2131146942797185065"
          authorName="パーラーフルスロットル"
        />
        <p>
          紹介先の記事は、5ちゃんねるの書き込みをまとめたものです。書き込みには、次のような声が並んでいます（いずれも投稿者個人の報告・感想です）。
        </p>
        <ul>
          <li>差枚＋約1,500枚の時点でエンディングとなり通常へ戻った、という報告</li>
          <li>差枚＋約2,000〜2,400枚前後で切れたという報告もあれば、＋500枚前後で切れたという声もあり、報告によってまちまち</li>
          <li>通常へ戻ったあとにボーナスを引くと、また当たりやすくなったという声</li>
          <li>切れたあとに「凹んだ」という感想や、「やめた」という声</li>
        </ul>
        <p className="section-note">
          掲示板の書き込みは匿名で、数値や条件の裏づけはありません。ここでは「こうした報告が出ている」という紹介にとどめます。
        </p>

        <h2>実戦動画の投稿も約17万回表示</h2>
        <p>
          12月10日には、ユーザーの「みゃんコロ」さんが、有利区間が終了した場面の動画を投稿し、約17万回表示されています。
          投稿者は「ストック取って無いのにかなり続きました。有利区間来れるまで強制継続？」と書いています。
        </p>
        <TweetEmbed
          tweetUrl="https://x.com/myankoro0/status/2130941124420477398"
          authorName="みゃんコロ"
        />
        <p className="section-note">
          「有利区間終了」は投稿者自身の表現で、画面上の表示などから判断したものです。当サイトで確認できたわけではありません。
        </p>

        <h2>まだ分かっていないこと</h2>
        <ul>
          <li>どのタイミング・どの条件で有利区間がリセットされるのか（枚数の上限なのか、別の契機なのか）</li>
          <li>切れたあとにストックが消えるのは必ずなのか、状況によるのか</li>
          <li>切れた直後の挙動に設定差や優遇・冷遇があるのか</li>
        </ul>
        <p>
          当サイトの
          <Link href="/machines/twin-angel-2">スマスロ快盗天使ツインエンジェル2の朝イチ・リセット恩恵まとめ</Link>
          でも、有利区間のリセット契機は公開当初「調査中」としていました。
          メーカーの公式情報や、複数の解析媒体で内容が整理された段階で、機種ページに反映します。
        </p>

        <h2>【12月17日追記】解析サイトがリセット契機を整理</h2>
        <p>
          ちょんぼりすたが2026年12月16日の更新で、有利区間のリセット契機について「差枚数+2400枚到達」「エンディングボーナス発生（BIGのみ）」「有利区間がプラス差枚かつ通常時に転落した際の一部」の3つを整理したと紹介しています。リセット時は通常時に戻るとされています。
        </p>
        <p className="section-note">
          現時点でちょんぼりすた単独の掲載情報で、メーカーの公式確定ではありません。上の実戦報告にあった「差枚＋約1,500枚」「＋500枚前後」など報告ごとのばらつきとの関係は、当サイトでは確認できていません。詳しくは
          <Link href="/machines/twin-angel-2">機種ページの有利区間・ツラヌキ恩恵欄</Link>
          をご覧ください。
        </p>

        <WanchankunComment>
          <span className="wanchankun-comment-para">
            ツインエンジェル2で、差枚が伸びたあとの「エンディング」が話題になっているワン🐶
            ただ、今のところは実戦報告や掲示板の声が中心で、仕組みが公式に説明されたわけじゃないから、「こうなると決まっている」とは言い切れないワン。
          </span>
          <span className="wanchankun-comment-para">
            みんなは、ツインエンジェル2で差枚が伸びたあとにどうなったかな？ 同じような経験があれば、よかったら教えてほしいワン。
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
          本記事は、以下のXポストと記事を参考に作成しました。埋め込みポストの内容は各アカウント自身の発言であり、本記事の見解ではありません。表示回数は12月11日の確認時点です。
        </p>
        <ul>
          <li>
            <a href="https://x.com/parlourful/status/2131146942797185065" target="_blank" rel="noopener noreferrer nofollow">
              パーラーフルスロットル：ツインエンジェル2の有利区間切れに関する投稿（Xの投稿）
            </a>
          </li>
          <li>
            <a href="https://parlourfullslotl.com/archives/205263" target="_blank" rel="noopener noreferrer nofollow">
              パーラーフルスロットル：ツインエンジェル2は有利区間が切れたらストック消滅でエンディング？（記事）
            </a>
          </li>
          <li>
            <a href="https://x.com/myankoro0/status/2130941124420477398" target="_blank" rel="noopener noreferrer nofollow">
              みゃんコロ：ツインエンジェルの有利区間終了の実戦動画（Xの投稿）
            </a>
          </li>
        </ul>

        <ShareButtons url={url} title={title} />
        <LineCta />
      </div>
    </article>
  );
}
