import Link from "next/link";
import Image from "next/image";
import type { Metadata } from "next";
import JsonLd from "@/components/seo/JsonLd";
import Breadcrumbs from "@/components/site/Breadcrumbs";
import LineCta from "@/components/site/LineCta";
import ShareButtons from "@/components/site/ShareButtons";
import AffiliateProductBox from "@/components/site/AffiliateProductBox";
import StickyBottomBanner from "@/components/site/StickyBottomBanner";
import { buildBreadcrumbJsonLd, buildGenericArticleJsonLd } from "@/lib/seo/jsonld";
import { getActiveAffiliateOffer } from "@/lib/affiliate/offers";
import { SITE_URL } from "@/lib/site";
import WanchankunComment from "@/components/machine/WanchankunComment";

const slug = "pachinko-data-koukai-kisei-news";
const title =
  "パチンコ・パチスロの出玉データ公開に新ルール｜広告宣伝ガイドライン第4版で何が変わる？";
const description =
  "ホール関係4団体が2026年12月11日に発出した「広告宣伝ガイドライン第4版」で、差枚数・スランプグラフなどの出玉データを店舗の建物外で公開することが禁止されました。法律改正ではなく業界団体の自主規制です。何が・いつから変わるのかを、初心者向けに中立に整理します。";
const url = `${SITE_URL}/articles/${slug}`;
const heroImage = `/images/articles/${slug}.webp`;
const publishedAt = "2026-12-14";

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

export default function PachinkoDataKoukaiKiseiNewsPage() {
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
            alt="出玉データ公開の新ルールを真面目な顔で伝えるワンチャンくんのイメージ"
            fill
            sizes="(max-width: 720px) 100vw, 720px"
            style={{ objectFit: "cover" }}
          />
        </div>

        <p>
          ホール関係4団体（全日遊連・日遊協・MIRAI・余暇進）は2026年12月11日、業界の自主ルールである「広告宣伝ガイドライン（第4版）」と、その補足資料「Q&amp;A（第3版）」を発出しました。
          差枚数やスランプグラフなど、いわゆる「出玉データ」を店舗の建物の外で公開することを禁止する内容が中心で、X（旧Twitter）やホールの公式サイト、解析サイトなどで出玉データを見る機会が今後減っていく可能性があります。
          法律が変わったわけではなく業界団体による自主規制ですが、本サイトが紹介している朝一・リセット情報の調べ方にも関わる話のため、現時点で確認できている内容を中立に整理します。
        </p>
        <p className="section-note">
          本記事は、業界専門メディア「PiDEA」（2026年12月11日付）と「パチンコビレッジ」（同日付）の記事をもとに、確認できた範囲の内容をまとめています。詳細な運用は今後の各団体・各社の対応によって変わる可能性があります。
        </p>

        <h2>何が決まったのか（ポイント3つ）</h2>
        <h3>① 差枚数・スランプグラフなどの「出玉データ」は店の外に出せない</h3>
        <p>
          差玉数・差枚数、スランプグラフ、出玉ランキング、最大差枚（MY）、出玉率、勝率、コンプリート発動などの情報を、営業所の建物の外で表示することが禁止されました。
          X・LINE・ホームページ・アプリはもちろん、持ち帰れる店内配布の印刷物も「店外」として扱われ、数字を書かずグラフの写真だけを載せる場合も対象になります。
          データ公開サイト（第三者のデータ公開事業者）についても、2027年2月1日から同じ扱いになるとされています。
          例外は、来店した演者本人が自分の遊技結果だけをSNSに載せる場合で、店舗や媒体側がそれを転載することは認められていません。
        </p>
        <h3>② 第三者取材（機種取材）の判定が「実態」基準に</h3>
        <p>
          告知に機種名が書かれていなくても、取材名やポスターの絵柄、演者の過去の実戦・発信の傾向から対象機種が分かる場合は「機種取材」とみなされる、という基準が明確になりました。
          機種取材に当たる場合、同じ週（月〜日）の中で表示を変更・追加することや、「毎週木曜」のように規則的に繰り返すことも禁止です。店舗のSNSやオープンチャットで、第三者の設定示唆を引用・リポストする行為も明文化して禁止されています。
        </p>
        <h3>③ 賞品・おすすめ表示の「抜け道」封鎖</h3>
        <p>
          賞品の入荷告知は同じ週に1日だけに限定され、「〇月〇日〜〇日入荷」のような複数日表示はできません。
          「おすすめ」機種は表示開始から7日間、対象の変更・追加ができず、「推し」「注目」といった言い換えや、キャラ・色柄による示唆も、実質がおすすめなら同じ扱いになります。
        </p>

        <h2>いつから対象になるのか</h2>
        <p>
          今回の第4版は、発出日からすぐに是正勧告の対象になるわけではなく、段階的に運用されます。確認できている範囲は次のとおりです。
        </p>
        <div className="article-table-wrap">
          <table>
            <thead>
              <tr>
                <th>時期</th>
                <th>内容</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td>2026年12月26日〜</td>
                <td>新基準の対象になるが、当面は原則として注意喚起にとどまる</td>
              </tr>
              <tr>
                <td>2027年1月11日〜</td>
                <td>機種取材の判定、ホール・取材媒体による遊技結果の表示が是正勧告の対象に</td>
              </tr>
              <tr>
                <td>2027年2月1日〜</td>
                <td>データ公開事業者などを通じた結果表示、その他の新基準が是正勧告の対象に</td>
              </tr>
            </tbody>
          </table>
        </div>
        <p className="section-note">
          ただし、従来の第3.1版から変わっていない基準への違反や、注意を受けた後に同じ違反を繰り返した場合は、この周知期間中でも是正勧告の対象になるとされています。
        </p>

        <h2>法律ではなく業界の自主規制です</h2>
        <p>
          今回のガイドラインは、国の法律が改正されたものではなく、ホール関係4団体による業界の自主規制です。「個人が差枚を投稿すると罰せられる」といった趣旨の規制ではなく、来店した演者本人が自分の遊技結果をSNSに載せること自体は、今回も例外として認められています。
          規制の中心は、ホール側・取材媒体側・データ公開事業者側が、営業所の外で出玉データを示したり、第三者の情報を広告として扱ったりする行為です。
        </p>

        <h2>当サイトの情報発信への影響について</h2>
        <p>
          当サイトの
          <Link href="/guides/how-to-check-hall-reset-pattern">全リセ店の調べ方ガイド</Link>
          や各機種ページでは、解析サイトやSNSで公開されている出玉傾向の情報を参考に紹介しています。
          今回の規制は主にホール公式の発信やデータ公開事業者を対象にしたものですが、今後、情報源となっているサイトやSNS投稿の内容・頻度が変化する可能性はあります。
          当サイトとしては、公開されている情報の範囲で、出典と確認日を明記しながら引き続き紹介していく方針です。運用状況に大きな変化があれば、改めてお伝えします。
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
                  ホール関係4団体が2026年12月11日に「広告宣伝ガイドライン第4版」とQ&amp;A第3版を発出したこと／差枚数・スランプグラフ等の店外公開禁止、第三者取材の実態判定、賞品・おすすめ表示の見直しが含まれること／段階的な運用時期（12月26日・2027年1月11日・2027年2月1日）が示されていること
                </td>
              </tr>
              <tr>
                <td>まだ確認できていないこと</td>
                <td>
                  各ホール・各データ公開サイト・各解析サイトが、実際にどのタイミングでどこまで対応するか／本ガイドラインが当サイトで参考にしている情報源に具体的にどう影響するか
                </td>
              </tr>
            </tbody>
          </table>
        </div>

        <WanchankunComment>
          <span className="wanchankun-comment-para">
            法律が変わったわけじゃなくて、業界団体が自分たちのルールを厳しくしたって話だワン。いきなり全部禁止ってわけでもなくて、段階を踏んで厳しくなっていくみたい。
          </span>
          <span className="wanchankun-comment-para">
            みんなが参考にしてる情報源にも関わる話だから、ワンチャンくんも今後の動きはちゃんと見ておくワン。何か変わったらまたお知らせするね。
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
            で整理しています。ホールの据え置き・リセット傾向の調べ方は
            <Link href="/guides/how-to-check-hall-reset-pattern">全リセ店の調べ方ガイド</Link>
            をご覧ください。
          </p>
        </div>

        <h2>参考情報</h2>
        <p className="section-note">
          本記事は、以下の業界専門メディアの記事をもとに作成しました。各記事は編集部の独自の見解をまとめたものである旨が明記されています。
        </p>
        <ul>
          <li>
            <a
              href="https://www.pidea.jp/articles/1796955560"
              target="_blank"
              rel="noopener noreferrer nofollow"
            >
              PiDEA：「【速報】広告宣伝ガイドライン『第4版』発出！ 建物外での出玉データ公開を禁止、第三者取材の要件も大幅厳格化」（2026年12月11日付）
            </a>
          </li>
          <li>
            <a
              href="https://www.pachinkovillage.com/news/?id=218836"
              target="_blank"
              rel="noopener noreferrer nofollow"
            >
              パチンコビレッジ：「速報!! 広告宣伝ガイドライン第4版が…!?」（2026年12月11日付）
            </a>
          </li>
        </ul>

        <ShareButtons url={url} title={title} />
        <LineCta />
      </div>
    </article>
  );
}
