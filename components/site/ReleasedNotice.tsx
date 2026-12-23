import Link from "next/link";
import { articles, isReleased } from "@/lib/content/articles";

export default function ReleasedNotice({ slug }: { slug: string }) {
  const article = articles.find((a) => a.slug === slug);
  if (!article?.releasedMachineSlug || !isReleased(article)) return null;
  return (
    <p className="card released-notice">
      この機種は導入されました。
      <Link href={`/machines/${article.releasedMachineSlug}`}>朝イチ・リセット情報は機種ページへ →</Link>
    </p>
  );
}
