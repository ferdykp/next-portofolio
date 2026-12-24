"use client";

import { useState } from "react";
import SectionHead from "../components/SectionHead";
import { experience } from "../data/projects";

export default function Experience() {
  const [open, setOpen] = useState(0);

  return (
    <section className="section" id="experience" aria-labelledby="experience-title">
      <SectionHead eyebrow="Experience" id="experience-title" title="Where the work happened." />
      <div className="roles">
        {experience.map((item, index) => {
          const isOpen = open === index;
          return (
            <div className={`role${isOpen ? " is-open" : ""}`} key={item.company} data-reveal>
              <h3>
                <button
                  className="role-summary"
                  type="button"
                  aria-expanded={isOpen}
                  aria-controls={`role-${index}`}
                  onClick={() => setOpen(isOpen ? -1 : index)}
                >
                  <span className="role-company">{item.company}</span>
                  <span className="role-title">{item.role}</span>
                  <span className="role-period">{item.period}</span>
                  <span className="role-icon" aria-hidden="true" />
                </button>
              </h3>
              <div className="role-details" id={`role-${index}`} inert={!isOpen}>
                <div className="role-details-inner">
                  <ul className="role-bullets">
                    {item.bullets.map((bullet) => <li key={bullet}>{bullet}</li>)}
                  </ul>
                  <ul className="tools tools--small" aria-label={`Tools used at ${item.company}`}>
                    {item.tools.map((tool) => <li key={tool}>{tool}</li>)}
                  </ul>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}
