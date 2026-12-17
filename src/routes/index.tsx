import { createFileRoute } from "@tanstack/react-router";
import {
  ArrowUpRight,
  Award,
  BrainCircuit,
  Briefcase,
  Code2,
  Download,
  GraduationCap,
  Mail,
  Sparkles,
  Trophy,
} from "lucide-react";
import type { ReactNode } from "react";

import { GithubIcon, LinkedinIcon } from "@/components/portfolio/icons";
import { ContactForm } from "@/components/portfolio/ContactForm";
import { Navbar } from "@/components/portfolio/Navbar";
import { Reveal } from "@/components/portfolio/Reveal";
import bannerImage from "@/assets/banner-horizon.jpg.asset.json";
import { AuroraHero } from "@/components/ui/futurastic-hero-section";
import ResponsiveHeroBanner from "@/components/ui/responsive-hero-banner";
import {
  achievements,
  banner,
  careerInterests,
  certifications,
  currentlyLearning,
  education,
  experience,
  internship,
  learningJourney,
  navItems,
  profile,
  projects,
  projectsIntro,
  skillGroups,
  skillsNote,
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

// Stays inactive until `profile.resumeUrl` is filled in.
function ResumeButton() {
  const className =
    "glass inline-flex items-center justify-center gap-2 rounded-full px-7 py-3.5 text-sm font-semibold text-foreground transition-all duration-300 focus-visible:ring-3 focus-visible:ring-ring focus-visible:outline-hidden";
  if (!profile.resumeUrl) {
    return (
      <button
        type="button"
        disabled
        title="Resume coming soon"
        className={`${className} cursor-not-allowed opacity-60`}
      >
        <Download className="size-4" />
        Download Resume
        <span className="font-mono text-[10px] font-normal tracking-wider text-muted-foreground uppercase">
          Soon
        </span>
      </button>
    );
  }
  return (
    <a
      href={profile.resumeUrl}
      download
      className={`${className} hover:-translate-y-0.5 hover:border-brand-blue/60 active:scale-[0.98]`}
    >
      <Download className="size-4" />
      Download Resume
    </a>
  );
}

function Hero() {
  return (
    <AuroraHero
      id="home"
      badge={
        <>
          <Sparkles className="size-3.5 text-brand-purple" />
          {profile.degreeShort} · {profile.year}
        </>
      }
      title={
        <>
          Hi, I'm <span className="text-gradient animate-shimmer">{profile.name}</span>
        </>
      }
      subtitle={profile.headline}
      description={profile.about}
      primaryAction={{ label: "View Projects", href: "#projects" }}
      secondaryAction={{ label: "Contact Me", href: "#contact" }}
      extraAction={<ResumeButton />}
      footer={
        <nav aria-label="Sections">
          <ul className="flex max-w-3xl flex-wrap justify-center gap-2">
            {navItems.map((item) => (
              <li key={item.id}>
                <a
                  href={`#${item.id}`}
                  className="glass inline-flex rounded-full px-4 py-2 text-sm font-medium text-muted-foreground transition-all duration-300 hover:-translate-y-0.5 hover:border-brand-purple/60 hover:text-foreground focus-visible:ring-3 focus-visible:ring-ring focus-visible:outline-hidden"
                >
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
      }
    />
  );
}

function Banner(text: typeof banner) {
  return (
    <Reveal>
      <ResponsiveHeroBanner
        backgroundImageUrl={bannerImage.url}
        {...text}
        primaryButtonText="View Projects"
        primaryButtonHref="#projects"
        secondaryButtonText="Contact Me"
        secondaryButtonHref="#contact"
        secondaryButtonIcon={<Mail className="size-4" />}
      />
    </Reveal>
  );
}

const interestIcons = [BrainCircuit, Code2, Sparkles];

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
              <h3 className="mt-8 text-xl font-semibold">Education background</h3>
              <ul className="mt-4 grid gap-3 text-sm text-muted-foreground">
                {education.map((item) => (
                  <li key={item.degree} className="grid grid-cols-[auto_minmax(0,1fr)] gap-3">
                    <GraduationCap className="mt-0.5 size-4 shrink-0 text-brand-blue" />
                    <span className="min-w-0">
                      <span className="font-medium text-foreground">{item.degree}</span>
                      <br />
                      {item.institution} · {item.period}
                    </span>
                  </li>
                ))}
              </ul>
            </Reveal>
            <div className="grid content-start gap-4">
              <Reveal>
                <h3 className="text-xl font-semibold">Career interests</h3>
              </Reveal>
              {careerInterests.map((item, i) => {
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

          <Reveal className="mt-12">
            <h3 className="text-center text-xl font-semibold">My learning journey</h3>
          </Reveal>
          <ol className="mt-6 grid gap-6 md:grid-cols-3">
            {learningJourney.map((step, i) => (
              <li key={step.title} className="h-full">
                <Reveal delay={i * 100} className="glass glass-hover h-full rounded-3xl p-6">
                  <p className="font-mono text-xs tracking-wider text-brand-blue uppercase">
                    {step.period}
                  </p>
                  <h4 className="mt-3 font-display text-lg font-semibold">{step.title}</h4>
                  <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{step.text}</p>
                </Reveal>
              </li>
            ))}
          </ol>
        </Section>

        <Section id="skills">
          <SectionHeading
            eyebrow="Skills"
            title="Tools & technologies"
            text={skillsNote}
          />
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {skillGroups.map((group, i) => (
              <Reveal key={group.title} delay={i * 80} className="glass rounded-3xl p-7">
                <h3 className="text-lg font-semibold">{group.title}</h3>
                <p className="mt-1 text-sm text-muted-foreground">{group.note}</p>
                <ul className="mt-5 flex flex-wrap gap-3">
                  {group.skills.map((skill) => (
                    <li
                      key={skill}
                      className="rounded-full border border-border bg-secondary/60 px-4 py-2 text-sm font-medium transition-all duration-300 hover:-translate-y-0.5 hover:border-brand-purple/60 hover:shadow-glow"
                    >
                      {skill}
                    </li>
                  ))}
                </ul>
              </Reveal>
            ))}
          </div>

          <div className="mt-6 grid gap-6 md:grid-cols-2">
            <Reveal className="glass rounded-3xl p-7 sm:p-8">
              <div className="flex items-center gap-3">
                <span className="bg-gradient-brand grid size-10 shrink-0 place-items-center rounded-xl text-primary-foreground">
                  <Sparkles className="size-5" />
                </span>
                <h3 className="text-lg font-semibold">Currently Learning</h3>
              </div>
              <ul className="mt-6 flex flex-wrap gap-3">
                {currentlyLearning.map((item, k) => (
                  <li
                    key={k}
                    className={
                      item.placeholder
                        ? "rounded-full border border-dashed border-muted-foreground/50 px-4 py-2 text-sm text-muted-foreground"
                        : "rounded-full border border-border bg-secondary/60 px-4 py-2 text-sm font-medium"
                    }
                  >
                    {item.name}
                  </li>
                ))}
              </ul>
            </Reveal>
            <Reveal delay={120} className="glass relative overflow-hidden rounded-3xl p-7 sm:p-8">
              <div className="flex items-center gap-3">
                <span className="bg-gradient-brand shadow-glow grid size-10 shrink-0 place-items-center rounded-xl text-primary-foreground">
                  <Briefcase className="size-5" />
                </span>
                <h3 className="text-lg font-semibold">{internship.title}</h3>
              </div>
              <p className="mt-5 leading-relaxed text-muted-foreground">{internship.text}</p>
              <a
                href="#contact"
                className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-foreground transition-colors hover:text-brand-blue"
              >
                Contact Me
                <ArrowUpRight className="size-4" />
              </a>
            </Reveal>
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
                    {project.award && (
                      <span className="absolute top-4 right-4 inline-flex items-center gap-1.5 rounded-full bg-background/70 px-3 py-1 text-xs font-semibold text-foreground">
                        <Trophy className="size-3.5 text-brand-blue" />
                        {project.award}
                      </span>
                    )}
                  </div>
                  <div className="flex flex-1 flex-col p-6">
                    <p className="font-mono text-xs tracking-wider text-brand-blue uppercase">
                      {project.context}
                    </p>
                    <h3 className="mt-2 text-lg font-semibold">{project.title}</h3>
                    <div className="mt-3 flex-1 text-sm leading-relaxed text-muted-foreground">
                      <p>{project.description}</p>
                      {project.features && <p className="mt-2">Features: {project.features.join(", ")} student records.</p>}
                      {project.placeholder && (
                        <p className="mt-3 flex flex-wrap items-center gap-2">
                          <PlaceholderTag />
                          More details to be added.
                        </p>
                      )}
                    </div>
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
                    {project.github ? (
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
                    ) : (
                      <span className="mt-6 inline-flex items-center gap-2 text-sm font-medium text-muted-foreground">
                        <GithubIcon className="size-4" />
                        GitHub link to be added
                      </span>
                    )}
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
        </Section>

        <Section id="achievements">
          <SectionHeading eyebrow="Achievements" title="Recognition" />
          <div className="mx-auto grid max-w-3xl gap-6">
            {achievements.map((item, i) => (
              <Reveal
                key={item.title + item.detail}
                delay={i * 100}
                className="glass glass-hover grid grid-cols-[auto_minmax(0,1fr)] items-center gap-5 rounded-3xl p-7"
              >
                <span className="bg-gradient-brand shadow-glow grid size-14 shrink-0 place-items-center rounded-2xl text-primary-foreground">
                  <Trophy className="size-7" />
                </span>
                <div className="min-w-0">
                  <h3 className="text-xl font-semibold">{item.title}</h3>
                  <p className="mt-1 text-sm text-muted-foreground">{item.detail}</p>
                </div>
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
          <div className="mx-auto grid max-w-3xl gap-6">
            {education.map((item, i) => (
              <Reveal key={item.degree} delay={i * 100} className="glass rounded-3xl p-7 sm:p-10">
                <div className="grid grid-cols-[auto_minmax(0,1fr)] gap-5">
                  <span className="bg-gradient-brand shadow-glow grid size-14 shrink-0 place-items-center rounded-2xl text-primary-foreground">
                    <GraduationCap className="size-7" />
                  </span>
                  <div className="min-w-0">
                    <h3 className="text-xl font-semibold sm:text-2xl">{item.degree}</h3>
                    {item.status && <p className="mt-1 font-medium text-brand-blue">{item.status}</p>}
                    <div className="mt-4 flex flex-wrap items-center gap-x-3 gap-y-2 text-sm text-muted-foreground">
                      <span>{item.institution}</span>
                      <span aria-hidden="true">•</span>
                      <span>{item.period}</span>
                      {item.placeholder && <PlaceholderTag />}
                    </div>
                    {item.details.length > 0 && (
                      <ul className="mt-5 grid gap-2 text-sm text-muted-foreground">
                        {item.details.map((d) => (
                          <li key={d} className="flex items-center gap-2">
                            <span className="bg-gradient-brand size-1.5 shrink-0 rounded-full" />
                            {d}
                          </li>
                        ))}
                      </ul>
                    )}
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </Section>

        <Section id="certifications">
          <SectionHeading
            eyebrow="Certifications"
            title="Participation certificates"
            text="Certificates will be added here."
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

        <Banner {...banner} />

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
                Send me a message with the form below.
              </p>
              <div className="mx-auto mt-10 max-w-3xl">
                <ContactForm />
              </div>
              <div className="mt-6 grid gap-4 sm:grid-cols-3">
                {[
                  { label: "Email", value: profile.email, href: profile.email && `mailto:${profile.email}`, icon: <Mail className="size-5" /> },
                  { label: "LinkedIn", value: profile.linkedin.replace(/^https?:\/\/(www\.)?/, ""), href: profile.linkedin, icon: <LinkedinIcon className="size-5" /> },
                  { label: "GitHub", value: profile.github.replace(/^https?:\/\/(www\.)?/, ""), href: profile.github, icon: <GithubIcon className="size-5" /> },
                ].map((c) => {
                  const body = (
                    <>
                      <span className="bg-gradient-brand grid size-11 place-items-center rounded-xl text-primary-foreground">
                        {c.icon}
                      </span>
                      <span className="font-display font-semibold">{c.label}</span>
                      <span className="max-w-full truncate text-sm text-muted-foreground">
                        {c.value || "To be added"}
                      </span>
                    </>
                  );
                  return c.href ? (
                    <a
                      key={c.label}
                      href={c.href}
                      target={c.label === "Email" ? undefined : "_blank"}
                      rel="noreferrer"
                      className="glass glass-hover flex min-w-0 flex-col items-center gap-3 rounded-2xl p-6"
                    >
                      {body}
                    </a>
                  ) : (
                    <div
                      key={c.label}
                      className="glass flex min-w-0 flex-col items-center gap-3 rounded-2xl border-dashed p-6 opacity-70"
                    >
                      {body}
                    </div>
                  );
                })}
              </div>
              <div className="mt-8 flex justify-center">
                <ResumeButton />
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
