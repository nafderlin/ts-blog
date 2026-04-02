export interface PostFrontmatter {
  title: string;
  date: string;
  author: string;
  tags: string[];
  excerpt: string;
  published: boolean;
}

export interface Post {
  slug: string;
  frontmatter: PostFrontmatter;
  content: string;
  readingTime: number;
}

export interface PostSummary {
  slug: string;
  title: string;
  date: string;
  author: string;
  tags: string[];
  excerpt: string;
  readingTime: number;
}

export interface BlogConfig {
  title: string;
  description: string;
  author: string;
  postsPerPage: number;
}
