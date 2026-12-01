import { experience } from "@/data/portfolio-data";

export const Experience = () => {
  return (
    <section id="experience" className="section">
      <div className="page section-grid">
        <h2 className="section-title">Experience</h2>
        <div className="space-y-12">
          {experience.map((job) => (
            <article key={job.company + job.role}>
              <div className="flex flex-wrap items-baseline justify-between gap-x-6 gap-y-1">
                <h3 className="text-xl font-bold">{job.role}</h3>
                <p className="text-[0.9375rem] text-muted-foreground">{job.period}</p>
              </div>
              <p className="mt-1 text-muted-foreground">
                {job.company}, {job.location}
              </p>
              <ul className="mt-5 space-y-3">
                {job.responsibilities.map((line) => (
                  <li key={line} className="relative pl-5 leading-relaxed">
                    <span
                      className="absolute left-0 top-[0.7em] h-1.5 w-1.5 rounded-full bg-primary"
                      aria-hidden="true"
                    />
                    {line}
                  </li>
                ))}
              </ul>
              <p className="tech-list mt-5">{job.technologies.join(", ")}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};
