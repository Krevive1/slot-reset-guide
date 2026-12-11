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

const slug = "sao2-death-gun-week-sns-topic";
const title =
  "スマスロSAO2『デス・ガン撃破WEEK』開催中｜大都技研公式が毎日「撃破法則」を公開";
const description =
  "大都技研の公式X（@DAITOGIKEN_JP・@Daito_SABO）が、2026年12月7日〜14日の期間限定で「デス・ガン撃破WEEK」を開催。スマスロ『ソードアート・オンラインⅡ』の撃破数と、AT中の出現パターンを毎日1つずつ公開しています。公式発表の内容を中立に整理しました。";
const url = `${SITE_URL}/articles/${slug}`;
const heroImage = `/images/articles/${slug}.webp`;
const publishedAt = "2026-12-09";
const updatedAt = "2026-12-11";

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

export default function Sao2DeathGunWeekSnsTopicPage() {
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
        <p className="updated-at">
          公開日：{publishedAt}（更新日：{updatedAt}）
        </p>

        <div className="thumbnail">
          <Image
            unoptimized
            src={heroImage}
            alt="スマスロSAO2のデス・ガン撃破WEEK開催を知らせるワンチャンくんのイメージ"
            fill
            sizes="(max-width: 720px) 100vw, 720px"
            style={{ objectFit: "cover" }}
          />
        </div>

        <p>
          大都技研の公式X「株式会社大都技研」（@DAITOGIKEN_JP）と「サボ」（@Daito_SABO）が、
          2026年12月7日から14日までの期間限定で「デス・ガン撃破WEEK」という企画を開催しています。
          対象はスマスロ「ソードアート・オンラインⅡ」（SAO2）で、期間中にユーザーが撃破した「デス・ガン」の数を毎日発表するとともに、
          AT中の出現パターンに関する法則を1つずつ公開するという内容です。本記事では、公式発表の内容を確認できる範囲で中立に整理します。
        </p>
        <p className="section-note">
          本記事は、大都技研の公式アカウントの投稿をもとに作成しています。法則として紹介されている内容は公式の発表ですが、
          「次回SC濃厚」等はあくまで出現パターンの紹介であり、SC（スペシャルチャンス）当選そのものを保証するものではない旨が、公式投稿にも明記されています。
        </p>

        <h2>「デス・ガン撃破WEEK」とは</h2>
        <p>
          大都技研公式によると、12月14日は原作アニメで主人公キリトとヒロイン・シノンが敵「デス・ガン」に勝利した記念日にあたるとのことです。
          これを記念し、12月7日から14日までの期間中、SAO2でユーザーが撃破したデス・ガンの数を毎日発表するとしています。
          撃破回数は大都技研側のデータでカウントしていると公式投稿に明記されています。
        </p>
        <TweetEmbed
          tweetUrl="https://x.com/DAITOGIKEN_JP/status/2129848389764546871"
          authorName="株式会社大都技研"
        />
        <p className="section-note">
          この告知投稿は、本稿執筆時点で20万回以上表示されています。期間や撃破数の集計方法は、公式投稿の記載をそのまま紹介しています。
        </p>

        <h2>毎日公開されている「撃破法則」</h2>
        <p>
          告知と合わせて、公式アカウント「サボ」が、AT中にデス・ガンを撃破しやすくなる出現パターンを日替わりで紹介しています。
          本稿執筆時点で確認できている内容は次のとおりです。
        </p>
        <ul>
          <li>
            12月7日分：AT中に「無演出＋バレット役BorE」が発生すると、次回SCがデス・ガン濃厚（公式投稿に「SC権利が確定しているわけではありません」との注記あり）
          </li>
          <li>
            12月8日分：サテライト・スキャン演出にSterben（ステルベン）が出現すると、次回SCがデス・ガン濃厚（同様に権利確定を意味しない旨の注記あり）
          </li>
        </ul>
        <TweetEmbed
          tweetUrl="https://x.com/Daito_SABO/status/2130109547113279513"
          authorName="サボ（大都技研公式）"
        />
        <p className="section-note">
          公式投稿はいずれも「次回SCの出現傾向」を紹介するものであり、「権利（SC当選）そのものを確定させる演出」とは説明されていません。
          この点を混同しないよう注意してください。企画は12月14日まで続く予定で、今後も法則が追加される可能性があります。
        </p>

        <h2>【12月11日追記】上位AT突入時の設定差情報</h2>
        <p>
          「デス・ガン撃破WEEK」企画とは別に、解析サイト「ちょんぼりすた」が2026年12月11日更新分で、
          上位CZ「デス・ガンバトル」に成功した後の上位AT開始時、「ウルティマナイトバトル」と「絶剣」のどちらに突入するかの振り分けに設定差があるという解析情報を公開しました。
          設定1で約5.0%、設定6で約12.5%と、高設定ほど「絶剣」が選ばれやすいとされています。
          この情報は「デス・ガン撃破WEEK」の日替わり法則とは別の、設定判別に関する解析情報で、
          <Link href="/machines/sword-art-online-2">SAO2の機種ページ</Link>
          にも反映しています。振り分け結果だけを理由に設定変更を断定しないようご注意ください。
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
                  大都技研公式が「デス・ガン撃破WEEK」（2026年12月7日〜14日）を告知していること／期間中、撃破数と出現パターンの法則を毎日発表するとしていること／12月7日分・8日分の法則が公式投稿で公開されていること
                </td>
              </tr>
              <tr>
                <td>まだ確認できていないこと</td>
                <td>
                  12月9日以降に追加で公開される法則の内容／企画終了後に確定した情報として機種ページへ反映すべき内容があるかどうか（上位AT突入時の振り分けの設定差は12月11日追記分で別途反映済み）
                </td>
              </tr>
            </tbody>
          </table>
        </div>

        <div className="article-link-box">
          <p>
            SAO2の朝イチ・リセット恩恵の基本情報は、
            <Link href="/machines/sword-art-online-2">スロット ソードアート・オンラインⅡの機種ページ</Link>
            で整理しています。
          </p>
        </div>

        <WanchankunComment>
          <span className="wanchankun-comment-para">
            メーカー公式が期間限定で毎日ヒントを出してくれるのは珍しいワン🐶
            ただ「次回SC濃厚」はSC出現の傾向の話で、権利そのものが確定するわけじゃないから、そこは期待しすぎないようにね。
          </span>
          <span className="wanchankun-comment-para">
            企画は12/14まで続くみたいだから、みんなも法則を見つけたら教えてほしいワン。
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
          本記事は、以下の大都技研公式Xの投稿を参考に作成しました。埋め込みポストの内容は投稿者自身の発言であり、本記事の見解ではありません。
        </p>
        <ul>
          <li>
            <a
              href="https://x.com/DAITOGIKEN_JP/status/2129848389764546871"
              target="_blank"
              rel="noopener noreferrer nofollow"
            >
              株式会社大都技研（公式）：「デス・ガン撃破WEEK」開催告知（Xの投稿）
            </a>
          </li>
          <li>
            <a
              href="https://x.com/Daito_SABO/status/2130109547113279513"
              target="_blank"
              rel="noopener noreferrer nofollow"
            >
              サボ（大都技研公式）：12月7日分の撃破法則（Xの投稿）
            </a>
          </li>
          <li>
            <a
              href="https://x.com/Daito_SABO/status/2130468272185528558"
              target="_blank"
              rel="noopener noreferrer nofollow"
            >
              サボ（大都技研公式）：12月8日分の撃破法則（Xの投稿）
            </a>
          </li>
          <li>
            <a
              href="https://chonborista.com/slot/daito-slot/256112/"
              target="_blank"
              rel="noopener noreferrer nofollow"
            >
              ちょんぼりすた：スマスロ ソードアート・オンライン2（SAO2）天井・設定判別（上位AT突入時の設定差情報、2026年12月11日更新分）
            </a>
          </li>
        </ul>

        <ShareButtons url={url} title={title} />
        <LineCta />
      </div>
    </article>
  );
}
