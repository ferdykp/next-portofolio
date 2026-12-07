import Image from "next/image";
import Link from "next/link";
import { projects } from "../data/projects";

export default function WorkIndex() {
  return (
    <div className="work-index-layout">
      <nav className="work-list" aria-label="All projects">
        {projects.map((project) => (
          <div className="work-item" key={project.slug}>
            <Link className="work-row" href={`/work/${project.slug}`}>
              <span className="work-row-number">{project.number}</span>
              <span className="work-row-name">{project.name}</span>
              <span className="work-row-category">{project.category}</span>
              <span className="work-row-mark" aria-hidden="true">View</span>
            </Link>
            <div className="work-preview-wrap" aria-hidden="true">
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
        ))}
      </nav>
    </div>
  );
}
