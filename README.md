# Personal Blog with TypeScript

A minimal TypeScript blog. No framework overhead. Just Express, markdown, and types.

## Stack

- **TypeScript** with strict mode
- **Express** for routing
- **gray-matter** for frontmatter parsing
- **marked** for markdown rendering

## Project Structure

```
ts-blog/
├── src/
│   ├── index.ts          # Entry point
│   ├── routes/
│   │   └── blog.ts       # Route handlers
│   ├── types/
│   │   └── index.ts      # Shared interfaces
│   └── utils/
│       ├── posts.ts      # File system + markdown logic
│       └── templates.ts  # HTML rendering
├── posts/                # Your markdown posts go here
├── public/
│   └── css/style.css
├── package.json
└── tsconfig.json
```

## Getting Started

```bash
npm install
npm run dev
```

Visit `http://localhost:3000`

## Writing Posts

Create a `.md` file in `/posts` with this frontmatter:

```markdown
---
title: "Your Post Title"
date: "2025-01-01"
author: "Your Name"
tags: ["tag1", "tag2"]
excerpt: "A short description shown on the home page."
published: true
---

Your content here.
```

Set `published: false` to hide a draft.

## Routes

| Route | Description |
|---|---|
| `/` | Home, lists all published posts |
| `/post/:slug` | Individual post |
| `/tag/:tag` | Posts filtered by tag |

## Build for Production

```bash
npm run build
npm start
```
