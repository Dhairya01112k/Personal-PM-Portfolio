"use client";

import { profile } from "@/data/content";

export function ContactForm() {
  return (
    <form
      className="mt-8 grid gap-4 rounded-xl border border-zinc-800 bg-zinc-900/40 p-6"
      onSubmit={(e) => {
        e.preventDefault();
        const data = new FormData(e.currentTarget);
        const subject = encodeURIComponent(`Portfolio ping from ${data.get("name")}`);
        const body = encodeURIComponent(
          `${data.get("message")}\n\n— ${data.get("name")} (${data.get("email")})`
        );
        window.location.href = `mailto:${profile.email}?subject=${subject}&body=${body}`;
      }}
    >
      <div className="grid gap-4 sm:grid-cols-2">
        <label className="block">
          <span className="font-mono text-xs text-zinc-500">Name</span>
          <input
            name="name"
            required
            placeholder="Your name"
            className="mt-1 w-full rounded-md border border-zinc-700 bg-zinc-950 px-3 py-2.5 text-sm outline-none placeholder:text-zinc-600 focus:border-green-500"
          />
        </label>
        <label className="block">
          <span className="font-mono text-xs text-zinc-500">Email</span>
          <input
            name="email"
            type="email"
            required
            placeholder="you@company.com"
            className="mt-1 w-full rounded-md border border-zinc-700 bg-zinc-950 px-3 py-2.5 text-sm outline-none placeholder:text-zinc-600 focus:border-green-500"
          />
        </label>
      </div>
      <label className="block">
        <span className="font-mono text-xs text-zinc-500">Message</span>
        <textarea
          name="message"
          required
          rows={4}
          placeholder="Hey! I saw your portfolio and…"
          className="mt-1 w-full rounded-md border border-zinc-700 bg-zinc-950 px-3 py-2.5 text-sm outline-none placeholder:text-zinc-600 focus:border-green-500"
        />
      </label>
      <button
        type="submit"
        className="w-fit rounded-md bg-green-500 px-6 py-2.5 text-sm font-semibold text-zinc-950 transition hover:bg-green-400"
      >
        Send Message
      </button>
    </form>
  );
}
