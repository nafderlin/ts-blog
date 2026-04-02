import type { BlogConfig, PostSummary } from "../types";

export const config: BlogConfig = {
  title: "The Blog",
  description: "Thoughts on code, design, and building things.",
  author: "AbuBakr",
  postsPerPage: 10,
};

function baseLayout(title: string, body: string): string {
  return `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>${title} | ${config.title}</title>
  <link rel="stylesheet" href="/css/style.css" />
</head>
<body>
  <header>
    <nav>
      <a href="/" class="logo">${config.title}</a>
      <a href="/about">About</a>
    </nav>
  </header>
  <main>${body}</main>
  <footer>
    <p>Abu Bakr (@nafderlin)</p>
  </footer>
</body>
</html>`;
}

export function renderHome(posts: PostSummary[]): string {
  const postList = posts
    .map(
      (p) => `
    <article class="post-card">
      <a href="/post/${p.slug}">
        <h2>${p.title}</h2>
      </a>
      <div class="meta">
        <span>${p.date}</span>
        <span>${p.readingTime} min read</span>
        <span>${p.tags.map((t) => `<a href="/tag/${t}" class="tag">${t}</a>`).join("")}</span>
      </div>
      <p>${p.excerpt}</p>
      <a href="/post/${p.slug}" class="read-more">Read more &rarr;</a>
    </article>`
    )
    .join("\n");

  const body = `
    <section class="hero">
      <h1>${config.title}</h1>
      <p>${config.description}</p>
    </section>
    <section class="posts">${postList}</section>`;

  return baseLayout("Home", body);
}

export function renderPost(
  title: string,
  date: string,
  author: string,
  tags: string[],
  readingTime: number,
  htmlContent: string
): string {
  const tagLinks = tags
    .map((t) => `<a href="/tag/${t}" class="tag">${t}</a>`)
    .join(" ");

  const body = `
    <article class="post">
      <header class="post-header">
        <h1>${title}</h1>
        <div class="meta">
          <span>${date}</span>
          <span>by ${author}</span>
          <span>${readingTime} min read</span>
          <span>${tagLinks}</span>
        </div>
      </header>
      <div class="post-body">${htmlContent}</div>
    </article>`;

  return baseLayout(title, body);
}

export function renderTagPage(tag: string, posts: PostSummary[]): string {
  const postList = posts
    .map(
      (p) => `
    <article class="post-card">
      <a href="/post/${p.slug}"><h2>${p.title}</h2></a>
      <div class="meta"><span>${p.date}</span> &bull; <span>${p.readingTime} min read</span></div>
      <p>${p.excerpt}</p>
    </article>`
    )
    .join("\n");

  const body = `
    <section>
      <h1>Tag: <span class="tag">${tag}</span></h1>
      ${postList}
    </section>`;

  return baseLayout(`#${tag}`, body);
}

export function renderNotFound(): string {
  return baseLayout(
    "404",
    `<section class="error">
      <h1>404</h1>
      <p>This page does not exist.</p>
      <a href="/">Go home</a>
    </section>`
  );
}

