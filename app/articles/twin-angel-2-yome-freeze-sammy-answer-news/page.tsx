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

const title = "ツインエンジェル2の嫁フリーズ、発生契機をサミー公式が回答｜MB中の白7揃いも抽選";
const description =
  "サミー公式の「開発ボイス」が2026年12月16日、スマスロ「快盗天使ツインエンジェル2」の嫁フリーズに関する質問への回答を公開しました。フリーズの発生契機は4つで、5号機と違い今作はMB中も白7揃いを抽選していると説明されています。公式ページの回答で確認できることを整理しました。";
const url = `${SITE_URL}/articles/twin-angel-2-yome-freeze-sammy-answer-news`;
const heroImage = "/images/articles/twin-angel-2-yome-freeze-sammy-answer-news.webp";
const publishedAt = "2026-12-16";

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

export default function TwinAngel2YomeFreezeSammyAnswerNewsPage() {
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
      <Breadcrumbs items={[{ name: "トップ", href: "/" }, { name: title, href: "/articles/twin-angel-2-yome-freeze-sammy-answer-news" }]} />

      <div className="article">
        <h1 className="page-title">{title}</h1>
        <p className="updated-at">公開日：{publishedAt}</p>

        <div className="thumbnail">
          <Image unoptimized
            src={heroImage}
            alt="ツインエンジェル2の嫁フリーズについてサミー公式が回答した話題のイメージ"
            fill
            sizes="(max-width: 720px) 100vw, 720px"
            style={{ objectFit: "cover" }}
          />
        </div>

        <p>
          サミーの公式Xアカウント「サミー開発ボイス」は2026年12月16日、スマスロ「快盗天使ツインエンジェル2」に関する新着情報として、「嫁フリーズについての2つのご質問」への回答を公開しました。
        </p>
        <p>
          <strong>
            回答によると、今作のフリーズの発生契機は4つあり、5号機のツインエンジェル2とは違って、ボーナス（MB）中も白7揃いの抽選が行われているとのことです。
          </strong>
          メーカー公式の回答で確認できる内容を整理します。
        </p>

        <h2>サミー開発ボイスの告知</h2>
        <TweetEmbed
          tweetUrl="https://x.com/DevelopVoice/status/2132962704684208525"
          authorName="サミー開発ボイス【公式】"
        />
        <p className="section-note">
          上記はサミー開発ボイス公式Xの告知投稿です。質問と回答の全文は、投稿のリンク先にあるサミー開発ボイスの公式ページで公開されています。
        </p>

        <h2>公式の回答で確認できること</h2>
        <h3>フリーズの発生契機は4つ</h3>
        <div className="article-table-wrap">
          <table>
            <thead>
              <tr>
                <th>発生契機</th>
                <th>公式の回答</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td>①単独赤同色</td>
                <td>成立時の一部でフリーズ（レバーフリーズ）</td>
              </tr>
              <tr>
                <td>②単独青同色</td>
                <td>揃ったときの一部でフリーズ（ボーナスを揃えたとき）</td>
              </tr>
              <tr>
                <td>③SBB／BB中の白7揃い</td>
                <td>一部でフリーズ（レバーフリーズ）</td>
              </tr>
              <tr>
                <td>④MB中の白7揃い</td>
                <td>成立時にフリーズ</td>
              </tr>
            </tbody>
          </table>
        </div>
        <p className="section-note">
          ①〜③は「一部」と書かれており、すべての成立・白7揃いでフリーズが発生するわけではありません。確率など、発生割合の数値は回答に載っていません。
        </p>

        <h3>MB中も白7揃いを抽選している</h3>
        <p>
          質問者は、MB中に嫁フリーズが発生して白7が揃ったと報告し、「過去のシリーズでは通常時だったが、今作ではボーナス中になったのか」「MB中も白7揃いの抽選をしているのか」と尋ねています。
        </p>
        <p>
          これに対しサミーは、5号機のツインエンジェル2とは異なり、今作はMB中も白7揃いを抽選していると回答しています。このときフリーズに伴って揃うのは、「単独白7揃い」「角チェリー＋白7揃い」「中段チェリー＋白7揃い」のいずれかとされています。
        </p>

        <h3>フリーズの映像と恩恵</h3>
        <ul>
          <li>
            <strong>映像：</strong>
            マイスロで設定しているキャラクターと、発生契機によって変わると説明されています。
          </li>
          <li>
            <strong>ツインエンジェル2のキャラを設定している場合：</strong>
            選んでいるモードにかかわらずツインエンジェル2のフリーズ映像になり、単独赤・単独青は「遥葵フリーズ」（映像は別）、白7揃い契機は「クルミフリーズ」になるとのことです。
          </li>
          <li>
            <strong>ツインエンジェルBREAKのキャラを設定している場合：</strong>
            契機にかかわらず、設定したキャラの「俺の嫁フリーズ」が発生すると説明されています。
          </li>
          <li>
            <strong>恩恵：</strong>
            ストック13個以上とされており、揃いのラインによって最低個数は変わると回答されています。
          </li>
        </ul>

        <h3>マイスロのウエディングドレスの解放条件</h3>
        <p>
          もう1件の質問は、マイスロのカスタム「ウエディングドレス」の解放条件についてです。回答では、解放条件は嫁フリーズの発生とされ、同じキャラクターで2回目以降に嫁フリーズが発生したときは、別のキャラクターのウエディングドレスを選んで解放できるとのことです。1遊技で獲得できるウエディングドレスは1つまでと説明されています。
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
                  フリーズの発生契機が4つあること／MB中も白7揃いを抽選していること／フリーズ映像はマイスロの設定キャラと契機で変わること／恩恵はストック13個以上と回答されていること／ウエディングドレスの解放条件は嫁フリーズの発生であること
                </td>
              </tr>
              <tr>
                <td>まだ確認できていないこと</td>
                <td>
                  各契機でフリーズが発生する具体的な確率、ストックの個数の内訳、設定差の有無（公式の回答に記載なし）
                </td>
              </tr>
            </tbody>
          </table>
        </div>

        <WanchankunComment>
          <span className="wanchankun-comment-para">
            嫁フリーズの発生契機をメーカーが教えてくれたのはうれしいワン！MB中にも白7が揃う可能性があるのは、5号機のツイン2と違うポイントだね。ただ、どれも「一部」と書かれているから、フリーズの出現率までは分からないワン。
          </span>
          <span className="wanchankun-comment-para">
            みんなは、マイスロでどのキャラを設定して嫁フリーズを狙ってる？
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
            ツインエンジェル2の機種ページと関連記事はこちらです。
          </p>
          <ul>
            <li><Link href="/machines/twin-angel-2">スマスロ 快盗天使ツインエンジェル2の機種ページを見る</Link></li>
            <li><Link href="/articles/twin-angel-2-yuri-kukan-stock-sns-topic">ツインエンジェル2、有利区間切れでストック消滅？ 実戦報告が話題</Link></li>
          </ul>
        </div>

        <h2>参考情報</h2>
        <p className="section-note">
          本記事は、以下のXポストと公式ページを参考に作成しました。埋め込みポストの内容は投稿者自身の発言であり、本記事の見解ではありません。回答の内容は2026年12月16日時点のものです。
        </p>
        <ul>
          <li>
            <a
              href="https://x.com/DevelopVoice/status/2132962704684208525"
              target="_blank"
              rel="noopener noreferrer nofollow"
            >
              サミー開発ボイス公式X（嫁フリーズについての質問回答の告知）
            </a>
          </li>
          <li>
            <a
              href="https://www.develop-voice.sammy.co.jp/article/sp_twin2/589.html"
              target="_blank"
              rel="noopener noreferrer nofollow"
            >
              サミー開発ボイス：ツイン２・嫁フリーズについての2つのご質問
            </a>
          </li>
        </ul>

        <ShareButtons url={url} title={title} />
        <LineCta />
      </div>
    </article>
  );
}
