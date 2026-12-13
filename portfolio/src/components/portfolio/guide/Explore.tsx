"use client";

import { useState } from "react";
import { ArrowUpRight, CheckCircle2 } from "lucide-react";
import { pipeline, work } from "./data";
import styles from "./guide.module.css";

const filters = ["All projects", "Infrastructure", "Applied AI"] as const;
const pipelineNotes = [
  "Build environments have trust issues.",
  "The image gets inspected before it gets invited.",
  "Good rollouts leave a paper trail.",
  "“It felt fast” is a terrible benchmark.",
];

export function PipelineWalkthrough() {
  const [selected, select] = useState(0);
  const step = pipeline[selected];

  return (
    <div className={styles.walkthrough}>
      <div className={styles.walkthroughTitle}>
        <CheckCircle2 size={17} aria-hidden="true" /> Kubernetes delivery
        walkthrough
      </div>
      <div className={styles.steps} role="group" aria-label="Pipeline stages">
        {pipeline.map((stage, index) => (
          <button
            key={stage.label}
            type="button"
            aria-pressed={index === selected}
            onClick={() => select(index)}
          >
            <span aria-hidden="true">{String(index + 1).padStart(2, "0")}</span>
            {stage.label}
          </button>
        ))}
      </div>
      <div className={styles.stepDetail} aria-live="polite" aria-atomic="true">
        <p className={styles.kicker}>{step.tool}</p>
        <p>{step.text}</p>
        <p className={styles.pipelineNote}>{pipelineNotes[selected]}</p>
      </div>
    </div>
  );
}

export function ProjectArchive() {
  const [filter, select] = useState<(typeof filters)[number]>("All projects");
  const matches = work.filter(
    (project) => filter === "All projects" || project.group === filter,
  );

  return (
    <div>
      <div className={styles.filterRow}>
        <div
          className={styles.filters}
          role="group"
          aria-label="Filter projects"
        >
          {filters.map((name) => (
            <button
              type="button"
              key={name}
              aria-pressed={filter === name}
              onClick={() => select(name)}
            >
              {name}
            </button>
          ))}
        </div>
        <p role="status">
          {matches.length} {matches.length === 1 ? "project" : "projects"}
        </p>
      </div>
      <ul className={styles.archiveGrid}>
        {matches.map((project) => (
          <li key={project.slug}>
            <a href={`/projects/${project.slug}`} className={styles.project}>
              <div>
                <h3>{project.name}</h3>
                <p className={styles.projectTech}>{project.tech}</p>
              </div>
              <ArrowUpRight
                size={19}
                className={styles.projectArrow}
                aria-hidden="true"
              />
              <p className={styles.projectSummary}>{project.summary}</p>
            </a>
          </li>
        ))}
      </ul>
    </div>
  );
}
