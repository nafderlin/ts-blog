import { Router } from "express";
import type { Request, Response } from "express";
import {
  getAllPosts,
  getPostBySlug,
  getPostsByTag,
  renderMarkdown,
} from "../utils/posts";
import {
  renderHome,
  renderPost,
  renderTagPage,
  renderNotFound,
  renderAbout,
} from "../utils/templates";

const router = Router();

router.get("/", (_req: Request, res: Response) => {
  const posts = getAllPosts();
  res.send(renderHome(posts));
});

router.get("/post/:slug", (req: Request, res: Response) => {
  const post = getPostBySlug(req.params.slug);

  if (!post) {
    res.status(404).send(renderNotFound());
    return;
  }

  const html = renderMarkdown(post.content);
  res.send(
    renderPost(
      post.frontmatter.title,
      post.frontmatter.date,
      post.frontmatter.author,
      post.frontmatter.tags,
      post.readingTime,
      html,
    ),
  );
});

router.get("/tag/:tag", (req: Request, res: Response) => {
  const posts = getPostsByTag(req.params.tag);
  res.send(renderTagPage(req.params.tag, posts));
});

router.get("/about", (_req: Request, res: Response) => {
  res.send(renderAbout());
});

export default router;
