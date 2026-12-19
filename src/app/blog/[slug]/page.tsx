import Link from "next/link";
import { notFound } from "next/navigation";
import BlogWindow from "@/components/blog/BlogWindow";
import { listPosts, renderArticle } from "@/lib/blogs";

type Props = { params: Promise<{ slug: string }> };
export const dynamicParams = false;
export function generateStaticParams() {
  return listPosts().map(({ slug }) => ({ slug }));
}
export async function generateMetadata({ params }: Props) {
  const { slug } = await params;
  const post = listPosts().find((p) => p.slug === slug);
  if (!post) notFound();
  return {
    title: post.title + " · Vitthal Humbe",
    description: post.description,
    openGraph: {
      type: "article",
      title: post.title,
      description: post.description,
      publishedTime: post.date,
      authors: ["Vitthal Humbe"],
      tags: post.tags,
    },
  };
}
export default async function Article({ params }: Props) {
  const { slug } = await params;
  const posts = listPosts(),
    i = posts.findIndex((p) => p.slug === slug);
  if (i < 0) notFound();
  const post = posts[i],
    { headings, html } = renderArticle(post);
  return (
    <BlogWindow key={slug} post={post}>
      <article className="reading">
        <small>
          {post.category} · <time dateTime={post.date}>{post.date}</time> ·{" "}
          {post.minutes} min read
        </small>
        <h1>{post.title}</h1>
        <p className="byline">Vitthal Humbe</p>
        {!!headings.length && (
          <details>
            <summary>On this page</summary>
            {headings.map((h) => (
              <a key={h.id} href={"#" + h.id}>
                {h.title}
              </a>
            ))}
          </details>
        )}
        <div className="markdown" dangerouslySetInnerHTML={{ __html: html }} />
        <footer>
          {posts[i + 1] && (
            <Link href={"/blog/" + posts[i + 1].slug}>
              ← Older · {posts[i + 1].title}
            </Link>
          )}
          {posts[i - 1] && (
            <Link href={"/blog/" + posts[i - 1].slug}>
              Newer · {posts[i - 1].title} →
            </Link>
          )}
        </footer>
      </article>
    </BlogWindow>
  );
}
