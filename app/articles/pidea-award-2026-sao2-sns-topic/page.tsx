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

const title = "PiDEA AWARD 2026 結果発表｜パチスロ部門はSAO2がゲーム性・出玉性能で二冠";
const description =
  "パチンコ・パチスロ情報サイトPiDEAの公式Xが、ファン1,128人の投票による「PiDEA AWARD 2026」の結果を発表し、話題になっています。パチスロ部門はスロット ソードアート・オンラインⅡがゲーム性・出玉性能の2部門で1位でした。投稿で確認できる結果を整理しました。";
const url = `${SITE_URL}/articles/pidea-award-2026-sao2-sns-topic`;
const heroImage = "/images/articles/pidea-award-2026-sao2-sns-topic.webp";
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

export default function PideaAward2026Sao2SnsTopicPage() {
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
      <Breadcrumbs items={[{ name: "トップ", href: "/" }, { name: title, href: "/articles/pidea-award-2026-sao2-sns-topic" }]} />

      <div className="article">
        <h1 className="page-title">{title}</h1>
        <p className="updated-at">公開日：{publishedAt}</p>

        <div className="thumbnail">
          <Image unoptimized
            src={heroImage}
            alt="PiDEA AWARD 2026の結果発表で、パチスロ部門がSAO2の二冠となった話題のイメージ"
            fill
            sizes="(max-width: 720px) 100vw, 720px"
            style={{ objectFit: "cover" }}
          />
        </div>

        <p>
          パチンコ・パチスロ情報サイト「PiDEA」の公式Xが2026年12月15日、ファン1,128人の投票で選ばれた「PiDEA
          AWARD 2026」の結果を発表しました。全6部門のランキングが公開され、投稿は22万回以上表示されるなど話題になっています。
        </p>
        <p>
          <strong>
            パチスロでは「スロット ソードアート・オンラインⅡ（SAO2）」が、ゲーム性部門と出玉性能部門の両方で1位でした。
          </strong>
          投稿で確認できる結果を整理します。
        </p>

        <h2>PiDEA公式Xの結果発表</h2>
        <TweetEmbed
          tweetUrl="https://x.com/PiDEA_Pachinko/status/2132636867631960199"
          authorName="PiDEA"
        />
        <p className="section-note">
          上記はPiDEA公式Xの投稿です。各部門の2位以下を含むTOP10は、投稿内の画像で公開されています。
        </p>

        <h2>投稿で確認できた1位の結果</h2>
        <div className="article-table-wrap">
          <table>
            <thead>
              <tr>
                <th>部門</th>
                <th>1位</th>
                <th>票数</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td>パチスロ ゲーム性</td>
                <td>スロット ソードアート・オンラインⅡ</td>
                <td>332票</td>
              </tr>
              <tr>
                <td>パチスロ 出玉性能</td>
                <td>スロット ソードアート・オンラインⅡ</td>
                <td>426票</td>
              </tr>
              <tr>
                <td>パチンコ ゲーム性</td>
                <td>e ソードアート・オンライン アリシゼーション 夜空</td>
                <td>335票</td>
              </tr>
              <tr>
                <td>パチンコ 出玉性能</td>
                <td>e 東京喰種 超デカ超一撃ver.</td>
                <td>457票</td>
              </tr>
            </tbody>
          </table>
        </div>
        <p>
          このほか、「好きなホール関係者Xアカウント部門」「好きなインフルエンサー部門」「ピデアな男オブザイヤー」を加えた全6部門の結果が発表されています。人物・アカウントの部門は、投稿に1位のみが記載されています。
        </p>
        <p className="section-note">
          これはPiDEAの読者アンケートに参加した1,128人の投票結果です。パチスロ全体の人気や性能を客観的に測ったランキングではありません。
        </p>

        <h2>PiDEAがパチスロ部門について述べていること</h2>
        <p>
          投稿の中でPiDEAは、パチスロでは「実フラグを活用した自力感のあるゲーム性と、出玉面でも明確な目標を兼ね備えたSAOⅡが堂々の二冠」と説明しています。パチンコについては、初当りの重さが増す一方で、通常時の「回り」に工夫を凝らした機種が支持を集めたとしています。
        </p>

        <WanchankunComment>
          <span className="wanchankun-comment-para">
            SAO2が2部門で1位なんてすごいワン！ここ最近はデス・ガン撃破WEEKも盛り上がっていたし、打ち手の注目が集まっている台なんだね。ただ、これはPiDEAのファンの投票結果だから、みんなの感覚とは違うところもあるかもしれないワン。
          </span>
          <span className="wanchankun-comment-para">
            みんなが今年いちばん良かったと思う台は何かな？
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
            SAO2の機種ページと関連記事はこちらです。
          </p>
          <ul>
            <li><Link href="/machines/sword-art-online-2">スロット ソードアート・オンラインⅡの機種ページを見る</Link></li>
            <li><Link href="/articles/sao2-death-gun-week-sns-topic">『デス・ガン撃破WEEK』開催中｜大都技研公式が毎日「撃破法則」を公開</Link></li>
            <li><Link href="/articles/ryodai-2026-sns-topic">「2026年の良台は？」がXで話題｜挙がった機種と賛否を整理</Link></li>
          </ul>
        </div>

        <h2>参考情報</h2>
        <p className="section-note">
          本記事は、以下のXポストを参考に作成しました。埋め込みポストの内容は投稿者自身の発言であり、本記事の見解ではありません。
        </p>
        <ul>
          <li>
            <a
              href="https://x.com/PiDEA_Pachinko/status/2132636867631960199"
              target="_blank"
              rel="noopener noreferrer nofollow"
            >
              PiDEA公式X（PiDEA AWARD 2026 結果発表）
            </a>
          </li>
        </ul>

        <ShareButtons url={url} title={title} />
        <LineCta />
      </div>
    </article>
  );
}
