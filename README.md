# Personal Portfolio website 

Standard portfolios are boring. When it came time to showcase my work, I wanted recruiters to actually experience my software engineering skills, not just read a bulleted list. So, I built a web-based Operating System from scratch. \n\nUnder the hood, it’s powered by Next.js, TypeScript, and Tailwind, with Framer Motion handling the physics. But on the surface, it functions like a real desktop. I engineered a custom window manager with complex Z-index tracking, a smooth macOS-style dock, and native-feeling applications. You can open up my 'Credentials' app to see my education, open the 'Mission 34' terminal to read my project docs, or check out my 'Hobbies' in a sleek bento-box widget. It was a massive challenge in state management, but the result is a digital space that truly feels like mine.

## Publishing articles in Blogs.exe

1. Copy `content/blogs/template.md` to a new file in the same directory, for example `content/blogs/why-llvm.md`.
2. Set the title, one-sentence description and publication date (YYYY-MM-DD). Category and tags are optional. Quote titles containing colons. Use Markdown below the second `---`. Use `##` headings for the table of contents. Place images under `public/blogs/` and reference them as `![alt text](/blogs/example.png)`.
3. Set `draft: false` to publish. The flag controls visibility. Dates control sorting only. Future dates do not schedule publication. Draft files are still visible to anyone who can read the repository.
4. Run `npm run build` and `npm start` to preview, or use `npm run dev` while writing. Check `/blog` and `/blog/why-llvm`. Keep the filename stable after sharing. Renaming it changes the URL.
5. Commit the article and any images when ready. Push to the production branch if automatic Git deployments are configured, or rebuild and redeploy manually. No database or API is required.

The newest published article appears on the desktop sticky note. Equal dates sort by filename. Each article gets static HTML, share metadata and an entry in `/blog/feed.xml`. Set SITE_URL to the public site origin at build time if moving from the existing Vercel domain. Copy link uses the current site's origin, so copy from the deployed website for public sharing. Bookmarks, font size and reading position stay in the reader's browser.

Review the two starter articles before publishing. To hide either, add `draft: true` inside its front matter. Raw HTML is disabled and language-labelled fenced code blocks support syntax highlighting.
