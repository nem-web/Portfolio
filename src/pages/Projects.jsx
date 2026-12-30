import React from "react";
import { projects } from "../constants";
import { ProjectCard } from "../Home";
import TransitionLink from "../components/TransitionLink";

export default function Projects() {
  return (
    <main>
      <section className="page-intro page-wrap">
        <p className="eyebrow">A COLLECTION OF BUILT THINGS</p>
        <h1>Projects<span className="serif-text">.</span></h1>
        <p className="page-intro__copy">A few things I’ve made to solve problems, learn by doing, or make a complicated idea easier to explore.</p>
      </section>
      <section className="projects-page page-wrap">
        <div className="section-heading section-heading--compact"><p className="eyebrow">SELECTED WORK</p><span className="muted">{String(projects.length).padStart(2, "0")} PROJECTS</span></div>
        <div className="project-grid">{projects.map((project, index) => <ProjectCard key={project.id} project={project} index={index} />)}</div>
        <div className="project-note"><span className="project-note__mark" aria-hidden="true">✳</span><p>Have a question about a project, or an idea you’d like to compare notes on?</p><TransitionLink className="text-link" to="/contact">Say hello <span>↗</span></TransitionLink></div>
      </section>
    </main>
  );
}
