import {
  about,
  beyond,
  contact,
  education,
  experience,
  leadership,
  profile,
  projects,
  stats,
  headings,
} from "@/data/content";
import { ContactForm } from "@/components/contact-form";
import { externalProps } from "@/lib/links";

function SectionLabel({ children }: { children: React.ReactNode }) {
  return (
    <p className="font-mono text-xs uppercase tracking-[0.25em] text-green-400">
      {children}
    </p>
  );
}

export function About() {
  return (
    <section id="about" className="scroll-mt-20 px-4 py-16 sm:py-20">
      <div className="mx-auto max-w-6xl">
        <SectionLabel>About</SectionLabel>
        <h2 className="mt-3 text-3xl font-extrabold leading-tight sm:text-4xl">
          {about.headingA}
          <br />
          {about.headingB}
          <br />
          {about.headingC}
          <br />
          <span className="text-zinc-500">{about.headingD}</span>
        </h2>
        <p className="mt-4 font-mono text-sm text-zinc-400">
          {about.meta.join("  ·  ")}
        </p>
        <div className="mt-6 max-w-3xl space-y-4 text-zinc-300">
          {about.paragraphs.map((p, i) => (
            <p key={i}>{p}</p>
          ))}
          <p className="border-l-2 border-green-500 pl-4 text-sm text-zinc-400">
            {about.interests}
          </p>
        </div>
        <div className="mt-10 grid grid-cols-2 gap-4 sm:grid-cols-4">
          {stats.map((s) => (
            <div
              key={s.label}
              className="rounded-lg border border-zinc-800 bg-zinc-900/50 p-5"
            >
              <p className="text-3xl font-extrabold text-green-400">{s.value}</p>
              <p className="mt-1 text-sm text-zinc-400">{s.label}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

const projectGradients = [
  "from-emerald-500/30 via-zinc-900 to-zinc-900",
  "from-cyan-500/30 via-zinc-900 to-zinc-900",
  "from-violet-500/30 via-zinc-900 to-zinc-900",
  "from-amber-500/30 via-zinc-900 to-zinc-900",
];

export function Work() {
  return (
    <section id="work" className="scroll-mt-20 border-t border-zinc-800 px-4 py-16 sm:py-20">
      <div className="mx-auto max-w-6xl">
        <SectionLabel>Work</SectionLabel>
        <h2 className="mt-3 text-3xl font-extrabold sm:text-4xl">
          {headings.work}
        </h2>
        <p className="mt-2 font-mono text-sm text-zinc-500">
          {String(projects.length).padStart(2, "0")} featured projects
        </p>
        <div className="mt-10 space-y-8">
          {projects.map((p, i) => (
            <article
              key={p.title}
              className="overflow-hidden rounded-xl border border-zinc-800 bg-zinc-900/40 transition hover:border-green-500/50"
            >
              <div
                className={`flex h-40 items-center justify-center bg-gradient-to-br ${projectGradients[i % projectGradients.length]}`}
              >
                <span className="font-mono text-5xl font-bold text-zinc-700">
                  {p.title.charAt(0)}
                </span>
              </div>
              <div className="p-6 sm:p-8">
                <div className="flex flex-wrap items-center gap-3 font-mono text-xs">
                  <span className="rounded-full border border-green-500/50 px-3 py-1 text-green-400">
                    {p.category}
                  </span>
                  <span className="text-zinc-500">{p.year}</span>
                </div>
                <h3 className="mt-3 text-2xl font-bold">{p.title}</h3>
                <p className="mt-2 max-w-3xl text-zinc-300">{p.description}</p>
                <div className="mt-4 flex items-center gap-3 rounded-lg border border-zinc-800 bg-zinc-950 px-4 py-3 font-mono text-sm">
                  <span className="text-zinc-500">{p.metricLabel}</span>
                  <span className="text-xl font-bold text-green-400">
                    {p.metricValue}
                  </span>
                </div>
                <div className="mt-4 flex flex-wrap gap-2">
                  {p.tags.map((t) => (
                    <span
                      key={t}
                      className="rounded bg-zinc-800 px-2.5 py-1 font-mono text-xs text-zinc-300"
                    >
                      {t}
                    </span>
                  ))}
                </div>
                {(p.liveUrl || p.codeUrl) && (
                  <div className="mt-5 flex gap-4 text-sm">
                    {p.liveUrl && (
                      <a href={p.liveUrl} {...externalProps(p.liveUrl)} className="text-green-400 hover:underline">
                        Read case study →
                      </a>
                    )}
                    {p.codeUrl && (
                      <a href={p.codeUrl} {...externalProps(p.codeUrl)} className="text-zinc-400 hover:text-green-400">
                        Code ↗
                      </a>
                    )}
                  </div>
                )}
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

function TimelineRow({
  initials,
  title,
  detail,
  period,
  status,
}: {
  initials: string;
  title: string;
  detail: string;
  period: string;
  status: string;
}) {
  return (
    <div className="flex gap-4 rounded-xl border border-zinc-800 bg-zinc-900/40 p-5">
      <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-lg bg-zinc-800 font-mono text-sm font-bold text-green-400">
        {initials}
      </div>
      <div className="min-w-0">
        <div className="flex flex-wrap items-center gap-2">
          <h3 className="font-bold">{title}</h3>
          <span className="rounded-full bg-green-500/15 px-2.5 py-0.5 font-mono text-xs text-green-400">
            {status}
          </span>
        </div>
        <p className="mt-0.5 text-sm text-zinc-300">{detail}</p>
        <p className="mt-1 font-mono text-xs text-zinc-500">{period}</p>
      </div>
    </div>
  );
}

export function Education() {
  return (
    <section id="education" className="scroll-mt-20 border-t border-zinc-800 px-4 py-16">
      <div className="mx-auto max-w-6xl">
        <SectionLabel>Education</SectionLabel>
        <h2 className="mt-3 text-3xl font-extrabold sm:text-4xl">
          {headings.education}
        </h2>
        <div className="mt-8 space-y-4">
          {education.map((e) => (
            <TimelineRow
              key={e.school}
              initials={e.initials}
              title={e.school}
              detail={e.detail}
              period={e.period}
              status={e.status}
            />
          ))}
        </div>
      </div>
    </section>
  );
}

export function Experience() {
  return (
    <section id="experience" className="scroll-mt-20 border-t border-zinc-800 px-4 py-16">
      <div className="mx-auto max-w-6xl">
        <SectionLabel>Experience</SectionLabel>
        <h2 className="mt-3 text-3xl font-extrabold sm:text-4xl">
          {headings.experience}
        </h2>
        <div className="mt-8 space-y-4">
          {experience.map((e) => (
            <TimelineRow
              key={e.company}
              initials={e.initials}
              title={e.company}
              detail={`${e.role}`}
              period={e.period}
              status={e.status}
            />
          ))}
        </div>
        {profile.resumeUrl && (
          <a
            href={profile.resumeUrl}
            className="mt-6 inline-block text-sm text-green-400 hover:underline"
          >
            {headings.experienceResume}
          </a>
        )}
        {leadership.length > 0 && (
        <div className="mt-12">
          <SectionLabel>Leadership</SectionLabel>
          <h2 className="mt-3 text-2xl font-extrabold sm:text-3xl">
            {headings.leadership}
          </h2>
          <div className="mt-6 space-y-4">
            {leadership.map((l) => (
              <TimelineRow
                key={l.org}
                initials={l.initials}
                title={l.org}
                detail={l.role}
                period={l.period}
                status={l.status}
              />
            ))}
          </div>
        </div>
        )}
      </div>
    </section>
  );
}

export function Beyond() {
  return (
    <section id="beyond" className="scroll-mt-20 border-t border-zinc-800 px-4 py-16">
      <div className="mx-auto max-w-6xl">
        <SectionLabel>Beyond Product</SectionLabel>
        <h2 className="mt-3 text-3xl font-extrabold sm:text-4xl">
          {headings.beyond}
        </h2>
        <div className="mt-10 grid gap-6 sm:grid-cols-2">
          {beyond.map((b) => (
            <article
              key={b.title}
              className="overflow-hidden rounded-xl border border-zinc-800 bg-zinc-900/40 transition hover:border-green-500/50"
            >
              <div className="flex h-36 items-center justify-center bg-gradient-to-br from-green-500/20 via-zinc-900 to-zinc-900">
                <span className="font-mono text-5xl font-bold text-zinc-700">
                  {b.initials}
                </span>
              </div>
              <div className="p-6">
                <p className="font-mono text-xs text-zinc-500">{b.period}</p>
                <h3 className="mt-1 text-xl font-bold">{b.title}</h3>
                <p className="mt-0.5 font-mono text-xs text-green-400">{b.subtitle}</p>
                <p className="mt-3 text-sm text-zinc-300">{b.description}</p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

export function Contact() {
  return (
    <section id="contact" className="scroll-mt-20 border-t border-zinc-800 px-4 py-16 sm:py-20">
      <div className="mx-auto max-w-6xl">
        <SectionLabel>Contact</SectionLabel>
        <h2 className="mt-3 text-3xl font-extrabold sm:text-4xl">
          {contact.headingA}
          <br />
          <span className="text-green-400">{contact.headingB}</span>
        </h2>
        <p className="mt-4 text-zinc-300">{contact.intro}</p>
        <p className="mt-1 text-sm text-zinc-400">{contact.sub}</p>
        <div className="mt-8 grid gap-4 sm:grid-cols-3">
          <a
            href={`mailto:${profile.email}`}
            className="rounded-lg border border-zinc-800 bg-zinc-900/40 p-5 transition hover:border-green-500/50"
          >
            <p className="font-mono text-xs uppercase tracking-widest text-zinc-500">Email</p>
            <p className="mt-1 break-all text-sm text-green-400">{profile.email}</p>
          </a>
          <a
            href={profile.github}
            {...externalProps(profile.github)}
            className="rounded-lg border border-zinc-800 bg-zinc-900/40 p-5 transition hover:border-green-500/50"
          >
            <p className="font-mono text-xs uppercase tracking-widest text-zinc-500">GitHub</p>
            <p className="mt-1 break-all text-sm text-green-400">{profile.githubLabel}</p>
          </a>
          <a
            href={profile.linkedin}
            {...externalProps(profile.linkedin)}
            className="rounded-lg border border-zinc-800 bg-zinc-900/40 p-5 transition hover:border-green-500/50"
          >
            <p className="font-mono text-xs uppercase tracking-widest text-zinc-500">LinkedIn</p>
            <p className="mt-1 break-all text-sm text-green-400">{profile.linkedinLabel}</p>
          </a>
        </div>
        <ContactForm />
      </div>
    </section>
  );
}
