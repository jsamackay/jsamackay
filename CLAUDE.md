# jsamackay — Personal Site

Astro 5 static site with Tailwind v4. Served via nginx (prod) or Astro dev server (dev), behind Traefik at `https://jsamackay.local.com`.

## Commands

```bash
# Dev (hot reload via Traefik)
docker compose -f docker-compose.yml -f docker-compose.dev.yml up -d

# View logs
docker logs -f jsamackay

# Prod build
docker compose up -d --build

# Stop
docker compose down
```

## Adding a Blog Post

1. Create `src/content/blog/my-post-title.md`
2. Add frontmatter:

```markdown
---
title: "My Post Title"
description: "One sentence description."
pubDate: 2026-03-11
tags: ["tag1", "tag2"]
draft: false
---

Post content here...
```

The filename (without `.md`) becomes the URL slug: `/blog/my-post-title`.

Set `draft: true` to hide from listings without deleting.

## Adding a Project

1. Create `src/content/projects/my-project.md`
2. Add frontmatter:

```markdown
---
title: "My Project"
description: "Short description."
status: active          # active | wip | archived
repo: https://github.com/jsamackay/my-project
url: https://my-project.local.com    # optional live URL
tech: ["Python", "Docker"]
featured: true          # show on home page
pubDate: 2026-03-11
---

Longer description, motivation, implementation notes...
```

## Adding an Experiment

**Inline (no backend):** Create `src/pages/experiments/my-thing.astro`. It auto-routes to `/experiments/my-thing`. Use `<script>` tags for vanilla JS or Astro component islands.

**Proxied (separate container):**
1. Add Traefik labels to the container:
```yaml
labels:
  - "traefik.enable=true"
  - "traefik.http.routers.myexp.rule=Host(`jsamackay.local.com`) && PathPrefix(`/experiments/myexp`)"
  - "traefik.http.middlewares.myexp-strip.stripprefix.prefixes=/experiments/myexp"
  - "traefik.http.routers.myexp.middlewares=myexp-strip"
  - "traefik.http.routers.myexp.tls=true"
```
2. Register it in the `experiments` array in `src/pages/experiments/index.astro`.

## File Structure

```
src/
├── content.config.ts      # collection schemas — edit to add fields
├── content/
│   ├── blog/              # .md blog posts
│   └── projects/          # .md project entries
├── layouts/
│   ├── BaseLayout.astro   # HTML shell, nav, footer
│   └── PostLayout.astro   # blog/project post wrapper
├── components/
│   ├── Nav.astro
│   ├── Footer.astro
│   ├── BlogCard.astro
│   └── ProjectCard.astro
├── pages/
│   ├── index.astro        # home (hero + recent posts + featured projects)
│   ├── about.astro        # edit your bio here
│   ├── contact.astro      # edit your contact info here
│   ├── blog/
│   ├── projects/
│   └── experiments/
└── styles/
    └── global.css         # Tailwind v4 @theme tokens + base styles
```

## Design Tokens

Defined in `src/styles/global.css` via `@theme {}`. Use as Tailwind utilities:

| Token | Value | Tailwind class |
|-------|-------|----------------|
| `--color-bg` | `#0d0d0d` | `bg-bg`, `text-bg` |
| `--color-surface` | `#141414` | `bg-surface` |
| `--color-elevated` | `#1a1a1a` | `bg-elevated` |
| `--color-accent` | `#00ff41` | `text-accent`, `bg-accent`, `border-accent` |
| `--color-accent-dim` | `#00cc33` | `text-accent-dim` |
| `--color-text` | `#e0e0e0` | `text-text` |
| `--color-muted` | `#808080` | `text-muted` |
| `--color-border` | `#2a2a2a` | `border-border` |
