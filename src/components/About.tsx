import { aboutContent, education, relevantCoursework, skills } from "@/data/portfolio-data";

export const About = () => {
  return (
    <section id="about" className="section">
      <div className="page section-grid">
        <h2 className="section-title">About</h2>
        <div className="space-y-12">
          <p className="max-w-[42rem] text-lg leading-relaxed">{aboutContent.bio}</p>

          <div>
            <h3 className="mb-4 text-lg font-bold">Education</h3>
            {education.map((e) => (
              <div key={e.institution}>
                <div className="flex flex-wrap items-baseline justify-between gap-x-6 gap-y-1">
                  <p className="font-semibold">{e.institution}</p>
                  <p className="text-[0.9375rem] text-muted-foreground">{e.period}</p>
                </div>
                <p className="text-muted-foreground">
                  {e.degree}, {e.location}
                </p>
              </div>
            ))}
            <p className="mt-4 max-w-[42rem] text-muted-foreground">
              Relevant coursework: {relevantCoursework.join(", ")}.
            </p>
          </div>

          <div>
            <h3 className="mb-4 text-lg font-bold">Skills</h3>
            <dl className="divide-y divide-border border-y border-border">
              {Object.entries(skills).map(([group, items]) => (
                <div key={group} className="grid gap-1 py-3 sm:grid-cols-[200px_1fr] sm:gap-6">
                  <dt className="font-semibold">{group}</dt>
                  <dd className="text-muted-foreground">{items.join(", ")}</dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
      </div>
    </section>
  );
};
