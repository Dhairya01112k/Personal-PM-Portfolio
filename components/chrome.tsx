"use client";

import { useState } from "react";
import { assistant, brand, headings, navLinks, profile } from "@/data/content";
import { externalProps } from "@/lib/links";

export function TopBanner() {
  return (
    <div className="border-b border-zinc-800 bg-zinc-950 px-4 py-2 text-center text-xs text-zinc-400 sm:text-sm">
      <span className="text-green-400">◆ {brand} </span>
      <span className="hidden sm:inline">{assistant.tagline}</span>
      <span className="sm:hidden">Ask {assistant.name} anything ↓</span>
    </div>
  );
}

export function Navbar() {
  const [open, setOpen] = useState(false);
  return (
    <header className="sticky top-0 z-40 border-b border-zinc-800 bg-zinc-950/90 backdrop-blur">
      <nav className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3">
        <a href="#top" className="font-mono text-sm text-green-400">
          ◆ {brand}
        </a>
        <div className="hidden items-center gap-6 md:flex">
          {navLinks.map((l) => (
            <a
              key={l.href}
              href={l.href}
              className="text-sm text-zinc-300 transition hover:text-green-400"
            >
              {l.label}
            </a>
          ))}
          {profile.resumeUrl && (
            <a
              href={profile.resumeUrl}
              className="rounded-md border border-green-500 px-3 py-1.5 font-mono text-sm text-green-400 transition hover:bg-green-500 hover:text-zinc-950"
            >
              Resume ↓
            </a>
          )}
        </div>
        <button
          onClick={() => setOpen(!open)}
          className="font-mono text-sm text-zinc-300 md:hidden"
          aria-label="Toggle menu"
        >
          {open ? "[ close ]" : "[ menu ]"}
        </button>
      </nav>
      {open && (
        <div className="flex flex-col gap-3 border-t border-zinc-800 px-4 py-4 md:hidden">
          {navLinks.map((l) => (
            <a
              key={l.href}
              href={l.href}
              onClick={() => setOpen(false)}
              className="text-sm text-zinc-300"
            >
              {l.label}
            </a>
          ))}
          {profile.resumeUrl && (
            <a
              href={profile.resumeUrl}
              className="w-fit rounded-md border border-green-500 px-3 py-1.5 font-mono text-sm text-green-400"
            >
              Resume ↓
            </a>
          )}
        </div>
      )}
    </header>
  );
}

export function Footer() {
  return (
    <footer className="border-t border-zinc-800 px-4 py-10">
      <div className="mx-auto grid max-w-6xl gap-8 sm:grid-cols-3">
        <div>
          <p className="font-mono text-sm text-green-400">
            ◆ {brand}
          </p>
          <p className="mt-2 text-sm text-zinc-500">
            {headings.footer}
          </p>
        </div>
        <div>
          <p className="mb-3 font-mono text-xs uppercase tracking-widest text-zinc-500">
            Navigate
          </p>
          <ul className="space-y-2 text-sm">
            {navLinks.map((l) => (
              <li key={l.href}>
                <a href={l.href} className="text-zinc-300 hover:text-green-400">
                  {l.label}
                </a>
              </li>
            ))}
          </ul>
        </div>
        <div>
          <p className="mb-3 font-mono text-xs uppercase tracking-widest text-zinc-500">
            Elsewhere
          </p>
          <ul className="space-y-2 text-sm">
            <li>
              <a href={profile.github} {...externalProps(profile.github)} className="text-zinc-300 hover:text-green-400">
                GitHub ↗
              </a>
            </li>
            <li>
              <a href={profile.linkedin} {...externalProps(profile.linkedin)} className="text-zinc-300 hover:text-green-400">
                LinkedIn ↗
              </a>
            </li>
            <li>
              <a href={`mailto:${profile.email}`} className="text-zinc-300 hover:text-green-400">
                Email ↗
              </a>
            </li>
            {profile.resumeUrl && (
              <li>
                <a href={profile.resumeUrl} className="text-zinc-300 hover:text-green-400">
                  Resume ↓
                </a>
              </li>
            )}
          </ul>
        </div>
      </div>
      <div className="mx-auto mt-8 flex max-w-6xl flex-col items-start justify-between gap-2 border-t border-zinc-800 pt-6 text-xs text-zinc-500 sm:flex-row sm:items-center">
        <span>© 2026 {profile.name}</span>
        <span className="font-mono">Built with Next.js + Tailwind</span>
      </div>
    </footer>
  );
}
