import type { Metadata } from "next";
import "./globals.css";
import "./blog.css";
import Desktop from "@/components/desktop/Desktop";
import { listPosts } from "@/lib/blogs";

export const metadata: Metadata = {
  title: "Vitthal Humbe",
  description: "My personal portfolio website.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>
        <Desktop latest={listPosts()[0]} />
        {children}
      </body>
    </html>
  );
}
