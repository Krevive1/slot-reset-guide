import { getAllMachines } from "@/lib/content/machines";
import { getAllMakers, getAllSeries } from "@/lib/content/refs";
import { SITE_URL } from "@/lib/site";

export const dynamic = "force-static";

type ChangeFrequency = "daily" | "weekly" | "monthly" | "yearly";

interface SitemapEntry {
  path: string;
  lastModified?: string;
  changeFrequency: ChangeFrequency;
  priority: number;
}

const staticEntries: SitemapEntry[] = [
  { path: "/", changeFrequency: "daily", priority: 1 },
  { path: "/machines", changeFrequency: "daily", priority: 0.9 },
  { path: "/articles/petit-news", changeFrequency: "daily", priority: 0.8 },
  { path: "/articles/new-machine-news", changeFrequency: "daily", priority: 0.8 },
  { path: "/articles/columns", changeFrequency: "weekly", priority: 0.7 },
  { path: "/articles/reset-benefit-machines", changeFrequency: "weekly", priority: 0.7 },
  { path: "/articles/careful-morning-machines", changeFrequency: "weekly", priority: 0.7 },
  { path: "/articles/asaichi-benri-guzzu", changeFrequency: "monthly", priority: 0.5 },
  { path: "/articles/ie-suro-erabikata", changeFrequency: "monthly", priority: 0.4 },
  { path: "/articles/kachikachi-kun", changeFrequency: "monthly", priority: 0.4 },
  { path: "/articles/monkey-turn-v-5mai-yaku", changeFrequency: "monthly", priority: 0.4 },
  { path: "/articles/tokyo-ghoul-trophy-misugoshi", lastModified: "2026-07-19", changeFrequency: "monthly", priority: 0.5 },
  { path: "/articles/tokyo-ghoul-manga-reading-order", lastModified: "2026-07-31", changeFrequency: "monthly", priority: 0.5 },
  { path: "/articles/hokuto-loud-neighbor-column", lastModified: "2026-07-21", changeFrequency: "monthly", priority: 0.5 },
  { path: "/articles/soundcore-liberty-4-hall-noise-column", lastModified: "2026-07-24", changeFrequency: "monthly", priority: 0.5 },
  { path: "/articles/monkey-paramount-neighbor-column", lastModified: "2026-07-28", changeFrequency: "monthly", priority: 0.5 },
  { path: "/articles/koukaku-tachikoma-7200-sns-topic", lastModified: "2026-12-02", changeFrequency: "monthly", priority: 0.5 },
  { path: "/articles/onimusha-issen-teaser-sns-topic", lastModified: "2026-12-15", changeFrequency: "monthly", priority: 0.5 },
  { path: "/articles/vcr-story-hotaru-no-hikari-sax-sns-topic", lastModified: "2026-12-17", changeFrequency: "monthly", priority: 0.5 },
  { path: "/articles/pidea-award-2026-sao2-sns-topic", lastModified: "2026-12-15", changeFrequency: "monthly", priority: 0.5 },
  { path: "/articles/twin-angel-2-yome-freeze-sammy-answer-news", lastModified: "2026-12-16", changeFrequency: "monthly", priority: 0.5 },
  { path: "/articles/pachinko-data-koukai-kisei-news", lastModified: "2026-12-14", changeFrequency: "monthly", priority: 0.5 },
  { path: "/articles/goul-enen-3700-column", lastModified: "2026-12-02", changeFrequency: "monthly", priority: 0.5 },
  { path: "/articles/valvrave-harakiri-drive-14000-sns-topic", lastModified: "2026-12-07", changeFrequency: "monthly", priority: 0.5 },
  { path: "/articles/twin-angel-2-yuri-kukan-stock-sns-topic", lastModified: "2026-12-11", changeFrequency: "monthly", priority: 0.5 },
  { path: "/articles/sengoku-otome-5-reel-lock-analysis-sns-topic", lastModified: "2026-12-10", changeFrequency: "monthly", priority: 0.5 },
  { path: "/articles/sao2-death-gun-week-sns-topic", lastModified: "2026-12-09", changeFrequency: "monthly", priority: 0.5 },
  { path: "/articles/maruhan-takajo-isomaru-asaichi-crowd-sns-topic", lastModified: "2026-12-06", changeFrequency: "monthly", priority: 0.5 },
  { path: "/articles/magical-halloween-9-official-release-sns-topic", lastModified: "2026-12-05", changeFrequency: "monthly", priority: 0.5 },
  { path: "/articles/magical-halloween-9-teaser-pv-sns-topic", lastModified: "2026-12-04", changeFrequency: "monthly", priority: 0.5 },
  { path: "/articles/tokyo-ghoul-jiro-8586-column", lastModified: "2026-08-03", changeFrequency: "monthly", priority: 0.5 },
  { path: "/articles/monkey-turn-red-news", lastModified: "2026-11-17", changeFrequency: "weekly", priority: 0.5 },
  { path: "/articles/basilisk-4-news", lastModified: "2026-08-22", changeFrequency: "weekly", priority: 0.5 },
  { path: "/articles/new-slot-schedule-dec-jan", lastModified: "2026-11-20", changeFrequency: "weekly", priority: 0.5 },
  { path: "/articles/hokuto-gekito-release-date-sns-topic", lastModified: "2026-12-08", changeFrequency: "monthly", priority: 0.5 },
  { path: "/articles/hokuto-gekito-teaser-sns-topic", lastModified: "2026-11-27", changeFrequency: "monthly", priority: 0.5 },
  { path: "/articles/bancho-banzuke-first-day-freeze-sns-topic", lastModified: "2026-12-08", changeFrequency: "monthly", priority: 0.5 },
  { path: "/articles/bancho-banzuke-cho-bancho-bonus-sns-topic", lastModified: "2026-11-30", changeFrequency: "monthly", priority: 0.5 },
  { path: "/articles/magical-halloween-new-title-sns-topic", lastModified: "2026-12-01", changeFrequency: "monthly", priority: 0.5 },
  { path: "/articles/tokyo-ghoul-bites-rareyaku-video-sns-topic", lastModified: "2026-11-29", changeFrequency: "monthly", priority: 0.5 },
  { path: "/articles/spiky-bites-teaser-sns-topic", lastModified: "2026-11-28", changeFrequency: "monthly", priority: 0.5 },
  { path: "/articles/basilisk-4-ichimaiyaku-settei-sa-sns-topic", lastModified: "2026-12-19", changeFrequency: "weekly", priority: 0.5 },
  { path: "/articles/tokyo-ghoul-arima-judgment-setting-diff-sns-topic", lastModified: "2026-12-20", changeFrequency: "weekly", priority: 0.5 },
  { path: "/articles/maou-gakuin-pv-raise-sns-topic", lastModified: "2026-12-19", changeFrequency: "weekly", priority: 0.5 },
  { path: "/articles/basilisk-4-shonichi-data-sns-topic", lastModified: "2026-12-22", changeFrequency: "weekly", priority: 0.5 },
  { path: "/articles/slot-cabinet-gta5-amusement-sns-topic", lastModified: "2026-12-25", changeFrequency: "weekly", priority: 0.5 },
  { path: "/articles/hidan-no-aria-donyu-kokuchi-sns-topic", lastModified: "2026-12-28", changeFrequency: "weekly", priority: 0.5 },
  { path: "/articles/koihime2-comiket109-tenji-sns-topic", lastModified: "2026-12-30", changeFrequency: "weekly", priority: 0.5 },
  { path: "/articles/2026-furikaeri-yoku-yomareta-top5", lastModified: "2026-12-31", changeFrequency: "weekly", priority: 0.5 },
  { path: "/articles/pachislot-taisho-2026-kabaneri-sns-topic", lastModified: "2026-12-26", changeFrequency: "weekly", priority: 0.5 },
  { path: "/articles/garo-freeze-isomaru-sns-topic", lastModified: "2026-12-27", changeFrequency: "weekly", priority: 0.5 },
  { path: "/articles/maruhan-shinjuku-toho-ganjitsu-degami-sns-topic", lastModified: "2027-01-02", changeFrequency: "weekly", priority: 0.5 },
  { path: "/articles/twin-angel-2-setting-analysis-update-sns-topic", lastModified: "2026-12-23", changeFrequency: "weekly", priority: 0.5 },
  { path: "/articles/maou-gakuin-futekigousha-kentei-sns-topic", lastModified: "2026-12-12", changeFrequency: "weekly", priority: 0.5 },
  { path: "/articles/tokyo-ghoul-2nd-anniversary-panel-sns-topic", lastModified: "2026-11-25", changeFrequency: "monthly", priority: 0.5 },
  { path: "/articles/senran-kagura-burst-tension-sns-topic", lastModified: "2026-11-25", changeFrequency: "monthly", priority: 0.5 },
  { path: "/articles/ryodai-2026-sns-topic", lastModified: "2026-11-23", changeFrequency: "monthly", priority: 0.5 },
  { path: "/articles/mizuki-aya-7zugara-quiz-followup-sns-topic", lastModified: "2026-11-23", changeFrequency: "monthly", priority: 0.5 },
  { path: "/articles/mizuki-aya-7zugara-quiz-sns-topic", lastModified: "2026-11-22", changeFrequency: "monthly", priority: 0.5 },
  { path: "/articles/zenmen-kinen-pachinko-25ten-sns-topic", lastModified: "2026-11-21", changeFrequency: "monthly", priority: 0.5 },
  { path: "/articles/bancho-banzuke-news", lastModified: "2026-09-04", changeFrequency: "weekly", priority: 0.5 },
  { path: "/articles/monkey-turn-v-ex-item-rate", lastModified: "2026-09-04", changeFrequency: "monthly", priority: 0.5 },
  { path: "/articles/tokyo-ghoul-arima-judgment-reigu-research", lastModified: "2026-10-07", changeFrequency: "monthly", priority: 0.5 },
  { path: "/articles/mieruko-chan-cz-rate-setting-diff", lastModified: "2026-09-10", changeFrequency: "monthly", priority: 0.5 },
  { path: "/articles/lycoris-recoil-sns-topic", lastModified: "2026-09-15", changeFrequency: "monthly", priority: 0.5 },
  { path: "/articles/uma-musume-pachislot-sns-topic", lastModified: "2026-10-15", changeFrequency: "monthly", priority: 0.5 },
  { path: "/articles/lycoris-recoil-yuuri-giri-himitsu-sns-topic", lastModified: "2026-09-24", changeFrequency: "monthly", priority: 0.5 },
  { path: "/articles/juoh-se-sns-topic", lastModified: "2026-09-27", changeFrequency: "monthly", priority: 0.5 },
  { path: "/articles/daipan-official-response-sns-topic", lastModified: "2026-09-28", changeFrequency: "monthly", priority: 0.5 },
  { path: "/articles/kanojo-okarishimasu-reg-mizugi-pattern", lastModified: "2026-09-29", changeFrequency: "monthly", priority: 0.5 },
  { path: "/articles/sao2-glass-damage-sns-topic", lastModified: "2026-10-01", changeFrequency: "monthly", priority: 0.5 },
  { path: "/articles/excel-japan-tekken6-shuushi-sns-topic", lastModified: "2026-10-27", changeFrequency: "monthly", priority: 0.5 },
  { path: "/articles/haiena-kitsui-sns-topic", lastModified: "2026-10-01", changeFrequency: "monthly", priority: 0.5 },
  { path: "/articles/juoh-tenjo-setting-change-sns-topic", lastModified: "2026-10-03", changeFrequency: "monthly", priority: 0.5 },
  { path: "/articles/symphogear5-teaser-rumor-sns-topic", lastModified: "2026-10-03", changeFrequency: "monthly", priority: 0.5 },
  { path: "/articles/juoh-0through-100g-zone-sns-topic", lastModified: "2026-10-07", changeFrequency: "monthly", priority: 0.5 },
  { path: "/articles/garei-zero-re-junbichu-sns-topic", lastModified: "2026-10-07", changeFrequency: "monthly", priority: 0.5 },
  { path: "/articles/sankyo-monogatari-senkou-eizou-sns-topic", lastModified: "2026-10-09", changeFrequency: "monthly", priority: 0.5 },
  { path: "/articles/juoh-setting6-sinking-sns-topic", lastModified: "2026-11-17", changeFrequency: "monthly", priority: 0.5 },
  { path: "/articles/monster-hunter-sunbreak-hyouka-wareru-sns-topic", lastModified: "2026-10-09", changeFrequency: "monthly", priority: 0.5 },
  { path: "/beginner", changeFrequency: "monthly", priority: 0.5 },
  { path: "/line", changeFrequency: "monthly", priority: 0.4 },
  { path: "/line/checklist", changeFrequency: "monthly", priority: 0.5 },
  { path: "/operator", lastModified: "2026-07-24", changeFrequency: "yearly", priority: 0.3 },
  { path: "/contact", changeFrequency: "yearly", priority: 0.2 },
  { path: "/advertising-policy", changeFrequency: "yearly", priority: 0.2 },
  { path: "/guides/mikiwake-kata", changeFrequency: "monthly", priority: 0.5 },
  { path: "/guides/yamedoki-chuiten", changeFrequency: "monthly", priority: 0.5 },
  { path: "/guides/yougo-shu", changeFrequency: "monthly", priority: 0.6 },
  { path: "/guides/how-to-check-hall-reset-pattern", changeFrequency: "monthly", priority: 0.5 },
  { path: "/editorial-policy", changeFrequency: "yearly", priority: 0.3 },
  { path: "/disclaimer", changeFrequency: "yearly", priority: 0.1 },
  { path: "/privacy", changeFrequency: "yearly", priority: 0.1 },
];

function escapeXml(value: string): string {
  return value
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&apos;");
}

function absoluteUrl(path: string): string {
  return new URL(path.trim(), `${SITE_URL.replace(/\/+$/, "")}/`).toString();
}

function formatLastModified(value: string): string {
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) {
    throw new Error(`Invalid sitemap lastModified value: ${value}`);
  }
  return date.toISOString();
}

function renderEntry(entry: SitemapEntry): string {
  const lastModified = entry.lastModified
    ? `\n    <lastmod>${formatLastModified(entry.lastModified)}</lastmod>`
    : "";

  return `  <url>
    <loc>${escapeXml(absoluteUrl(entry.path))}</loc>${lastModified}
    <changefreq>${entry.changeFrequency}</changefreq>
    <priority>${entry.priority.toFixed(1)}</priority>
  </url>`;
}

export async function GET(): Promise<Response> {
  const [machines, makers, series] = await Promise.all([
    getAllMachines(),
    getAllMakers(),
    getAllSeries(),
  ]);

  const entries: SitemapEntry[] = [
    ...staticEntries,
    ...machines.map((machine) => ({
      path: `/machines/${machine.slug.trim()}`,
      lastModified: machine.updatedAt,
      changeFrequency: "weekly" as const,
      priority: 0.8,
    })),
    ...makers.map((maker) => ({
      path: `/machines/maker/${maker.slug.trim()}`,
      changeFrequency: "weekly" as const,
      priority: 0.6,
    })),
    ...series.map((item) => ({
      path: `/machines/series/${item.slug.trim()}`,
      changeFrequency: "weekly" as const,
      priority: 0.6,
    })),
  ];

  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${entries.map(renderEntry).join("\n")}
</urlset>
`;

  return new Response(xml, {
    headers: {
      "Content-Type": "application/xml; charset=utf-8",
      "Cache-Control": "public, max-age=0, must-revalidate",
    },
  });
}
