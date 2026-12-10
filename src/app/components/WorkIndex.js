"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { projectGroups, projects } from "../data/projects";

export default function WorkIndex() {
  const [activeGroup, setActiveGroup] = useState("All projects");
  const [expandedSlug, setExpandedSlug] = useState(null);
  const visibleProjects = activeGroup === "All projects"
    ? projects
    : projects.filter((project) => project.group === activeGroup);

  return (
    <div className="work-index-layout">
      <div className="work-filters" role="group" aria-label="Filter projects by category">
        {["All projects", ...projectGroups].map((group) => (
          <button
            className={`work-filter${activeGroup === group ? " is-active" : ""}`}
            type="button"
            key={group}
            aria-pressed={activeGroup === group}
            onClick={() => {
              setActiveGroup(group);
              setExpandedSlug(null);
            }}
          >
            <span>{group}</span>
            <span className="work-filter-count">{group === "All projects" ? projects.length : projects.filter((project) => project.group === group).length}</span>
          </button>
        ))}
      </div>
      <p className="work-filter-status" role="status">{visibleProjects.length} projects shown</p>
      <nav className="work-list" aria-label="Projects">
        {visibleProjects.map((project) => {
          const isExpanded = expandedSlug === project.slug;
          const previewId = `work-preview-${project.slug}`;

          return (
            <div className={`work-item${isExpanded ? " is-expanded" : ""}`} key={project.slug}>
              <Link className="work-row" href={`/work/${project.slug}`}>
                <span className="work-row-number">{project.number}</span>
                <span className="work-row-name">{project.name}</span>
                <span className="work-row-category">{project.category}</span>
                <span className="work-row-mark" aria-hidden="true">View</span>
              </Link>
              <button
                className="work-preview-toggle"
                type="button"
                aria-expanded={isExpanded}
                aria-controls={previewId}
                aria-label={`${isExpanded ? "Close" : "Preview"} ${project.name}`}
                onClick={() => setExpandedSlug(isExpanded ? null : project.slug)}
              >
                {isExpanded ? "Close" : "Preview"}
              </button>
              <div className="work-preview-wrap" id={previewId} aria-hidden={!isExpanded}>
                <div className="work-preview">
                  {project.images.length > 0 ? (
                    <Image
                      src={project.images[0]}
                      alt=""
                      fill
                      sizes="(max-width: 800px) 100vw, 90vw"
                    />
                  ) : (
                    <div className="project-cover">
                      <span>{project.category}</span>
                      <strong>{project.name}</strong>
                      <span>{project.role}</span>
                    </div>
                  )}
                  <span className="work-preview-caption">
                    <span>{project.number} / {project.category}</span>
                    <span>{project.name}</span>
                  </span>
                </div>
              </div>
            </div>
          );
        })}
      </nav>
    </div>
  );
}
