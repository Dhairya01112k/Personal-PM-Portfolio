import {
  marqueeSkills,
  profile,
  terminal,
} from "@/data/content";
import { externalProps } from "@/lib/links";

export function Hero() {
  return (
    <section id="top" className="bg-grid relative overflow-hidden px-4 pb-16 pt-14 sm:pt-20">
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-zinc-950" />
      <div className="relative mx-auto grid max-w-6xl items-center gap-10 lg:grid-cols-2">
        {/* left: intro */}
        <div>
          <div className="flex items-center gap-4">
            <div className="flex h-20 w-20 items-center justify-center rounded-full bg-gradient-to-br from-green-400 to-emerald-700 font-mono text-2xl font-bold text-zinc-950">
              {profile.initials}
            </div>
            <p className="text-lg text-zinc-300">{profile.heroKicker}</p>
          </div>
          <h1 className="mt-6 text-4xl font-extrabold leading-tight sm:text-5xl">
            {profile.heroTitleA}
            <br />
            <span className="text-green-400">{profile.heroTitleB}</span>
          </h1>
          <p className="mt-5 max-w-xl text-zinc-300">{profile.heroIntro}</p>
          <p className="mt-3 max-w-xl text-sm text-zinc-400">{profile.heroSub}</p>
          <div className="mt-7 flex flex-wrap gap-3">
            <a
              href="#work"
              className="rounded-md bg-green-500 px-5 py-2.5 text-sm font-semibold text-zinc-950 transition hover:bg-green-400"
            >
              View Work
            </a>
            <a
              href={profile.github}
              {...externalProps(profile.github)}
              className="rounded-md border border-zinc-700 px-5 py-2.5 text-sm text-zinc-200 transition hover:border-green-500 hover:text-green-400"
            >
              GitHub
            </a>
            <a
              href={profile.linkedin}
              {...externalProps(profile.linkedin)}
              className="rounded-md border border-zinc-700 px-5 py-2.5 text-sm text-zinc-200 transition hover:border-green-500 hover:text-green-400"
            >
              LinkedIn
            </a>
            <a
              href={`mailto:${profile.email}`}
              className="rounded-md border border-zinc-700 px-5 py-2.5 text-sm text-zinc-200 transition hover:border-green-500 hover:text-green-400"
            >
              Email
            </a>
          </div>
        </div>

        {/* right: terminal card */}
        <div className="overflow-hidden rounded-lg border border-zinc-800 bg-zinc-950/90 font-mono text-sm shadow-2xl shadow-green-500/5">
          <div className="flex items-center gap-2 border-b border-zinc-800 px-4 py-2.5">
            <span className="h-3 w-3 rounded-full bg-red-500" />
            <span className="h-3 w-3 rounded-full bg-yellow-500" />
            <span className="h-3 w-3 rounded-full bg-green-500" />
            <span className="ml-2 text-xs text-zinc-500">
              zsh — {profile.handle}@portfolio
            </span>
          </div>
          <div className="space-y-4 px-4 py-5">
            <div>
              <p className="text-zinc-500">$ whoami</p>
              <p className="text-green-400">› {profile.handle}</p>
            </div>
            <div>
              <p className="text-zinc-500">$ cat stack.txt</p>
              {terminal.stack.map((line) => (
                <p key={line} className="text-zinc-200">
                  › {line}
                </p>
              ))}
            </div>
            <div>
              <p className="text-zinc-500">$ ls products/</p>
              <p className="text-zinc-200">
                › {terminal.projects.slice(0, 2).join("  ")}
              </p>
              <p className="text-zinc-200">
                › {terminal.projects.slice(2).join("  ")}
              </p>
            </div>
            <div>
              <p className="text-zinc-500">$ echo $STATUS</p>
              <p className="text-zinc-200">
                › {terminal.status} <span className="animate-blink text-green-400">▊</span>
              </p>
            </div>
          </div>
          <div className="flex items-center justify-between border-t border-zinc-800 px-4 py-2.5 text-xs text-zinc-500">
            <span>{profile.location}</span>
            <span>{profile.version}</span>
          </div>
        </div>
      </div>
    </section>
  );
}

export function Marquee() {
  const items = [...marqueeSkills, ...marqueeSkills];
  return (
    <div className="overflow-hidden border-y border-zinc-800 bg-zinc-950 py-3">
      <div className="animate-marquee flex w-max gap-6 whitespace-nowrap font-mono text-xs tracking-widest text-zinc-500">
        {items.map((s, i) => (
          <span key={i}>
            {s} <span className="ml-4 text-green-500">◆</span>
          </span>
        ))}
      </div>
    </div>
  );
}
