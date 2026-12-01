import { personalInfo } from "@/data/portfolio-data";

export const Footer = () => {
  return (
    <footer className="border-t border-border">
      <div className="page flex flex-wrap items-center justify-between gap-4 py-8 text-[0.9375rem] text-muted-foreground">
        <p>© {new Date().getFullYear()} {personalInfo.name}</p>
        <a href="#top" className="hover:text-foreground">
          Back to top
        </a>
      </div>
    </footer>
  );
};
