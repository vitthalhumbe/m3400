import { readFileSync, readdirSync } from "node:fs";
import { join } from "node:path";
import { parse } from "yaml";
import MarkdownIt from "markdown-it";
import hljs from "highlight.js";

export type Post = {
  slug: string;
  title: string;
  description: string;
  date: string;
  category: string;
  tags: string[];
  minutes: number;
};
const folder = join(process.cwd(), "content/blogs");
const markdown = new MarkdownIt({
  html: false,
  highlight(code, language) {
    return language && hljs.getLanguage(language)
      ? hljs.highlight(code, { language, ignoreIllegals: true }).value
      : "";
  },
});

function read(file: string) {
  const slug = file.slice(0, -3);
  const raw = readFileSync(join(folder, file), "utf8")
    .replace(/^\uFEFF/, "")
    .replace(/\r\n?/g, "\n");
  const match = raw.match(/^---\n([\s\S]*?)\n---[ \t]*\n([\s\S]*)$/);
  if (!match) throw Error(file + ": expected YAML between --- lines");
  const data = parse(match[1]);
  if (data?.draft === true) return null;
  if (!/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(slug))
    throw Error(file + ": use lowercase words separated by hyphens");
  const {
    title,
    description,
    date,
    category = "Notes",
    tags = [],
    draft = false,
  } = data ?? {};
  const body = match[2].trim();
  if (
    !body ||
    ![title, description, date, category].every(
      (v) => typeof v === "string" && v.trim(),
    ) ||
    draft !== false ||
    !Array.isArray(tags) ||
    tags.some((v) => typeof v !== "string")
  )
    throw Error(
      file + ": check title, description, date, category, tags, draft and body",
    );
  if (
    !/^\d{4}-\d\d-\d\d$/.test(date) ||
    !Number.isFinite(Date.parse(date)) ||
    new Date(date).toISOString().slice(0, 10) !== date
  )
    throw Error(file + ": invalid YYYY-MM-DD date");
  const meta: Post = {
    title,
    slug,
    description,
    date,
    category,
    tags,
    minutes: Math.ceil(body.split(/\s+/).length / 210),
  };
  return { meta, body };
}
export function listPosts() {
  return readdirSync(folder)
    .filter((file) => file.endsWith(".md"))
    .flatMap((file) => {
      const post = read(file);
      return post ? [post.meta] : [];
    })
    .sort(
      (a, b) => b.date.localeCompare(a.date) || a.slug.localeCompare(b.slug),
    );
}
export function renderArticle(post: Post) {
  const body = read(post.slug + ".md")!.body;
  const tokens = markdown.parse(body, {});
  const headings: { id: string; title: string }[] = [];
  for (const [index, token] of tokens.entries()) {
    if (token.type !== "heading_open" || token.tag !== "h2") continue;
    const title = tokens[index + 1].content;
    const id = "section-" + (headings.length + 1);
    token.attrSet("id", id);
    headings.push({ id, title });
  }
  return {
    headings,
    html: markdown.renderer.render(tokens, markdown.options, {}),
  };
}
