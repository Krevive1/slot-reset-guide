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

const slug = "garo-freeze-isomaru-sns-topic";
const title =
  "スマスロ『牙狼』でフリーズの話をした直後にフリーズ発生｜いそまる氏の実戦映像が話題";
const description =
  "ホールで「牙狼のフリーズの契機って何だろう」と話していた直後、話していた本人の台でフリーズが発生する映像がXで話題になっています。人気実戦者・いそまる氏の様子を撮影した投稿で確認できる内容を整理しました。";
const url = `${SITE_URL}/articles/${slug}`;
const heroImage = `/images/articles/${slug}.webp`;
const publishedAt = "2026-12-27";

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

export default function GaroFreezeIsomaruSnsTopicPage() {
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
            alt="スマスロ牙狼でフリーズの話をした直後にフリーズが発生した話題のイメージ"
            fill
            sizes="(max-width: 720px) 100vw, 720px"
            style={{ objectFit: "cover" }}
          />
        </div>

        <p>
          2026年12月25日、ホールで「スマスロ 牙狼-闇を照らす者-」を実戦していた際の映像がXで話題になっています。隣の台で実戦していた人気実戦者・いそまる氏が「フリーズのフラグって何なんやろ？」と話していたところ、約20ゲーム後にいそまる氏自身の台でフリーズが発生したという内容です。
        </p>
        <p>
          <strong>
            会話の直後にフリーズが起きたという偶然の巡り合わせが話題になっているもので、フリーズの発生契機そのものが解明されたわけではありません。
          </strong>
          投稿で確認できる内容を整理します。
        </p>

        <h2>話題になった投稿</h2>
        <TweetEmbed
          tweetUrl="https://x.com/mofu_Beeeeeeee/status/2136220392050081840"
          authorName="はちかぐ"
        />
        <p className="section-note">
          上記は、現場に居合わせた「はちかぐ」さんによる投稿です。投稿によると、隣の台にいたいそまる氏が「フリーズのフラグなんなん？」「へぇ〜、リプレイなんや」「それが1番話早いもんなあ〜」と話した約20ゲーム後、本人の台でフリーズが発生したとのことです。この映像は別のアカウントからも紹介され、12月25日時点で47万回以上表示されています。
        </p>

        <h2>投稿で確認できること</h2>
        <div className="article-table-wrap">
          <table>
            <tbody>
              <tr>
                <th>機種</th>
                <td>スマスロ 牙狼-闇を照らす者-</td>
              </tr>
              <tr>
                <th>出来事</th>
                <td>いそまる氏が「フリーズのフラグは何か」と話した約20ゲーム後、本人の台でフリーズが発生</td>
              </tr>
              <tr>
                <th>投稿者</th>
                <td>現場に居合わせた「はちかぐ」さん（@mofu_Beeeeeeee）</td>
              </tr>
              <tr>
                <th>表示回数</th>
                <td>47万回以上（2026年12月27日確認時点）</td>
              </tr>
            </tbody>
          </table>
        </div>
        <p className="section-note">
          会話とフリーズ発生の間に因果関係があると確認されたわけではありません。「リプレイなんや」という発言も、いそまる氏がその場で口にした推測であり、実際のフリーズ契機として裏付けられた情報ではない点にご注意ください。
        </p>

        <h2>いそまる氏とは</h2>
        <p>
          いそまる氏は、パチスロの実戦動画・配信で知られる人気実戦者です。今回の映像は投稿者から「有名演者さんってやっぱり持ってるよね」と評されており、実戦中の偶然の出来事として反響を呼びました。
        </p>

        <h2>牙狼-闇を照らす者-の機種情報</h2>
        <p>
          今回話題になった「スマスロ 牙狼-闇を照らす者-」の天井・朝イチ情報は、当サイトの機種ページで確認できます。フリーズの具体的な発生契機・確率は、当サイトでも確認できていません。
        </p>

        <WanchankunComment>
          <span className="wanchankun-comment-para">
            話していた直後にフリーズが来るなんて、持ってる人は本当に持ってるんだなあとびっくりだワン🐶
            「リプレイなんや」の推測が当たってたのかは、まだ分からないけどね。
          </span>
          <span className="wanchankun-comment-para">
            みんなは、こういう偶然の巡り合わせに遭遇したことある？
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
          <p>牙狼-闇を照らす者-の機種ページはこちらです。</p>
          <ul>
            <li>
              <Link href="/machines/garo-yami-wo-terasu-mono">
                スマスロ 牙狼-闇を照らす者-の機種ページを見る
              </Link>
            </li>
          </ul>
        </div>

        <h2>参考情報</h2>
        <p className="section-note">
          本記事は、以下のX投稿を参考に作成しました。埋め込みポストの内容は投稿者自身の発言であり、本記事の見解ではありません。
        </p>
        <ul>
          <li>
            <a
              href="https://x.com/mofu_Beeeeeeee/status/2136220392050081840"
              target="_blank"
              rel="noopener noreferrer nofollow"
            >
              はちかぐさん（現場での投稿）
            </a>
          </li>
          <li>
            <a
              href="https://x.com/washo613/status/2136310623076327602"
              target="_blank"
              rel="noopener noreferrer nofollow"
            >
              わしょう@ぱっすろたいむさん（同じ映像の紹介投稿）
            </a>
          </li>
        </ul>

        <ShareButtons url={url} title={title} />
        <LineCta />
      </div>
    </article>
  );
}
