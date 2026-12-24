# Content guide

All content lives in `content/` and is validated at build time by
`src/lib/schema.ts`. A validation error fails `pnpm build` with the file path
and the bad field, for example:

```
Invalid frontmatter in /path/content/posts/foo.mdx:
  - date: must be YYYY-MM-DD
```

Run `pnpm build` after editing content. The static site is exported to `out/`.
Run `pnpm test` to build with the acceptance-test year override, start the
static server, and run the Playwright checks (the content-mutation tests in
`tests/zz-content.spec.ts` rewrite `out/` themselves).

## Add a post

Create `content/posts/<slug>.mdx`. The file name becomes the URL:
`/posts/<slug>/`. Frontmatter is required unless marked optional:

```yaml
---
title: Tracing a model's prediction
date: 2026-12-22          # YYYY-MM-DD, UTC
author: Simulations       # shown as "Written by"
team: Simulations
topics: [Interpretability, Attribution graphs, Methods]
category: { label: Methods, color: blue }   # orange | blue | green
summary: A small worked example.
hero: { type: network, layers: [[150,310,470],[110,240,380,510],[310]] }
# hero: { type: image, src: /images/cover.png, alt: Cover description }
cover: /images/cover.png  # optional card/hero image
related: [other-post-slug] # optional; defaults to the two newest other posts
draft: false              # optional; true hides it from build output
---
```

Write the body in MDX. `##` headings are collected into the table of contents
with slugified ids. Supported components (`src/components/mdx/index.tsx`):
`<Intro>`, `<PullQuote>`, `<Reference>`, `<Figure caption="...">`,
`<AttributionGraph>`, `<CumulativeChart>`, `<DataTable>`, and `<HeroArt>`.
Display math uses `$$ ... $$`; inline math uses `$...$`. Both render as
MathJax SVG.

Drafts are excluded from `getAllPosts()`, from `/posts`, the home list, and
static generation, so a draft slug has no route.

## Add a project

Create `content/projects/<slug>.mdx`. The file name becomes `/projects/<slug>/`.

```yaml
---
title: Penrose
description: We built a black-hole ray tracer.
accent: orange      # orange | blue | green
order: 1            # lower numbers appear first
cover: /images/penrose.png   # optional
---
```

The home carousel, `/projects` grid and project article all read from this
folder. Project frontmatter has no date/team/topics, so its article meta rail
stays empty; the related rail lists other projects.

## Add a team member and role

Create or edit `content/team/<year>.yaml`:

```yaml
year: 2027
core:
  - name: Very Long Name yessss
    role: Lead            # optional; Lead = orange + star, Secretary = blue + pen,
                          # any other value = green pill
    email: name@example.com
    github: https://github.com/name
    linkedin: https://linkedin.com/in/name
    website: https://example.com
crew: []
```

Both `core` and `crew` lists require a `name`. Links are optional; only the
ones present appear in the member tray. Members with a role sort first within
their column. Years with no members still render as collapsed blocks; set
`defaultOpenYear` in `content/site.yaml` to choose which year opens on load
(default: newest).

## Add a figure

Inside a post body, wrap a figure component:

```mdx
<Figure caption="Figure 1. Caption shown below the figure.">
  <AttributionGraph
    inputs={['Grass', 'is', '…']}
    features={[
      { name: 'Plant context', value: 0.62 },
      { name: 'Color relation', value: 0.27 },
      { name: 'Completion cue', value: 0.11 },
    ]}
    output={{ name: 'green', value: 1 }}
  />
</Figure>
```

Other figure components:

```mdx
<CumulativeChart values={[0, 62, 89, 100]} />
<DataTable
  columns={['Rank', 'Feature', 'Contribution', 'Cumulative']}
  rows={[
    ['01', 'Plant context', '+0.62', '62%'],
    ['02', 'Color relation', '+0.27', '89%'],
    ['03', 'Completion cue', '+0.11', '100%'],
  ]}
/>
```

Figures are inline SVG components sized to 720px wide and scale down on
smaller screens. Array and object props are passed through MDX evaluation.
Do not wrap figures in custom HTML unless needed; `<Figure>` handles the
caption styling.

## Update contact links

Edit `content/site.yaml`. `contact.email` is required; each social entry needs
`label` and `href`. The seeded social URLs are `#` placeholders with TODOs.
