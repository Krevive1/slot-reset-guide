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

const slug = "koukaku-tachikoma-7200-sns-topic";
const title =
  "スマスロ攻殻機動隊「タチコマ大暴走」で+7200枚？｜実戦画像が42万表示、「この記録超えれる方いますか」と話題";
const description =
  "2026年11月29日、スマスロ攻殻機動隊の画面に「TOTAL +7200」と表示された実戦画像がXに投稿され、約42万回表示されています。投稿で確認できることと、電脳RUSHの公開されている仕様、SNSの反応を分けて整理します。";
const url = `${SITE_URL}/articles/${slug}`;
const heroImage = `/images/articles/${slug}.webp`;
const publishedAt = "2026-12-02";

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

export default function KoukakuTachikoma7200SnsTopicPage() {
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
            alt="スマスロ攻殻機動隊の+7200枚の実戦画像が話題になったことを知らせるワンチャンくんのイメージ"
            fill
            sizes="(max-width: 720px) 100vw, 720px"
            style={{ objectFit: "cover" }}
          />
        </div>

        <p>
          2026年11月29日の夜、スマスロ攻殻機動隊を打っていたユーザーが「タチコマ大暴走　この記録超えれる方いますか」という一言とともに、画面に「TOTAL +7200」と表示された写真をXに投稿しました。
          投稿は約42万回表示、いいねは2,600件を超えています（12月2日確認時点）。
        </p>
        <p>
          この記事では、投稿で確認できることと、電脳RUSHの公開されている仕様、Xで出ている反応を分けて整理します。
        </p>

        <h2>投稿で確認できること</h2>
        <TweetEmbed
          tweetUrl="https://x.com/_____yunchan/status/2127015343696875529"
          authorName="ゆん"
        />
        <p>当サイトで投稿を見て確認できたのは、次の点です。</p>
        <ul>
          <li>投稿文は「タチコマ大暴走　この記録超えれる方いますか」で、写真1枚が添付されています。</li>
          <li>写真には、スロット台の液晶に大きく「TOTAL +7200」と表示された画面が写っています。</li>
          <li>投稿者は別の投稿で「もちろんコラ画じゃないです」と書いています。</li>
        </ul>
        <TweetEmbed
          tweetUrl="https://x.com/_____yunchan/status/2127041524320084061"
          authorName="ゆん"
        />
        <p className="section-note">
          当サイトが確認したのは、投稿の文面と添付写真のみです。打った日時・設定・ホール・投資額、「タチコマ大暴走」がどの場面を指すかなどは、投稿からは分かりません。
        </p>

        <h2>「一撃144,000円」としても拡散</h2>
        <p>
          11月30日には、パチスロ情報を発信するアカウントが「【朗報】スマスロ攻殻機動隊、上乗せ+7200枚。一撃144,000円ゲット！」として紹介し、こちらも約55万回表示されています。
          144,000円という金額は、7200枚を1枚20円として計算した概算とみられます。実際の金額は、ホールの条件や遊技した状況によって異なります。
        </p>
        <TweetEmbed
          tweetUrl="https://x.com/pachisuro_com/status/2127243458775773229"
          authorName="パチスロ情報局"
        />

        <h2>Xの反応：「攻殻機動隊王」「泡吹いた」</h2>
        <p>
          返信や引用では、「攻殻機動隊王」「何の特化かと思ったら電脳ラッシュで泡吹いた」「タチコマ200体くらいおらんと無理やろ」といった驚きの声が多く見られました。
          「1200かと思ったら7200だった」と、桁を見間違えたという声もあります。
        </p>
        <TweetEmbed
          tweetUrl="https://x.com/ana_chingo/status/2127195198388343118"
          authorName="中間管理職ドーンだYO"
        />
        <TweetEmbed
          tweetUrl="https://x.com/slohige/status/2127054797555843122"
          authorName="ヒジカタ"
        />
        <TweetEmbed
          tweetUrl="https://x.com/kiremayo/status/2127223296118882323"
          authorName="きれまよ"
        />
        <p>
          一方で、「特化逆ならありますw」と、別の意味での大きな数字をネタにする声もありました。
        </p>
        <TweetEmbed
          tweetUrl="https://x.com/hiro_kabu_op/status/2127252421194011029"
          authorName="ポンコツマン"
        />
        <p className="section-note">
          埋め込みポストの内容は各投稿者個人の感想であり、本記事の見解ではありません。
        </p>

        <h2>電脳RUSHとは？（公開されている仕様）</h2>
        <p>
          投稿者の反応でも名前が挙がっていた「電脳RUSH」は、毎ゲーム差枚数を上乗せしていく特化ゾーンです。
          解析サイト「一撃」の電脳RUSHのページ（2026年5月8日更新）では、次のように紹介されています。
        </p>
        <ul>
          <li>当選契機は、REBOOT CHANCE（引き戻しゾーン）の成功時。</li>
          <li>1セットは3G+αで、継続ジャッジに成功するとゲーム数が再セットされる。</li>
          <li>平均上乗せ枚数は165枚。継続レベル3の場合は410枚。</li>
          <li>継続レベルは3段階で、最大継続率は77%。</li>
          <li>継続ジャッジ成功時にタチコマの増加抽選が行われ、増加するとチャンス（最大3体）。</li>
        </ul>
        <p>
          これらの平均値と比べると、+7200枚は大きく上振れした結果といえます。
          ただし、1つの実戦報告から、この場面に入ったときの期待値や出玉の見込みを判断することはできません。
        </p>
        <p className="section-note">
          上記は解析サイト1件の記載を紹介したもので、メーカー公式の発表ではありません。ほかの解析サイトでは名称や数値の記載が異なる場合もあるため、当サイトでは確定情報としては扱いません。
          「タチコマ大暴走」という呼び方についても、投稿者の表現であり、仕様上の名称かどうかは確認できていません。
        </p>

        <WanchankunComment>
          <span className="wanchankun-comment-para">
            +7200枚の画面を見たら、思わず二度見しちゃうワン🐶 ただ、これは1回の実戦報告で、同じ展開がいつも起きるわけじゃないから、「自分も打てば出る」と考えすぎないようにしようね。
          </span>
          <span className="wanchankun-comment-para">
            みんなは攻殻機動隊で、電脳RUSHの一番大きな上乗せはどれくらい？ 「この記録超えたよ」という話も、ぜひ教えてほしい！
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

        <h2>スマスロ攻殻機動隊の関連ページ</h2>
        <p className="section-note">
          攻殻機動隊の朝イチ・リセット恩恵や天井の情報は、次のページにまとめています。
        </p>
        <ul>
          <li><Link href="/machines/koukaku-kidoutai-sac-2045">スマスロ 攻殻機動隊の機種ページ（朝イチ・天井・やめどき）</Link></li>
        </ul>

        <h2>参考情報</h2>
        <p className="section-note">
          本記事は、以下のXポストと解析サイトを参考に作成しました。埋め込みポストの内容は各投稿者・アカウント自身の発言であり、本記事の見解ではありません。
        </p>
        <ul>
          <li>
            <a href="https://x.com/_____yunchan/status/2127015343696875529" target="_blank" rel="noopener noreferrer nofollow">
              ゆん：「タチコマ大暴走」実戦画像（Xの投稿）
            </a>
          </li>
          <li>
            <a href="https://x.com/_____yunchan/status/2127041524320084061" target="_blank" rel="noopener noreferrer nofollow">
              ゆん：「コラ画じゃない」の投稿（Xの投稿）
            </a>
          </li>
          <li>
            <a href="https://x.com/pachisuro_com/status/2127243458775773229" target="_blank" rel="noopener noreferrer nofollow">
              パチスロ情報局：【朗報】+7200枚の紹介（Xの投稿）
            </a>
          </li>
          <li>
            <a href="https://x.com/ana_chingo/status/2127195198388343118" target="_blank" rel="noopener noreferrer nofollow">
              Xユーザーの投稿（「電脳ラッシュで泡吹いた」）
            </a>
          </li>
          <li>
            <a href="https://x.com/slohige/status/2127054797555843122" target="_blank" rel="noopener noreferrer nofollow">
              Xユーザーの投稿（「攻殻機動隊王」）
            </a>
          </li>
          <li>
            <a href="https://x.com/kiremayo/status/2127223296118882323" target="_blank" rel="noopener noreferrer nofollow">
              Xユーザーの投稿（「タチコマ200体くらいおらんと」）
            </a>
          </li>
          <li>
            <a href="https://x.com/hiro_kabu_op/status/2127252421194011029" target="_blank" rel="noopener noreferrer nofollow">
              Xユーザーの投稿（「特化逆ならありますw」）
            </a>
          </li>
          <li>
            <a href="https://1geki.jp/slot/l_kokaku/87/" target="_blank" rel="noopener noreferrer nofollow">
              一撃：スマスロ攻殻機動隊 電脳RUSH（特化ゾーン）の詳細
            </a>
          </li>
        </ul>

        <ShareButtons url={url} title={title} />
        <LineCta />
      </div>
    </article>
  );
}
