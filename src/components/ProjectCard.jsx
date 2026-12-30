import React from "react";

const marks = { studentcheck: "✳", gateprep: "G", connectjnv: "↗", "ticket-booking": "◈", smartroute: "⌁", "resume-analyser": "◎" };

export default function ProjectCard({ project, onPreview, index }) {
  return (
    <article className={`project-card project-card--${project.id}`}>
      <div className="project-card__art" aria-hidden="true">
        <span className="project-card__label">NEM WEB / {String(index + 1).padStart(2, "0")}</span>
        <span className="project-card__symbol">{marks[project.id] || "✳"}</span>
        <span className="project-card__art-caption">{project.category}</span>
        <span className="project-card__orbit project-card__orbit--one" />
        <span className="project-card__orbit project-card__orbit--two" />
      </div>
      <div className="project-card__body">
        <p className="eyebrow">{project.category}</p>
        <h3>{project.title}</h3>
        <p className="project-card__description">{project.description}</p>
        <div className="tag-list">{project.tags.map((tag) => <span className="tag" key={tag}>{tag}</span>)}</div>
        <div className="project-card__links">
          {project.github && <a href={project.github} target="_blank" rel="noreferrer">GitHub <span aria-hidden="true">↗</span></a>}
          {project.demo && <button type="button" onClick={() => onPreview(project)}>Try it <span aria-hidden="true">↗</span></button>}
        </div>
      </div>
    </article>
  );
}
