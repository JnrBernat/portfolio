import React, { useState } from 'react';
import useApi from '../hooks/useApi';

function GitHubIcon() {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M12 0C5.374 0 0 5.373 0 12c0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23A11.509 11.509 0 0 1 12 5.803c1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576C20.566 21.797 24 17.3 24 12c0-6.627-5.373-12-12-12z" />
    </svg>
  );
}

function LockIcon() {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <rect x="3" y="11" width="18" height="11" rx="2" ry="2" />
      <path d="M7 11V7a5 5 0 0 1 10 0v4" />
    </svg>
  );
}

function ExternalLinkIcon() {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6" />
      <polyline points="15 3 21 3 21 9" />
      <line x1="10" y1="14" x2="21" y2="3" />
    </svg>
  );
}

function FolderIcon() {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" width="36" height="36" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M22 19a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h5l2 3h9a2 2 0 0 1 2 2z" />
    </svg>
  );
}

function CloseIcon() {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <line x1="18" y1="6" x2="6" y2="18" /><line x1="6" y1="6" x2="18" y2="18" />
    </svg>
  );
}

function AccessModal({ project, onClose }) {
  const [form, setForm] = useState({ name: '', email: '', github: '' });
  const [status, setStatus] = useState(null); // null | 'loading' | 'success' | 'error'

  function handleChange(e) {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  }

  async function handleSubmit(e) {
    e.preventDefault();
    setStatus('loading');
    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: form.name,
          email: form.email,
          message: `[Repo Access Request]\nProject: ${project.title}\nGitHub username: ${form.github}`,
        }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || 'Request failed');
      setStatus('success');
    } catch (err) {
      setStatus('error');
    }
  }

  return (
    <div className="modal-backdrop" role="dialog" aria-modal="true" aria-labelledby="modal-title" onClick={(e) => e.target === e.currentTarget && onClose()}>
      <div className="modal">
        <div className="modal__header">
          <div className="modal__lock"><LockIcon /></div>
          <div>
            <h2 id="modal-title" className="modal__title">Private Repository</h2>
            <p className="modal__subtitle">{project.title}</p>
          </div>
          <button className="modal__close" onClick={onClose} aria-label="Close"><CloseIcon /></button>
        </div>

        <p className="modal__desc">
          This repository is private. Submit your details and I'll grant you access on GitHub.
        </p>

        {status === 'success' ? (
          <div className="modal__success">
            <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><polyline points="20 6 9 17 4 12"/></svg>
            Request sent! I'll get back to you soon.
          </div>
        ) : (
          <form className="modal__form" onSubmit={handleSubmit}>
            <div className="modal__field">
              <label className="modal__label" htmlFor="modal-name">Name <span>*</span></label>
              <input id="modal-name" className="modal__input" name="name" type="text" placeholder="Jane Doe" required value={form.name} onChange={handleChange} disabled={status === 'loading'} />
            </div>
            <div className="modal__field">
              <label className="modal__label" htmlFor="modal-email">Email <span>*</span></label>
              <input id="modal-email" className="modal__input" name="email" type="email" placeholder="jane@example.com" required value={form.email} onChange={handleChange} disabled={status === 'loading'} />
            </div>
            <div className="modal__field">
              <label className="modal__label" htmlFor="modal-github">GitHub Username <span>*</span></label>
              <input id="modal-github" className="modal__input" name="github" type="text" placeholder="janedoe" required value={form.github} onChange={handleChange} disabled={status === 'loading'} />
            </div>

            {status === 'error' && (
              <p className="modal__error">Something went wrong. Please try again.</p>
            )}

            <button type="submit" className="btn btn--primary modal__submit" disabled={status === 'loading'}>
              {status === 'loading' ? <span className="contact__spinner" /> : null}
              {status === 'loading' ? 'Sending…' : 'Request Access'}
            </button>
          </form>
        )}
      </div>
    </div>
  );
}

function ProjectCard({ project, featured, onRequestAccess }) {
  return (
    <article className={`project-card${featured ? ' project-card--featured' : ''}`}>
      <div className="project-card__top">
        <div className="project-card__folder">
          <FolderIcon />
        </div>
        <div className="project-card__icons">
          {project.github && !project.private && (
            <a href={project.github} target="_blank" rel="noopener noreferrer" className="project-card__icon-link" aria-label={`GitHub repository for ${project.title}`}>
              <GitHubIcon />
            </a>
          )}
          {project.github && project.private && (
            <button className="project-card__icon-link project-card__lock-btn" onClick={() => onRequestAccess(project)} aria-label={`Request access to ${project.title}`} title="Private — request access">
              <LockIcon />
            </button>
          )}
          {project.live && (
            <a href={project.live} target="_blank" rel="noopener noreferrer" className="project-card__icon-link" aria-label={`Live demo for ${project.title}`}>
              <ExternalLinkIcon />
            </a>
          )}
        </div>
      </div>

      <div className="project-card__body">
        {featured && <span className="project-card__badge">Featured</span>}
        {project.private && <span className="project-card__badge project-card__badge--private">Private</span>}
        <h3 className="project-card__title">{project.title}</h3>
        <p className="project-card__description">{project.description}</p>
      </div>

      <div className="project-card__footer">
        <ul className="project-card__tech" aria-label="Technologies used">
          {project.tech.map((t) => (
            <li key={t} className="project-card__tech-item">{t}</li>
          ))}
        </ul>
      </div>
    </article>
  );
}

function Projects() {
  const { data: projects, loading, error } = useApi('/api/projects');
  const [showAll, setShowAll] = useState(false);
  const [accessProject, setAccessProject] = useState(null);

  const featured = projects ? projects.filter((p) => p.featured) : [];
  const others = projects ? projects.filter((p) => !p.featured) : [];
  const visibleOthers = showAll ? others : others.slice(0, 3);

  return (
    <section id="projects" className="section">
      <div className="container">
        <h2 className="section__title">
          <span className="section__title-num">03.</span> Projects
        </h2>

        {loading && <div className="section__loading">Loading projects...</div>}
        {error && <div className="section__error">Failed to load projects: {error}</div>}

        {projects && (
          <>
            {featured.length > 0 && (
              <div className="projects__featured">
                <h3 className="projects__sub-heading">Featured Projects</h3>
                <div className="projects__featured-grid">
                  {featured.map((p) => (
                    <ProjectCard key={p.id} project={p} featured={true} onRequestAccess={setAccessProject} />
                  ))}
                </div>
              </div>
            )}

            {others.length > 0 && (
              <div className="projects__others">
                <h3 className="projects__sub-heading">Other Projects</h3>
                <div className="projects__grid">
                  {visibleOthers.map((p) => (
                    <ProjectCard key={p.id} project={p} featured={false} onRequestAccess={setAccessProject} />
                  ))}
                </div>

                {others.length > 3 && (
                  <div className="projects__show-more">
                    <button className="btn btn--outline" onClick={() => setShowAll((prev) => !prev)}>
                      {showAll ? 'Show Less' : `Show More (${others.length - 3} more)`}
                    </button>
                  </div>
                )}

                <div className="projects__access-cta">
                  <LockIcon />
                  <p>Some projects are private. Want to see more of my work?</p>
                  <button
                    className="btn btn--primary btn--sm"
                    onClick={() => setAccessProject({ title: 'Private Projects', _general: true })}
                  >
                    Request Access
                  </button>
                </div>
              </div>
            )}
          </>
        )}
      </div>

      {accessProject && (
        <AccessModal project={accessProject} onClose={() => setAccessProject(null)} />
      )}
    </section>
  );
}

export default Projects;
