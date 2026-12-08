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

const slug = "bancho-banzuke-first-day-freeze-sns-topic";
const title =
  "押忍！番長番付、導入初日からフリーズ報告が続々｜「日本最短ゲーム数」動画が63万表示";
const description =
  "2026年12月7日に導入された「押忍！番長番付」で、導入初日からフリーズの動画や報告がXに相次いで投稿されています。「日本最短ゲーム数」とうたう動画は約63万回表示。5,000ゲーム打った感想の投稿もあわせて、投稿で語られていることを整理します。";
const url = `${SITE_URL}/articles/${slug}`;
const heroImage = `/images/articles/${slug}.webp`;
const publishedAt = "2026-12-08";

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

export default function BanchoBanzukeFirstDayFreezeSnsTopicPage() {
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
            alt="押忍！番長番付の導入初日にフリーズ報告が相次いだことを知らせるワンチャンくんのイメージ"
            fill
            sizes="(max-width: 720px) 100vw, 720px"
            style={{ objectFit: "cover" }}
          />
        </div>

        <div className="article-link-box">
          <p>
            <strong>前回の記事：</strong>
            <Link href="/articles/bancho-banzuke-cho-bancho-bonus-sns-topic">
              押忍！番長番付『超番長ボーナス』が話題｜期待枚数約3500枚、スロー逆回転フリーズも
            </Link>
          </p>
          <p>
            導入前の11月末、フリーズから始まる「超番長ボーナス」の動画が約65万回表示され話題になりました。試打記事で紹介された期待枚数や、公式には未発表の点を整理した記事です。
          </p>
        </div>

        <p>
          2026年12月7日（日）、「押忍！番長番付」が全国のホールで導入されました。
          導入初日から、Xにはフリーズの動画や報告が相次いで投稿されています。
          この記事では、表示回数の多かった投稿を中心に、投稿で語られていることを整理します。
        </p>
        <p className="section-note">
          本記事は、SNSで話題になっている投稿を紹介するものです。フリーズの確率や、どの契機からフリーズしやすいかは、12月8日時点でメーカーから公式に発表されていません。
          投稿が多いことは、フリーズが起きやすいことを意味するものではありません。
        </p>

        <h2>「日本最短ゲーム数でポチッとな！」の動画が約63万回表示</h2>
        <p>
          最も多く見られているのは、12月7日の夕方に投稿されたフリーズの動画です。
          投稿者は「日本最短ゲーム数でポチッとな！」と書いています。約63万回表示、約1,400件のいいねを集めています（12月8日確認時点）。
        </p>
        <TweetEmbed
          tweetUrl="https://x.com/Hiro1119_yui/status/2129869253264441559"
          authorName="Crazy⭐︎wolf【クレウル】"
        />
        <p className="section-note">
          「日本最短」は投稿者自身の表現です。全国で何ゲーム目のフリーズが最短だったかを確かめる方法はなく、当サイトでも確認していません。
        </p>

        <h2>「中段チェリーからのフリーズ」動画も約46万回表示</h2>
        <p>
          同じ日の夜には、中段チェリーからフリーズした場面の動画も投稿され、約46万回表示されています。
        </p>
        <TweetEmbed
          tweetUrl="https://x.com/slot777slot777_/status/2129897786686808126"
          authorName="セブ二キ"
        />
        <p>
          ほかにも、「番長番付、フリーズ ありがとう」と動画を添えた投稿（約5万回表示）など、導入初日のフリーズ報告がいくつも見られました。
        </p>
        <TweetEmbed
          tweetUrl="https://x.com/taroyannnn/status/2129819738926915859"
          authorName="やん✌︎('ω'✌︎ )"
        />
        <p className="section-note">
          中段チェリーとフリーズの関係（中段チェリーからどのくらいの割合でフリーズするか）は、公式には発表されていません。動画はあくまで1回の実戦の場面です。
        </p>

        <h2>「5,000ゲーム打った感想」も約50万回表示</h2>
        <p>
          中段チェリーの動画を投稿したのと同じユーザーが、導入初日に約5,000ゲーム打った感想もまとめていて、こちらも約50万回表示されています。
        </p>
        <TweetEmbed
          tweetUrl="https://x.com/slot777slot777_/status/2129952439361241206"
          authorName="セブ二キ"
        />
        <p>投稿で挙げられている主な点は次のとおりです（いずれも投稿者個人の感想です）。</p>
        <ul>
          <li>良い点：AT天井が999Gで遊びやすい、CZが200pt・400ptでも当たり通常時の退屈さが少ない、朝イチのモード優遇と599Gの短縮天井がある</li>
          <li>気になった点：「漢磨きチャレンジ」が難しすぎる、ATの2連目を通すのが難しい、払い出し枚数のため表示ほどは取れない</li>
          <li>収支について：高設定の示唆は出ず「多分設定1」としたうえで、フリーズと一撃約3,000枚で勝てたが、どちらかが欠けていたらトントンくらい</li>
        </ul>
        <p className="section-note">
          AT間天井999G＋αと、設定変更後などに599G＋αへ短縮される点は、当サイトの機種ページでも複数の解析サイトの情報として掲載しています。
          一方、設定の推測や、勝てた・トントンといった収支の話は、投稿者1人の実戦での感想です。
        </p>

        <h2>天井・朝イチの情報は機種ページで</h2>
        <p>
          押忍！番長番付の天井（CZ間900pt、AT間999G＋α）や、設定変更時の短縮天井、やめどきは、
          <Link href="/machines/banchou-banzuke">押忍！番長番付の朝イチ・天井・リセット恩恵まとめ</Link>
          で整理しています。導入後に解析が更新されたら、機種ページを順次更新します。
        </p>

        <WanchankunComment>
          <span className="wanchankun-comment-para">
            導入初日からフリーズの動画がいくつも出てきて、番長番付の注目度の高さが分かる話題だワン🐶
            ただ、フリーズの報告が目立つのは「出た人が投稿するから」でもあるので、フリーズが軽いと思い込まずに、天井や朝イチの情報と合わせて楽しみたいね。
          </span>
          <span className="wanchankun-comment-para">
            みんなは番長番付、もう打ったかな？ フリーズを見られた人や、打ってみた感想があれば、よかったら教えてほしいワン。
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
          本記事は、以下のXポストを参考に作成しました。埋め込みポストの内容は各投稿者自身の発言であり、本記事の見解ではありません。表示回数は12月8日夕方の確認時点です。
        </p>
        <ul>
          <li>
            <a href="https://x.com/Hiro1119_yui/status/2129869253264441559" target="_blank" rel="noopener noreferrer nofollow">
              Crazy⭐︎wolf【クレウル】：「日本最短ゲーム数でポチッとな！」（Xの投稿）
            </a>
          </li>
          <li>
            <a href="https://x.com/slot777slot777_/status/2129897786686808126" target="_blank" rel="noopener noreferrer nofollow">
              セブ二キ：中段チェリーからのフリーズ動画（Xの投稿）
            </a>
          </li>
          <li>
            <a href="https://x.com/taroyannnn/status/2129819738926915859" target="_blank" rel="noopener noreferrer nofollow">
              やん：導入初日のフリーズ報告（Xの投稿）
            </a>
          </li>
          <li>
            <a href="https://x.com/slot777slot777_/status/2129952439361241206" target="_blank" rel="noopener noreferrer nofollow">
              セブ二キ：番長番付5,000ゲーム打った感想（Xの投稿）
            </a>
          </li>
        </ul>

        <ShareButtons url={url} title={title} />
        <LineCta />
      </div>
    </article>
  );
}
