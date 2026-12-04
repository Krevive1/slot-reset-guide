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

const slug = "magical-halloween-9-teaser-pv-sns-topic";
const title =
  "「マジカルハロウィン９」ティザーPV公開｜20周年記念タイトル、機種名が判明し筐体画像も話題に";
const description =
  "コナミアミューズメント公式が2026年12月4日、スマスロ「マジカルハロウィン９」のティザーPVを公開しました。12月1日の記事で「機種名は未公表」だった新タイトルの名前が判明した形です。公式投稿で確認できること、筐体画像への反応、検定通過の報告、まだ発表されていない情報を分けて整理します。";
const url = `${SITE_URL}/articles/${slug}`;
const heroImage = `/images/articles/${slug}.webp`;
const publishedAt = "2026-12-04";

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

export default function MagicalHalloween9TeaserPvSnsTopicPage() {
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
            alt="マジカルハロウィン９のティザーPV公開と筐体画像が話題になったことを知らせるワンチャンくんのイメージ"
            fill
            sizes="(max-width: 720px) 100vw, 720px"
            style={{ objectFit: "cover" }}
          />
        </div>

        <div className="article-link-box">
          <p>
            <strong>前回の記事：</strong>
            <Link href="/articles/magical-halloween-new-title-sns-topic">
              マジカルハロウィン新タイトルが型式試験の「本命スペック」に適合｜コナミ公式「今度のマジハロは超デカい」、機種名は未公表
            </Link>
          </p>
          <p>
            11月30日にコナミアミューズメント公式が、マジカルハロウィンシリーズの新タイトルが型式試験の本命スペックに適合したと発表し、機種名や導入時期は明かされていなかった、という内容です。
          </p>
        </div>

        <p>
          前回の記事で取り上げた新タイトルに、続報がありました。
          2026年12月4日17時、コナミアミューズメントのパチンコ・パチスロ公式Xアカウント（@573_KA_PP）が「「マジカルハロウィン９」のティザーPVを公開しました！」と投稿しました。
          投稿は約1.9万回表示、いいねは約400件となっています（12月4日夕方確認時点）。
        </p>
        <p>
          この記事では、公式投稿で確認できること、筐体画像へのSNSの反応、検定通過の報告、まだ発表されていないことを分けて整理します。
        </p>

        <h2>公式投稿で確認できること</h2>
        <TweetEmbed
          tweetUrl="https://x.com/573_KA_PP/status/2128761223395070379"
          authorName="コナミアミューズメント パチンコ・パチスロ【公式】"
        />
        <p>投稿に書かれていた内容は、次のとおりです。</p>
        <ul>
          <li>新タイトルの名前が「マジカルハロウィン９」であること</li>
          <li>「マジカルハロウィンシリーズ20周年の記念タイトル」と案内されていること</li>
          <li>「“楽しいがいっぱい”がドデカくなってパワーアップ！」というコメントが添えられていること</li>
          <li>特設のティザーサイトへのリンクがあること</li>
        </ul>
        <p className="section-note">
          12月1日の記事の時点では機種名は未公表でしたが、今回の公式投稿で名前が分かりました。
          ただし、公式の投稿から確認できたのは上記の範囲で、スペックの数値や導入日は書かれていません。
        </p>

        <h2>筐体画像に「液晶でっっっっっっっか」の声</h2>
        <p>
          同じ日、パチンコ・パチスロ情報を発信するアカウントが、マジカルハロウィン９の筐体画像を紹介しました。
          「液晶でっっっっっっっか」というコメントで、約1.1万回表示、いいねは約130件です。
        </p>
        <TweetEmbed
          tweetUrl="https://x.com/pachicom777/status/2128770070390398983"
          authorName="パチンコ・パチスロ.com"
        />
        <p>
          公式の「ドデカくなってパワーアップ」という言葉と、前回の「今度のマジハロは超デカい」という予告を受けて、液晶の大きさに注目した投稿です。
          筐体の仕様やサイズの数値について、当サイトでは確認できていません。
        </p>

        <h2>検定通過の報告も</h2>
        <p>
          12月4日には、新台の検定通過情報として、コナミアミューズメント名義の「L／MH9／KD」が通過したと、同じアカウントが報告しています。
          投稿では「MH9はドデカッのマジハロだと思われます」と書かれていますが、これは投稿者の推測であり、型式名と機種名の対応が公式に示されたわけではありません。
        </p>
        <TweetEmbed
          tweetUrl="https://x.com/pachicom777/status/2128676915682910306"
          authorName="パチンコ・パチスロ.com"
        />

        <h2>導入時期は「2027年3月予定」との掲載も</h2>
        <p>
          パチスロ・パチンコの情報サイト「ぱちんこキュレーション」は、マジカルハロウィン９の筐体画像と公式ロゴを紹介したうえで、導入日を「2027年3月予定」としています。
        </p>
        <TweetEmbed
          tweetUrl="https://x.com/p_curation/status/2128763314352365997"
          authorName="ぱちんこキュレーション"
        />
        <p className="section-note">
          「2027年3月予定」は同サイトの掲載内容で、当サイトでは公式の発表として確認できていません。
          検定通過は正式な導入決定とは別のものなので、導入日はコナミアミューズメントの正式発表を待つ必要があります。
        </p>

        <h2>まだ発表されていないこと</h2>
        <p>12月4日夕方の時点で、当サイトが確認できていない情報は次のとおりです。</p>
        <ul>
          <li>公式による導入予定日</li>
          <li>天井・AT確率・純増枚数などのスペック詳細</li>
          <li>朝一・設定変更時のリセット恩恵</li>
        </ul>
        <p>
          スペックや朝一の挙動は、導入が近づいて解析情報が出そろってから、機種ページで整理します。
          それまでは、公式の発表とSNSの話題を分けて追いかけていきます。
        </p>

        <WanchankunComment>
          <span className="wanchankun-comment-para">
            「マジカルハロウィン９」って名前が分かって、ワクワクが一気に増えたワン🐶 でも導入日もスペックもまだ公式の発表待ちだから、今は「どんな台になるのかな」と楽しみに待とうね。
          </span>
          <span className="wanchankun-comment-para">
            みんなは「ドデカい」って聞いて、まず何が大きくなると思う？ 液晶？ 出玉？ 予想をぜひ教えてほしい！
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

        <h2>マジカルハロウィンシリーズの関連ページ</h2>
        <ul>
          <li><Link href="/machines/magical-halloween-8">マジカルハロウィン8の機種ページ（朝一・天井情報）</Link></li>
          <li>
            <Link href="/articles/magical-halloween-new-title-sns-topic">
              前回の記事：マジカルハロウィン新タイトルが型式試験の「本命スペック」に適合
            </Link>
          </li>
        </ul>

        <h2>参考情報</h2>
        <p className="section-note">
          本記事は、以下のXポストを参考に作成しました。埋め込みポストの内容は各投稿者・アカウント自身の発言であり、本記事の見解ではありません。
        </p>
        <ul>
          <li>
            <a href="https://x.com/573_KA_PP/status/2128761223395070379" target="_blank" rel="noopener noreferrer nofollow">
              コナミアミューズメント パチンコ・パチスロ【公式】：ティザーPV公開の投稿（Xの投稿）
            </a>
          </li>
          <li>
            <a href="https://x.com/pachicom777/status/2128770070390398983" target="_blank" rel="noopener noreferrer nofollow">
              パチンコ・パチスロ.com：筐体画像の投稿（Xの投稿）
            </a>
          </li>
          <li>
            <a href="https://x.com/pachicom777/status/2128676915682910306" target="_blank" rel="noopener noreferrer nofollow">
              パチンコ・パチスロ.com：12/4検定通過情報の投稿（Xの投稿）
            </a>
          </li>
          <li>
            <a href="https://x.com/p_curation/status/2128763314352365997" target="_blank" rel="noopener noreferrer nofollow">
              ぱちんこキュレーション：筐体画像・公式ロゴと導入予定の投稿（Xの投稿）
            </a>
          </li>
        </ul>

        <ShareButtons url={url} title={title} />
        <LineCta />
      </div>
    </article>
  );
}
