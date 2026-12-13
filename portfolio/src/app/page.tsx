import Image from "next/image";
import {
  ArrowDown,
  ArrowRight,
  ArrowUpRight,
  ChevronDown,
  Download,
  GitPullRequest,
  Mail,
  Network,
  Server,
  ChartNoAxesCombined,
  Phone,
  ShieldCheck,
} from "lucide-react";
import {
  PipelineWalkthrough,
  ProjectArchive,
} from "@/components/portfolio/guide/Explore";
import { skills } from "@/components/portfolio/guide/data";
import styles from "@/components/portfolio/guide/guide.module.css";

export const metadata = {
  title: "Rounak Neema | DevOps and Cloud Candidate Profile",
  description:
    "Résumé, projects and availability for Rounak Neema, a final-year NMIMS student seeking a six-month DevOps, cloud or SRE internship in India.",
  alternates: { canonical: "https://rounakneema.in/portfolio" },
};

const tools = [
  {
    name: "CIDR calculator",
    description: "Check the address range and usable hosts for an IPv4 subnet.",
    example:
      "192.0.2.16/28 spans 16 addresses. The usual usable host range is 192.0.2.17 through 192.0.2.30.",
    icon: Network,
    href: "/tools/cidr-calculator",
  },
  {
    name: "Kubernetes RBAC viewer",
    description:
      "Trace sample role bindings to see what a Kubernetes subject can access.",
    example:
      "A RoleBinding can let a deployment service account list pods in its namespace without granting cluster-wide access.",
    icon: ShieldCheck,
    href: "/tools/kubernetes-rbac-viewer",
  },
  {
    name: "Log anomaly visualizer",
    description: "See how a burst of events stands out against a baseline.",
    example:
      "A minute with 40 events looks different when the previous minutes each had around 5. Compare the spike with its baseline before drawing conclusions.",
    icon: ChartNoAxesCombined,
    href: "/tools/log-anomaly-visualizer",
  },
];

const sections = [
  ["Work", "#work"],
  ["Skills", "#skills"],
  ["Tools", "#tools"],
  ["Freelance", "#freelance"],
  ["Contact", "#contact"],
] as const;

export default function PortfolioPage() {
  return (
    <div className={styles.page}>
      <a href="#main" className={styles.skip}>
        Skip to portfolio
      </a>
      <header className={styles.header}>
        <div className={`${styles.shell} ${styles.navLayout}`}>
          <a
            className={styles.brand}
            href="/"
            aria-label="Rounak Neema homepage"
          >
            <span>RN.</span> Rounak Neema
          </a>
          <nav className={styles.nav} aria-label="Portfolio sections">
            {sections.map(([label, href]) => (
              <a href={href} key={href}>
                {label}
              </a>
            ))}
          </nav>
          <details className={styles.resume}>
            <summary>
              <Download size={15} aria-hidden="true" /> Résumé{" "}
              <ChevronDown size={14} aria-hidden="true" />
            </summary>
            <div>
              <a href="/portfolio/resume-sre.pdf" download>
                DevOps / SRE <Download size={15} aria-hidden="true" />
              </a>
              <a href="/portfolio/resume-cybersec.pdf" download>
                Cybersecurity <Download size={15} aria-hidden="true" />
              </a>
            </div>
          </details>
        </div>
      </header>
      <main id="main" tabIndex={-1} className={styles.shell}>
        <section className={styles.hero} aria-labelledby="portfolio-title">
          <div>
            <p className={styles.kicker}>
              Rounak Neema <span aria-hidden="true">/</span> DevOps &amp; cloud
              engineering
            </p>
            <h1 id="portfolio-title">
              I make deployments <em>boring.</em>
            </h1>
            <p className={styles.lede}>
              I build CI/CD pipelines, cloud projects and Go tools that make
              systems easier to ship and understand.
            </p>
            <div className={styles.heroActions}>
              <a href="#work" className={styles.primary}>
                See my work <ArrowDown size={17} aria-hidden="true" />
              </a>
              <a href="#contact" className={styles.secondary}>
                Get in touch <ArrowUpRight size={17} aria-hidden="true" />
              </a>
            </div>
          </div>
          <aside className={styles.profile} aria-label="Hiring information">
            <div className={styles.portrait}>
              <Image
                src="/portfolio/me.jpg"
                alt="Rounak Neema"
                width={3106}
                height={3728}
                priority
              />
              <span>
                <i aria-hidden="true" /> Open to internships
              </span>
            </div>
            <div className={styles.profileBody}>
              <p>
                <strong>Final-year B.Tech, Computer Science</strong>
              </p>
              <p>NMIMS · June 2027</p>
              <p>
                Open to a six-month internship · Willing to relocate across
                India
              </p>
            </div>
          </aside>
        </section>

        <ul
          className={styles.proof}
          aria-label="Selected engineering highlights"
        >
          <li>
            <Server size={20} aria-hidden="true" />
            <a href="/projects/pipelineforge">
              <strong>PipelineForge</strong>
              <span>Kubernetes delivery project</span>
            </a>
          </li>
          <li>
            <GitPullRequest size={20} aria-hidden="true" />
            <a href="#open-source">
              <strong>4 router metrics</strong>
              <span>Merged into SPQR</span>
            </a>
          </li>
          <li>
            <ShieldCheck size={20} aria-hidden="true" />
            <div>
              <strong>1st at Techfest</strong>
              <span>Capture the Flag competition</span>
            </div>
          </li>
        </ul>

        <section
          id="work"
          className={styles.section}
          aria-labelledby="work-title"
        >
          <p className={styles.kicker}>Selected work</p>
          <h2 id="work-title">From commit to cluster.</h2>
          <div className={styles.feature}>
            <div className={styles.featureText}>
              <p className={styles.kicker}>Feature project · In progress</p>
              <h3>PipelineForge</h3>
              <p>
                I built a CI/CD reference project that makes it easier to see
                which image ran, what checks it passed, and what configuration
                went into the rollout.
              </p>
              <a href="/projects/pipelineforge" className={styles.textLink}>
                Read the case study{" "}
                <ArrowUpRight size={17} aria-hidden="true" />
              </a>
            </div>
            <PipelineWalkthrough />
          </div>
          <article id="open-source" className={styles.contribution}>
            <div className={styles.iconBox}>
              <GitPullRequest size={23} aria-hidden="true" />
            </div>
            <div>
              <p className={styles.kicker}>Open source · Merged PR #1992</p>
              <h3>Four new metrics for a PostgreSQL router</h3>
              <p>
                I added request-throughput metrics to the SPQR console and
                revised the patch through maintainer review.
              </p>
            </div>
            <a
              className={styles.textLink}
              href="https://github.com/pg-sharding/spqr/pull/1992"
            >
              Read the merged PR <ArrowUpRight size={17} aria-hidden="true" />
            </a>
          </article>
          <div className={styles.archive}>
            <div className={styles.sectionHeading}>
              <h3>Project archive</h3>
              <a className={styles.textLink} href="/projects">
                Visit the projects hub{" "}
                <ArrowUpRight size={17} aria-hidden="true" />
              </a>
            </div>
            <ProjectArchive />
          </div>
        </section>

        <section
          id="skills"
          className={styles.section}
          aria-labelledby="skills-title"
        >
          <p className={styles.kicker}>Skills</p>
          <h2 id="skills-title">Skills with receipts.</h2>
          <div className={styles.skillGrid}>
            {skills.map((skill) => (
              <article key={skill.title}>
                <h3>{skill.title}</h3>
                <p className={styles.skillTech}>{skill.tech}</p>
                <p>{skill.text}</p>
                <a href={skill.href} className={styles.textLink}>
                  {skill.proof} <ArrowUpRight size={16} aria-hidden="true" />
                </a>
              </article>
            ))}
          </div>
        </section>

        <section
          id="tools"
          className={styles.section}
          aria-labelledby="tools-title"
        >
          <div className={styles.sectionHeading}>
            <div>
              <p className={styles.kicker}>Engineering tools</p>
              <h2 id="tools-title">Try a tool.</h2>
            </div>
            <a className={styles.textLink} href="/tools">
              All tools <ArrowUpRight size={17} aria-hidden="true" />
            </a>
          </div>
          <div className={styles.toolGrid}>
            {tools.map(({ name, description, example, href, icon: Icon }) => (
              <article key={href}>
                <span className={styles.iconBox}>
                  <Icon size={21} aria-hidden="true" />
                </span>
                <h3>{name}</h3>
                <p>{description}</p>
                <details className={styles.example}>
                  <summary>
                    Show an example <ChevronDown size={14} aria-hidden="true" />
                  </summary>
                  <p>{example}</p>
                </details>
                <a className={styles.textLink} href={href}>
                  Open tool <ArrowRight size={16} aria-hidden="true" />
                </a>
              </article>
            ))}
          </div>
        </section>

        <section
          id="freelance"
          className={styles.freelance}
          aria-labelledby="freelance-title"
        >
          <div>
            <p className={styles.kicker}>Freelance</p>
            <h2 id="freelance-title">Have a build in mind?</h2>
            <p>
              Tell me what you’re trying to ship, where you’re stuck and when
              you need it. I take on custom software and DevSecOps work.
            </p>
          </div>
          <div className={styles.serviceLinks}>
            <a href="/freelance/software-development">
              Software development <ArrowUpRight size={17} aria-hidden="true" />
            </a>
            <a href="/freelance/devsecops">
              DevSecOps <ArrowUpRight size={17} aria-hidden="true" />
            </a>
            <a href="/freelance">
              All services <ArrowUpRight size={17} aria-hidden="true" />
            </a>
          </div>
        </section>

        <section
          id="contact"
          className={styles.contact}
          aria-labelledby="contact-title"
        >
          <div>
            <p className={styles.kicker}>
              <Phone size={15} aria-hidden="true" /> Contact
            </p>
            <h2 id="contact-title">Let’s talk.</h2>
            <p>
              I’m looking for a six-month DevOps, cloud or SRE internship in
              India. For a hiring conversation or a project inquiry, email me or
              use the contact form.
            </p>
          </div>
          <div className={styles.contactLinks}>
            <a
              className={styles.primary}
              href="mailto:rounakneema414@gmail.com"
            >
              <Mail size={17} aria-hidden="true" /> Email me
            </a>
            <a className={styles.secondary} href="/contact">
              Contact form <ArrowUpRight size={17} aria-hidden="true" />
            </a>
          </div>
        </section>
      </main>
      <footer className={`${styles.shell} ${styles.footer}`}>
        <span>Rounak Neema</span>
        <nav aria-label="More from Rounak">
          <a href="https://github.com/rounakneema">GitHub</a>
          <a href="https://www.linkedin.com/in/Rnks23">LinkedIn</a>
          <a href="/blog">Writing</a>
          <a href="#main">Back to top ↑</a>
        </nav>
      </footer>
    </div>
  );
}
