import { ArrowUpRight } from "lucide-react";
import { projects, type Project } from "@/data/portfolio-data";

const RepoLink = ({ project }: { project: Project }) => (
  <a
    href={project.github}
    target="_blank"
    rel="noopener noreferrer"
    className="inline-flex items-center gap-1 text-link"
  >
    Code on GitHub
    <ArrowUpRight size={16} aria-hidden="true" />
    <span className="sr-only"> for {project.title}</span>
  </a>
);

const Featured = ({ project }: { project: Project }) => {
  const image = project.image ? `${import.meta.env.BASE_URL}${project.image}` : null;
  return (
    <article className="rounded-lg border border-border bg-card p-6 md:p-8">
      <div className="flex flex-wrap items-baseline justify-between gap-x-6 gap-y-1">
        <h3 className="text-[1.5rem] font-bold">{project.title}</h3>
        <p className="text-[0.9375rem] text-muted-foreground">{project.period}</p>
      </div>
      <p className="mt-3 max-w-[44rem] text-lg">{project.summary}</p>

      {project.metrics && (
        <dl className="mt-8 grid gap-6 border-y border-border py-6 sm:grid-cols-3">
          {project.metrics.map((m) => (
            <div key={m.label}>
              <dt className="sr-only">{m.label}</dt>
              <dd>
                <span className="num block text-[2.25rem] font-extrabold leading-none text-primary">{m.value}</span>
                <span className="mt-2 block text-[0.9375rem] text-muted-foreground">{m.label}</span>
              </dd>
            </div>
          ))}
        </dl>
      )}

      {image && (
        <img
          src={image}
          alt={project.imageAlt ?? ""}
          loading="lazy"
          className="mt-8 w-full rounded-lg border border-border opacity-95"
        />
      )}

      <ul className="mt-8 space-y-3">
        {project.description.map((line) => (
          <li key={line} className="relative pl-5 text-[1rem] leading-relaxed">
            <span className="absolute left-0 top-[0.7em] h-1.5 w-1.5 rounded-full bg-primary" aria-hidden="true" />
            {line}
          </li>
        ))}
      </ul>

      <div className="mt-8 flex flex-wrap items-center justify-between gap-4">
        <p className="tech-list">{project.technologies.join(", ")}</p>
        <RepoLink project={project} />
      </div>
    </article>
  );
};

const Row = ({ project }: { project: Project }) => (
  <li className="-mx-4 grid gap-2 border-t border-border px-4 py-6 transition-colors first:border-t-0 hover:bg-card md:grid-cols-[1fr_auto] md:gap-8">
    <div>
      <h3 className="text-lg font-bold">{project.title}</h3>
      <p className="mt-1 max-w-[40rem] text-muted-foreground">{project.summary}</p>
      <p className="tech-list mt-2">{project.technologies.join(", ")}</p>
    </div>
    <div className="flex flex-row items-baseline gap-4 md:flex-col md:items-end md:gap-2">
      <p className="text-[0.9375rem] text-muted-foreground">{project.period}</p>
      <RepoLink project={project} />
    </div>
  </li>
);

export const Projects = () => {
  const featured = projects.filter((p) => p.featured);
  const rest = projects.filter((p) => !p.featured);

  return (
    <section id="work" className="section">
      <div className="page">
        <h2 className="section-title mb-8">Work</h2>
        <div className="space-y-10">
          {featured.map((p) => (
            <Featured key={p.title} project={p} />
          ))}
          {rest.length > 0 && (
            <div>
              <h3 className="mb-2 text-lg font-semibold text-muted-foreground">Other projects</h3>
              <ul>
                {rest.map((p) => (
                  <Row key={p.title} project={p} />
                ))}
              </ul>
            </div>
          )}
        </div>
      </div>
    </section>
  );
};
