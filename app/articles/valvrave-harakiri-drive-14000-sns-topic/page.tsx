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

const slug = "valvrave-harakiri-drive-14000-sns-topic";
const title =
  "革命機ヴァルヴレイヴで一撃14000枚？ ハラキリドライブの実戦動画が45万表示、Xで話題に";
const description =
  "2026年12月6日夜、Xで「ヴァルヴレイヴのハラキリドライブで一撃14000枚が確定する瞬間」とする実戦動画が投稿され、約45万回表示されています。投稿の内容と、確認できていないことを、中立に整理しました。";
const url = `${SITE_URL}/articles/${slug}`;
const heroImage = `/images/articles/${slug}.webp`;
const publishedAt = "2026-12-07";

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

export default function ValvraveHarakiriDrive14000SnsTopicPage() {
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
            alt="スロットで大量の上乗せが話題になっていることを知らせるワンチャンくんのイメージ"
            fill
            sizes="(max-width: 720px) 100vw, 720px"
            style={{ objectFit: "cover" }}
          />
        </div>

        <p>
          2026年12月6日の夜、パチンコ・パチスロ関連の投稿を続けるユーザー「現役パチプロニキ」さんが、
          「初代ヴヴヴのハラキリドライブにて一撃14000枚が確定する瞬間」とする実戦動画をXに投稿しました。
          12月7日午後の時点で約45万回表示、約1,500いいねと、大きな反響を集めています。
          この記事では、投稿でどんなことが語られているかを、確認できる範囲で整理します。
        </p>
        <p className="section-note">
          本記事は、SNSで話題になっている投稿の内容を紹介するものです。投稿で語られている枚数や仕様の説明が、すべて事実であると当サイトが確認できたわけではありません。
          一撃の枚数は、あくまで個人の実戦の結果であり、機種の平均的な出玉を示すものではありません。
        </p>

        <h2>投稿の内容：「一撃14000枚が確定する瞬間」</h2>
        <p>投稿には、次のようなことが書かれています。</p>
        <ul>
          <li>「スマスロ上乗せギネス記録」と紹介していること（この表現は投稿者によるものです）</li>
          <li>初代ヴヴヴ（革命機ヴァルヴレイヴ）のハラキリドライブで、一撃14000枚が確定する瞬間の動画であること</li>
          <li>「まだV1個目」と、上乗せの途中の場面であると説明していること</li>
        </ul>
        <TweetEmbed
          tweetUrl="https://x.com/shitaure/status/2129690790599487918"
          authorName="現役パチプロニキ"
        />
        <p className="section-note">
          この投稿は、12月7日午後の時点で約45万回表示されています。動画の内容と投稿者の説明は投稿者自身のもので、当サイトが現地で確認したものではありません。
        </p>

        <h2>投稿者が語っている仕様の説明</h2>
        <p>
          投稿者は、「初代ヴヴヴの仕様でいくと据え置きになるので、この枚数はしっかり取りきれる」「途中で有利区間が強制終了しない」と説明しています。
          これは投稿者の見解・説明であり、当サイトでは、この仕様の説明を公式の資料などで確認できていません。
          そのため、事実としては断定せず、投稿者の説明として紹介するにとどめます。
        </p>

        <h2>確認できていないこと</h2>
        <p>12月7日午後の時点で、当サイトが確認できていない情報は次のとおりです。</p>
        <ul>
          <li>実際に獲得された最終的な枚数や、その後の展開</li>
          <li>投稿で語られている「据え置き」「有利区間が強制終了しない」という仕様の説明の裏付け</li>
          <li>「スマスロ上乗せギネス記録」という表現が、公式の記録として認められたものかどうか</li>
        </ul>
        <p>
          一撃の大きな結果は話題になりやすい一方で、すべての人に同じ結果が起きるものではありません。
          打つときは、投稿の枚数だけでなく、ご自身の資金や時間に無理のない範囲で楽しむことが大切です。
        </p>
        <div className="article-link-box">
          <p>
            続編のスマスロ機については、
            <Link href="/machines/valvrave-2">Lヴァルヴレイヴ2の機種ページ</Link>
            で、わかっていることを整理しています。
          </p>
        </div>

        <WanchankunComment>
          <span className="wanchankun-comment-para">
            一撃14000枚の動画が、ここまで話題になるのはすごいワン🐶
            ただ、この枚数はあくまでその人の実戦結果で、みんなに同じことが起きるわけじゃないから、そこは覚えておきたいところだね。
          </span>
          <span className="wanchankun-comment-para">
            みんなは、これまでの最高の一撃は何枚くらいかな？ よかったら教えてほしいワン。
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
          本記事は、以下のXポストを参考に作成しました。埋め込みポストの内容は投稿者自身の発言であり、本記事の見解ではありません。
        </p>
        <ul>
          <li>
            <a href="https://x.com/shitaure/status/2129690790599487918" target="_blank" rel="noopener noreferrer nofollow">
              現役パチプロニキ：ハラキリドライブで一撃14000枚の実戦動画（Xの投稿）
            </a>
          </li>
        </ul>

        <ShareButtons url={url} title={title} />
        <LineCta />
      </div>
    </article>
  );
}
