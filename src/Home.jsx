import React, { useState } from "react";
import { projects } from "./projectData";
import ProjectCard from "./components/ProjectCard";
import ProjectPreview from "./components/ProjectPreview";
import TransitionLink from "./components/TransitionLink";

export default function Home() {
  const [previewProject, setPreviewProject] = useState(null);
  return (
    <main>
      <section className="home-hero page-wrap">
        <div className="home-hero__copy">
          <p className="eyebrow eyebrow--status"><span className="status-dot" /> PROJECTS, IDEAS & THINGS IN MOTION</p>
          <h1>Build a little<br /><span className="serif-text">wonder.</span></h1>
          <p className="home-hero__lead">A space for useful projects, curious experiments, and ideas made to be explored.</p>
          <div className="home-hero__actions">
            <TransitionLink className="button button--bright" to="/projects">Explore projects <span>↗</span></TransitionLink>
            <TransitionLink className="button button--quiet" to="/ideas">Wander through ideas <span>↗</span></TransitionLink>
          </div>
        </div>
        <div className="hero-art" aria-label="Decorative animated NEM Web 3D illustration">
          <div className="hero-art__halo" />
          <div className="hero-art__ring hero-art__ring--outer" />
          <div className="hero-art__ring hero-art__ring--inner" />
          <div className="hero-art__orb"><span>N</span></div>
          <div className="hero-art__card hero-art__card--one">IDEAS <b>✳</b></div>
          <div className="hero-art__card hero-art__card--two">PROJECTS <b>↗</b></div>
          <span className="hero-art__spark hero-art__spark--one">✦</span><span className="hero-art__spark hero-art__spark--two">✳</span>
        </div>
        <p className="home-hero__note">NEM WEB <span>·</span> INDEPENDENT BY DESIGN</p>
      </section>
      <section className="featured-section page-wrap">
        <div className="section-heading"><div><p className="eyebrow">SELECTED WORK</p><h2>Made to be <span className="serif-text">tried.</span></h2></div><TransitionLink className="text-link" to="/projects">All projects <span>↗</span></TransitionLink></div>
        <div className="project-grid">{projects.slice(0, 3).map((project, index) => <ProjectCard key={project.id} project={project} index={index} onPreview={setPreviewProject} />)}</div>
      </section>
      <section className="ideas-band"><div className="page-wrap ideas-band__inner"><div><p className="eyebrow">IN THE NOTEBOOK</p><h2>Good ideas start<br />with a <span className="serif-text">what if?</span></h2></div><div className="ideas-band__aside"><p>Some start with a question, a small annoyance, or a “what if?”. This is where those beginnings get room to grow.</p><TransitionLink className="text-link" to="/ideas">Visit the ideas page <span>↗</span></TransitionLink></div></div></section>
      <section className="closing-cta page-wrap"><p className="eyebrow">HAVE SOMETHING IN MIND?</p><h2>Let’s make something <span className="serif-text">useful.</span></h2><TransitionLink className="button button--bright" to="/contact">Get in touch <span>↗</span></TransitionLink></section>
      {previewProject && <ProjectPreview project={previewProject} onClose={() => setPreviewProject(null)} />}
    </main>
  );
}
