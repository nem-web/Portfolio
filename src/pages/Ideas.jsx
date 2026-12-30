import React from "react";

const ideas = [
  { label: "EVERYDAY TOOLS", title: <>Make the small things <span className="serif-text">simpler.</span></>, text: "Looking for everyday tasks that could feel clearer, calmer, or take fewer steps. The best version starts with a real problem worth solving.", state: "A QUESTION" },
  { label: "LEARNING BY MAKING", title: <>Turn a tricky concept into something <span className="serif-text">you can try.</span></>, text: "Exploring how interactive examples can help people understand an idea by experimenting with it themselves.", state: "EXPLORING" },
  { label: "OPEN NOTEBOOK", title: <>More starts <span className="serif-text">to come.</span></>, text: "This space will grow as new questions and experiments become worth sharing.", state: "ONGOING" },
];

export default function Ideas() {
  return (
    <main>
      <section className="page-intro page-wrap">
        <p className="eyebrow">NOTES FROM THE NOTEBOOK</p>
        <h1>Ideas in <span className="serif-text">progress.</span></h1>
        <p className="page-intro__copy">A place for early thoughts and questions. These are starting points, not promises or finished products.</p>
      </section>
      <section className="idea-list page-wrap">
        {ideas.map((idea, index) => <article className="idea-row" key={idea.label}>
          <span className="idea-row__index">0{index + 1}</span>
          <div className="idea-row__content"><p className="eyebrow">{idea.label}</p><h2>{idea.title}</h2><p>{idea.text}</p></div>
          <span className="idea-state">{idea.state}</span>
        </article>)}
      </section>
      <section className="ideas-prompt"><div className="page-wrap"><p className="eyebrow">GOOD IDEAS GET BETTER IN CONVERSATION</p><h2>Got a question of your own?</h2><a className="button button--dark" href="https://github.com/nem-web">Let’s talk on GitHub <span>↗</span></a></div></section>
    </main>
  );
}
