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

const title = "閉店の「蛍の光」がサックス生演奏｜VCR STORYのゲーム内パチスロ店が話題";
const description =
  "配信イベント「VCR STORY」のゲーム内パチスロ店で、閉店時に「蛍の光」が電子サックスで生演奏される場面がXで話題になっています。実在のホールではなくゲーム内の出来事です。投稿で確認できる内容を整理しました。";
const url = `${SITE_URL}/articles/vcr-story-hotaru-no-hikari-sax-sns-topic`;
const heroImage = "/images/articles/vcr-story-hotaru-no-hikari-sax-sns-topic.webp";
const publishedAt = "2026-12-17";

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

export default function VcrStoryHotaruNoHikariSaxSnsTopicPage() {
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
      <Breadcrumbs items={[{ name: "トップ", href: "/" }, { name: title, href: "/articles/vcr-story-hotaru-no-hikari-sax-sns-topic" }]} />

      <div className="article">
        <h1 className="page-title">{title}</h1>
        <p className="updated-at">公開日：{publishedAt}</p>

        <div className="thumbnail">
          <Image unoptimized
            src={heroImage}
            alt="ゲーム内パチスロ店の閉店時に蛍の光がサックスで生演奏された話題のイメージ"
            fill
            sizes="(max-width: 720px) 100vw, 720px"
            style={{ objectFit: "cover" }}
          />
        </div>

        <p>
          配信イベント「VCR STORY」の<strong>ゲーム内にあるパチスロ店</strong>で、閉店の時刻に「蛍の光」が電子サックスで生演奏される場面があり、Xで話題になっています。
          この場面の切り抜き動画を載せた投稿は、2026年12月17日の確認時点で100万回以上表示されています。
        </p>
        <p>
          <strong>実在のパチンコ・パチスロ店の出来事ではありません。</strong>投稿で確認できる内容を整理します。
        </p>

        <h2>話題になった投稿</h2>
        <TweetEmbed
          tweetUrl="https://x.com/pachisuro_com/status/2133025275512508900"
          authorName="パチスロ情報局"
        />
        <p className="section-note">
          上記は場面を紹介した投稿です。閉店時刻にわきをさんが電子サックスで「蛍の光」を吹き始め、その場にいた人たちが驚いたり笑ったりする様子がまとめられています。
        </p>
        <TweetEmbed
          tweetUrl="https://x.com/kinpiramain0915/status/2132877799858069725"
          authorName="きんぴら（切り抜き動画の投稿者）"
        />

        <h2>投稿で確認できること</h2>
        <div className="article-table-wrap">
          <table>
            <tbody>
              <tr>
                <th>場所</th>
                <td>配信イベント「VCR STORY」のゲーム内パチスロ店</td>
              </tr>
              <tr>
                <th>場面</th>
                <td>閉店の時刻に、わきをさんが電子サックスで「蛍の光」を生演奏</td>
              </tr>
              <tr>
                <th>周囲の反応</th>
                <td>紹介投稿によると、葛葉さんは「生演奏なのこれ！？」と爆笑し、イブラヒムさんも「生演奏うま！！」と反応</td>
              </tr>
            </tbody>
          </table>
        </div>

        <h2>VCR STORYとは</h2>
        <p>
          「VCR STORY」は、ゲーム「Grand Theft Auto V（GTA5）」のサーバーを使い、多くの配信者が同じ街で過ごす配信イベントです。まとめサイトの情報では、VAULTROOMなどが関わり、2026年12月13日に始まったとされています。街の中にはパチスロ店もあります。
        </p>
        <p className="section-note">
          開催日時や参加者の役割は、公式の告知や各配信者のチャンネルで確認してください。
        </p>

        <WanchankunComment>
          <span className="wanchankun-comment-para">
            閉店の音楽が生演奏なんて、ゲームの中ならではで楽しそうだワン！サックスの「蛍の光」を聞いたら、もう一回転だけ…とは言いにくいかもしれないね。
          </span>
          <span className="wanchankun-comment-para">
            みんなは、ホールの閉店の音楽を聞くと何を思い出すかな？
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
            Xで話題になった、ほかのプチニュースはこちらです。
          </p>
          <ul>
            <li><Link href="/articles/pidea-award-2026-sao2-sns-topic">PiDEA AWARD 2026 結果発表｜パチスロ部門はSAO2が二冠</Link></li>
            <li><Link href="/articles/daipan-official-response-sns-topic">台パン注意への公式Xの返信が話題｜強い表現に賛否、ホール公式アカウントの言葉選びを考える</Link></li>
          </ul>
        </div>

        <h2>参考情報</h2>
        <p className="section-note">
          本記事は、以下のXポストを参考に作成しました。埋め込みポストの内容は投稿者自身の発言であり、本記事の見解ではありません。
        </p>
        <ul>
          <li>
            <a
              href="https://x.com/pachisuro_com/status/2133025275512508900"
              target="_blank"
              rel="noopener noreferrer nofollow"
            >
              パチスロ情報局（場面の紹介投稿）
            </a>
          </li>
          <li>
            <a
              href="https://x.com/kinpiramain0915/status/2132877799858069725"
              target="_blank"
              rel="noopener noreferrer nofollow"
            >
              きんぴら（切り抜き動画の投稿）
            </a>
          </li>
        </ul>

        <ShareButtons url={url} title={title} />
        <LineCta />
      </div>
    </article>
  );
}
