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

const slug = "magical-halloween-new-title-sns-topic";
const title =
  "マジカルハロウィン新タイトルが型式試験の「本命スペック」に適合｜コナミ公式「今度のマジハロは超デカい」、機種名は未公表";
const description =
  "コナミアミューズメント公式が2026年11月30日、パチスロ「マジカルハロウィン」シリーズの新タイトルが型式試験の本命スペックに適合したとXで発表しました。「今度のマジハロは超デカい」というコメントと「マジカルハロウィン20周年」のハッシュタグが添えられていますが、機種名・導入時期・スペックの詳細はまだ公表されていません。公式投稿の内容と、Xでの反応を分けて整理します。";
const url = `${SITE_URL}/articles/${slug}`;
const heroImage = `/images/articles/${slug}.webp`;
const publishedAt = "2026-12-01";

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

export default function MagicalHalloweenNewTitleSnsTopicPage() {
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
          <Image unoptimized
            src={heroImage}
            alt="マジカルハロウィン新タイトルの適合発表を知らせるワンチャンくんのイメージ"
            fill
            sizes="(max-width: 720px) 100vw, 720px"
            style={{ objectFit: "cover" }}
          />
        </div>

        <p>
          2026年11月30日正午、コナミアミューズメントのパチンコ・パチスロ公式Xアカウント（@573_KA_PP）が「今度のマジハロは超デカい！
          シリーズ新タイトル、本命スペックが適合！！」と投稿しました。投稿は約12万回表示されています（12月1日確認時点）。
        </p>
        <p>
          人気シリーズ「マジカルハロウィン」の新タイトルに関する発表ですが、機種名や導入時期は明かされていません。
          この記事では、公式投稿で確認できることと、まだ発表されていないこと、Xでの反応を分けて整理します。
        </p>

        <h2>公式投稿で確認できること</h2>
        <TweetEmbed
          tweetUrl="https://x.com/573_KA_PP/status/2127236176885211389"
          authorName="コナミアミューズメント パチンコ・パチスロ【公式】"
        />
        <p>投稿に添えられた情報を整理すると、次のとおりです。</p>
        <ul>
          <li>「マジカルハロウィン」シリーズの新タイトルが、型式試験の本命スペックに適合したこと</li>
          <li>「#マジカルハロウィン20周年」「#マジハロ20周年」のハッシュタグが使われていること（シリーズ20周年にあわせた発表とみられる）</li>
          <li>投稿にはYouTube動画（konamiamusement公式チャンネル）へのリンクが添えられていること</li>
        </ul>
        <p className="section-note">
          12月1日時点で、機種名・導入予定日・天井やAT確率などのスペック詳細は、公式から発表されていません。
          「型式試験の本命スペックに適合」という表現自体、どの数値を指すのかは投稿からは分からず、当サイトでは推測で補いません。
        </p>

        <h2>「本命スペック」という言い方にXでは賛否</h2>
        <p>
          返信では、「本命スペック」という言葉そのものへの反応が目立ちました。
        </p>
        <TweetEmbed
          tweetUrl="https://x.com/lD0eud8tyJwZLiC/status/2127238849013424501"
          authorName="Xユーザー"
        />
        <p>
          「最近某S社も同じ表現をしていた」としたうえで、「本命スペック」という言い方は今までの機種が本命でなかったように聞こえる、という指摘です。
          一方で、今回の新タイトルが既存タイトルの仕様を一部引き継ぐのではないか、という見方も出ています。
        </p>
        <TweetEmbed
          tweetUrl="https://x.com/exkaize/status/2127376267293131262"
          authorName="Xユーザー"
        />
        <TweetEmbed
          tweetUrl="https://x.com/oAo125803/status/2127400020488188282"
          authorName="Xユーザー"
        />
        <p className="section-note">
          「4の仕様で良いのでは」「マジハロ2そのまま適合したのでは」という書き込みは、過去作（マジカルハロウィン2・4など）のスペックを踏まえた投稿者個人の予想です。
          新タイトルが過去作のどのスペックを引き継ぐか、あるいは新規スペックかは、公式からの発表がなく確認できていません。
        </p>

        <h2>機種名・スペックへの期待の声</h2>
        <p>
          機種名もスペックも分からない段階ながら、Xでは次に来る台への期待・要望の声も多く寄せられています。
        </p>
        <TweetEmbed
          tweetUrl="https://x.com/destiny121932/status/2127326066847158457"
          authorName="Xユーザー"
        />
        <TweetEmbed
          tweetUrl="https://x.com/su_FFRK_su_su_/status/2127339970042183781"
          authorName="Xユーザー"
        />
        <p className="section-note">
          純増枚数やボーナス枚数の具体的な数字、ボーナス抽選の仕組みについての書き込みは、いずれも投稿者個人の要望・予想であり、新タイトルの実際の仕様ではありません。
          埋め込みポストの内容は各投稿者個人の発言で、本記事の見解ではありません。
        </p>

        <h2>まだ発表されていないこと</h2>
        <ul>
          <li>機種名</li>
          <li>導入予定日</li>
          <li>天井・AT確率・純増枚数などのスペック詳細</li>
          <li>朝一・設定変更時のリセット恩恵</li>
        </ul>
        <p>
          続報が出た際は、機種名・導入日・リセット恩恵などを本記事の続報として改めて整理します。
        </p>

        <WanchankunComment>
          <span className="wanchankun-comment-para">
            「超デカい」という予告だけでワクワクしちゃうワン🐶 でも機種名もスペックもまだ何も発表されていないから、今の時点では期待しすぎず続報を待とうね。
          </span>
          <span className="wanchankun-comment-para">
            みんなは「本命スペック」ってどんな仕様だと思う？ 前作の仕様を引き継ぐ派？ まったくの新規スペック派？ 予想をぜひ教えてほしい！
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
        </ul>

        <h2>参考情報</h2>
        <p className="section-note">
          本記事は、以下のXポストを参考に作成しました。埋め込みポストの内容は各投稿者・アカウント自身の発言であり、本記事の見解ではありません。
        </p>
        <ul>
          <li>
            <a href="https://x.com/573_KA_PP/status/2127236176885211389" target="_blank" rel="noopener noreferrer nofollow">
              コナミアミューズメント パチンコ・パチスロ【公式】：新タイトル適合の発表（Xの投稿）
            </a>
          </li>
          <li>
            <a href="https://x.com/lD0eud8tyJwZLiC/status/2127238849013424501" target="_blank" rel="noopener noreferrer nofollow">
              Xユーザーの投稿（「本命スペック」という言い方への指摘）
            </a>
          </li>
          <li>
            <a href="https://x.com/exkaize/status/2127376267293131262" target="_blank" rel="noopener noreferrer nofollow">
              Xユーザーの投稿（過去作スペックの予想）
            </a>
          </li>
          <li>
            <a href="https://x.com/oAo125803/status/2127400020488188282" target="_blank" rel="noopener noreferrer nofollow">
              Xユーザーの投稿（マジハロ2のスペック予想）
            </a>
          </li>
          <li>
            <a href="https://x.com/destiny121932/status/2127326066847158457" target="_blank" rel="noopener noreferrer nofollow">
              Xユーザーの投稿（スペックへの要望）
            </a>
          </li>
          <li>
            <a href="https://x.com/su_FFRK_su_su_/status/2127339970042183781" target="_blank" rel="noopener noreferrer nofollow">
              Xユーザーの投稿（演出への要望）
            </a>
          </li>
        </ul>

        <ShareButtons url={url} title={title} />
        <LineCta />
      </div>
    </article>
  );
}
