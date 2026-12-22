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

const slug = "basilisk-4-shonichi-data-sns-topic";
const title =
  "スマスロ バジリスク4、導入初日の大量データが話題｜ある店舗の推定設定6情報と94店の天井狙い目試算";
const description =
  "2026年12月21日に導入された「スマスロ バジリスク～甲賀忍法帖～Ⅳ」の初日データがXで話題です。ある店舗の全53台が「推定設定6」だったという情報と、94店舗・725台を調べた狙い目の試算を、それぞれ別の話として整理します。";
const url = `${SITE_URL}/articles/${slug}`;
const heroImage = `/images/articles/${slug}.webp`;
const publishedAt = "2026-12-22";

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

export default function Basilisk4ShonichiDataSnsTopicPage() {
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
            alt="バジリスク4の導入初日データが話題になっていることを紹介するワンチャンくんのイメージ"
            fill
            sizes="(max-width: 720px) 100vw, 720px"
            style={{ objectFit: "cover" }}
          />
        </div>

        <p>
          2026年12月21日に導入された「スマスロ バジリスク～甲賀忍法帖～Ⅳ」は、導入初日からホールの実戦データがXで次々と紹介されています。
          この記事では、<strong>①ある店舗の全台が「推定設定6」だったという情報</strong>と、<strong>②94店舗・725台を調べた天井狙いの試算</strong>という、
          出どころも性質も異なる2つの話題を、混同しないように分けて整理します。
        </p>

        <h2>①ある店舗の全53台が「推定設定6」だったという情報</h2>
        <p>
          解析サイト「ちょんぼりすた」の管理人が2026年12月22日、「某店でLバジリスク4が全6との情報」として、その店の全53台の結果を紹介しました。
        </p>
        <TweetEmbed
          tweetUrl="https://x.com/chonbo7771/status/2135163498850382002"
          authorName="ちょんぼ＠ちょんぼりすた管理人"
        />
        <ul>
          <li>53台中42台がプラス（勝率79.2%）</li>
          <li>平均差枚は約+5,000枚</li>
          <li>5,000枚オーバーが22台（41.5%）、万枚オーバーが9台（17.0%）</li>
          <li>最高は+19,056枚、最低は-4,764枚</li>
        </ul>
        <p>
          同じ数値は、業界メディア「パチンコ・パチスロ.com」の投稿でも紹介されています（総差枚+263,517枚、コンプリート2台＝+19,056枚／+18,278枚、とさらに詳しい数字つき）。
        </p>
        <TweetEmbed
          tweetUrl="https://x.com/pachicom777/status/2135181361346711959"
          authorName="パチンコ・パチスロ.com"
        />
        <p className="section-note">
          この情報について、確認できていないこと・注意してほしいことをまとめます。
        </p>
        <ul>
          <li>
            店舗名はどちらの投稿にも明記されておらず、当サイトでは特定できていません。「都内某店」として紹介されている情報です。
          </li>
          <li>
            「設定6」はメーカー・店舗が公表したものではなく、<strong>投稿者による推定</strong>です。全台が本当に設定6だったという確定情報ではありません。
          </li>
          <li>
            勝率・平均差枚・万枚台数は、<strong>その店舗・その1日だけのサンプル</strong>です。設定6の一般的な性能や、他の店舗での再現性を示すものではありません。
          </li>
        </ul>
        <p>
          なお、当サイトの機種ページでは、ちょんぼりすたの解析をもとに<Link href="/machines/basilisk-4">BT初当り確率は設定1 1/334.7〜設定6 1/251.7、機械割は設定1 97.8%〜設定6 114.2%</Link>と紹介しています。
          今回の1店舗のデータがこの数値どおりだったことを裏づけるものではなく、あくまで参考として並べています。
        </p>

        <h2>②94店舗・725台を調べた天井狙いの試算（なつめ｜スロパチ期待値ノート氏）</h2>
        <p>
          ①とは別に、期待値分析を発信している「なつめ｜スロパチ期待値ノート」氏が、設定に関係なく<strong>94店舗・725台</strong>の初日データをもとに、天井（BT間）狙いの目安を試算して紹介しています。
        </p>
        <TweetEmbed
          tweetUrl="https://x.com/tntmp2/status/2135141512971268207"
          authorName="なつめ｜スロパチ期待値ノート"
        />
        <p>
          投稿によると、前回のBTが「駆け抜け」（1セットで終了）だったかどうかで、天井狙いの目安が100Gほど変わるとのことです。
        </p>
        <ul>
          <li>前回のBTが駆け抜け後：約260Gから（機械割104%超えの目安）</li>
          <li>前回のBTが2セット以上：約360Gから</li>
          <li>設定変更後（天井800Gの日・その日1回目のBT）：約120Gから（ただし据え置きの台には注意、と投稿者は付け加えています）</li>
        </ul>
        <p className="section-note">
          これらの数値について、確認できていないこと・注意してほしいことをまとめます。
        </p>
        <ul>
          <li>
            台の設定は分からない状態での、<strong>ホールにある台の平均</strong>から試算された目安です。個々の台の設定を保証するものではありません。
          </li>
          <li>
            投稿者自身が「導入初日（1日分）だけのデータ」「店を入れ替えて数え直すと、狙い目は駆け抜け後で約220〜420G、2セット以上後で約320〜420Gのあいだで動いた」と明記しており、今後の更新で数値が変わる可能性があります。
          </li>
          <li>
            天井BT後（前回のBTが1200Gの天井だった台）や、有利区間切断後の台については、投稿者自身が「件数が少なく判断できません」としており、当サイトでもその目安を紹介するのは見送ります。
          </li>
        </ul>
        <p>
          ①の「ある店舗の推定設定6データ」と、②の「94店舗の狙い目試算」は、調査の元になった店舗もデータの性質も別物です。
          ②の数値が①の店舗のような高設定の実績を保証するものではない点に注意してください。
        </p>

        <h2>まだ分かっていないこと</h2>
        <ul>
          <li>①の店舗で、実際に設定6が投入されていたかどうかのメーカー・店舗による公式な発表</li>
          <li>①のデータが、他の店舗・他の日でも同じように再現されるかどうか</li>
          <li>②の狙い目の目安が、サンプルが増えたあとも大きく変わらないかどうか</li>
        </ul>
        <p>
          なつめ氏は「日を足して更新していきます」としており、当サイトも新しい情報が確認できたら続報でお伝えします。
        </p>

        <WanchankunComment>
          <span className="wanchankun-comment-para">
            導入初日からこれだけデータが集まるのは、やっぱり注目度の高さの表れだワン🐶
            ただ、「推定設定6」も「94店の試算」も、どちらも今日時点の1回分の情報。これからサンプルが増えて数字が変わることもあるから、気長に見ていくのがおすすめだワン。
          </span>
          <span className="wanchankun-comment-para">
            みんなはバジリスク4、もう打ちに行った？狙い目の感触はどうだったかな？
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
          <li><Link href="/machines/basilisk-4">スマスロ バジリスク～甲賀忍法帖～Ⅳの朝イチ・天井・やめどきまとめ</Link></li>
          <li><Link href="/articles/basilisk-4-news">バジリスク4の導入に関する記事</Link></li>
          <li><Link href="/articles/basilisk-4-ichimaiyaku-settei-sa-sns-topic">バジリスク4「1枚役に特大設定差」投稿を検証した記事</Link></li>
        </ul>

        <h2>参考情報</h2>
        <p className="section-note">
          本記事は、以下のXポストを参考に作成しました。埋め込みポストの内容は投稿者自身の発言であり、本記事の見解ではありません。
        </p>
        <ul>
          <li>
            <a href="https://x.com/chonbo7771/status/2135163498850382002" target="_blank" rel="noopener noreferrer nofollow">
              ちょんぼ＠ちょんぼりすた管理人（Xの投稿）
            </a>
          </li>
          <li>
            <a href="https://x.com/pachicom777/status/2135181361346711959" target="_blank" rel="noopener noreferrer nofollow">
              パチンコ・パチスロ.com（Xの投稿）
            </a>
          </li>
          <li>
            <a href="https://x.com/tntmp2/status/2135141512971268207" target="_blank" rel="noopener noreferrer nofollow">
              なつめ｜スロパチ期待値ノート（Xの投稿）
            </a>
          </li>
        </ul>

        <ShareButtons url={url} title={title} />
        <LineCta />
      </div>
    </article>
  );
}
