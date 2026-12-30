import React, { useEffect } from "react";

export default function ProjectPreview({ project, onClose }) {
  useEffect(() => {
    const handleKeyDown = (event) => {
      if (event.key === "Escape") onClose();
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [onClose]);

  return (
    <section className="preview-window" role="dialog" aria-modal="false" aria-label={`Preview of ${project.title}`}>
      <header className="preview-window__header">
        <div className="preview-window__title"><span className="preview-window__lights" aria-hidden="true"><i /><i /><i /></span><strong>{project.title}</strong><span className="preview-window__url">{project.demo}</span></div>
        <div className="preview-window__actions">
          <a className="preview-window__open" href={project.demo} target="_blank" rel="noreferrer">Open in new tab <span aria-hidden="true">↗</span></a>
          <button type="button" className="preview-window__close" onClick={onClose} aria-label="Close preview">×</button>
        </div>
      </header>
      <iframe className="preview-window__frame" src={project.demo} title={`${project.title} live preview`} loading="lazy" referrerPolicy="strict-origin-when-cross-origin" allow="clipboard-read; clipboard-write; fullscreen" />
    </section>
  );
}
