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

const slug = "magical-halloween-9-official-release-sns-topic";
const title =
  "コナミが「マジカルハロウィン９」を正式発表｜セット管理を継承、新状態「ドデカボゾーン」「心鬼闘祓」を搭載し導入は2027年3月予定";
const description =
  "コナミアミューズメントが2026年12月4日、スマスロ「マジカルハロウィン９」の発売を正式に発表しました。公式ニュースリリースで確認できるゲーム性の概要と導入時期、SNSで紹介されているスペック数値、まだ確認できていない情報を分けて整理します。";
const url = `${SITE_URL}/articles/${slug}`;
const heroImage = `/images/articles/${slug}.webp`;
const publishedAt = "2026-12-05";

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

export default function MagicalHalloween9OfficialReleaseSnsTopicPage() {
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
            alt="マジカルハロウィン９の正式発表と導入時期（2027年3月予定）を知らせるワンチャンくんのイメージ"
            fill
            sizes="(max-width: 720px) 100vw, 720px"
            style={{ objectFit: "cover" }}
          />
        </div>

        <div className="article-link-box">
          <p>
            <strong>前回の記事：</strong>
            <Link href="/articles/magical-halloween-9-teaser-pv-sns-topic">
              「マジカルハロウィン９」ティザーPV公開｜20周年記念タイトル、機種名が判明し筐体画像も話題に
            </Link>
          </p>
          <p>
            12月4日にコナミアミューズメント公式がティザーPVを公開し、機種名が「マジカルハロウィン９」と分かった、という内容です。導入日やスペックは、この時点では発表されていませんでした。
          </p>
        </div>

        <p>
          前回の記事の続報です。2026年12月4日17時、コナミアミューズメントが公式サイトのニュースリリースで、スマスロ「マジカルハロウィン９」の発売を正式に発表しました。
          リリースには、ゲーム性の概要と、稼働開始時期の「2027年3月予定」が書かれています。
          この記事では、公式リリースで確認できること、SNSで紹介されているスペック数値、まだ確認できていないことを分けて整理します。
        </p>

        <h2>公式ニュースリリースで確認できること</h2>
        <p>
          コナミアミューズメントの公式ニュースリリース「『マジカルハロウィン９』が新筐体で発売！」（2026年12月4日17:00付）に書かれていた内容は、次のとおりです。
        </p>
        <ul>
          <li>2027年に20周年を迎える「マジカルハロウィン」シリーズの記念タイトルであること</li>
          <li>「ドデカ」をコンセプトに、シリーズで好評のセット管理によるゲーム性を継承しながら、出玉性能を大幅に強化したと案内されていること</li>
          <li>「キングカボチャンス」「悪カボチャンス」に続く新状態として、ボーナス高確率状態「ドデカボゾーン」、ボーナス超高確率状態「超ドデカボゾーン」を搭載すること</li>
          <li>当たり高確率状態「心鬼闘祓（しんきとうばつ）」と、さらに高性能な「真鬼闘祓」を搭載し、AT終了後も当たりを引き戻しながら出玉を伸ばしていくゲーム性であること</li>
          <li>大型液晶を搭載した新筐体を採用していること</li>
          <li>稼働開始は2027年3月予定であること</li>
        </ul>
        <p className="section-note">
          前回の記事では、「2027年3月予定」をSNSメディアの掲載として紹介していましたが、今回の公式リリースに稼働開始時期として明記されていることを確認しました。
          ただし、これは「予定」であり、確定した導入日ではありません。
        </p>

        <h2>SNSで紹介されているスペック数値</h2>
        <p>
          パチスロ・パチンコの情報サイト「ぱちんこキュレーション」が、公式の筐体画像とあわせて、現段階の情報を整理して投稿しました。
          約16.7万回表示と、大きな反応を集めています（12月5日昼確認時点）。
        </p>
        <TweetEmbed
          tweetUrl="https://x.com/p_curation/status/2128801594145972375"
          authorName="ぱちんこキュレーション"
        />
        <p>投稿では、次の数値が紹介されています。</p>
        <ul>
          <li>出玉率：97.4％〜113.2％</li>
          <li>CZ確率（全設定共通）：約1/236</li>
          <li>初当り確率：約1/290〜約1/244</li>
          <li>SET数管理型AT「カボチャンス」、AT中のボーナス高確率「（超）ドデカボゾーン」</li>
          <li>ST型高確率「心鬼闘祓」、上位版「真鬼闘祓」</li>
        </ul>
        <p className="section-note">
          これらの数値は、ぱちんこキュレーションの投稿内容です。公式ニュースリリースには記載がなく、当サイトでは独立した2媒体目の確認ができていません。
          正式なスペック表が公開されたら、機種ページで整理します。
        </p>

        <h2>「疑似ボーナス＋セット数管理AT」との紹介も</h2>
        <p>
          別の情報サイト「パチンコ・パチスロ.com」は、公式ニュースリリースを根拠に、スペックのタイプを「疑似ボーナスとセット数管理ATタイプ」と紹介しています。
          あわせて、新筐体にはイヤホンジャックが搭載されているとも書いています。
        </p>
        <TweetEmbed
          tweetUrl="https://x.com/pachicom777/status/2129018076113011075"
          authorName="パチンコ・パチスロ.com"
        />
        <p className="section-note">
          「疑似ボーナス」という分類や、イヤホンジャックの搭載については、同サイトの記載です。
          当サイトが確認した公式ニュースリリースには、書かれていませんでした。
        </p>

        <h2>まだ確認できていないこと</h2>
        <p>12月5日昼の時点で、当サイトが確認できていない情報は次のとおりです。</p>
        <ul>
          <li>公式による正式なスペック表（出玉率・各確率・設定差）</li>
          <li>天井の有無や、ゲーム数などの内容</li>
          <li>朝一・設定変更時のリセット恩恵</li>
          <li>導入日（稼働開始は「2027年3月予定」まで）</li>
        </ul>
        <p>
          導入が近づいて解析情報が出そろったら、機種ページで朝一・天井・やめどきを整理します。
          それまでは、公式の発表とSNSの紹介を分けて追いかけていきます。
        </p>

        <WanchankunComment>
          <span className="wanchankun-comment-para">
            正式発表で、マジハロ９の中身が少し見えてきたワン🐶 数値はまだSNSの紹介だから、公式のスペック表が出るのを楽しみに待とうね。
          </span>
          <span className="wanchankun-comment-para">
            マジハロシリーズで、いちばん好きな状態は何かな？ キングカボチャンス派か、悪カボチャンス派か、よかったら教えてほしいワン。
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

        <h2>マジカルハロウィンシリーズの関連ページ</h2>
        <ul>
          <li><Link href="/machines/magical-halloween-8">マジカルハロウィン8の機種ページ（朝一・天井情報）</Link></li>
          <li>
            <Link href="/articles/magical-halloween-new-title-sns-topic">
              11/30の記事：マジカルハロウィン新タイトルが型式試験の「本命スペック」に適合
            </Link>
          </li>
          <li>
            <Link href="/articles/magical-halloween-9-teaser-pv-sns-topic">
              前回の記事：「マジカルハロウィン９」ティザーPV公開
            </Link>
          </li>
        </ul>

        <h2>参考情報</h2>
        <p className="section-note">
          本記事は、以下の公式ニュースリリースとXポストを参考に作成しました。埋め込みポストの内容は各投稿者・アカウント自身の発言であり、本記事の見解ではありません。
        </p>
        <ul>
          <li>
            <a href="https://www.konami.com/amusement/corporate/ja/topics/20261204/" target="_blank" rel="noopener noreferrer nofollow">
              コナミアミューズメント：『マジカルハロウィン９』が新筐体で発売！（公式ニュースリリース）
            </a>
          </li>
          <li>
            <a href="https://x.com/p_curation/status/2128801594145972375" target="_blank" rel="noopener noreferrer nofollow">
              ぱちんこキュレーション：現段階の情報整理と筐体画像（Xの投稿）
            </a>
          </li>
          <li>
            <a href="https://x.com/pachicom777/status/2129018076113011075" target="_blank" rel="noopener noreferrer nofollow">
              パチンコ・パチスロ.com：スペックタイプと新筐体の紹介（Xの投稿）
            </a>
          </li>
        </ul>

        <ShareButtons url={url} title={title} />
        <LineCta />
      </div>
    </article>
  );
}
