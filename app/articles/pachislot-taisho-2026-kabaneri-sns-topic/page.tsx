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

const slug = "pachislot-taisho-2026-kabaneri-sns-topic";
const title =
  "キングオブパチンコ・パチスロ大賞2026結果発表｜カバネリ 海門決戦がパチスロ部門1位";
const description =
  "パチマガスロマガMobile公式Xが2026年12月25日、ファン投票「キングオブパチンコ・パチスロ大賞2026」の結果を発表しました。パチスロ部門1位は「スマスロ甲鉄城のカバネリ 海門（うなと）決戦」。PiDEA AWARDやP-WORLDアワードとの違いも含めて整理します。";
const url = `${SITE_URL}/articles/${slug}`;
const heroImage = `/images/articles/${slug}.webp`;
const publishedAt = "2026-12-26";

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

export default function PachislotTaisho2026KabaneriSnsTopicPage() {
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
            alt="パチスロ大賞の結果発表で1位が決まったことを伝えるワンチャンくんのイメージ"
            fill
            sizes="(max-width: 720px) 100vw, 720px"
            style={{ objectFit: "cover" }}
          />
        </div>

        <p>
          パチンコ・パチスロ情報サイト「パチマガスロマガMobile」の公式Xが2026年12月25日、ファン投票による「キングオブパチンコ・パチスロ大賞2026」の結果を発表しました。投票期間は12月7日から12月20日まで、対象は2025年12月から2026年11月までに登場した機種です。
        </p>
        <p>
          <strong>
            パチスロ部門の1位は「スマスロ甲鉄城のカバネリ 海門（うなと）決戦」（得票率15.7%）でした。
          </strong>
          公式サイト・公式Xの発表内容をもとに整理します。
        </p>

        <h2>パチマガスロマガ公式Xの結果発表</h2>
        <TweetEmbed
          tweetUrl="https://x.com/maga_mobile2000/status/2136295882609872959"
          authorName="パチマガスロマガMobile【公式】"
        />
        <p className="section-note">
          上記はパチマガスロマガMobile公式Xの投稿です。上位10機種の得票率・投票者コメントは、投稿内のリンク先（結果発表ページ）で公開されています。
        </p>

        <h2>パチスロ部門の上位3機種</h2>
        <div className="article-table-wrap">
          <table>
            <thead>
              <tr>
                <th>順位</th>
                <th>機種名</th>
                <th>得票率</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td>1位</td>
                <td>スマスロ甲鉄城のカバネリ 海門（うなと）決戦</td>
                <td>15.7%</td>
              </tr>
              <tr>
                <td>2位</td>
                <td>L戦国乙女5 業火を穿つ宿焔の双刃</td>
                <td>12.9%</td>
              </tr>
              <tr>
                <td>3位</td>
                <td>スロット ソードアート・オンラインⅡ</td>
                <td>10.3%</td>
              </tr>
            </tbody>
          </table>
        </div>
        <p className="section-note">
          これはパチマガスロマガの読者投票の結果です。パチスロ全体の人気や性能を客観的に測ったランキングではありません。4位以下は結果発表ページで公開されています。
        </p>

        <h2>投票者コメントでは「安定して勝てる」という声が目立つ</h2>
        <p>
          結果発表ページで公開された投票者コメントでは、1位のカバネリ海門決戦について「大量メダル獲得も可能」「大勝ちに対する大負けの少なさが魅力」など、勝ちやすさや安定感を挙げる声が目立ちました。2位の戦国乙女5にはシリーズファンからの評価、3位のSAOⅡには独自のゲームシステムを評価する声が集まっています。
        </p>

        <h2>ほかのファン投票との違い</h2>
        <p>
          2026年12月は、ほかにもパチスロのファン投票企画がいくつか発表されています。「PiDEA AWARD 2026」ではソードアート・オンラインⅡがゲーム性・出玉性能の2部門で1位（二冠）、「P-WORLD パチンコ＆パチスロアワード2026」でもソードアート・オンラインⅡがGOLDを獲得していました。今回のパチマガスロマガの大賞では、ソードアート・オンラインⅡは3位で、1位はカバネリ海門決戦です。投票の対象期間・投票者層が企画ごとに異なるため、どれが正しいというものではなく、別のファン投票では別の結果になったという違いとして見るのが自然です。
        </p>

        <WanchankunComment>
          <span className="wanchankun-comment-para">
            同じ2026年のパチスロを対象にした投票でも、企画によって1位が変わるのはおもしろいワン🐶
            投票してる人の層や、投票期間の違いが出てるのかもしれないね。
          </span>
          <span className="wanchankun-comment-para">
            みんなは今年、どの台が一番印象に残ってるかな？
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
          <p>カバネリ 海門決戦の機種ページはこちらです。</p>
          <ul>
            <li>
              <Link href="/machines/kabaneri-kaimon-kessen">
                スマスロ甲鉄城のカバネリ 海門決戦の機種ページを見る
              </Link>
            </li>
            <li>
              <Link href="/articles/pidea-award-2026-sao2-sns-topic">
                「PiDEA AWARD 2026」結果発表｜パチスロはSAO2が二冠だったときの記事
              </Link>
            </li>
          </ul>
        </div>

        <h2>参考情報</h2>
        <p className="section-note">
          本記事は、以下の公式発表・報道を参考に作成しました。埋め込みポストの内容は投稿者自身の発言であり、本記事の見解ではありません。得票率は2026年12月25日時点の発表内容です。
        </p>
        <ul>
          <li>
            <a
              href="https://x.com/maga_mobile2000/status/2136295882609872959"
              target="_blank"
              rel="noopener noreferrer nofollow"
            >
              パチマガスロマガMobile公式X（結果発表の投稿）
            </a>
          </li>
          <li>
            <a
              href="https://psmaga.com/kops2026"
              target="_blank"
              rel="noopener noreferrer nofollow"
            >
              パチマガスロマガ：キングオブパチンコ・パチスロ大賞2026 結果発表ページ
            </a>
          </li>
        </ul>

        <ShareButtons url={url} title={title} />
        <LineCta />
      </div>
    </article>
  );
}
