import { useEffect, useState } from "react";
import { Github, Linkedin, RotateCcw } from "lucide-react";
import { featuredDecision as d, personalInfo } from "@/data/portfolio-data";

const STEP_MS = 650;
const totalSteps = d.trace.length + 1; // each tool call, then the decision

const prefersReducedMotion = () =>
  typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

const AgentReplay = () => {
  const [step, setStep] = useState(() => (prefersReducedMotion() ? totalSteps : 0));
  const [run, setRun] = useState(0);

  useEffect(() => {
    if (prefersReducedMotion()) {
      setStep(totalSteps);
      return;
    }
    setStep(0);
    const timers = Array.from({ length: totalSteps }, (_, i) =>
      window.setTimeout(() => setStep(i + 1), 500 + i * STEP_MS),
    );
    return () => timers.forEach(clearTimeout);
  }, [run]);

  const done = step >= totalSteps;

  return (
    <figure className="relative">
      <div
        className="pointer-events-none absolute -inset-10 -z-10 rounded-full opacity-60 blur-3xl"
        style={{
          background:
            "radial-gradient(closest-side, hsl(var(--alert) / 0.22), transparent 70%), radial-gradient(closest-side at 80% 20%, hsl(var(--primary) / 0.18), transparent 70%)",
        }}
        aria-hidden="true"
      />

      <div className="overflow-hidden rounded-xl border border-border bg-card shadow-[0_24px_60px_-24px_rgba(0,0,0,0.7)]">
        <div className="flex items-center justify-between border-b border-border px-5 py-3">
          <p className="text-[0.9375rem] font-medium">
            Fraud agent{" "}
            <span className="font-normal text-muted-foreground">
              {done ? "finished its review" : (
                <>
                  is reviewing<span className="caret">_</span>
                </>
              )}
            </span>
          </p>
          <button
            type="button"
            onClick={() => setRun((r) => r + 1)}
            className="inline-flex items-center gap-1.5 rounded-md px-2 py-1 text-[0.875rem] text-muted-foreground transition-colors hover:bg-raised hover:text-foreground disabled:opacity-40"
            disabled={!done}
          >
            <RotateCcw size={14} aria-hidden="true" /> Replay
          </button>
        </div>

        <div className="px-5 pb-5 pt-4">
          <div className="flex flex-wrap items-baseline justify-between gap-x-4">
            <p className="font-medium">{d.merchant}</p>
            <p className="text-[0.9375rem] text-muted-foreground">
              {d.when}, {d.category}
            </p>
          </div>
          <p className="num text-[2rem] font-extrabold leading-tight">{d.amount}</p>

          <ol className="mono mt-4 space-y-2 rounded-lg bg-background/70 p-4 text-[0.8125rem] leading-relaxed" aria-label="Agent tool calls">
            {d.trace.map((t, i) => (
              <li
                key={`${run}-${t.tool}`}
                className={step > i ? "trace-line" : "invisible"}
                aria-hidden={step > i ? undefined : true}
              >
                <span className="text-primary">{t.tool}</span>
                <span className="text-muted-foreground">()</span>
                <span className="block pl-4 text-foreground/80">{t.result}</span>
              </li>
            ))}
          </ol>

          <div aria-live="polite">
            <div
              key={`verdict-${run}`}
              className={`mt-4 rounded-lg border border-alert/40 bg-alert-tint p-4 shadow-[0_0_40px_-12px_hsl(var(--alert)/0.6)] ${
                done ? "trace-line" : "invisible"
              }`}
              aria-hidden={done ? undefined : true}
            >
              <div className="flex items-baseline justify-between gap-4">
                <p className="text-[1.5rem] font-extrabold leading-none text-alert">{d.action}</p>
                <p className="text-[0.9375rem] font-medium text-alert">{d.risk}</p>
              </div>
              <p className="mt-3 text-[0.9375rem] leading-relaxed text-foreground/90">{d.reason}</p>
            </div>
          </div>
        </div>
      </div>

      <figcaption className="mt-3 text-[0.9375rem] text-muted-foreground">
        A replay of a real review by my{" "}
        <a href="#work" className="text-link">
          Fraud Detection Agent
        </a>
        , using the tool results it actually received.
      </figcaption>
    </figure>
  );
};

export const Hero = () => {
  return (
    <section id="top" className="relative overflow-hidden">
      <div className="hero-grid pointer-events-none absolute inset-0" aria-hidden="true" />
      <div className="page relative pb-20 pt-28 md:pb-28 md:pt-36">
        <div className="grid items-center gap-14 lg:grid-cols-[1.05fr_1fr] lg:gap-16">
          <div>
            <p className="mb-6 inline-flex items-center gap-2 rounded-full border border-border bg-card/60 px-3 py-1 text-[0.875rem] text-muted-foreground">
              <span className="relative flex h-2 w-2" aria-hidden="true">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-approve opacity-60" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-approve" />
              </span>
              {personalInfo.status}
            </p>

            <h1 className="text-[2.5rem] font-extrabold leading-[1.04] md:text-[3.75rem]">
              {personalInfo.headline}
            </h1>

            <p className="mt-6 max-w-[34rem] text-lg text-muted-foreground">
              I'm {personalInfo.name}, a {personalInfo.role}. {personalInfo.shortBio}
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-3">
              <a
                href="#work"
                className="inline-flex items-center rounded-md bg-primary px-5 py-3 font-semibold text-primary-foreground shadow-[0_0_32px_-8px_hsl(var(--primary)/0.7)] transition-transform hover:-translate-y-0.5"
              >
                See my work
              </a>
              <a
                href={personalInfo.github}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-md border border-border bg-card px-4 py-3 font-medium transition-colors hover:border-foreground/40"
              >
                <Github size={18} aria-hidden="true" /> GitHub
              </a>
              <a
                href={personalInfo.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-md border border-border bg-card px-4 py-3 font-medium transition-colors hover:border-foreground/40"
              >
                <Linkedin size={18} aria-hidden="true" /> LinkedIn
              </a>
            </div>
          </div>

          <AgentReplay />
        </div>
      </div>
    </section>
  );
};
