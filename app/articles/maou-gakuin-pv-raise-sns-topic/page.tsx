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

const slug = "maou-gakuin-pv-raise-sns-topic";
const title =
  "「L魔王学院の不適合者」PV第1弾公開｜新システム『RAISE』搭載、2027年3月登場";
const description =
  "スパイキーの新機種「L魔王学院の不適合者」のプロモーションムービー第1弾が公開され、新システム『RAISE』の搭載と2027年3月の導入予定が判明しました。12月12日の検定通過記事の続報として、PVで確認できる範囲の情報と、まだ確認できていないことを整理します。";
const url = `${SITE_URL}/articles/${slug}`;
const heroImage = `/images/articles/${slug}.webp`;
const publishedAt = "2026-12-19";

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

export default function MaouGakuinPvRaiseSnsTopicPage() {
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
            alt="L魔王学院の不適合者のPV第1弾公開を知らせるワンチャンくんのイメージ"
            fill
            sizes="(max-width: 720px) 100vw, 720px"
            style={{ objectFit: "cover" }}
          />
        </div>

        <div className="article-link-box">
          <p>
            <strong>前回の記事：</strong>
            <Link href="/articles/maou-gakuin-futekigousha-kentei-sns-topic">
              「L魔王学院の不適合者ST」が検定通過｜スパイキーの新機種と判明、11月の「BITES」予想が的中？
            </Link>
          </p>
          <p>
            2026年12月12日、業界専門誌の報道をもとに、スパイキーの新機種「L魔王学院の不適合者ST」が型式試験（検定）通過していたことをお伝えした記事です。
          </p>
        </div>

        <p>
          前回の記事でお伝えした「L魔王学院の不適合者」について、続報があります。
          パチンコ業界メディア「パチンコ・パチスロ.com」が2026年12月18日、スパイキーがプロモーションムービー第1弾を公開したと報じました。
        </p>

        <h2>PVで確認できること</h2>
        <p>
          「パチンコ・パチスロ.com」の投稿によると、PV第1弾で確認できる内容は次のとおりです。
        </p>
        <ul>
          <li>「魔王学院の不適合者」が初めてパチスロ化されること</li>
          <li>スパイキーが手がける「BITES」（東京喰種シリーズのAT機構）の進化系であること</li>
          <li>2027年3月に導入予定であること</li>
        </ul>
        <TweetEmbed
          tweetUrl="https://x.com/pachicom777/status/2133764290683322765"
          authorName="パチンコ・パチスロ.com"
        />
        <p className="section-note">
          「そのヒリツキはBITESを超越する」という表現は、PV・公式発信をもとにしたメディア側の紹介文です。
          具体的な数値（出玉率・確率・上乗せ枚数など）は、このPVの時点では公開されていません。
        </p>

        <h2>新システム「RAISE」について</h2>
        <p>
          今回のPVで新たに判明したのが、新システム「RAISE」です。
          業界メディアの記事では「AT開始時のゲーム数決定から、そのままRAISE（上乗せ特化ゾーン）へ昇格していく仕組み」と紹介されています。
        </p>
        <p className="section-note">
          「100枚から2000枚まで駆け上がる」という具体的な上乗せ枚数の幅は、現時点で業界メディア1媒体の紹介にとどまり、当サイトでは他媒体での裏取りができていません。
          確率や詳細な仕様は、PV・公式発表では確認できていないため、参考情報として受け止めてください。
        </p>

        <h2>関係者の試打感想は、あくまで個人の感想です</h2>
        <p>
          SNS上では、ホール関係者とみられるアカウントによる「中身はほぼ東京喰種」「3月商戦は北斗一択じゃなくなる可能性を秘めている」といった試打感想も紹介されています。
          これらは投稿者個人の感想・予想であり、スパイキー公式が「東京喰種に近い」などと説明しているわけではありません。
          当サイトのL東京喰種の機種ページは
          <Link href="/machines/tokyo-ghoul"> こちら</Link>
          にまとめています。
        </p>

        <h2>まだ発表されていないこと</h2>
        <p>この記事の時点で、当サイトが確認できていない情報は次のとおりです。</p>
        <ul>
          <li>出玉率・AT初当り確率・CZ確率などの正式スペック</li>
          <li>「RAISE」の具体的な上乗せ枚数・昇格条件・確率</li>
          <li>ホールへの具体的な導入日・導入規模</li>
          <li>天井・朝一のリセット恩恵・設定変更時の挙動</li>
        </ul>
        <p>
          正式発表や解析情報が出そろい次第、続報としてお伝えします。
        </p>

        <WanchankunComment>
          <span className="wanchankun-comment-para">
            PVが出てきてだんだん形が見えてきたワン🐶 「RAISE」がどんな仕組みなのか、公式からの詳しい発表が楽しみだね。
          </span>
          <span className="wanchankun-comment-para">
            みんなは「ヒリツキがBITESを超越する」って聞いて、どんな仕上がりを想像する？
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

        <h2>関連ページ</h2>
        <ul>
          <li><Link href="/articles/maou-gakuin-futekigousha-kentei-sns-topic">前回の記事：「L魔王学院の不適合者ST」が検定通過</Link></li>
          <li><Link href="/articles/spiky-bites-teaser-sns-topic">スパイキーが新機種の特報映像を公開した記事</Link></li>
          <li><Link href="/machines/tokyo-ghoul">L東京喰種の機種ページ</Link></li>
        </ul>

        <h2>参考情報</h2>
        <p className="section-note">
          本記事は、以下の報道・Xポストを参考に作成しました。埋め込みポストの内容は各投稿者・アカウント自身の発言であり、本記事の見解ではありません。
        </p>
        <ul>
          <li>
            <a href="https://x.com/pachicom777/status/2133764290683322765" target="_blank" rel="noopener noreferrer nofollow">
              パチンコ・パチスロ.com（Xの投稿）
            </a>
          </li>
          <li>
            <a href="https://pachinkopachisro.com/archives/18589/" target="_blank" rel="noopener noreferrer nofollow">
              パチンコ・パチスロ.com：【新台】スパイキー「L 魔王学院の不適合者」PV第一弾公開！
            </a>
          </li>
          <li>
            <a href="https://pachinkopachisro.com/archives/18110/" target="_blank" rel="noopener noreferrer nofollow">
              パチンコ・パチスロ.com：関係者試打感想＆新情報まとめ（RAISE・BITESの違いなど）
            </a>
          </li>
        </ul>

        <ShareButtons url={url} title={title} />
        <LineCta />
      </div>
    </article>
  );
}
