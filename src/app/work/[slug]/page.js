import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { getProject, projects } from "../../data/projects";
import { PageMotion } from "../../components/MotionDirector";
import Words from "../../components/Words";

const siteUrl = "https://fdevsite.cloud";

export function generateStaticParams() {
  return projects.map((project) => ({ slug: project.slug }));
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const project = getProject(slug);
  if (!project) return {};

  return {
    title: project.title,
    description: project.description,
    alternates: { canonical: `${siteUrl}/work/${project.slug}` },
    openGraph: {
      title: `${project.name} | Ferdy Kurnia Panggabean`,
      description: project.description,
      url: `${siteUrl}/work/${project.slug}`,
      images: [project.images[0] || "/assets/profile_ai.jpg"],
    },
  };
}

function ProjectCover({ project }) {
  return (
    <div className="project-cover" role="img" aria-label={`Cover for ${project.name}`}>
      <span>{project.category}</span>
      <strong>{project.name}</strong>
    </div>
  );
}

export default async function ProjectPage({ params }) {
  const { slug } = await params;
  const project = getProject(slug);
  if (!project) notFound();

  const index = projects.findIndex((item) => item.slug === slug);
  const nextProject = projects[(index + 1) % projects.length];

  return (
    <div className="site-frame">
      <main className="case" id="main">
        <Link className="case-back" href="/#work"><span aria-hidden="true">←</span> All work</Link>

        <header className="case-head">
          <p className="eyebrow" data-reveal>{project.category}{project.organization ? `, ${project.organization}` : ""}</p>
          <h1 className="case-title" data-reveal-words><Words>{project.name}</Words></h1>
          <p className="case-deck" data-reveal>{project.description}</p>
        </header>

        <dl className="case-meta" data-reveal>
          <div>
            <dt>Role</dt>
            <dd>{project.role}</dd>
          </div>
          {project.scope && (
            <div>
              <dt>Scope</dt>
              <dd>{project.scope}</dd>
            </div>
          )}
          <div>
            <dt>Built with</dt>
            <dd>{project.stack.join(", ")}</dd>
          </div>
          {project.repository && (
            <div>
              <dt>Source</dt>
              <dd><a href={project.repository} target="_blank" rel="noreferrer">View on GitHub ↗</a></dd>
            </div>
          )}
        </dl>

        <div className="case-lead" data-reveal-media>
          <div className="case-lead-inner" data-parallax>
            {project.images.length ? (
              <Image src={project.images[0]} alt={project.alt} fill priority sizes="100vw" />
            ) : (
              <ProjectCover project={project} />
            )}
          </div>
        </div>

        {project.images.length > 1 && (
          <section className="case-gallery" aria-label={`${project.name} screenshots`}>
            {project.images.slice(1).map((image, imageIndex) => (
              <figure className="case-shot" key={image} data-reveal-media>
                <Image src={image} alt={`${project.alt}, view ${imageIndex + 2}`} fill sizes="(max-width: 760px) 100vw, 50vw" />
              </figure>
            ))}
          </section>
        )}

        <Link className="case-next" href={`/work/${nextProject.slug}`}>
          <span className="eyebrow">Next project</span>
          <strong>{nextProject.name}</strong>
          <span className="case-next-arrow" aria-hidden="true">→</span>
        </Link>
      </main>
      <PageMotion />
    </div>
  );
}
