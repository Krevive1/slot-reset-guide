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

const slug = "maruhan-takajo-isomaru-asaichi-crowd-sns-topic";
const title =
  "マルハン高城店のいそまるさん来店で朝イチ大混雑｜抽選は930名で締め切り、周辺の渋滞や駐車を巡る投稿がXで話題に";
const description =
  "2026年12月6日、大分のマルハン高城店で19周年イベントとして行われたいそまるさんの実践来店。朝イチから大勢が並び、周辺の混雑や駐車を巡る投稿が広がっています。店舗の告知とXの投稿を、確認できる範囲で中立に整理しました。";
const url = `${SITE_URL}/articles/${slug}`;
const heroImage = `/images/articles/${slug}.webp`;
const publishedAt = "2026-12-06";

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

export default function MaruhanTakajoIsomaruAsaichiCrowdSnsTopicPage() {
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
            alt="ホールの朝イチ抽選に大勢が並ぶ様子を知らせるワンチャンくんのイメージ"
            fill
            sizes="(max-width: 720px) 100vw, 720px"
            style={{ objectFit: "cover" }}
          />
        </div>

        <p>
          2026年12月6日（日）、大分県のマルハン高城店で、19周年イベントとして配信者・いそまるさんの実践来店が行われました。
          この日の朝イチについて、「大勢が並んで周辺が混雑した」「近くの施設の駐車場にも車が並んだ」といった投稿がXで広がっています。
          この記事では、店舗の告知と、Xの投稿でどんなことが語られているかを、確認できる範囲で整理します。
        </p>
        <p className="section-note">
          本記事は、SNSで話題になっている投稿の内容を紹介するものです。投稿で語られている出来事そのものが、すべて事実であると確認できたわけではありません。
          店舗や出演者、来店された方々を評価・批判する意図はありません。
        </p>

        <h2>店舗の事前告知：抽選は9時20分開始、930名で締め切り</h2>
        <p>
          マルハン高城店の公式アカウントは、前日12月5日の夜に、来店イベントの案内を投稿していました。
          投稿には、次の内容が書かれています。
        </p>
        <ul>
          <li>12月6日（日）10時オープン、19周年を迎えること</li>
          <li>いそまるさんが実践で来店すること</li>
          <li>抽選時間は9時20分開始で、時間を間違えないように、という呼びかけ</li>
          <li>930名で締め切りとなること</li>
          <li>当日の混雑が予想されるため、早めの来店を呼びかけていること</li>
        </ul>
        <TweetEmbed
          tweetUrl="https://x.com/takajo_mgr/status/2129176457570369552"
          authorName="マルハン高城店"
        />
        <p className="section-note">
          この投稿は、12月6日夕方の時点で約16万回表示されています。
        </p>

        <h2>当日朝：「道を挟んだ向かいも車だらけ」という投稿</h2>
        <p>
          12月6日の朝6時過ぎ、パチンコ・パチスロ関連の投稿を続けるユーザーが、現地の様子を投稿しました。
          「20分前から、もうこんな状況」「道を挟んだ向かいの施設も車だらけ」という内容です。
        </p>
        <TweetEmbed
          tweetUrl="https://x.com/kenji0230531/status/2129324338574930298"
          authorName="職人のKEN（どーくり野郎）"
        />
        <p className="section-note">
          この投稿は、約35万回表示されています（12月6日夕方確認時点）。投稿の時刻と内容は投稿者自身のもので、当サイトが現地で確認したものではありません。
        </p>

        <h2>情報サイトのまとめ投稿は約128万回表示</h2>
        <p>
          朝8時台には、情報サイト「パチンコ・パチスロ.com」が、この件をまとめた投稿を出しました。
          投稿では、周辺施設への無断駐車や大渋滞が発生したこと、6時30分ごろに受付が打ち切られたことが紹介されています。
          約128万回表示と、大きな反応を集めています（12月6日夕方確認時点）。
        </p>
        <TweetEmbed
          tweetUrl="https://x.com/pachicom777/status/2129356216921170175"
          authorName="パチンコ・パチスロ.com"
        />
        <p className="section-note">
          投稿の強い言い回しや、「無断駐車」「打ち切り」といった内容は、このアカウントとリンク先のまとめ記事の表現です。
          当サイトでは、店舗側からの発表を確認できていないため、事実として断定しません。
          また、店舗が事前に告知していた抽選開始時刻（9時20分）との関係など、打ち切りの詳しい経緯も確認できていません。
        </p>

        <h2>確認できていないこと</h2>
        <p>12月6日夕方の時点で、当サイトが確認できていない情報は次のとおりです。</p>
        <ul>
          <li>実際に並んだ人数や、抽選・整理券の受付が締め切られた正確な時刻</li>
          <li>周辺施設の駐車に関する、店舗や施設側の公式な説明</li>
          <li>混雑を受けた、店舗からの公式なコメントや対応の発表</li>
        </ul>
        <p>
          店舗公式アカウントの直近の投稿を確認したところ、混雑や受付の締め切りについての案内は見当たりませんでした。
          新しい発表があれば、続報として整理します。
        </p>

        <WanchankunComment>
          <span className="wanchankun-comment-para">
            19周年と人気配信者の来店が重なって、朝イチから大勢が集まったという話題だワン🐶
            こういう日は、近くのお店や施設に迷惑をかけないよう、駐車や並び方のルールを守って楽しみたいところだね。
          </span>
          <span className="wanchankun-comment-para">
            みんなは、大きな来店イベントの朝イチ、何時ごろから並び始めるかな？ 並ぶときに気をつけていることも、よかったら教えてほしいワン。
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
          本記事は、以下のXポストを参考に作成しました。埋め込みポストの内容は各投稿者・アカウント自身の発言であり、本記事の見解ではありません。
        </p>
        <ul>
          <li>
            <a href="https://x.com/takajo_mgr/status/2129176457570369552" target="_blank" rel="noopener noreferrer nofollow">
              マルハン高城店：12月6日の来店イベント告知（Xの投稿）
            </a>
          </li>
          <li>
            <a href="https://x.com/kenji0230531/status/2129324338574930298" target="_blank" rel="noopener noreferrer nofollow">
              職人のKEN（どーくり野郎）：当日朝の現地の様子（Xの投稿）
            </a>
          </li>
          <li>
            <a href="https://x.com/pachicom777/status/2129356216921170175" target="_blank" rel="noopener noreferrer nofollow">
              パチンコ・パチスロ.com：朝イチの混雑のまとめ（Xの投稿）
            </a>
          </li>
        </ul>

        <ShareButtons url={url} title={title} />
        <LineCta />
      </div>
    </article>
  );
}
