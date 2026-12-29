# Ramblr landing page

The website for Ramblr, an iPhone dictation keyboard. Plain HTML, CSS and JavaScript, no framework.

- `build.mjs` holds the copy and page layout. `src/` has the styles and the motion. `posts/` has the blog.
- Build: `node build.mjs`. It writes `docs/`, which GitHub Pages serves.
- New post: add a file to `posts/` like the one there, then build.
- When there's a domain: change `SITE` at the top of `build.mjs`, the `/ramblr-landing/` paths in the 404 page, and add the domain in the Pages settings.
