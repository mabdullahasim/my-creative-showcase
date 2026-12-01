import { personalInfo } from "@/data/portfolio-data";

export const Contact = () => {
  return (
    <section id="contact" className="section">
      <div className="page section-grid">
        <h2 className="section-title">Contact</h2>
        <div>
          <p className="max-w-[36rem] text-lg text-muted-foreground">
            {personalInfo.status}. The fastest way to reach me is email.
          </p>
          <a
            href={`mailto:${personalInfo.email}`}
            className="mt-4 inline-block break-all text-[1.75rem] font-bold text-primary underline decoration-primary/30 underline-offset-[0.2em] transition-colors hover:decoration-primary md:text-[2.25rem]"
          >
            {personalInfo.email}
          </a>
          <ul className="mt-8 flex flex-wrap gap-6">
            <li>
              <a href={personalInfo.github} target="_blank" rel="noopener noreferrer" className="text-link">
                GitHub
              </a>
            </li>
            <li>
              <a href={personalInfo.linkedin} target="_blank" rel="noopener noreferrer" className="text-link">
                LinkedIn
              </a>
            </li>
          </ul>
        </div>
      </div>
    </section>
  );
};
