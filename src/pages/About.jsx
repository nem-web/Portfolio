import React from "react";
import TransitionLink from "../components/TransitionLink";

export default function About() {
  return (
    <main>
      <section className="page-intro page-wrap">
        <p className="eyebrow">A LITTLE CONTEXT</p>
        <h1>About <span className="serif-text">NEM Web.</span></h1>
        <p className="page-intro__copy">A home for projects, useful experiments, and ideas that are still finding their shape.</p>
      </section>
      <section className="about-layout page-wrap">
        <div className="about-stamp" aria-hidden="true">N<span>·</span>W</div>
        <div className="about-copy">
          <p className="eyebrow">WHY THIS SPACE EXISTS</p>
          <h2>Show the work.<br /><span className="serif-text">Keep it human.</span></h2>
          <p>NEM Web is a personal space for sharing things I’ve built and ideas I’m exploring. The goal is to make each project understandable at a glance: what it does, why it exists, and where you can explore it.</p>
          <p>This isn’t meant to be a full biography. The work gets the space; a little context helps it make sense.</p>
          <TransitionLink className="button button--dark" to="/projects">See the projects <span>↗</span></TransitionLink>
        </div>
      </section>
    </main>
  );
}
