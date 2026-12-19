import { listPosts } from "@/lib/blogs";
export const dynamic = "force-static";
function escapeXML(text: string) {
  return text
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;");
}
export function GET() {
  const base =
    new URL(
      process.env.SITE_URL || "https://portfolio-five-swart-69.vercel.app",
    ).origin + "/blog";
  const items = listPosts()
    .map(
      (p) =>
        `<item><title>${escapeXML(p.title)}</title><link>${base}/${p.slug}</link><guid>${base}/${p.slug}</guid><description>${escapeXML(p.description)}</description><pubDate>${new Date(p.date).toUTCString()}</pubDate></item>`,
    )
    .join("");
  return new Response(
    `<?xml version="1.0" encoding="UTF-8"?><rss version="2.0"><channel><title>Vitthal Humbe · Blogs.exe</title><link>${base}</link><description>Engineering field notes</description>${items}</channel></rss>`,
    { headers: { "Content-Type": "application/rss+xml; charset=utf-8" } },
  );
}
