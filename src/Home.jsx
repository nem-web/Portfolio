import React from "react";
import { projects } from "./constants";
import TransitionLink from "./components/TransitionLink";

const projectCopy = {
  0: "A ticket booking project designed to keep seat availability accurate when many people are booking at once.",
  1: "An interactive way to explore how pathfinding algorithms move through a map and find a route.",
  2: "An experiment in comparing resume details with the requirements in a job description.",
};

function ProjectCard({ project, index }) {
  const tones = ["coral", "blue", "gold"];
  const symbols = ["↗", "⌁", "◎"];
  const captions = ["A more reliable way to book", "Paths made visible", "Making a first review easier"];
  return (
    <article className={`project-card project-card--tone-${tones[index % tones.length]}`}>
      <div className="project-card__art" aria-hidden="true">
        <span className="project-card__label">NEM WEB / 0{index + 1}</span>
        <span className="project-card__symbol">{symbols[index % symbols.length]}</span>
        <span className="project-card__art-caption">{captions[index % captions.length]}</span>
      </div>
      <div className="project-card__body">
        <p className="eyebrow">PROJECT / 0{index + 1}</p>
        <h3>{project.title}</h3>
        <p className="project-card__description">{projectCopy[project.id] || project.description}</p>
        <div className="tag-list">{project.tags.slice(0, 4).map((tag) => <span className="tag" key={tag}>{tag}</span>)}</div>
        <div className="project-card__links">
          <a href={project.github} target="_blank" rel="noreferrer">Source <span aria-hidden="true">↗</span></a>
          {project.webapp && project.webapp !== "#" && <a href={project.webapp} target="_blank" rel="noreferrer">Try it <span aria-hidden="true">↗</span></a>}
        </div>
      </div>
    </article>
  );
}

export { ProjectCard };

export default function Home() {
  return (
    <main>
      <section className="home-hero page-wrap">
        <p className="eyebrow eyebrow--status"><span className="status-dot" /> A SMALL CORNER OF THE INTERNET BY NEM</p>
        <h1>Useful things.<br /><span className="serif-text">Curious ideas.</span></h1>
        <div className="home-hero__bottom">
          <p>A growing collection of projects, experiments, and thoughts worth making real. Look around and see what catches your eye.</p>
          <TransitionLink className="round-link" to="/projects" aria-label="Explore projects">↘</TransitionLink>
        </div>
        <p className="home-hero__note">MADE WITH CURIOSITY <span>·</span> SHARED WITH PURPOSE</p>
      </section>
      <section className="featured-section page-wrap">
        <div className="section-heading">
          <div><p className="eyebrow">THE WORK</p><h2>Things you can <span className="serif-text">explore.</span></h2></div>
          <TransitionLink className="text-link" to="/projects">All projects <span>↗</span></TransitionLink>
        </div>
        <div className="project-grid">{projects.slice(0, 2).map((project, index) => <ProjectCard project={project} index={index} key={project.id} />)}</div>
      </section>
      <section className="ideas-band">
        <div className="page-wrap ideas-band__inner">
          <div><p className="eyebrow">IN THE NOTEBOOK</p><h2>Not every idea<br />starts as a <span className="serif-text">finished thing.</span></h2></div>
          <div className="ideas-band__aside"><p>Some start with a question, a small annoyance, or a “what if?”. This is where those beginnings get room to grow.</p><TransitionLink className="text-link" to="/ideas">Visit the ideas page <span>↗</span></TransitionLink></div>
        </div>
      </section>
      <section className="closing-cta page-wrap"><p className="eyebrow">HAVE SOMETHING IN MIND?</p><h2>Let’s make something <span className="serif-text">useful.</span></h2><TransitionLink className="button button--dark" to="/contact">Get in touch <span>↗</span></TransitionLink></section>
    </main>
  );
}
