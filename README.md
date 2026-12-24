# Rounak Neema · Portfolio

The source for my engineering portfolio, writing, browser tools, and eight project showcases. Start with a case study to see the problem, my role, and how the work was checked. Follow its project site for architecture and reference material.

[Visit the site](https://rounakneema.in/) · [Review my work](https://rounakneema.in/hire) · [Read the journal](https://rounakneema.in/blog) · [GitHub profile](https://github.com/Rounakneema)

## Explore the site

<details open>
<summary><strong>Review the portfolio or hiring material</strong></summary>

- [Portfolio](https://rounakneema.in/portfolio) covers my skills, experience, and selected work.
- [Hiring overview](https://rounakneema.in/hire) gathers work samples and internship information for hiring teams.
- [Open source](https://rounakneema.in/open-source) links to upstream work, including my [merged SPQR contribution](https://github.com/pg-sharding/spqr/pull/1992).

</details>

<details>
<summary><strong>Explore the eight projects</strong></summary>

| Project | What it explores | Case study | Project site |
| --- | --- | --- | --- |
| PipelineForge | Repeatable builds and local Kubernetes delivery | [Read](https://rounakneema.in/projects/pipelineforge) | [Explore](https://pipelineforge.rounakneema.in/) |
| Revealr | Inventory for networks you own or manage | [Read](https://rounakneema.in/projects/revealr) | [Explore](https://revealr.rounakneema.in/) |
| MetroMind | Document discovery for a metro operations team | [Read](https://rounakneema.in/projects/metromind) | [Explore](https://metromind.rounakneema.in/) |
| OSA | Offline log review and anomaly triage | [Read](https://rounakneema.in/projects/osa) | [Explore](https://osa.rounakneema.in/) |
| SortMail | Inbox triage, summaries, and follow-up | [Read](https://rounakneema.in/projects/sortmail) | [Explore](https://sortmail.rounakneema.in/) |
| DevContext | Evidence-backed context for code and engineering review | [Read](https://rounakneema.in/projects/devcontext) | [Explore](https://devcontext.rounakneema.in/) |
| AXIOM OS | A local-first desktop assistant concept | [Read](https://rounakneema.in/projects/axiomos) | [Explore](https://axiomos.rounakneema.in/) |
| Dizzy | All-in-one AI design workspace with element-level generation and editing (in development) | [Read](https://rounakneema.in/projects/dizzy) | [Explore](https://dizzy.rounakneema.in/) |

</details>

<details>
<summary><strong>Read, experiment, or start a conversation</strong></summary>

- [Engineering Notes](https://rounakneema.in/blog) covers infrastructure, systems, and research. Start with the [Go container runtime comparison](https://rounakneema.in/blog/posts/distroless-docker-go-apps).
- [Browser tools](https://rounakneema.in/tools) include a CIDR calculator, a Kubernetes RBAC viewer, and a log anomaly visualizer.
- [Freelance engineering](https://rounakneema.in/freelance) and [contact](https://rounakneema.in/contact) are the starting points for custom work.

</details>

## Repository map

| Directory | Public surface |
| --- | --- |
| [`web/`](web/) | Main domain, project case studies, hiring, open source, freelance, tools, and contact |
| [`portfolio/`](portfolio/) | Portfolio at `/portfolio` |
| [`blog/`](blog/) | Journal at `/blog`, with Markdown articles in [`blog/content/posts/`](blog/content/posts/) |
| [`project-sites/`](project-sites/) | The eight project subdomains, including their overviews and reference pages |
| [`shared/`](shared/) | Shared site components and SEO identity |
| [`scripts/`](scripts/) | Main-domain build assembly and SEO checks |

The [main Vercel configuration](vercel.json) builds three Next.js static exports and assembles them in `api/static`. The project subdomains use a separate Vercel deployment rooted at `project-sites/`. Its [host routing](project-sites/src/proxy.ts) maps requests to the correct project. Local and preview URLs use a project prefix such as `/pipelineforge/architecture`. The public equivalent is [`pipelineforge.rounakneema.in/architecture`](https://pipelineforge.rounakneema.in/architecture).

## Run locally

Use Node.js 22 or later and npm. Run the app you’re editing from the repository root.

```sh
npm --prefix web ci
npm --prefix web run dev
```

Use the same two commands with `blog`, `portfolio`, or `project-sites` in place of `web`. On the local server, open `/` for `web`, `/blog` for `blog`, `/portfolio` for `portfolio`, or `/pipelineforge` for a project-site example. To run several at once, pass a different port to each app with `npm --prefix <app> run dev -- --port <port>`.

### Check a release

Build the main-domain exports and validate the routes covered by the SEO check.

```sh
node scripts/build-all.js
node scripts/verify-seo.mjs
```

Build the project-site deployment separately. Its build runs the canonical-host tests.

```sh
npm --prefix project-sites ci
npm --prefix project-sites run build
```

When changing a public route, verify its navigation, canonical URL, sitemap entry, and redirects on the corresponding deployment. For project reference routes, check both the preview path and the public subdomain.
