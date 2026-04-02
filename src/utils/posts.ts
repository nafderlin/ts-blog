import fs from "fs";
import path from "path";
import matter from "gray-matter";
import { marked } from "marked";
import type { Post, PostSummary, PostFrontmatter } from "../types";

const POSTS_DIR = path.join(process.cwd(), "posts");

function estimateReadingTime(content: string): number {
  const WORDS_PER_MINUTE = 200;
  const wordCount = content.trim().split(/\s+/).length;
  return Math.ceil(wordCount / WORDS_PER_MINUTE);
}

function parsePostFile(filename: string): Post | null {
  const fullPath = path.join(POSTS_DIR, filename);
  const raw = fs.readFileSync(fullPath, "utf-8");
  const { data, content } = matter(raw);

  const frontmatter = data as PostFrontmatter;

  if (!frontmatter.published) return null;

  const slug = filename.replace(/\.md$/, "");

  return {
    slug,
    frontmatter,
    content,
    readingTime: estimateReadingTime(content),
  };
}

export function getAllPosts(): PostSummary[] {
  const files = fs
    .readdirSync(POSTS_DIR)
    .filter((f) => f.endsWith(".md"));

  return files
    .map(parsePostFile)
    .filter((p): p is Post => p !== null)
    .sort(
      (a, b) =>
        new Date(b.frontmatter.date).getTime() -
        new Date(a.frontmatter.date).getTime()
    )
    .map(({ slug, frontmatter, readingTime }) => ({
      slug,
      title: frontmatter.title,
      date: frontmatter.date,
      author: frontmatter.author,
      tags: frontmatter.tags,
      excerpt: frontmatter.excerpt,
      readingTime,
    }));
}

export function getPostBySlug(slug: string): Post | null {
  const filename = `${slug}.md`;
  try {
    return parsePostFile(filename);
  } catch {
    return null;
  }
}

export function getPostsByTag(tag: string): PostSummary[] {
  return getAllPosts().filter((p) => p.tags.includes(tag));
}

export function renderMarkdown(content: string): string {
  return marked(content) as string;
}
