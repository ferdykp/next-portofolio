"use client";

import Image from "next/image";
import Link from "next/link";
import { useRef, useState } from "react";
import { projectGroups, projects } from "../data/projects";
import RollText from "./RollText";

function ProjectCover({ project }) {
  return (
    <div className="project-cover">
      <span>{project.category}</span>
      <strong>{project.name}</strong>
    </div>
  );
}

export default function WorkIndex() {
  const [activeGroup, setActiveGroup] = useState("All projects");
  const [hovered, setHovered] = useState(null);
  const previewRef = useRef(null);
  const visibleProjects = activeGroup === "All projects"
    ? projects
    : projects.filter((project) => project.group === activeGroup);
  const featured = visibleProjects.filter((project) => project.featured);
  const archive = visibleProjects.filter((project) => !project.featured);

  const movePreview = (event) => {
    previewRef.current?.style.setProperty("transform", `translate3d(${event.clientX}px, ${event.clientY}px, 0)`);
  };

  return (
    <div className="work-index-layout">
      <div className="work-filters" role="group" aria-label="Filter projects by category">
        {["All projects", ...projectGroups].map((group) => (
          <button
            className={`work-filter${activeGroup === group ? " is-active" : ""}`}
            type="button"
            key={group}
            aria-pressed={activeGroup === group}
            onClick={() => setActiveGroup(group)}
          >
            <span>{group}</span>
            <span className="work-filter-count">{group === "All projects" ? projects.length : projects.filter((project) => project.group === group).length}</span>
          </button>
        ))}
      </div>
      <p className="visually-hidden" role="status">{visibleProjects.length} projects shown</p>

      {featured.length > 0 && (
        <div className="work-featured">
          {featured.map((project) => (
            <Link className="work-card" href={`/work/${project.slug}`} key={project.slug}>
              <span className="work-card-media">
                {project.images.length > 0
                  ? <Image src={project.images[0]} alt={project.alt} fill sizes="(max-width: 700px) 100vw, (max-width: 1100px) 80vw, 60vw" />
                  : <ProjectCover project={project} />}
                <span className="work-card-cta" aria-hidden="true">View case <span>↗</span></span>
              </span>
              <span className="work-card-body">
                <span className="work-card-name">{project.name}</span>
                <span className="work-card-meta">{project.category} · {project.stack.slice(0, 3).join(", ")}</span>
              </span>
              <span className="work-card-arrow" aria-hidden="true">↗</span>
            </Link>
          ))}
        </div>
      )}

      {archive.length > 0 && (
        <>
          {featured.length > 0 && <h3 className="work-archive-title">More projects</h3>}
          <ul className="work-archive" onMouseMove={movePreview} onMouseLeave={() => setHovered(null)}>
            {archive.map((project) => (
              <li key={project.slug}>
                <Link
                  className="archive-row"
                  href={`/work/${project.slug}`}
                  onMouseEnter={() => setHovered(project)}
                  onFocus={() => setHovered(null)}
                >
                  <span className="archive-row-name"><RollText>{project.name}</RollText></span>
                  <span className="archive-row-category">{project.category}</span>
                  <span className="archive-row-arrow" aria-hidden="true">↗</span>
                </Link>
              </li>
            ))}
          </ul>
        </>
      )}

      <div className={`work-cursor-preview${hovered ? " is-visible" : ""}`} ref={previewRef} aria-hidden="true">
        <div className="work-cursor-frame">
          {hovered && (hovered.images.length > 0
            ? <Image src={hovered.images[0]} alt="" fill sizes="22rem" />
            : <ProjectCover project={hovered} />)}
        </div>
      </div>
    </div>
  );
}
