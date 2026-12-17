import { createFileRoute } from "@tanstack/react-router";
import {
  ArrowRight,
  ArrowUpRight,
  Award,
  BrainCircuit,
  Briefcase,
  Code2,
  GraduationCap,
  Mail,
  Sparkles,
} from "lucide-react";
import type { ReactNode } from "react";

import { GithubIcon, LinkedinIcon } from "@/components/portfolio/icons";
import { Navbar } from "@/components/portfolio/Navbar";
import { Reveal } from "@/components/portfolio/Reveal";
import {
  certifications,
  education,
  experience,
  interests,
  profile,
  projects,
  projectsIntro,
  skillGroups,
} from "@/lib/portfolio-data";

const title = `${profile.name} — ${profile.title}`;
const description = `Portfolio of ${profile.name}, a ${profile.year} ${profile.degreeShort} student: skills, projects, education and contact.`;

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title },
      { name: "description", content: description },
      { property: "og:title", content: title },
      { property: "og:description", content: description },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

const btnPrimary =
  "bg-gradient-brand shadow-glow group inline-flex items-center justify-center gap-2 rounded-full px-7 py-3.5 text-sm font-semibold text-primary-foreground transition-transform duration-300 hover:-translate-y-0.5 hover:scale-[1.03] active:scale-[0.98] focus-visible:ring-3 focus-visible:ring-ring focus-visible:outline-hidden";
const btnGhost =
  "glass inline-flex items-center justify-center gap-2 rounded-full px-7 py-3.5 text-sm font-semibold text-foreground transition-all duration-300 hover:-translate-y-0.5 hover:border-brand-blue/60 active:scale-[0.98] focus-visible:ring-3 focus-visible:ring-ring focus-visible:outline-hidden";

function SectionHeading({ eyebrow, title, text }: { eyebrow: string; title: string; text?: string }) {
  return (
    <Reveal className="mx-auto mb-12 max-w-2xl text-center sm:mb-16">
      <p className="font-mono text-xs font-medium tracking-[0.3em] text-brand-blue uppercase">
        {eyebrow}
      </p>
      <h2 className="mt-4 text-3xl font-bold sm:text-4xl md:text-5xl">{title}</h2>
      {text && <p className="mt-4 text-base text-muted-foreground">{text}</p>}
    </Reveal>
  );
}

function Section({ id, children }: { id: string; children: ReactNode }) {
  return (
    <section id={id} className="relative mx-auto max-w-6xl px-5 py-20 sm:px-8 sm:py-28">
      {children}
    </section>
  );
}

function PlaceholderTag() {
  return (
    <span className="rounded-full border border-dashed border-muted-foreground/50 px-2.5 py-0.5 font-mono text-[10px] tracking-wider text-muted-foreground uppercase">
      Placeholder
    </span>
  );
}

function Hero() {
  return (
    <section id="home" className="relative isolate overflow-hidden">
      <div aria-hidden="true" className="absolute inset-0 -z-10">
        <div className="bg-grid absolute inset-0" />
        <div className="orb -top-24 -left-24 size-[28rem] animate-drift bg-brand-purple/40" />
        <div className="orb top-1/3 -right-32 size-[32rem] animate-float-slow bg-brand-blue/35" />
        <div className="orb bottom-0 left-1/3 size-72 animate-float bg-brand-cyan/20" />
      </div>

      <div className="mx-auto grid min-h-svh max-w-6xl items-center gap-14 px-5 pt-32 pb-20 sm:px-8 lg:grid-cols-[1.15fr_0.85fr] lg:gap-10">
        <div className="text-center lg:text-left">
          <p className="glass inline-flex animate-fade-up items-center gap-2 rounded-full px-4 py-2 text-xs font-medium text-muted-foreground">
            <Sparkles className="size-3.5 text-brand-purple" />
            {profile.degreeShort} · {profile.year}
          </p>
          <h1
            className="mt-7 animate-fade-up text-5xl leading-[1.05] font-bold sm:text-6xl xl:text-7xl"
            style={{ animationDelay: "120ms" }}
          >
            Hi, I'm <span className="text-gradient animate-shimmer">{profile.name}</span>
          </h1>
          <p
            className="mt-5 animate-fade-up font-display text-xl font-medium text-foreground/90 sm:text-2xl"
            style={{ animationDelay: "220ms" }}
          >
            {profile.title}
          </p>
          <p
            className="mx-auto mt-5 max-w-xl animate-fade-up text-base leading-relaxed text-muted-foreground sm:text-lg lg:mx-0"
            style={{ animationDelay: "320ms" }}
          >
            {profile.about}
          </p>
          <div
            className="mt-9 flex animate-fade-up flex-col items-stretch justify-center gap-4 sm:flex-row sm:items-center lg:justify-start"
            style={{ animationDelay: "420ms" }}
          >
            <a href="#projects" className={btnPrimary}>
              View Projects
              <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" />
            </a>
            <a href="#contact" className={btnGhost}>
              Contact Me
            </a>
          </div>
        </div>

        <div
          aria-hidden="true"
          className="relative mx-auto w-full max-w-md animate-fade-up"
          style={{ animationDelay: "500ms" }}
        >
          <div className="bg-gradient-brand absolute -inset-6 rounded-[2.5rem] opacity-25 blur-3xl" />
          <div className="glass relative animate-float rounded-3xl p-6 font-mono text-[13px] leading-7 sm:p-7 sm:text-sm">
            <div className="mb-5 flex items-center gap-2">
              <span className="size-3 rounded-full bg-destructive/80" />
              <span className="size-3 rounded-full bg-chart-3/80" />
              <span className="size-3 rounded-full bg-brand-cyan/80" />
              <span className="ml-3 text-xs text-muted-foreground">about_me.py</span>
            </div>
            <p>
              <span className="text-brand-purple">class</span>{" "}
              <span className="text-brand-cyan">Student</span>:
            </p>
            <p className="pl-5">
              degree = <span className="text-brand-blue">"B.Tech CSE (AI)"</span>
            </p>
            <p className="pl-5">
              year = <span className="text-brand-blue">"{profile.year}"</span>
            </p>
            <p className="pl-5">interests = [</p>
            {interests.map((item) => (
              <p key={item} className="pl-10 text-brand-blue">
                "{item}",
              </p>
            ))}
            <p className="pl-5">]</p>
            <p className="mt-2 text-muted-foreground">
              &gt;&gt;&gt; keep_learning()
              <span className="ml-1 inline-block h-4 w-2 animate-blink bg-brand-purple align-middle" />
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}

const interestIcons = [Code2, BrainCircuit, Sparkles];

function Index() {
  return (
    <div className="relative min-h-screen overflow-x-clip">
      <Navbar />
      <main>
        <Hero />

        <Section id="about">
          <SectionHeading eyebrow="About Me" title="A little about me" />
          <div className="grid gap-6 lg:grid-cols-[1.1fr_1fr]">
            <Reveal className="glass rounded-3xl p-7 sm:p-9">
              <h3 className="text-xl font-semibold">Introduction</h3>
              <p className="mt-4 leading-relaxed text-muted-foreground">{profile.about}</p>
              <h3 className="mt-8 text-xl font-semibold">Career interests</h3>
              <p className="mt-4 leading-relaxed text-muted-foreground">{profile.title}</p>
            </Reveal>
            <div className="grid gap-4">
              {interests.map((item, i) => {
                const Icon = interestIcons[i] ?? BrainCircuit;
                return (
                  <Reveal
                    key={item}
                    delay={i * 100}
                    className="glass glass-hover grid grid-cols-[auto_minmax(0,1fr)] items-center gap-4 rounded-2xl p-5"
                  >
                    <span className="bg-gradient-brand grid size-11 shrink-0 place-items-center rounded-xl text-primary-foreground">
                      <Icon className="size-5" />
                    </span>
                    <div className="min-w-0">
                      <h3 className="text-base font-semibold">{item}</h3>
                    </div>
                  </Reveal>
                );
              })}
            </div>
          </div>
        </Section>

        <Section id="skills">
          <SectionHeading
            eyebrow="Skills"
            title="Tools & technologies"
            text="Skills I currently know. More will be added as I learn."
          />
          <div className="grid gap-6 md:grid-cols-2">
            {skillGroups.map((group, i) => (
              <Reveal key={group.title} delay={i * 120} className="glass rounded-3xl p-7 sm:p-8">
                <div className="flex items-center gap-3">
                  <span className="bg-gradient-brand grid size-10 shrink-0 place-items-center rounded-xl text-primary-foreground">
                    {i === 0 ? <Code2 className="size-5" /> : <BrainCircuit className="size-5" />}
                  </span>
                  <h3 className="text-lg font-semibold">{group.title}</h3>
                </div>
                <ul className="mt-6 flex flex-wrap gap-3">
                  {group.skills.map((skill, k) =>
                    skill.placeholder ? (
                      <li
                        key={k}
                        className="rounded-full border border-dashed border-muted-foreground/50 px-4 py-2 text-sm text-muted-foreground"
                      >
                        {skill.name}
                      </li>
                    ) : (
                      <li
                        key={k}
                        className="rounded-full border border-border bg-secondary/60 px-4 py-2 text-sm font-medium transition-all duration-300 hover:-translate-y-0.5 hover:border-brand-purple/60 hover:shadow-glow"
                      >
                        {skill.name}
                        {skill.level && (
                          <span className="ml-2 text-xs font-normal text-brand-blue">
                            {skill.level}
                          </span>
                        )}
                      </li>
                    ),
                  )}
                </ul>
              </Reveal>
            ))}
          </div>
        </Section>

        <Section id="projects">
          <SectionHeading
            eyebrow="Projects"
            title="Things I've built"
            text={projectsIntro}
          />
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {projects.map((project, i) => (
              <Reveal key={project.title} delay={i * 100} className="h-full">
                <article className="glass glass-hover flex h-full flex-col overflow-hidden rounded-3xl">
                  <div className="bg-gradient-brand relative h-36 opacity-80">
                    <div className="bg-grid absolute inset-0" />
                    <span className="absolute bottom-4 left-5 font-mono text-4xl font-bold text-primary-foreground/70">
                      0{i + 1}
                    </span>
                  </div>
                  <div className="flex flex-1 flex-col p-6">
                    <div className="flex flex-wrap items-center gap-2">
                      <h3 className="text-lg font-semibold">{project.title}</h3>
                      {project.placeholder && <PlaceholderTag />}
                    </div>
                    <p className="mt-3 flex-1 text-sm leading-relaxed text-muted-foreground">
                      {project.description}
                    </p>
                    <ul className="mt-5 flex flex-wrap gap-2">
                      {project.tags.map((tag, t) => (
                        <li
                          key={t}
                          className="rounded-full bg-secondary px-3 py-1 text-xs text-muted-foreground"
                        >
                          {tag}
                        </li>
                      ))}
                    </ul>
                    <a
                      href={project.github}
                      target="_blank"
                      rel="noreferrer"
                      className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-foreground transition-colors hover:text-brand-blue"
                    >
                      <GithubIcon className="size-4" />
                      View on GitHub
                      <ArrowUpRight className="size-4" />
                    </a>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
        </Section>

        <Section id="experience">
          <SectionHeading
            eyebrow="Experience"
            title="Work & internships"
            text="Experience will be added here."
          />
          <div className="mx-auto grid max-w-3xl gap-6">
            {experience.map((item, i) => (
              <Reveal key={i} delay={i * 100} className="glass rounded-3xl p-7 sm:p-10">
                <div className="grid grid-cols-[auto_minmax(0,1fr)] gap-5">
                  <span className="bg-gradient-brand shadow-glow grid size-14 shrink-0 place-items-center rounded-2xl text-primary-foreground">
                    <Briefcase className="size-7" />
                  </span>
                  <div className="min-w-0">
                    <h3 className="text-xl font-semibold sm:text-2xl">{item.role}</h3>
                    <div className="mt-3 flex flex-wrap items-center gap-x-3 gap-y-2 text-sm text-muted-foreground">
                      <span>{item.organization}</span>
                      <span aria-hidden="true">•</span>
                      <span>{item.period}</span>
                      {item.placeholder && <PlaceholderTag />}
                    </div>
                    <ul className="mt-5 grid gap-2 text-sm text-muted-foreground">
                      {item.details.map((d) => (
                        <li key={d} className="flex items-center gap-2">
                          <span className="bg-gradient-brand size-1.5 shrink-0 rounded-full" />
                          {d}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </Section>

        <Section id="education">
          <SectionHeading eyebrow="Education" title="Academic background" />
          <Reveal className="glass mx-auto max-w-3xl rounded-3xl p-7 sm:p-10">
            <div className="grid grid-cols-[auto_minmax(0,1fr)] gap-5">
              <span className="bg-gradient-brand shadow-glow grid size-14 shrink-0 place-items-center rounded-2xl text-primary-foreground">
                <GraduationCap className="size-7" />
              </span>
              <div className="min-w-0">
                <h3 className="text-xl font-semibold sm:text-2xl">{education.degree}</h3>
                <p className="mt-1 font-medium text-brand-blue">{education.status}</p>
                <div className="mt-4 flex flex-wrap items-center gap-x-3 gap-y-2 text-sm text-muted-foreground">
                  <span>{education.institution}</span>
                  <span aria-hidden="true">•</span>
                  <span>{education.period}</span>
                  <PlaceholderTag />
                </div>
                <ul className="mt-5 grid gap-2 text-sm text-muted-foreground">
                  {education.details.map((d) => (
                    <li key={d} className="flex items-center gap-2">
                      <span className="bg-gradient-brand size-1.5 shrink-0 rounded-full" />
                      {d}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </Reveal>
        </Section>

        <Section id="certifications">
          <SectionHeading
            eyebrow="Certifications"
            title="Courses & credentials"
            text="Certifications will be listed here."
          />
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {certifications.map((cert, i) => (
              <Reveal
                key={cert.title}
                delay={i * 100}
                className="glass glass-hover rounded-3xl p-6"
              >
                <div className="flex items-center justify-between gap-3">
                  <span className="grid size-11 place-items-center rounded-xl bg-secondary text-brand-purple">
                    <Award className="size-5" />
                  </span>
                  {cert.placeholder && <PlaceholderTag />}
                </div>
                <h3 className="mt-5 text-lg font-semibold">{cert.title}</h3>
                <p className="mt-1 text-sm text-muted-foreground">{cert.issuer}</p>
                <p className="mt-4 font-mono text-xs text-muted-foreground">{cert.date}</p>
              </Reveal>
            ))}
          </div>
        </Section>

        <Section id="contact">
          <Reveal className="glass relative overflow-hidden rounded-[2rem] px-6 py-14 text-center sm:px-12 sm:py-20">
            <div
              aria-hidden="true"
              className="orb -top-20 left-1/2 size-80 -translate-x-1/2 bg-brand-purple/40"
            />
            <div className="relative">
              <p className="font-mono text-xs font-medium tracking-[0.3em] text-brand-blue uppercase">
                Contact
              </p>
              <h2 className="mt-4 text-3xl font-bold sm:text-5xl">
                Let's <span className="text-gradient">connect</span>
              </h2>
              <p className="mx-auto mt-4 max-w-xl text-muted-foreground">
                Reach out through any of the links below.
              </p>
              <div className="mt-10 grid gap-4 sm:grid-cols-3">
                {[
                  { label: "Email", value: profile.email, href: `mailto:${profile.email}`, icon: <Mail className="size-5" /> },
                  { label: "LinkedIn", value: profile.linkedin.replace(/^https?:\/\/(www\.)?/, ""), href: profile.linkedin, icon: <LinkedinIcon className="size-5" /> },
                  { label: "GitHub", value: profile.github.replace(/^https?:\/\/(www\.)?/, ""), href: profile.github, icon: <GithubIcon className="size-5" /> },
                ].map((c) => (
                  <a
                    key={c.label}
                    href={c.href}
                    target={c.label === "Email" ? undefined : "_blank"}
                    rel="noreferrer"
                    className="glass glass-hover flex min-w-0 flex-col items-center gap-3 rounded-2xl p-6"
                  >
                    <span className="bg-gradient-brand grid size-11 place-items-center rounded-xl text-primary-foreground">
                      {c.icon}
                    </span>
                    <span className="font-display font-semibold">{c.label}</span>
                    <span className="max-w-full truncate text-sm text-muted-foreground">
                      {c.value}
                    </span>
                  </a>
                ))}
              </div>
            </div>
          </Reveal>
        </Section>
      </main>

      <footer className="border-t border-border px-5 py-8 text-center text-sm text-muted-foreground">
        © {profile.name}. Built with passion for AI.
      </footer>
    </div>
  );
}
