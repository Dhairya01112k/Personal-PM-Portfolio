"use client";

import { useEffect, useRef, useState } from "react";
import {
  about,
  assistant,
  beyond,
  contact,
  education,
  experience,
  leadership,
  profile,
  projects,
  skillsSummary,
  stats,
} from "@/data/content";

type Msg = { from: "bot" | "user"; text: string };

/* Rule-based local assistant. No API key needed.
   To upgrade to a real LLM later, replace `answer()` with a
   fetch() call to your /api/chat route. */
function answer(q: string): string {
  const t = q.toLowerCase();
  // Whole-word match (optional plural "s"), so "hi" doesn't fire on "hiring"
  const has = (...words: string[]) =>
    words.some((w) => new RegExp(`\\b${w}s?\\b`).test(t));

  if (has("who are you", "your name", "about yourself", "introduce", "who is")) {
    return `I'm ${assistant.name}, ${profile.firstName}'s portfolio copilot. ${profile.name} is a ${profile.role} based in ${profile.location}. ${profile.heroSub}`;
  }
  if (has("project", "work", "built", "portfolio", "case study", "case studies", "product")) {
    return `Here are ${profile.firstName}'s featured builds:\n` +
      projects.map((p) => `• ${p.title} (${p.category}, ${p.year}) — ${p.description} Key result: ${p.metricLabel} ${p.metricValue}.`).join("\n");
  }
  if (has("experience", "worked", "company", "job", "career", "role")) {
    return `Experience:\n` +
      experience.map((e) => `• ${e.role} @ ${e.company} (${e.period})`).join("\n") +
      (leadership.length
        ? `\nLeadership:\n` +
          leadership.map((l) => `• ${l.role} @ ${l.org} (${l.period})`).join("\n")
        : "");
  }
  if (has("education", "study", "studied", "college", "university", "degree", "school")) {
    return `Education:\n` + education.map((e) => `• ${e.school} — ${e.detail} (${e.period})`).join("\n");
  }
  if (has("skill", "stack", "tool", "tech")) {
    return `${profile.firstName}'s toolkit spans ${skillsSummary}`;
  }
  if (has("stat", "metric", "number", "impact", "result")) {
    return `By the numbers: ` + stats.map((s) => `${s.value} ${s.label}`).join(" · ") + `.`;
  }
  if (has("beyond", "leadership", "community", "hackathon", "meetup", "hobby", "hobbies", "outside")) {
    return `Beyond roadmaps:\n` + beyond.map((b) => `• ${b.title} (${b.period}) — ${b.description}`).join("\n");
  }
  if (has("contact", "email", "reach", "hire", "hiring", "resume", "cv", "phone", "linkedin", "github")) {
    return `You can reach ${profile.firstName} at ${profile.email}, on GitHub (${profile.githubLabel}) or LinkedIn (${profile.linkedinLabel}). ${profile.resumeUrl ? `Resume: ${profile.resumeUrl}. ` : ""}${contact.sub}`;
  }
  if (has("pm", "product manager", "roadmap", "prd", "discovery", "experiment", "activation", "onboarding")) {
    return `${profile.firstName}'s PM philosophy: ${about.paragraphs[2]}`;
  }
  if (has("hi", "hello", "hey", "yo", "namaste")) {
    return `Hey! I'm ${assistant.name}. Ask me about ${profile.firstName}'s work, experience, skills, numbers, community stuff — or how to get in touch.`;
  }
  if (has("thank", "thanks", "great", "cool", "nice", "awesome")) {
    return `Anytime! If you want the full story, scroll to #work — or say "contact" and I'll share how to reach ${profile.firstName}.`;
  }
  return `Good question! I can tell you about ${profile.firstName}'s projects ("work"), experience, education, skills, impact numbers, community work ("beyond") or contact info. What should we dive into?`;
}

const SUGGESTIONS = ["work", "experience", "skills", "impact", "contact"];

export function Chatbot() {
  const [open, setOpen] = useState(false);
  const [input, setInput] = useState("");
  const [msgs, setMsgs] = useState<Msg[]>([
    {
      from: "bot",
      text: `Hey, I'm ${assistant.name}! Ask me anything about ${profile.firstName} — work, experience, skills, or how to say hi.`,
    },
  ]);
  const bottomRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [msgs]);

  const send = (raw: string) => {
    const text = raw.trim();
    if (!text) return;
    setMsgs((m) => [...m, { from: "user", text }, { from: "bot", text: answer(text) }]);
    setInput("");
  };

  return (
    <div className="fixed bottom-4 right-4 z-50 flex flex-col items-end gap-3">
      {open && (
        <div
          id="chat-panel"
          role="dialog"
          aria-label={`Chat with ${assistant.name}`}
          onKeyDown={(e) => e.key === "Escape" && setOpen(false)}
          className="animate-pop-in flex h-[420px] w-[calc(100vw-2rem)] max-w-sm flex-col overflow-hidden rounded-xl border border-zinc-700 bg-zinc-950 shadow-2xl"
        >
          <div className="flex items-center justify-between border-b border-zinc-800 bg-zinc-900 px-4 py-3">
            <p className="font-mono text-sm text-green-400">◆ Ask {assistant.name}</p>
            <button
              onClick={() => setOpen(false)}
              className="font-mono text-xs text-zinc-500 hover:text-zinc-200"
              aria-label="Close chat"
            >
              [ close ]
            </button>
          </div>
          <div
            role="log"
            aria-live="polite"
            className="flex-1 space-y-3 overflow-y-auto px-4 py-4 text-sm"
          >
            {msgs.map((m, i) => (
              <div
                key={i}
                className={
                  m.from === "bot"
                    ? "whitespace-pre-line rounded-lg rounded-tl-none border border-zinc-800 bg-zinc-900 px-3 py-2 text-zinc-200"
                    : "ml-8 rounded-lg rounded-tr-none bg-green-500 px-3 py-2 text-zinc-950"
                }
              >
                {m.text}
              </div>
            ))}
            <div ref={bottomRef} />
          </div>
          <div className="flex flex-wrap gap-1.5 border-t border-zinc-800 px-3 pt-2">
            {SUGGESTIONS.map((s) => (
              <button
                key={s}
                onClick={() => send(s)}
                className="rounded-full border border-zinc-700 px-2.5 py-1 font-mono text-[11px] text-zinc-400 hover:border-green-500 hover:text-green-400"
              >
                {s}
              </button>
            ))}
          </div>
          <form
            className="flex gap-2 p-3"
            onSubmit={(e) => {
              e.preventDefault();
              send(input);
            }}
          >
            <input
              value={input}
              onChange={(e) => setInput(e.target.value)}
              autoFocus
              aria-label={`Message ${assistant.name}`}
              placeholder={`Ask ${assistant.name}…`}
              className="flex-1 rounded-md border border-zinc-700 bg-zinc-900 px-3 py-2 text-sm outline-none placeholder:text-zinc-600 focus:border-green-500"
            />
            <button
              type="submit"
              aria-label="Send"
              className="rounded-md bg-green-500 px-4 text-sm font-semibold text-zinc-950 hover:bg-green-400"
            >
              ↑
            </button>
          </form>
        </div>
      )}
      <button
        onClick={() => setOpen(!open)}
        className="flex h-14 w-14 items-center justify-center rounded-full bg-green-500 font-mono text-xl font-bold text-zinc-950 shadow-lg shadow-green-500/30 transition hover:bg-green-400"
        aria-label={open ? "Close chat" : "Open chat"}
        aria-expanded={open}
        aria-controls="chat-panel"
      >
        {open ? "×" : "◆"}
      </button>
    </div>
  );
}
