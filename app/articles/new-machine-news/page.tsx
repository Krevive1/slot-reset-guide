import type { Metadata } from "next";
import Breadcrumbs from "@/components/site/Breadcrumbs";
import ArticleList from "@/components/site/ArticleList";
import { getArticlesByCategory, isReleased, ARTICLE_CATEGORY_INFO } from "@/lib/content/articles";
import { SITE_URL } from "@/lib/site";

const info = ARTICLE_CATEGORY_INFO["new-machine-news"];
const url = `${SITE_URL}${info.path}`;

export const metadata: Metadata = {
  title: info.label,
  description: info.description,
  alternates: { canonical: url },
};

export const revalidate = 3600;

export default function NewMachineNewsIndexPage() {
  const articles = getArticlesByCategory("new-machine-news");
  const upcoming = articles.filter((article) => !isReleased(article));
  const released = articles.filter((article) => isReleased(article));

  return (
    <>
      <Breadcrumbs items={[{ name: "トップ", href: "/" }, { name: info.label, href: info.path }]} />
      <h1 className="page-title">{info.label}</h1>
      <p className="section-note">{info.description}</p>
      {upcoming.length > 0 && <ArticleList articles={upcoming} />}
      {released.length > 0 && (
        <section aria-labelledby="released-heading">
          <h2 id="released-heading">導入済み</h2>
          <ArticleList articles={released} />
        </section>
      )}
      {articles.length === 0 && <p>現在公開中の新台NEWSはありません。</p>}
    </>
  );
}
