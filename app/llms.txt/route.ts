import { getComingSoonMachines, getPublishedMachines } from "@/lib/content/machines";
import { articles, ARTICLE_CATEGORY_INFO } from "@/lib/content/articles";
import { SITE_URL } from "@/lib/site";

// llms.txt (https://llmstxt.org): a plain-text index for AI assistants
// (ChatGPT search, Claude, Perplexity, etc.). Generated from the same content
// sources as the site so new machine pages and articles appear automatically.
export const dynamic = "force-static";

function oneLine(text: string | undefined, max = 90): string {
  if (!text) return "";
  const flat = text.replace(/\s+/g, " ").trim();
  return flat.length > max ? `${flat.slice(0, max)}…` : flat;
}

export async function GET() {
  const published = await getPublishedMachines();
  const comingSoon = await getComingSoonMachines();
  const sortedMachines = [...published].sort((a, b) => a.name.localeCompare(b.name, "ja"));
  const sortedArticles = [...articles].sort((a, b) => b.publishedAt.localeCompare(a.publishedAt));

  const machineLines = sortedMachines.map((m) => {
    const parts: string[] = [];
    const reset = oneLine(m.resetInfo.benefits[0], 70);
    if (reset) parts.push(`リセット: ${reset}`);
    const ceiling = oneLine(m.ceilingZoneInfo.ceilingGames, 50);
    if (ceiling) parts.push(`天井: ${ceiling}`);
    if (m.spec.releaseDate) parts.push(`導入: ${m.spec.releaseDate}`);
    parts.push(`更新: ${m.updatedAt.slice(0, 10)}`);
    return `- [${m.name}](${SITE_URL}/machines/${m.slug}): ${parts.join(" / ")}`;
  });

  const comingSoonLines = comingSoon.map(
    (m) =>
      `- [${m.name}](${SITE_URL}/machines/${m.slug}): 導入前の機種（${m.spec.releaseDate ?? "導入日未定"}）。判明している情報のみ掲載`,
  );

  const articleLines = sortedArticles.map(
    (a) =>
      `- [${a.title}](${SITE_URL}/articles/${a.slug}): ${ARTICLE_CATEGORY_INFO[a.category].label}・公開${a.publishedAt}`,
  );

  const body = `# ワンチャンくん（wanchankun.com）

> パチスロ・スマスロの「朝イチ・リセット情報」を機種別にまとめた情報サイトです。各機種のリセット恩恵（設定変更時の挙動）、朝イチの判別方法・狙い目、天井・ゾーン、やめどきを整理しています。情報は複数の解析媒体・メーカー公式で照合し、媒体ごとに違う情報や未確認の情報はその旨を本文に明記しています。

サイト運営：ワンチャンくん（キャラクター名義）。掲載機種数：${published.length}（導入前の機種を除く）。

## 主要ページ

- [トップページ](${SITE_URL}/): 新台・人気機種の朝イチ情報
- [機種一覧](${SITE_URL}/machines): 全機種のリセット恩恵・天井・やめどき
- [初心者向けガイド](${SITE_URL}/beginner): 朝一リセット・据え置き・設定変更の基礎知識
- [リセット恩恵がある機種まとめ](${SITE_URL}/articles/reset-benefit-machines)
- [朝イチに注意が必要な機種まとめ](${SITE_URL}/articles/careful-morning-machines)
- [プチニュース](${SITE_URL}/articles/petit-news): 新解析・SNSで話題のパチスロの出来事
- [注目の新台NEWS](${SITE_URL}/articles/new-machine-news): 検定通過・公式特報など
- [免責事項](${SITE_URL}/disclaimer)

## 機種ページ（朝イチ・リセット情報）

各ページの冒頭に要点（30秒で確認）、本文にリセット恩恵・判別方法・朝イチの狙い目・天井・やめどき・FAQがあります。

${machineLines.join("\n")}
${comingSoonLines.length ? `\n## 導入前の機種\n\n${comingSoonLines.join("\n")}\n` : ""}
## 記事

${articleLines.join("\n")}

## 情報の扱い

- 「必勝」「絶対勝てる」などの断定や、利益を保証する表現は使いません
- 解析数値は出典媒体を明記し、2媒体以上で一致しない情報は単独媒体の情報・未確認として区別します
- SNSの話題を扱う記事では、投稿で確認できることと、投稿者の感想・予想を分けて書きます
- 参考動画はチャンネル名とリンクを明記し、当サイト独自の実践データとは分けて掲載します
`;

  return new Response(body, {
    headers: { "Content-Type": "text/plain; charset=utf-8" },
  });
}
