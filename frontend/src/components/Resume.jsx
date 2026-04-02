import React from 'react';
import useApi from '../hooks/useApi';

function BriefcaseIcon() {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <rect x="2" y="7" width="20" height="14" rx="2" ry="2" />
      <path d="M16 21V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16" />
    </svg>
  );
}

function GradCapIcon() {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M22 10v6M2 10l10-5 10 5-10 5z" />
      <path d="M6 12v5c3 3 9 3 12 0v-5" />
    </svg>
  );
}

function BadgeIcon() {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <circle cx="12" cy="8" r="6" />
      <path d="M15.477 12.89L17 22l-5-3-5 3 1.523-9.11" />
    </svg>
  );
}

function Resume({ resumeUrl }) {
  const { data: resume, loading, error } = useApi('/api/resume');
  const downloadUrl = resumeUrl || '/resume.pdf';

  return (
    <section id="resume" className="section section--alt">
      <div className="container">
        <h2 className="section__title">
          <span className="section__title-num">04.</span> Resume
        </h2>

        {loading && <div className="section__loading">Loading resume...</div>}
        {error && <div className="section__error">Failed to load resume: {error}</div>}

        {resume && (
          <>
            <div className="resume__download-wrap">
              <p className="resume__download-text">
                Want the full picture? Download my resume for a complete overview of my experience, skills, and education.
              </p>
              <a
                href={downloadUrl}
                download
                className="btn btn--primary"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Download resume PDF"
              >
                <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
                  <polyline points="7 10 12 15 17 10" />
                  <line x1="12" y1="15" x2="12" y2="3" />
                </svg>
                Download Resume
              </a>
            </div>

            <div className="resume__sections">
              {/* Experience */}
              <div className="resume__col">
                <h3 className="resume__col-title"><BriefcaseIcon /> Experience</h3>
                <div className="resume__entries">
                  {resume.experience.map((exp) => (
                    <div key={exp.role + exp.company} className="resume__entry">
                      <div className="resume__entry-header">
                        <div>
                          <h4 className="resume__entry-role">{exp.role}</h4>
                          <span className="resume__entry-company">{exp.company}</span>
                        </div>
                        <span className="resume__entry-period">{exp.period}</span>
                      </div>
                      <ul className="resume__entry-bullets">
                        {exp.bullets.map((b, i) => <li key={i}>{b}</li>)}
                      </ul>
                    </div>
                  ))}
                </div>
              </div>

              {/* Education + Certifications */}
              <div className="resume__col">
                <h3 className="resume__col-title"><GradCapIcon /> Education</h3>
                <div className="resume__entries">
                  {resume.education.map((edu) => (
                    <div key={edu.degree} className="resume__entry">
                      <div className="resume__entry-header">
                        <div>
                          <h4 className="resume__entry-role">{edu.degree}</h4>
                          <span className="resume__entry-company">{edu.school}</span>
                        </div>
                        <span className="resume__entry-period">{edu.period}</span>
                      </div>
                      {edu.note && <p className="resume__entry-note">{edu.note}</p>}
                    </div>
                  ))}
                </div>

                {resume.certifications && resume.certifications.length > 0 && (
                  <>
                    <h3 className="resume__col-title" style={{ marginTop: '2.5rem' }}><BadgeIcon /> Certifications</h3>
                    <div className="resume__cert-grid">
                      {resume.certifications.map((cert) => {
                        const Wrapper = cert.credentialUrl ? 'a' : 'div';
                        const wrapperProps = cert.credentialUrl
                          ? { href: cert.credentialUrl, target: '_blank', rel: 'noopener noreferrer', title: `View ${cert.name} credential` }
                          : {};
                        return (
                          <Wrapper key={cert.name} className={`resume__cert-card${cert.credentialUrl ? ' resume__cert-card--link' : ''}`} {...wrapperProps}>
                            <div className="resume__cert-badge">
                              {cert.badgeUrl
                                ? <img src={cert.badgeUrl} alt={`${cert.name} badge`} className="resume__cert-img" />
                                : <BadgeIcon />
                              }
                            </div>
                            <div className="resume__cert-info">
                              <span className="resume__cert-name">{cert.name}</span>
                              <span className="resume__cert-issuer">{cert.issuer}</span>
                              <span className="resume__cert-year">{cert.year}</span>
                            </div>
                            {cert.credentialUrl && (
                              <svg className="resume__cert-arrow" xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                                <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"/><polyline points="15 3 21 3 21 9"/><line x1="10" y1="14" x2="21" y2="3"/>
                              </svg>
                            )}
                          </Wrapper>
                        );
                      })}
                    </div>
                  </>
                )}
              </div>
            </div>
          </>
        )}
      </div>
    </section>
  );
}

export default Resume;
