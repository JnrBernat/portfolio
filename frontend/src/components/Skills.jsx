import React, { useState } from 'react';
import useApi from '../hooks/useApi';

const TABS = [
  { id: 'fullstack', label: 'Full-Stack', num: '01' },
  { id: 'cyber',     label: 'Cyber',      num: '02' },
];

function Skills() {
  const [active, setActive] = useState('fullstack');
  const { data: skills, loading, error } = useApi(`/api/skills?domain=${active}`);

  return (
    <section id="skills" className="section section--alt">
      <div className="container">
        <h2 className="section__title">
          <span className="section__title-num">02.</span> Skills &amp; Technologies
        </h2>

        <div className="skills__tabs" role="tablist" aria-label="Skill domains">
          {TABS.map((tab) => (
            <button
              key={tab.id}
              role="tab"
              aria-selected={active === tab.id}
              aria-controls={`skills-panel-${tab.id}`}
              className={`skills__tab${active === tab.id ? ' skills__tab--active' : ''}`}
              onClick={() => setActive(tab.id)}
            >
              <span className="skills__tab-num">{tab.num}.</span>
              {tab.label}
            </button>
          ))}
          <div
            className="skills__tab-indicator"
            style={{ transform: `translateX(${TABS.findIndex((t) => t.id === active) * 100}%)` }}
            aria-hidden="true"
          />
        </div>

        <div
          id={`skills-panel-${active}`}
          role="tabpanel"
          aria-label={`${active} skills`}
        >
          {loading && <div className="section__loading">Loading skills...</div>}
          {error   && <div className="section__error">Failed to load skills: {error}</div>}

          {skills && (
            <div className="skills__grid">
              {skills.map((group) => (
                <div key={group.category} className="skills__card">
                  <h3 className="skills__category">{group.category}</h3>
                  <ul className="skills__list" aria-label={`${group.category} skills`}>
                    {group.items.map((item) => (
                      <li key={item} className="skills__pill">
                        <span className="skills__pill-dot" aria-hidden="true" />
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </section>
  );
}

export default Skills;
