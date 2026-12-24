export const pipeline = [
  {
    label: "Build",
    tool: "GitHub Actions · Docker",
    text: "A multi-stage Docker build packages the workload and keeps build tooling out of the runtime image.",
  },
  {
    label: "Scan",
    tool: "Trivy",
    text: "Check the built image before release. Make the failure policy and any exceptions explicit.",
  },
  {
    label: "Deploy",
    tool: "Helm · Kubernetes",
    text: "Keep the rollout configuration in version control and use readiness checks before sending traffic to new pods.",
  },
  {
    label: "Verify",
    tool: "k6",
    text: "The evaluation plan compares failed requests and latency under a documented load before, during, and after a rollout.",
  },
] as const;

export const work = [
  {
    name: "PipelineForge",
    slug: "pipelineforge",
    group: "Infrastructure",
    tech: "Kubernetes · CI/CD",
    summary:
      "A GitOps reference workflow for building, scanning and rolling out container images.",
  },
  {
    name: "Revealr",
    slug: "revealr",
    group: "Infrastructure",
    tech: "Go · SQLite",
    summary:
      "Track services in an authorized network and compare what changed between inventories.",
  },
  {
    name: "OSA",
    slug: "osa",
    group: "Infrastructure",
    tech: "Go · Offline analysis",
    summary:
      "Analyze logs in an isolated environment using a single offline binary.",
  },
  {
    name: "MetroMind",
    slug: "metromind",
    group: "Applied AI",
    tech: "Docker · OCR",
    summary:
      "A hackathon project for searching transit documents with OCR and vector search.",
  },
  {
    name: "DevContext.AI",
    slug: "devcontext",
    group: "Applied AI",
    tech: "Repository analysis",
    summary:
      "Explore an unfamiliar codebase through an AI-assisted walkthrough.",
  },
  {
    name: "SortMail",
    slug: "sortmail",
    group: "Applied AI",
    tech: "Email workflows",
    summary:
      "An engineering project exploring AI-assisted triage for professional email.",
  },
  {
    name: "AXIOM OS",
    slug: "axiomos",
    group: "Applied AI",
    tech: "Local-first AI",
    summary:
      "A personal AI system designed to keep its workflows on the device.",
  },
  {
    name: "Dizzy",
    slug: "dizzy",
    group: "Applied AI",
    tech: "AI · Editable design",
    summary:
      "An all-in-one AI design workspace in development for interfaces, graphics, decks and brands with editable individual elements.",
  },
] as const;

export const skills = [
  {
    title: "Delivery & cloud",
    tech: "GitHub Actions · Docker · Trivy · Helm · Kubernetes · AWS",
    text: "I use versioned build and rollout configuration so changes are easier to trace and review.",
    proof: "PipelineForge case study",
    href: "/projects/pipelineforge",
  },
  {
    title: "Backend & systems",
    tech: "Go · Python · Java · Bash · SQL · Linux · TCP/IP",
    text: "I use Go to build tools for system visibility. Revealr stores inventory results in SQLite for comparison over time.",
    proof: "Revealr case study",
    href: "/projects/revealr",
  },
  {
    title: "Security & observability",
    tech: "Git · PostgreSQL · Wireshark · Burp Suite · Nmap",
    text: "I added four request-throughput metrics to SPQR and worked through maintainer review to get the change merged.",
    proof: "SPQR pull request",
    href: "https://github.com/pg-sharding/spqr/pull/1992",
  },
] as const;
