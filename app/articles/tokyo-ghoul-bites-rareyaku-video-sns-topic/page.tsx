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

const slug = "tokyo-ghoul-bites-rareyaku-video-sns-topic";
const title =
  "L東京喰種のBITESでレア役連発も終了？｜「不利益」で超BITESならずの実戦動画が248万表示で話題";
const description =
  "L東京喰種の実戦動画が2026年11月28日にXへ投稿され、約249万回表示されています。画面には「決着をつけろ!!」「超BITESに昇格!?」の表示があり、レア役を引いても通らなかった展開に「不利益」「デキレ」などの反応が集まりました。動画で確認できることと、SNSの反応を分けて整理します。";
const url = `${SITE_URL}/articles/${slug}`;
const heroImage = `/images/articles/${slug}.webp`;
const publishedAt = "2026-11-29";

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

export default function TokyoGhoulBitesRareyakuVideoSnsTopicPage() {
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
            alt="L東京喰種の実戦動画が話題になったことを知らせるワンチャンくんのイメージ"
            fill
            sizes="(max-width: 720px) 100vw, 720px"
            style={{ objectFit: "cover" }}
          />
        </div>

        <p>
          2026年11月28日の昼、L東京喰種を打っていたユーザーが「ちょっとまだ何が起きたのか理解できていない」という一言とともに、約36秒の実戦動画をXに投稿しました。
          投稿は約249万回表示、いいねは5,000件を超えています（11月29日確認時点）。
        </p>
        <p>
          この記事では、動画で確認できることと、Xで出ている反応を分けて整理します。
        </p>

        <h2>動画で確認できること</h2>
        <TweetEmbed
          tweetUrl="https://x.com/itadakitaiga/status/2126539436444078541"
          authorName="タイガ"
        />
        <p>当サイトで動画を見て確認できたのは、次の点です。</p>
        <ul>
          <li>液晶に「決着をつけろ!!」の文字が出て、液晶の下には「超BITESに昇格!?」という表示が出ています。</li>
          <li>その状態で、ゲームを消化していく様子が続けて映っています（返信では「全レア役」「追いの野良スイカ」など、レア役を引いていたという指摘が多く出ています）。</li>
          <li>動画の最後まで、超BITESへの昇格は確認できません。</li>
        </ul>
        <p>
          投稿者はその後、「この世のすべてのなんちゃかんちゃらみたいなやつが来たところまで記憶がある」とも投稿しています。
          L東京喰種でおなじみの「この世のすべての不利益は当人の能力不足」というセリフのことと見られます。
        </p>
        <TweetEmbed
          tweetUrl="https://x.com/itadakitaiga/status/2126545492792549730"
          authorName="タイガ"
        />
        <p className="section-note">
          当サイトが確認したのは動画に映っている表示と投稿者の投稿のみです。この場面の当選確率や、内部でどのような抽選が行われていたかは、動画からは分かりません。
        </p>

        <h2>Xの反応：「不利益さえ来なければ」「当人の能力不足ではない」</h2>
        <p>
          返信や引用では、「不利益さえ来なければBITES完走してる」という声や、L東京喰種のセリフをもじった「この不利益は当人の能力不足ではない」といった反応が多く集まりました。
        </p>
        <TweetEmbed
          tweetUrl="https://x.com/BTC_ATH_2029/status/2126574461596119227"
          authorName="Xユーザー"
        />
        <TweetEmbed
          tweetUrl="https://x.com/uBkyBHyddMCjChP/status/2126613019174256757"
          authorName="Xユーザー"
        />
        <TweetEmbed
          tweetUrl="https://x.com/q74ge/status/2126589294819299505"
          authorName="Xユーザー"
        />
        <p>
          スロット系のアカウントも「ここ最近で見たパチスロ動画で1番やばい」と引用し、こちらも約58万回表示されています。
          ほかにも、最後に引いたスイカまで通らなかった点に「芸術点が高い」と反応する人もいました。
        </p>
        <TweetEmbed
          tweetUrl="https://x.com/sloking666/status/2126579728836616256"
          authorName="スロキング"
        />
        <TweetEmbed
          tweetUrl="https://x.com/qinqinq/status/2126644670646419814"
          authorName="Xユーザー"
        />

        <h2>「確率的にはあり得る？」でも意見が割れる</h2>
        <p>
          「デキレ（出来レース）では」という声がある一方で、「50%を5回連続で外すことは普通にある」と冷静に受け止める声もあり、意見が分かれています。
        </p>
        <TweetEmbed
          tweetUrl="https://x.com/tantannnnnmu/status/2126563282396000290"
          authorName="Xユーザー"
        />
        <TweetEmbed
          tweetUrl="https://x.com/Poke19990613/status/2126593022259499513"
          authorName="Xユーザー"
        />
        <p className="section-note">
          投稿内の「50%」などの数字は、各投稿者が前提として置いたものです。この場面の実際の確率はメーカーから公表されておらず、当サイトでも確認できていません。
          また、「デキレ」「冷遇」は投稿者個人の受け止め方であり、台の仕様として確認された情報ではありません。埋め込みポストの内容は各投稿者個人の感想であり、本記事の見解ではありません。
        </p>

        <h2>不利益を通した側の体験談もあります</h2>
        <p>
          当サイトでは、逆に「不利益」をリプレイで通して超BITESに入った実戦も、コラムで紹介しています。
          通るときもあれば、今回のように届かないこともあるのが、この場面の怖さと面白さです。
        </p>
        <div className="article-link-box">
          <p>
            <Link href="/articles/tokyo-ghoul-jiro-8586-column">二郎系ラーメンを食べに遠征したら、東京喰種で8586枚出た話</Link>
          </p>
        </div>

        <WanchankunComment>
          <span className="wanchankun-comment-para">
            レア役を引いても届かない…見ているだけで胃が痛くなる動画だったワン🐶 ただ、この場面の確率は公表されていないから、「デキレ」と決めつけずに、ひとつの実戦として楽しもうね。
          </span>
          <span className="wanchankun-comment-para">
            みんなは喰種で「不利益」を通せたことはある？ 通した話も、届かなかった話も、ぜひ教えてほしい！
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

        <h2>L東京喰種の関連ページ</h2>
        <p className="section-note">
          現在ホールで稼働しているL東京喰種の朝イチ情報や話題は、次のページにまとめています。
        </p>
        <ul>
          <li><Link href="/machines/tokyo-ghoul">L東京喰種の機種ページ</Link></li>
          <li><Link href="/articles/tokyo-ghoul-2nd-anniversary-panel-sns-topic">L東京喰種「2nd ANNIVERSARY MODEL」発表の記事</Link></li>
          <li><Link href="/articles/spiky-bites-teaser-sns-topic">スパイキーの新機種特報映像（「BITES」「魔王降臨」）の記事</Link></li>
          <li><Link href="/articles/tokyo-ghoul-arima-judgment-reigu-research">「有馬ジャッジメント失敗後は冷遇」説の調査記事</Link></li>
        </ul>

        <h2>参考情報</h2>
        <p className="section-note">
          本記事は、以下のXポストを参考に作成しました。埋め込みポストの内容は各投稿者・アカウント自身の発言であり、本記事の見解ではありません。
        </p>
        <ul>
          <li>
            <a href="https://x.com/itadakitaiga/status/2126539436444078541" target="_blank" rel="noopener noreferrer nofollow">
              タイガ：L東京喰種の実戦動画（Xの投稿）
            </a>
          </li>
          <li>
            <a href="https://x.com/itadakitaiga/status/2126545492792549730" target="_blank" rel="noopener noreferrer nofollow">
              タイガ：実戦後の投稿（Xの投稿）
            </a>
          </li>
          <li>
            <a href="https://x.com/sloking666/status/2126579728836616256" target="_blank" rel="noopener noreferrer nofollow">
              スロキング：引用投稿（Xの投稿）
            </a>
          </li>
          <li>
            <a href="https://x.com/BTC_ATH_2029/status/2126574461596119227" target="_blank" rel="noopener noreferrer nofollow">
              Xユーザーの投稿（「不利益さえ来なければ」）
            </a>
          </li>
          <li>
            <a href="https://x.com/uBkyBHyddMCjChP/status/2126613019174256757" target="_blank" rel="noopener noreferrer nofollow">
              Xユーザーの投稿（「当人の能力不足ではない」）
            </a>
          </li>
          <li>
            <a href="https://x.com/q74ge/status/2126589294819299505" target="_blank" rel="noopener noreferrer nofollow">
              Xユーザーの投稿（「不利益を完全再現」）
            </a>
          </li>
          <li>
            <a href="https://x.com/qinqinq/status/2126644670646419814" target="_blank" rel="noopener noreferrer nofollow">
              Xユーザーの投稿（スイカへの反応）
            </a>
          </li>
          <li>
            <a href="https://x.com/tantannnnnmu/status/2126563282396000290" target="_blank" rel="noopener noreferrer nofollow">
              Xユーザーの投稿（確率への言及）
            </a>
          </li>
          <li>
            <a href="https://x.com/Poke19990613/status/2126593022259499513" target="_blank" rel="noopener noreferrer nofollow">
              Xユーザーの投稿（冷静に受け止める声）
            </a>
          </li>
        </ul>

        <ShareButtons url={url} title={title} />
        <LineCta />
      </div>
    </article>
  );
}
