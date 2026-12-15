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

const title = "スマスロ「鬼武者 一閃」予告映像公開｜新機軸「一閃システム」とは";
const description =
  "エンターライズが公式Xで新機種「スマートパチスロ 鬼武者 一閃」の予告映像を公開し、話題になっています。「新機軸“一閃システム”搭載」とだけ伝えられており、スペック・導入日は本稿執筆時点で未発表です。公式で分かったことを中心に整理しました。";
const url = `${SITE_URL}/articles/onimusha-issen-teaser-sns-topic`;
const heroImage = "/images/articles/onimusha-issen-teaser-sns-topic.webp";
const publishedAt = "2026-12-15";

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

export default function OnimushaIssenTeaserSnsTopicPage() {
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
      <Breadcrumbs items={[{ name: "トップ", href: "/" }, { name: title, href: "/articles/onimusha-issen-teaser-sns-topic" }]} />

      <div className="article">
        <h1 className="page-title">{title}</h1>
        <p className="updated-at">公開日：{publishedAt}</p>

        <div className="thumbnail">
          <Image unoptimized
            src={heroImage}
            alt="スマートパチスロ鬼武者一閃の予告映像公開を巡る話題のイメージ"
            fill
            sizes="(max-width: 720px) 100vw, 720px"
            style={{ objectFit: "cover" }}
          />
        </div>

        <p>
          スロットメーカーのエンターライズは2026年12月14日、公式X（エンタ公式X）で新機種「スマートパチスロ
          鬼武者 一閃」の予告映像を公開しました。予告映像では「新シリーズ、始動」「今、目覚める
          新しき鬼の魂」「常識を斬り裂く新機軸“一閃システム”搭載」というコピーが示されています。
        </p>
        <p>
          <strong>
            「一閃システム」の具体的な中身や、スペック・導入日についての公式発表は、本稿執筆時点ではありません。
          </strong>
          業界専門メディアがこの予告映像を転載したところ、通常投稿より大きな反応（600いいね超）が集まっています。
        </p>

        <h2>公式で分かったこと：予告映像のコピーと「一閃システム」の名称</h2>
        <p>
          予告映像の公開を伝える投稿は、35件の返信・108件のリポスト・600件を超えるいいねを集めました。
        </p>
        <TweetEmbed
          tweetUrl="https://x.com/pachicom777/status/2132315299907277167"
          authorName="パチンコ・パチスロ.com"
        />
        <p className="section-note">
          上記は予告映像の公開を伝える専門メディアアカウントの投稿です。映像で確認できるのは「新シリーズ、始動」「今、目覚める
          新しき鬼の魂」「常識を斬り裂く新機軸“一閃システム”搭載」というコピーと、タイトルが「スマートパチスロ
          鬼武者 一閃」であることまでで、ゲーム性の詳細・初当り確率等のスペック・導入日は明かされていないと各メディアは伝えています。
        </p>

        <h2>現時点で確認できていること・まだ確認できていないこと</h2>
        <div className="article-table-wrap">
          <table>
            <thead>
              <tr>
                <th>区分</th>
                <th>内容</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td>確認できていること</td>
                <td>
                  2026年12月14日にエンターライズが公式Xで予告映像を公開したこと／タイトルが「スマートパチスロ
                  鬼武者 一閃」であること／映像内に「新機軸“一閃システム”搭載」という表記があること／通常投稿より反応が大きいこと
                </td>
              </tr>
              <tr>
                <td>まだ確認できていないこと</td>
                <td>
                  「一閃システム」の具体的な仕組み、スペック（初当り確率・機械割等）、導入日
                </td>
              </tr>
            </tbody>
          </table>
        </div>

        <WanchankunComment>
          <span className="wanchankun-comment-para">
            鬼武者シリーズの新作がスマスロで来るなんてワクワクするワン！「一閃システム」がどんな仕組みか気になるけど、まだ予告映像だけだから、スペックが正式発表されるまでは気長に待とうね。
          </span>
          <span className="wanchankun-comment-para">
            みんなは「一閃システム」、どんな内容を期待する？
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
            過去作の「真・鬼武者3」機種ページはこちらです。
          </p>
          <ul>
            <li><Link href="/machines/shin-onimusha-3">真・鬼武者3の機種ページを見る</Link></li>
            <li><Link href="/beginner">朝一リセットとは？初心者向け解説</Link></li>
          </ul>
        </div>

        <h2>参考情報</h2>
        <p className="section-note">
          本記事は、以下のXポスト・記事を参考に作成しました。埋め込みポストの内容は各投稿者・アカウント自身の発言であり、本記事の見解ではありません。スペック・導入日はメーカー公式の発表ではありません。
        </p>
        <ul>
          <li>
            <a
              href="https://x.com/pachicom777/status/2132315299907277167"
              target="_blank"
              rel="noopener noreferrer nofollow"
            >
              パチンコ・パチスロ.com（予告映像の公開を伝える投稿）
            </a>
          </li>
          <li>
            <a
              href="https://pachinkopachisro.com/archives/17657/"
              target="_blank"
              rel="noopener noreferrer nofollow"
            >
              パチンコ・パチスロ.com：スマスロ「L鬼武者 一閃」予告映像公開！新機軸の一閃システム搭載（メーカー公式情報ではありません）
            </a>
          </li>
        </ul>

        <ShareButtons url={url} title={title} />
        <LineCta />
      </div>
    </article>
  );
}
