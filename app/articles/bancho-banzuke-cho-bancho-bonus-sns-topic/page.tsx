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

const slug = "bancho-banzuke-cho-bancho-bonus-sns-topic";
const title =
  "押忍！番長番付『超番長ボーナス』が話題｜期待枚数約3500枚、スロー逆回転フリーズも";
const description =
  "12月7日導入予定の「押忍！番長番付」で、フリーズから突入する「超番長ボーナス」の動画がXで約65万回表示され話題になっています。試打記事では期待枚数約3500枚・獲得約500枚＋αとされる一方、発生条件や確率は公式未発表です。分かっていることと、SNSの反応を分けて整理します。";
const url = `${SITE_URL}/articles/${slug}`;
const heroImage = `/images/articles/${slug}.webp`;
const publishedAt = "2026-11-30";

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

export default function BanchoBanzukeChoBanchoBonusSnsTopicPage() {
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
            alt="押忍！番長番付の超番長ボーナスが話題になったことを知らせるワンチャンくんのイメージ"
            fill
            sizes="(max-width: 720px) 100vw, 720px"
            style={{ objectFit: "cover" }}
          />
        </div>

        <div className="article-link-box">
          <p>
            <strong>前回の記事：</strong>
            <Link href="/articles/bancho-banzuke-news">
              スマスロ『押忍！番長番付』導入日はいつ？2026年12月7日予定｜ティザーPV・V図柄・最新情報
            </Link>
          </p>
          <p>
            大都技研の番長シリーズ最新作「押忍！番長番付」のティザーPVが公開され、2026年12月7日導入予定であることや、V図柄の採用などを整理した記事です。
          </p>
        </div>

        <div className="article-link-box">
          <p>
            <strong>続報：</strong>
            <Link href="/articles/bancho-banzuke-first-day-freeze-sns-topic">
              押忍！番長番付、導入初日からフリーズ報告が続々｜「日本最短ゲーム数」動画が63万表示
            </Link>
          </p>
        </div>

        <p>
          12月7日導入予定の「押忍！番長番付」で、フリーズから始まる「超番長ボーナス」の動画が話題になっています。
          2026年11月28日の夜にスロット情報アカウントが投稿した約53秒の動画は、約65万回表示されています（11月30日確認時点）。
        </p>
        <p>
          この記事では、投稿や試打記事に書かれていることと、まだ公式に発表されていないこと、Xの反応を分けて整理します。
        </p>

        <h2>話題になった投稿</h2>
        <TweetEmbed
          tweetUrl="https://x.com/mofu_Beeeeeeee/status/2126690800725852460"
          authorName="はちかぐ"
        />
        <p>投稿では、超番長ボーナスについて次のように紹介されています。</p>
        <ul>
          <li>お馴染みのスロー回転からのフリーズで当選</li>
          <li>発生条件は「通常時の確定役の一部」</li>
          <li>上位AT「轟チャンス絶」確定、500枚獲得＋α</li>
          <li>ボーナス中のレア役で枚数上乗せ抽選、赤V揃いでVを1つ、青V揃いでVを2つストック</li>
          <li>期待枚数は約3500枚</li>
        </ul>
        <p>
          当サイトでも動画を確認しました。液晶には「これは番長番付の起源を辿る物語である」という文字や、「ムービーシーンは導入後までお楽しみに♪」という字幕が映っています。
        </p>
        <p className="section-note">
          上の発生条件や恩恵は、投稿者による紹介です。当サイトが動画で確認したのは画面に映っている表示だけで、発生条件や恩恵の中身までは動画からは確認できません。
        </p>

        <h2>試打記事で確認できること</h2>
        <p>
          パチンコ・パチスロ情報サイト「パチ7」が11月27日に公開した試打記事でも、超番長ボーナスが取り上げられています。
        </p>
        <ul>
          <li>期待枚数は約3500枚、ボーナスでの獲得枚数は約500枚＋α</li>
          <li>試打では、スロー逆回転のロングフリーズから当選したことを確認</li>
          <li>ボーナス中はレア役で枚数上乗せ抽選、V揃いでVストック、終了後は「轟チャンス絶」へ</li>
          <li>発生契機（どの条件でフリーズするか）の詳細は不明</li>
        </ul>
        <TweetEmbed
          tweetUrl="https://x.com/pachisevencomic/status/2126272890148679789"
          authorName="パチ7編集部"
        />
        <TweetEmbed
          tweetUrl="https://x.com/kitaichi_oni/status/2126841530841461075"
          authorName="Xユーザー"
        />
        <p className="section-note">
          「期待枚数約3500枚」は、ボーナスから平均してどのくらいの出玉が見込めるかの目安です。毎回3500枚出ることを保証する数字ではありません。
          また、超番長ボーナスの当選確率と、「通常時の確定役の一部」という発生条件は、11月30日時点でメーカー公式の発表やなな徹の解析ページでは確認できませんでした。
        </p>

        <h2>Xの反応：「疑似遊技」をめぐって賛否</h2>
        <p>
          返信では、期待枚数に驚く声と同時に、フリーズ後の演出が「疑似遊技」ではないかと気にする声が目立ちました。
        </p>
        <TweetEmbed
          tweetUrl="https://x.com/taaacut/status/2126808450869137505"
          authorName="Xユーザー"
        />
        <TweetEmbed
          tweetUrl="https://x.com/epseranza11/status/2126826792631808102"
          authorName="Xユーザー"
        />
        <p>
          投稿者は「GODみたいに擬似とリアルがあれば良いですよね！」と返信しています。
          ほかにも「期待枚数の半分〜3分の1が実際の枚数」と、期待枚数をそのまま受け取らないよう呼びかける声もありました。
        </p>
        <TweetEmbed
          tweetUrl="https://x.com/mofu_Beeeeeeee/status/2126838449156309145"
          authorName="はちかぐ"
        />
        <TweetEmbed
          tweetUrl="https://x.com/bhKLILdCO3iFiPH/status/2126864319908573616"
          authorName="Xユーザー"
        />
        <p className="section-note">
          フリーズ後の演出が疑似遊技かどうかは、メーカーから発表されていません。返信にある「疑似遊技」は各投稿者の受け止め方で、当サイトでは仕様として扱いません。
          また、「期待枚数の半分〜3分の1」という数字も投稿者個人の見方です。埋め込みポストの内容は各投稿者個人の感想であり、本記事の見解ではありません。
        </p>

        <h2>まだ発表されていないこと</h2>
        <ul>
          <li>超番長ボーナス（フリーズ）の当選確率</li>
          <li>発生条件の詳細（どの確定役で、どのくらいの割合でフリーズするか）</li>
          <li>フリーズ後の演出が疑似遊技かどうか</li>
          <li>朝一・設定変更時のリセット恩恵</li>
        </ul>
        <p>
          なお、なな徹の解析ページでは、導入日は2026年12月7日、天井は999G＋αと掲載されています。
          朝一のリセット恩恵などが分かったら、前回の記事とあわせて整理します。
        </p>

        <WanchankunComment>
          <span className="wanchankun-comment-para">
            スロー逆回転からのフリーズで期待枚数約3500枚…番長らしい大きな夢だワン🐶 ただ、確率も発生条件の詳細もまだ公式には出ていないから、数字だけで期待しすぎないようにしようね。
          </span>
          <span className="wanchankun-comment-para">
            みんなは、フリーズ後の演出はリアル派？ 疑似遊技でも気にしない派？ 導入されたら打ってみたいか、ぜひ教えてほしい！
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

        <h2>番長シリーズの関連ページ</h2>
        <ul>
          <li><Link href="/articles/bancho-banzuke-news">押忍！番長番付の導入日・ティザーPVの記事</Link></li>
          <li><Link href="/articles/new-slot-schedule-dec-jan">12月〜1月導入予定のスロット新台一覧</Link></li>
          <li><Link href="/machines/iza-bancho">Lいざ！番長の機種ページ</Link></li>
          <li><Link href="/machines/banchou-3">押忍！番長3の機種ページ</Link></li>
        </ul>

        <h2>参考情報</h2>
        <p className="section-note">
          本記事は、以下の試打記事・解析ページ・Xポストを参考に作成しました。埋め込みポストの内容は各投稿者・アカウント自身の発言であり、本記事の見解ではありません。
        </p>
        <ul>
          <li>
            <a href="https://pachiseven.jp/articles/detail/26514" target="_blank" rel="noopener noreferrer nofollow">
              パチ7：【新台試打】押忍！番長番付の評価＆打感！
            </a>
          </li>
          <li>
            <a href="https://nana-press.com/kaiseki/machine/1270/" target="_blank" rel="noopener noreferrer nofollow">
              なな徹：押忍！番長番付の解析ページ
            </a>
          </li>
          <li>
            <a href="https://x.com/mofu_Beeeeeeee/status/2126690800725852460" target="_blank" rel="noopener noreferrer nofollow">
              はちかぐ：超番長ボーナスの動画（Xの投稿）
            </a>
          </li>
          <li>
            <a href="https://x.com/mofu_Beeeeeeee/status/2126838449156309145" target="_blank" rel="noopener noreferrer nofollow">
              はちかぐ：返信（Xの投稿）
            </a>
          </li>
          <li>
            <a href="https://x.com/pachisevencomic/status/2126272890148679789" target="_blank" rel="noopener noreferrer nofollow">
              パチ7編集部（Xの投稿）
            </a>
          </li>
          <li>
            <a href="https://x.com/kitaichi_oni/status/2126841530841461075" target="_blank" rel="noopener noreferrer nofollow">
              Xユーザーの投稿（超番長ボーナスのまとめ）
            </a>
          </li>
          <li>
            <a href="https://x.com/taaacut/status/2126808450869137505" target="_blank" rel="noopener noreferrer nofollow">
              Xユーザーの投稿（疑似遊技への反応）
            </a>
          </li>
          <li>
            <a href="https://x.com/epseranza11/status/2126826792631808102" target="_blank" rel="noopener noreferrer nofollow">
              Xユーザーの投稿（疑似遊技への反応）
            </a>
          </li>
          <li>
            <a href="https://x.com/bhKLILdCO3iFiPH/status/2126864319908573616" target="_blank" rel="noopener noreferrer nofollow">
              Xユーザーの投稿（期待枚数への見方）
            </a>
          </li>
        </ul>

        <ShareButtons url={url} title={title} />
        <LineCta />
      </div>
    </article>
  );
}
