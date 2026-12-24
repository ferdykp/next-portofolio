"use client";

import Image from "next/image";
import Link from "next/link";
import { useRef, useState } from "react";
import { projectGroups, projects } from "../data/projects";
import RollText from "./RollText";

const featured = projects.filter((project) => project.featured);

function ProjectCover({ project }) {
  return (
    <div className="project-cover">
      <span>{project.category}</span>
      <strong>{project.name}</strong>
    </div>
  );
}

export default function WorkIndex() {
  const [activeGroup, setActiveGroup] = useState("All");
  const [hovered, setHovered] = useState(null);
  const previewRef = useRef(null);
  const visibleProjects = activeGroup === "All"
    ? projects
    : projects.filter((project) => project.group === activeGroup);

  const movePreview = (event) => {
    previewRef.current?.style.setProperty("transform", `translate3d(${event.clientX}px, ${event.clientY}px, 0)`);
  };

  return (
    <>
      <div className="stack">
        {featured.map((project, index) => (
          <article className="stack-card" key={project.slug} style={{ "--i": index }}>
            <Link className="stack-link" href={`/work/${project.slug}`}>
              <div className="stack-head">
                <div className="stack-text">
                  <h3 className="stack-name">{project.name}</h3>
                  <p className="stack-desc">{project.description}</p>
                </div>
                <ul className="stack-tags" aria-label="Built with">
                  {project.stack.slice(0, 4).map((tool) => <li key={tool}>{tool}</li>)}
                </ul>
                <span className="stack-arrow" aria-hidden="true">↗</span>
              </div>
              <div className="stack-media">
                <div className="stack-media-inner" data-parallax>
                  {project.images.length > 0
                    ? <Image src={project.images[0]} alt={project.alt} fill sizes="(max-width: 760px) 100vw, 90vw" />
                    : <ProjectCover project={project} />}
                </div>
              </div>
            </Link>
          </article>
        ))}
      </div>

      <div className="index">
        <div className="index-head">
          <h3 className="index-title" data-reveal>Every project</h3>
          <div className="filters" role="group" aria-label="Filter projects by category" data-reveal>
            {["All", ...projectGroups].map((group) => (
              <button
                className={`filter${activeGroup === group ? " is-active" : ""}`}
                type="button"
                key={group}
                aria-pressed={activeGroup === group}
                onClick={() => setActiveGroup(group)}
              >
                {group}
                <sup>{group === "All" ? projects.length : projects.filter((project) => project.group === group).length}</sup>
              </button>
            ))}
          </div>
        </div>
        <p className="visually-hidden" role="status">{visibleProjects.length} projects shown</p>

        <ul className="index-list" onMouseMove={movePreview} onMouseLeave={() => setHovered(null)}>
          {visibleProjects.map((project) => (
            <li key={project.slug}>
              <Link
                className="index-row"
                href={`/work/${project.slug}`}
                onMouseEnter={() => setHovered(project)}
                onFocus={() => setHovered(null)}
              >
                <span className="index-name"><RollText>{project.name}</RollText></span>
                <span className="index-category">{project.category}</span>
                <span className="index-stack">{project.stack.slice(0, 3).join(" · ")}</span>
                <span className="index-arrow" aria-hidden="true">→</span>
              </Link>
            </li>
          ))}
        </ul>
      </div>

      <div className={`cursor-preview${hovered ? " is-visible" : ""}`} ref={previewRef} aria-hidden="true">
        <div className="cursor-frame">
          {hovered && (hovered.images.length > 0
            ? <Image src={hovered.images[0]} alt="" fill sizes="22rem" />
            : <ProjectCover project={hovered} />)}
        </div>
      </div>
    </>
  );
}
