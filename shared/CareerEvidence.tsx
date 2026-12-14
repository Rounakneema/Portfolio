import { reviewProjects, reviewSkills } from './career-evidence';

export function ProjectEvidence() {
    return (
        <ul className="rn-review-grid rn-review-projects">
            {reviewProjects.map(project => (
                <li key={project.name}>
                    <p className="rn-review-label">{project.track}</p>
                    <h3><a href={project.href}>{project.name}</a></h3>
                    <p>{project.summary}</p>
                    <p className="rn-review-note"><strong>What to review.</strong> {project.review}</p>
                    <a className="rn-review-link" href={project.artifact[1]}>{project.artifact[0]} <span aria-hidden="true">↗</span></a>
                </li>
            ))}
        </ul>
    );
}

export function SkillsEvidence() {
    return (
        <ul className="rn-review-grid rn-review-skills">
            {reviewSkills.map(skill => (
                <li key={skill.title}>
                    <h3>{skill.title}</h3>
                    <p className="rn-review-label">{skill.tools}</p>
                    <ul>{skill.practices.map(practice => <li key={practice}>{practice}</li>)}</ul>
                    <a className="rn-review-link" href={skill.proof[1]}>Evidence from {skill.proof[0]} <span aria-hidden="true">↗</span></a>
                </li>
            ))}
        </ul>
    );
}
