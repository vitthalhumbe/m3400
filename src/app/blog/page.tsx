import BlogWindow, { Library } from "@/components/blog/BlogWindow";
import { listPosts } from "@/lib/blogs";
export const metadata = {
  title: "Blogs.exe · Vitthal Humbe",
  description: "Engineering articles on compilers, software and the web.",
};
export default function Blog() {
  return (
    <BlogWindow>
      <Library posts={listPosts()} />
    </BlogWindow>
  );
}
