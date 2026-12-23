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

const slug = "twin-angel-2-setting-analysis-update-sns-topic";
const title = "ツインエンジェル2、設定判別解析を大幅更新｜小役・超MB・サミートロフィーなど判明";
const description =
  "解析サイト「ちょんぼりすた」の管理人が2026年12月22〜23日、「スマスロ快盗天使ツインエンジェル2」の設定判別情報を大幅更新したとXで紹介し、1,000件超のいいねを集めています。小役確率・特殊ボーナス昇格率・サミートロフィーの出現率など、追加された項目を整理します。";
const url = `${SITE_URL}/articles/${slug}`;
const heroImage = `/images/articles/${slug}.webp`;
const publishedAt = "2026-12-23";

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

export default function TwinAngel2SettingAnalysisUpdateSnsTopicPage() {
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
            alt="ツインエンジェル2の設定判別解析が大幅更新されたことを知らせるワンチャンくんのイメージ"
            fill
            sizes="(max-width: 720px) 100vw, 720px"
            style={{ objectFit: "cover" }}
          />
        </div>

        <p>
          2026年12月22日から23日にかけて、解析サイト「ちょんぼりすた」の管理人（@chonbo7771）が、2026年12月7日導入の「スマスロ快盗天使ツインエンジェル2」の設定判別情報を大幅に更新したとXで紹介しました。
          この投稿は1,000件を超えるいいねを集めています（12月23日確認時点）。この記事では、投稿と、投稿から案内されている解析ページで確認できる内容を整理します。
        </p>
        <p className="section-note">
          本記事は、解析サイトが公開している情報を紹介するものです。メーカーの公式発表ではなく、現時点で当サイトが確認できたのは「ちょんぼりすた」1媒体の情報のみです（2媒体以上での一致は確認できていません）。
          項目によっては「管理人調べ」の実戦データや、設定1のみ数値判明で他設定が未確認のものも含まれます。内容は今後の更新・訂正で変わる可能性があります。
        </p>

        <h2>投稿で紹介されている更新内容</h2>
        <TweetEmbed
          tweetUrl="https://x.com/chonbo7771/status/2135183772677292175"
          authorName="ちょんぼ@ちょんぼりすた管理人"
        />
        <p>投稿には、次の項目が新たに判明・追加されたとあります（いずれも投稿者の表現です）。</p>
        <ul>
          <li>カバン・チェリー確率（設定1〜6）</li>
          <li>超MBは設定5以上の期待度UP</li>
          <li>ボーナスごとの確率・設定差のある当選契機</li>
          <li>サミートロフィーの出現率</li>
          <li>クルミ打ちの手順</li>
        </ul>

        <h2>解析ページで確認できる主な数値</h2>
        <p>
          投稿からリンクされている「ちょんぼりすた」のツインエンジェル2解析ページには、2026年12月22日・23日付の更新として、設定判別に関わる複数の項目が追加されたと記載されています。主なものは次のとおりです。
        </p>
        <ul>
          <li>
            小役確率：カバンは設定1 1/71.6〜設定6 1/66.6、チェリーは設定1 1/83.6〜設定6 1/71.5。高設定ほど出やすい傾向はあるものの、短期間で見抜けるほどの大きな差ではないと説明されています。
          </li>
          <li>
            特殊ボーナス（超MB）への昇格率：通常時の昇格率として、設定4以下は0.8%以下、設定5以上は2.3%以上とされ、設定5以上とそれ以下で差が大きいと説明されています（設定変更直後はロリロリBIGへの昇格率が大きく上がるため、この集計から除外されています）。
          </li>
          <li>
            サミートロフィー：ボーナス終了後に出現すれば設定2以上濃厚で、銅（設定2以上）・銀（設定3以上）・金（設定4以上）・キリン柄（設定5以上）・レインボー（設定6）の順で示唆内容が変わるとされています。出現率はゲーム数の区間によって変わり、7001〜8000Gが最も出現しやすいと整理されています。
          </li>
          <li>
            設定差のある当選契機：赤異色BB×チェリー、青異色BB×弱チャンス目など、特定のボーナスと成立役の組み合わせに設定差があるとされていますが、具体的な数値は12月23日時点で「現状不明」とされています。
          </li>
        </ul>
        <p className="section-note">
          上記は解析ページの記載の一部を抜き出したもので、すべての条件・数値は網羅していません。詳細は元の解析ページでご確認ください。
        </p>

        <h2>「濃厚」「期待度UP」の表現と、気をつけたいこと</h2>
        <ul>
          <li>「濃厚」「期待度UP」は解析サイト側の表現です。当サイトで実機の挙動を検証したものではありません。</li>
          <li>設定差のある当選契機の具体的な数値など、現時点で「調査中」「現状不明」とされている項目も残っています。</li>
          <li>投稿の反応が大きいことは、解析の正確さを裏づけるものではありません。</li>
        </ul>
        <p>ほかの解析サイトやメーカー側の情報で、同じ内容が確認できた場合は、この記事や機種ページで更新します。</p>

        <h2>機種ページにも今回の更新内容を反映しました</h2>
        <p>
          ツインエンジェル2の天井・朝イチ・設定判別などは、
          <Link href="/machines/twin-angel-2">ツインエンジェル2の朝イチ・天井・設定判別まとめ</Link>
          で整理しています。今回の解析更新のうち、設定判別に関わる主な項目は機種ページのdetectionMethod欄にも反映済みです（単独媒体の情報である旨を明記しています）。
        </p>

        <WanchankunComment>
          <span className="wanchankun-comment-para">
            ツインエンジェル2の解析が一気に増えたワン🐶 小役確率やサミートロフィーの出現率まで分かったのは、設定判別の材料としてはかなり大きいんじゃないかな。
            ただ、まだ「1つの解析サイトの情報」という段階だから、参考情報として見てほしいワン。
          </span>
          <span className="wanchankun-comment-para">
            みんなは、サミートロフィーを見たことはあるかな？ 色や、その時の展開があれば教えてほしいワン。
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
          本記事は、以下のXポストと解析ページを参考に作成しました。埋め込みポストの内容は投稿者自身の発言であり、本記事の見解ではありません。いいね数は12月23日の確認時点です。
        </p>
        <ul>
          <li>
            <a
              href="https://x.com/chonbo7771/status/2135183772677292175"
              target="_blank"
              rel="noopener noreferrer nofollow"
            >
              ちょんぼ＠ちょんぼりすた管理人：ツインエンジェル2の設定判別解析更新（Xの投稿）
            </a>
          </li>
          <li>
            <a
              href="https://chonborista.com/slot/sammy-slot/270149/"
              target="_blank"
              rel="noopener noreferrer nofollow"
            >
              ちょんぼりすた：スマスロ快盗天使ツインエンジェル2の解析ページ
            </a>
          </li>
        </ul>

        <ShareButtons url={url} title={title} />
        <LineCta />
      </div>
    </article>
  );
}
