import { createFileRoute } from "@tanstack/react-router";
import { Award, Mail, MapPin, Phone } from "lucide-react";
import type { ReactNode } from "react";

import profilePhoto from "@/assets/abegail-pancho-profile.jpg.asset.json";
import casLogo from "@/assets/cas-up-manila-logo.png.asset.json";
import {
  education,
  experience,
  profile,
  recognition,
  reference,
  research,
  skills,
} from "@/data/cv";

const title = "Abegail S. Pancho — Curriculum Vitae";
const description =
  "CV of Abegail S. Pancho: IT support, web management, project coordination and health informatics. MS Health Informatics student at UP Manila.";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title },
      { name: "description", content: description },
      { property: "og:title", content: title },
      { property: "og:description", content: description },
      { property: "og:type", content: "profile" },
      { name: "twitter:card", content: "summary" },
    ],
  }),
  component: Index,
});

const sections = [
  { id: "summary", label: "Summary" },
  { id: "education", label: "Education" },
  { id: "research", label: "Research" },
  { id: "recognition", label: "Recognition" },
  { id: "experience", label: "Experience" },
  { id: "skills", label: "Skills" },
  { id: "reference", label: "Reference" },
];

function Section({ id, label, children }: { id: string; label: string; children: ReactNode }) {
  return (
    <section
      id={id}
      aria-labelledby={`${id}-heading`}
      className="grid scroll-mt-20 gap-6 border-t border-border py-12 md:grid-cols-[11rem_minmax(0,1fr)] md:gap-10 md:py-16"
    >
      <h2
        id={`${id}-heading`}
        className="font-display text-2xl font-semibold text-primary md:sticky md:top-20 md:self-start"
      >
        {label}
      </h2>
      <div className="min-w-0">{children}</div>
    </section>
  );
}

function Index() {
  return (
    <div className="min-h-screen bg-background text-foreground">
      <header className="bg-primary text-primary-foreground">
        <div className="mx-auto flex max-w-5xl flex-col items-center px-6 pt-10 pb-28 text-center">
          <img
            src={casLogo.url}
            alt="College of Arts and Sciences, UP Manila seal"
            width={96}
            height={96}
            className="size-24 rounded-full bg-background shadow-seal"
          />
          <p className="mt-5 font-display text-2xl font-semibold tracking-tight sm:text-3xl">
            College of Arts and Sciences
          </p>
          <p className="mt-2 text-xs font-medium tracking-[0.28em] text-primary-foreground/80 uppercase sm:text-sm">
            University of the Philippines Manila
          </p>
        </div>
        <div className="h-1.5 bg-forest" />
      </header>

      <main className="mx-auto max-w-5xl px-6">
        <div className="-mt-24 flex flex-col items-center text-center">
          <img
            src={profilePhoto.url}
            alt="Portrait of Abegail S. Pancho"
            width={600}
            height={600}
            fetchPriority="high"
            className="size-44 rounded-full border-4 border-background bg-card object-cover shadow-portrait sm:size-48"
          />
          <h1 className="mt-6 font-display text-4xl font-semibold tracking-tight text-balance sm:text-6xl">
            {profile.name}
          </h1>
          <p className="mt-3 text-sm font-semibold tracking-[0.22em] text-forest uppercase">
            {profile.role}
          </p>
          <ul className="mt-6 flex flex-wrap justify-center gap-2">
            {profile.focus.map((item) => (
              <li
                key={item}
                className="rounded-full border border-primary/25 bg-card px-3.5 py-1 text-sm text-primary"
              >
                {item}
              </li>
            ))}
          </ul>
          <ul className="mt-8 flex flex-col items-center gap-x-8 gap-y-3 text-sm text-muted-foreground sm:flex-row sm:flex-wrap sm:justify-center">
            <li>
              <a
                href={profile.phoneHref}
                className="inline-flex items-center gap-2 transition-colors hover:text-primary"
              >
                <Phone className="size-4 shrink-0 text-forest" aria-hidden />
                {profile.phone}
              </a>
            </li>
            <li>
              <a
                href={`mailto:${profile.email}`}
                className="inline-flex items-center gap-2 break-all transition-colors hover:text-primary"
              >
                <Mail className="size-4 shrink-0 text-forest" aria-hidden />
                {profile.email}
              </a>
            </li>
            <li className="inline-flex items-center gap-2">
              <MapPin className="size-4 shrink-0 text-forest" aria-hidden />
              {profile.address}
            </li>
          </ul>
        </div>

        <nav
          aria-label="Sections"
          className="sticky top-0 z-10 mt-12 -mx-6 border-y border-border bg-background/90 px-6 backdrop-blur-sm"
        >
          <ul className="flex gap-6 overflow-x-auto py-3 text-sm font-medium sm:justify-center sm:gap-10">
            {sections.map((s) => (
              <li key={s.id} className="shrink-0">
                <a href={`#${s.id}`} className="text-muted-foreground transition-colors hover:text-primary">
                  {s.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <section
          id="summary"
          aria-labelledby="summary-heading"
          className="grid scroll-mt-20 gap-6 py-12 md:grid-cols-[11rem_minmax(0,1fr)] md:gap-10 md:py-16"
        >
          <h2 id="summary-heading" className="font-display text-2xl font-semibold text-primary">
            Professional Summary
          </h2>
          <p className="font-display text-xl leading-relaxed text-pretty sm:text-2xl sm:leading-relaxed">
            {profile.summary}
          </p>
        </section>

        <Section id="education" label="Education">
          <ol className="space-y-10">
            {education.map((e) => (
              <li key={e.school}>
                <p className="text-sm font-medium tracking-wide text-forest">{e.period}</p>
                <h3 className="mt-1 font-display text-2xl font-semibold">{e.degree}</h3>
                <p className="mt-1 font-medium text-primary">{e.school}</p>
                <p className="mt-3 leading-relaxed text-muted-foreground">
                  <span className="font-medium text-foreground">{e.detailLabel}: </span>
                  {e.detail}
                </p>
                {e.award ? (
                  <p className="mt-4 inline-flex items-start gap-2.5 rounded-md border border-forest/30 bg-forest/8 px-3.5 py-2 text-sm">
                    <Award className="mt-0.5 size-4 shrink-0 text-forest" aria-hidden />
                    <span>
                      <span className="font-semibold text-forest">{e.award}</span>
                      <span className="text-muted-foreground"> — {e.awardPeriod}</span>
                    </span>
                  </p>
                ) : null}
              </li>
            ))}
          </ol>
        </Section>

        <Section id="research" label="Research & Academic Work">
          <ol className="space-y-10">
            {research.map((r) => (
              <li key={r.title}>
                <p className="text-xs font-semibold tracking-[0.18em] text-forest uppercase">
                  {r.label}
                </p>
                <h3 className="mt-2 font-display text-2xl font-semibold text-balance">{r.title}</h3>
                <p className="mt-3 leading-relaxed text-muted-foreground">{r.description}</p>
              </li>
            ))}
          </ol>
        </Section>

        <Section id="recognition" label="Recognition & Presentations">
          <ol className="space-y-10">
            {recognition.map((r) => (
              <li key={r.title} className="rounded-lg border border-forest/30 bg-forest/8 p-6">
                <p className="text-xs font-semibold tracking-[0.18em] text-forest uppercase">
                  {r.label}
                </p>
                <h3 className="mt-2 flex items-start gap-2.5 font-display text-2xl font-semibold">
                  <Award className="mt-1.5 size-5 shrink-0 text-forest" aria-hidden />
                  {r.title}
                </h3>
                <p className="mt-1 font-medium text-primary">{r.event}</p>
                <p className="mt-3 leading-relaxed text-muted-foreground">{r.description}</p>
              </li>
            ))}
          </ol>
        </Section>

        <Section id="experience" label="Professional Experience">
          <ol className="space-y-12 border-l border-primary/20 pl-6 sm:pl-8">
            {experience.map((job) => (
              <li key={`${job.company}-${job.period}`} className="relative">
                <span
                  aria-hidden
                  className="absolute top-1.5 -left-6 size-3 -translate-x-1/2 rounded-full border-2 border-background bg-primary sm:-left-8"
                />
                <p className="text-sm font-medium tracking-wide text-forest">{job.period}</p>
                <h3 className="mt-1 font-display text-2xl font-semibold">{job.title}</h3>
                <p className="mt-1 font-medium text-primary">{job.company}</p>
                <ul className="mt-4 list-disc space-y-2 pl-5 leading-relaxed text-muted-foreground marker:text-primary/50">
                  {job.points.map((p) => (
                    <li key={p}>{p}</li>
                  ))}
                </ul>
              </li>
            ))}
          </ol>
        </Section>

        <Section id="skills" label="Core Skills">
          <dl className="divide-y divide-border">
            {skills.map((group) => (
              <div
                key={group.area}
                className="grid gap-3 py-5 first:pt-0 last:pb-0 sm:grid-cols-[10rem_minmax(0,1fr)] sm:gap-6"
              >
                <dt className="font-semibold">{group.area}</dt>
                <dd>
                  <ul className="flex flex-wrap gap-2">
                    {group.items.map((item) => (
                      <li
                        key={item}
                        className="rounded-md bg-secondary px-2.5 py-1 text-sm text-secondary-foreground"
                      >
                        {item}
                      </li>
                    ))}
                  </ul>
                </dd>
              </div>
            ))}
          </dl>
        </Section>

        <Section id="reference" label="Reference">
          <div className="rounded-lg border border-border bg-card p-6">
            <p className="font-display text-2xl font-semibold">{reference.name}</p>
            <p className="mt-1 font-medium text-primary">{reference.position}</p>
            <p className="mt-3 text-sm text-muted-foreground">
              Relationship: {reference.relationship}
            </p>
            <a
              href={`mailto:${reference.email}`}
              className="mt-2 inline-flex items-center gap-2 text-sm break-all text-muted-foreground transition-colors hover:text-primary"
            >
              <Mail className="size-4 shrink-0 text-forest" aria-hidden />
              {reference.email}
            </a>
          </div>
        </Section>
      </main>

      <footer className="mt-8 border-t-4 border-forest bg-primary text-primary-foreground">
        <div className="mx-auto max-w-5xl px-6 py-8 text-center text-sm text-primary-foreground/80">
          <p>{profile.name} · College of Arts and Sciences, University of the Philippines Manila</p>
          <a
            href={`mailto:${profile.universityEmail}`}
            className="mt-2 inline-flex items-center gap-2 break-all transition-colors hover:text-primary-foreground"
          >
            <Mail className="size-4 shrink-0" aria-hidden />
            {profile.universityEmail}
          </a>
        </div>
      </footer>
    </div>
  );
}
