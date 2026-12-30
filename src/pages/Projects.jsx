import React, { useState } from "react";
import { projects } from "../projectData";
import ProjectCard from "../components/ProjectCard";
import ProjectPreview from "../components/ProjectPreview";

export default function Projects() {
  const [previewProject, setPreviewProject] = useState(null);
  return (
    <main>
      <section className="page-intro page-wrap">
        <p className="eyebrow">A COLLECTION OF BUILT THINGS</p>
        <h1>Projects<span className="serif-text">.</span></h1>
        <p className="page-intro__copy">Useful tools, learning projects, and community ideas. Open a live preview when you want to take a closer look.</p>
      </section>
      <section className="projects-page page-wrap">
        <div className="section-heading section-heading--compact"><p className="eyebrow">SELECTED WORK</p><span className="muted">{String(projects.length).padStart(2, "0")} PROJECTS</span></div>
        <div className="project-grid">{projects.map((project, index) => <ProjectCard key={project.id} project={project} index={index} onPreview={setPreviewProject} />)}</div>
      </section>
      {previewProject && <ProjectPreview project={previewProject} onClose={() => setPreviewProject(null)} />}
    </main>
  );
}
