"use client";
import { useEffect, useRef, useState, type ReactNode } from "react";
import Link from "next/link";
import { useWindowDrag } from "@/hooks/useWindowDrag";
import { Pixel } from "../desktop/Retro";
import type { Post } from "@/lib/blogs";

function read(key: string) {
  try {
    return localStorage.getItem("blog:" + key) ?? "";
  } catch {
    return "";
  }
}
function save(key: string, value: string) {
  try {
    localStorage.setItem("blog:" + key, value);
  } catch {
    /* Reading still works without browser storage. */
  }
}
export function Library({ posts }: { posts: Post[] }) {
  const [filter, select] = useState("");
  const [query, search] = useState("");
  const [saved, onlySaved] = useState(false);
  const [marks, setMarks] = useState<Record<string, string>>({});
  useEffect(() => {
    const syncMarks = () => {
      const next: Record<string, string> = {};
      for (const p of posts)
        next[p.slug] = read("star:" + p.slug)
          ? "Saved"
          : read("read:" + p.slug)
            ? "Read"
            : "New";
      setMarks(next);
    };
    const frame = requestAnimationFrame(syncMarks);
    window.addEventListener("storage", syncMarks);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("storage", syncMarks);
    };
  }, [posts]);
  const result = posts.filter(
    (p) =>
      (!saved || marks[p.slug] === "Saved") &&
      (!filter || p.category === filter) &&
      [p.title, p.description, p.category, ...p.tags]
        .join(" ")
        .toLowerCase()
        .includes(query.trim().toLowerCase()),
  );
  return (
    <div className="library">
      <h1>Field notes</h1>
      <p>
        Vitthal Humbe · {posts.length}{" "}
        {posts.length === 1 ? "article" : "articles"} ·{" "}
        <a href="/blog/feed.xml">RSS</a>
      </p>
      <div className="blog-tools">
        <input
          type="search"
          aria-label="Search articles"
          placeholder="Search titles, summaries, tags…"
          value={query}
          onChange={(e) => search(e.target.value)}
        />
        <select
          aria-label="Category"
          value={filter}
          onChange={(e) => select(e.target.value)}
        >
          <option value="">All categories</option>
          {Array.from(new Set(posts.map((p) => p.category))).map((c) => (
            <option key={c}>{c}</option>
          ))}
        </select>
        <button aria-pressed={saved} onClick={() => onlySaved(!saved)}>
          ★ Saved
        </button>
      </div>
      {result.map((p) => (
        <Link key={p.slug} href={"/blog/" + p.slug} className="entry">
          <small>
            {p.date} · {p.category} · {p.minutes} min read
          </small>
          <h2>{p.title} ↗</h2>
          <p>{p.description}</p>
          <b>{marks[p.slug]}</b>
        </Link>
      ))}
      {!result.length && (
        <p role="status">
          {posts.length === 0
            ? "No published articles yet."
            : saved
              ? "No saved articles match this view."
              : "No matching articles. Try another search."}
        </p>
      )}
    </div>
  );
}

export default function BlogWindow({
  post,
  children,
}: {
  post?: Post;
  children: ReactNode;
}) {
  const [full, expand] = useState(!!post);
  const drag = useWindowDrag(full);
  const [size, resize] = useState(18);
  const [marked, mark] = useState(false);
  const [progress, update] = useState(0);
  const [copied, copy] = useState("");
  const panel = useRef<HTMLDivElement>(null);
  const scroll = useRef<HTMLDivElement>(null);
  const slug = post?.slug;
  useEffect(() => {
    panel.current?.focus({ preventScroll: true });
    if (!slug) return;
    const box = scroll.current!;
    const font = Number(read("font"));

    save("read:" + slug, "yes");
    const measure = () => {
      const length = box.scrollHeight - box.clientHeight;
      const ratio = length > 0 ? Math.min(1, box.scrollTop / length) : 1;
      update(ratio);
    };
    const record = () => {
      measure();
      save("position:" + slug, String(box.scrollTop));
    };
    const observer = new ResizeObserver(measure);
    observer.observe(box);
    observer.observe(box.firstElementChild!);
    const frame = requestAnimationFrame(() => {
      if (font >= 16 && font <= 26) {
        box.style.fontSize = font + "px";
        resize(font);
      }
      mark(!!read("star:" + slug));
      if (location.hash)
        document.getElementById(location.hash.slice(1))?.scrollIntoView();
      else box.scrollTop = Number(read("position:" + slug)) || 0;
      measure();
      box.addEventListener("scroll", record);
    });
    return () => {
      cancelAnimationFrame(frame);
      observer.disconnect();
      box.removeEventListener("scroll", record);
    };
  }, [slug]);
  async function share() {
    const url = location.origin + "/blog/" + slug;
    try {
      await navigator.clipboard.writeText(url);
      copy("Copied!");
    } catch {
      window.prompt("Copy this article URL", url);
    }
  }
  useEffect(() => {
    if (!copied) return;
    const timer = setTimeout(() => copy(""), 2000);
    return () => clearTimeout(timer);
  }, [copied]);
  function font(delta: number) {
    resize(size + delta);
    save("font", String(size + delta));
  }
  return (
    <div className="blog-layer">
      <div
        ref={panel}
        tabIndex={-1}
        style={drag.style}
        className={"blog-window bevel " + (full ? "expanded" : "")}
        role="dialog"
        aria-modal="true"
        aria-label="Blogs.exe"
        onKeyDown={(e) => {
          if (e.key === "Escape" && full) expand(false);
        }}
      >
        <div
          className="caption"
          {...drag.handle}
          onDoubleClick={(e) => {
            if (!(e.target as Element).closest("button,a")) expand(!full);
          }}
        >
          <Pixel name="book" />
          Blogs.exe
          <span />
          <button
            className="window-size"
            aria-label={full ? "Restore window" : "Maximize window"}
            onClick={() => expand(!full)}
          >
            {full ? "❐" : "□"}
          </button>
          <Link
            onPointerDown={(e) => e.stopPropagation()}
            className="close-blog"
            href="/"
            aria-label="Close blogs"
          >
            ×
          </Link>
        </div>
        {post && (
          <>
            <div className="reader-tools">
              <Link href="/blog">‹ All posts</Link>
              <button
                aria-label="Smaller text"
                disabled={size <= 16}
                onClick={() => font(-2)}
              >
                A−
              </button>
              <button
                aria-label="Larger text"
                disabled={size >= 26}
                onClick={() => font(2)}
              >
                A+
              </button>
              <button
                aria-pressed={marked}
                aria-label="Bookmark"
                onClick={() => {
                  save("star:" + slug, marked ? "" : "yes");
                  mark(!marked);
                }}
              >
                {marked ? "★" : "☆"}
              </button>
              <button onClick={share} aria-live="polite">
                {copied || "Copy link"}
              </button>
            </div>
            <progress aria-label="Reading progress" value={progress} max={1} />
          </>
        )}
        <div
          className="blog-scroll"
          tabIndex={0}
          ref={scroll}
          style={{ fontSize: size }}
        >
          {children}
        </div>
      </div>
    </div>
  );
}
