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

const slug = "maou-gakuin-futekigousha-kentei-sns-topic";
const title =
  "「L魔王学院の不適合者ST」が検定通過｜スパイキーの新機種と判明、11月の「BITES」予想が的中？";
const description =
  "スパイキーの新機種「L魔王学院の不適合者ST」が2026年12月11日付で型式試験（検定）通過したと、業界専門誌『遊技日本』が報じました。11月27日の「BITES」特報でXユーザーが予想していた機種名と一致しており、SNSでは「東京喰種の上位版」との声も広がっています。公式で確認できることと、まだ確認できていない情報を分けて整理します。";
const url = `${SITE_URL}/articles/${slug}`;
const heroImage = `/images/articles/${slug}.webp`;
const publishedAt = "2026-12-12";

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

export default function MaouGakuinFutekigoushaKenteiSnsTopicPage() {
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
            alt="L魔王学院の不適合者STの検定通過を知らせるワンチャンくんのイメージ"
            fill
            sizes="(max-width: 720px) 100vw, 720px"
            style={{ objectFit: "cover" }}
          />
        </div>

        <div className="article-link-box">
          <p>
            <strong>前回の記事：</strong>
            <Link href="/articles/spiky-bites-teaser-sns-topic">
              スパイキーが新機種の特報映像を公開｜「BITES」「ついに魔王降臨」に“東京喰種2？”とSNSで予想が過熱
            </Link>
          </p>
          <p>
            2026年11月27日、スパイキーが機種名を伏せた特報映像を公開し、「東京喰種の続編では」という予想が広がる一方、「魔王学院の不適合者のスマスロ化では」という予想も出ていた、という内容です。
          </p>
        </div>

        <p>
          前回の記事で紹介した特報映像の機種名について、続報がありました。
          業界専門誌『遊技日本』（1961年創刊、yugi-nippon.com）が2026年12月11日、山口県公安委員会ほかの型式試験（検定）通過公示を根拠に、「L魔王学院の不適合者ST」（スパイキー）の検定通過を報じています。
        </p>
        <p>
          これは、前回の特報映像を見たXユーザーの一人が「魔王学院の不適合者のスマスロ化では」と予想していた機種名と一致します。
          この記事では、公式に近い情報源（業界専門誌の検定通過報道）で確認できることと、SNS上の反応・単独媒体の情報を分けて整理します。
        </p>

        <h2>検定通過で確認できること</h2>
        <p>
          『遊技日本』編集部の記事によると、確認された内容は次のとおりです。
        </p>
        <ul>
          <li>山口県公安委員会ほかの検定通過情報が公示されたこと</li>
          <li>検定通過した型式が「L魔王学院の不適合者ST」（スパイキー）であること</li>
          <li>同時に「L勇気爆発バーンブレイバーンG」（ビスティ）も検定通過したこと</li>
        </ul>
        <TweetEmbed
          tweetUrl="https://x.com/yuginippon/status/2131195530089041965"
          authorName="パチンコ業界誌「遊技日本」"
        />
        <p className="section-note">
          検定通過は、都道府県公安委員会が型式を審査・通過させる手続きで、実際にホールへの導入が決まったこととは別のものです。
          導入時期やスペックの公式発表ではない点にご注意ください。
        </p>

        <h2>「BITES」特報との関係は、スパイキー公式が明言していません</h2>
        <p>
          前回の記事で紹介したとおり、11月27日の特報映像には「BITES」「2年の時を越え 正統進化」「ついに魔王降臨」という文字が登場し、Xでは「東京喰種の続編」のほか「魔王学院の不適合者のスマスロ化では」という予想も出ていました。
          今回検定通過した機種名はその予想と一致していますが、スパイキー公式は、12月11日時点で特報映像と今回の検定通過の機種を結びつける発表をしていません。
          当サイトでは、両者を同一の機種と断定はせず、「11月の予想と一致する機種名が検定通過した」という事実として扱います。
        </p>

        <h2>SNSでは「東京喰種の上位版」との声、筐体画像も反響</h2>
        <p>
          パチンコ店の店長アカウントが投稿した、検定通過情報を受けての筐体画像の投稿は、12月12日時点で約103万回表示・3,900件以上のいいねと大きな反響を呼んでいます。
          投稿では「グールの上位版　3月市場沸くと思う」とコメントされています。
        </p>
        <TweetEmbed
          tweetUrl="https://x.com/quatrotym/status/2131304721168355510"
          authorName="2代目A店長 クァトロブーム金沢店"
        />
        <p className="section-note">
          「東京喰種の上位版」「グールの上位版」というのは、投稿者個人の予想・感想です。同じスパイキーが東京喰種シリーズを手がけていることから出ている声であり、両機種の仕様が実際に関連しているかは公式に確認できていません。
          当サイトのL東京喰種の機種ページは
          <Link href="/machines/tokyo-ghoul"> こちら</Link>
          にまとめています。
        </p>

        <h2>導入時期・スペックは単独媒体の情報にとどまります</h2>
        <p>
          パチスロ情報サイト「ぱちんこキュレーション」は、導入日を「2027年3月1日予定」、出玉率を設定1の97.7％〜設定6の113.1％、CZ確率を1/261〜1/190、AT確率を1/399〜1/300と紹介しています。
        </p>
        <TweetEmbed
          tweetUrl="https://x.com/p_curation/status/2130947498013536594"
          authorName="ぱちんこキュレーション"
        />
        <p className="section-note">
          これらの数値・導入時期は、現時点で「ぱちんこキュレーション」単独の掲載であり、当サイトでは他媒体での裏取りができていません。
          メーカー公式の発表ではないため、参考情報として受け止めてください。今後、複数媒体で数値が一致した時点で、改めて整理します。
        </p>

        <h2>まだ発表されていないこと</h2>
        <p>12月12日時点で、当サイトが確認できていない情報は次のとおりです。</p>
        <ul>
          <li>スパイキー公式による、機種名・導入日の正式発表</li>
          <li>「BITES」特報映像と今回の検定通過機種が同一かどうかの公式な言及</li>
          <li>天井・朝一のリセット恩恵・設定変更時の挙動</li>
        </ul>
        <p>
          正式発表や解析情報が出そろい次第、続報としてお伝えします。
        </p>

        <div className="article-link-box">
          <p>
            <strong>続報：</strong>
            <Link href="/articles/maou-gakuin-pv-raise-sns-topic">
              「L魔王学院の不適合者」PV第1弾公開｜新システム『RAISE』搭載、2027年3月登場
            </Link>
          </p>
          <p>
            2026年12月18日、スパイキーがプロモーションムービー第1弾を公開し、新システム「RAISE」の搭載と2027年3月の導入予定が判明しました。
          </p>
        </div>

        <WanchankunComment>
          <span className="wanchankun-comment-para">
            11月に話題になってた「魔王降臨」の正体、もしかしたらこれだったのかもしれないワン🐶 まだ公式の発表じゃないから、スパイキーさんからの続報を楽しみに待とうね。
          </span>
          <span className="wanchankun-comment-para">
            みんなは「東京喰種の上位版」って聞いて、どんな台を想像する？ 気になる予想があったらぜひ教えてほしい！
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
          <li><Link href="/articles/spiky-bites-teaser-sns-topic">前回の記事：スパイキーが新機種の特報映像を公開</Link></li>
          <li><Link href="/machines/tokyo-ghoul">L東京喰種の機種ページ</Link></li>
          <li><Link href="/articles/tokyo-ghoul-2nd-anniversary-panel-sns-topic">L東京喰種「2nd ANNIVERSARY MODEL」発表の記事</Link></li>
        </ul>

        <h2>参考情報</h2>
        <p className="section-note">
          本記事は、以下の報道・Xポストを参考に作成しました。埋め込みポストの内容は各投稿者・アカウント自身の発言であり、本記事の見解ではありません。
        </p>
        <ul>
          <li>
            <a href="https://yugi-nippon.com/pachinko-new-machine/post-82699/" target="_blank" rel="noopener noreferrer nofollow">
              『遊技日本』：L魔王学院の不適合者ST、L勇気爆発バーンブレイバーンG が検定通過
            </a>
          </li>
          <li>
            <a href="https://x.com/yuginippon/status/2131195530089041965" target="_blank" rel="noopener noreferrer nofollow">
              パチンコ業界誌「遊技日本」（Xの投稿）
            </a>
          </li>
          <li>
            <a href="https://x.com/quatrotym/status/2131304721168355510" target="_blank" rel="noopener noreferrer nofollow">
              2代目A店長 クァトロブーム金沢店（Xの投稿）
            </a>
          </li>
          <li>
            <a href="https://x.com/p_curation/status/2130947498013536594" target="_blank" rel="noopener noreferrer nofollow">
              ぱちんこキュレーション（Xの投稿）
            </a>
          </li>
        </ul>

        <ShareButtons url={url} title={title} />
        <LineCta />
      </div>
    </article>
  );
}
