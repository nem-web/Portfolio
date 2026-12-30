import React from "react";

const channels = [
  { label: "GITHUB", title: "See what’s being built", href: "https://github.com/nem-web" },
  { label: "LINKEDIN", title: "Connect with NEM Web", href: "https://www.linkedin.com/in/nemweb/" },
  { label: "THE DOMAIN", title: "nemweb.store", href: "https://nemweb.store" },
];

export default function Contact() {
  return (
    <main className="contact-main page-wrap">
      <p className="eyebrow">OPEN FOR A GOOD CONVERSATION</p>
      <h1>Have a thought?<br /><span className="serif-text">I’m listening.</span></h1>
      <p className="page-intro__copy">Questions about a project, a possible collaboration, or just want to say hello? Pick whichever route works for you.</p>
      <div className="contact-options">{channels.map((channel) => <a className="contact-option" href={channel.href} target="_blank" rel="noreferrer" key={channel.label}><span><small>{channel.label}</small><strong>{channel.title}</strong></span><span aria-hidden="true">↗</span></a>)}</div>
    </main>
  );
}
