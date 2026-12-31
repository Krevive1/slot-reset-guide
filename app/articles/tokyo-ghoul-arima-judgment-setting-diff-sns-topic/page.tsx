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

const title = "スマスロ東京喰種｜有馬貴将ジャッジメントの突破率・成功期待度に設定差";
const description =
  "スマスロ東京喰種の上位CZ『有馬貴将ジャッジメント』は、最終ゲームの成立役別突破率と成功期待度（設定1で61.2%、設定6で71.9%）に設定差があります。ちょんぼりすた・なな徹・一撃の3媒体で数値が一致しており、現時点で確認できていることを整理しました。";
const url = `${SITE_URL}/articles/tokyo-ghoul-arima-judgment-setting-diff-sns-topic`;
const heroImage = "/images/articles/tokyo-ghoul-arima-judgment-setting-diff-sns-topic.webp";
const publishedAt = "2026-12-20";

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

export default function TokyoGhoulArimaJudgmentSettingDiffSnsTopicPage() {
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
          { name: title, href: "/articles/tokyo-ghoul-arima-judgment-setting-diff-sns-topic" },
        ]}
      />

      <div className="article">
        <h1 className="page-title">{title}</h1>
        <p className="updated-at">公開日：{publishedAt}</p>

        <div className="thumbnail">
          <Image unoptimized
            src={heroImage}
            alt="スマスロ東京喰種の有馬貴将ジャッジメント設定差データ公開のイメージ"
            fill
            sizes="(max-width: 720px) 100vw, 720px"
            style={{ objectFit: "cover" }}
          />
        </div>

        <p>
          パチスロ解析サイト「ちょんぼりすた」が2026年12月20日、スマスロ東京喰種の機種ページを更新し、上位CZ「有馬貴将ジャッジメント」の成功期待度に設定差があるという解析データを公開しました。公開を伝える投稿はX（旧Twitter）で1,000件を超えるいいねを集めています。
        </p>
        <p>
          <strong>その後、なな徹（2026年12月21日更新）・一撃（2026年12月24日更新）も同じ数値を掲載</strong>しており、現時点で3媒体の数値が一致しています。本記事では、公開されている数値と、まだ分かっていないことを分けて整理します。
        </p>

        <div className="article-link-box">
          <p><strong>この記事の要点</strong></p>
          <ul>
            <li>ちょんぼりすたが、有馬貴将ジャッジメントの成功期待度・突破率に設定差があるという解析データを公開（単独媒体）</li>
            <li>設定差が出るのは、最終ゲームで「その他」の小役が成立したときの突破率のみとされる</li>
            <li>1〜4ゲーム目の突破率や、リプレイ・斜めベル・レア役成立時の突破率は全設定共通とされる</li>
          </ul>
        </div>

        <h2>有馬貴将ジャッジメントとは</h2>
        <p>
          有馬貴将ジャッジメントは、スマスロ東京喰種のAT終了後やエンディング到達時に突入する上位CZです。
          <Link href="/machines/tokyo-ghoul">機種ページ</Link>
          にまとめている確定情報では、成功するとCCGの死神（裏ATのチャンス）へ進み、失敗した場合はAT引き戻し抽選が行われない代わりに天国移行濃厚となり、100G+αでのCZ当選が濃厚になるとされています。
        </p>

        <h2>今回公開された解析データ</h2>
        <p>
          ちょんぼりすたが公開したのは、有馬貴将ジャッジメントの「最終ゲーム」でリプレイ・斜めベル・レア役以外（「その他」）の小役が成立した際の突破率と、トータルの成功期待度です。設定が上がるほど、これらの数値が高くなるとされています。
        </p>
        <TweetEmbed
          tweetUrl="https://x.com/chonbo7771/status/2134461816835276848"
          authorName="ちょんぼ@ちょんぼりすた管理人"
        />
        <p className="section-note">
          投稿によると、1〜4ゲーム目の突破率は、リプレイ・斜めベル成立時が25.0%、レア役成立時が100%で、いずれも全設定共通とされています。設定差が出るのは、最終ゲームで「その他」の小役が成立したときの突破率のみで、これに応じてトータルの成功期待度も変わるという整理です。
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
                  ちょんぼりすたが2026年12月20日に公開した、有馬貴将ジャッジメントの成功期待度・最終ゲーム「その他」成立時の突破率の設定差について、なな徹（12月21日更新）・一撃（12月24日更新）も同じ数値を掲載していること（3媒体一致）
                </td>
              </tr>
              <tr>
                <td>まだ確認できていないこと</td>
                <td>
                  メーカー公式による裏付け／実戦サンプルでの再現性
                </td>
              </tr>
            </tbody>
          </table>
        </div>

        <h2>立ち回りに使うときの注意点</h2>
        <p>
          この情報は、有馬貴将ジャッジメントの最終ゲームで「その他」の小役が成立した1回の結果だけで設定を判別できるというものではありません。解析サイト側も、サンプルを重ねた上での参考材料の一つという位置づけで紹介しています。当サイトの
          <Link href="/machines/tokyo-ghoul">機種ページ</Link>
          にも、3媒体一致の情報として判別方法の一つに追記しています。メーカー公式の裏付けや実戦サンプルでの再現性が確認でき次第、本記事と機種ページを更新します。
        </p>

        <WanchankunComment>
          <span className="wanchankun-comment-para">
            有馬貴将ジャッジメントの成功期待度に設定差があるなんて、新しい判別材料が増えて嬉しいワン！ちょんぼりすたさんに続いて、なな徹さん・一撃さんでも同じ数字が出ているから、解析としての確度は高めだよ。
          </span>
          <span className="wanchankun-comment-para">
            みんなは有馬貴将ジャッジメント、成功した？失敗した？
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
            東京喰種の朝一・リセット恩恵・やめどきは、
            <Link href="/machines/tokyo-ghoul">L東京喰種（スマスロ東京グール）の機種ページ</Link>
            で詳しく解説しています。
          </p>
          <ul>
            <li><Link href="/articles/tokyo-ghoul-arima-judgment-reigu-research">『有馬ジャッジメント失敗後は約2000G冷遇』説を調査｜実戦報告に傾向はある？</Link></li>
            <li><Link href="/beginner">朝一リセットとは？初心者向け解説</Link></li>
            <li><Link href="/guides/yougo-shu">天井・CZ・有利区間とは？パチスロ用語集</Link></li>
          </ul>
        </div>

        <h2>参考情報</h2>
        <p className="section-note">
          本記事は、以下のXポスト・解析サイトを参考に作成しました。数値はちょんぼりすた・なな徹・一撃の3媒体で一致している解析情報であり、メーカー公式の発表ではありません。
        </p>
        <ul>
          <li>
            <a
              href="https://x.com/chonbo7771/status/2134461816835276848"
              target="_blank"
              rel="noopener noreferrer nofollow"
            >
              ちょんぼ＠ちょんぼりすた管理人（有馬貴将ジャッジメントの成功期待度に設定差ありの投稿）
            </a>
          </li>
          <li>
            <a
              href="https://chonborista.com/slot/spiky/226073/"
              target="_blank"
              rel="noopener noreferrer nofollow"
            >
              ちょんぼりすた：L東京喰種 スロット解析（有馬貴将ジャッジメントの成功期待度）
            </a>
          </li>
          <li>
            <a
              href="https://nana-press.com/kaiseki/machine/889/27266/"
              target="_blank"
              rel="noopener noreferrer nofollow"
            >
              なな徹：有馬貴将ジャッジメントの成功抽選・失敗後の挙動（2026年12月21日更新）
            </a>
          </li>
          <li>
            <a
              href="https://1geki.jp/slot/l_tokyoghoul/91/"
              target="_blank"
              rel="noopener noreferrer nofollow"
            >
              一撃：有馬貴将ジャッジメント（上位チャレンジ）の抽選と恩恵（2026年12月24日更新）
            </a>
          </li>
        </ul>

        <ShareButtons url={url} title={title} />
        <LineCta />
      </div>
    </article>
  );
}
