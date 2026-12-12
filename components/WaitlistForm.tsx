"use client";

import { useId, useState } from "react";
import { ArrowRight, CircleCheck } from "lucide-react";
import type { Dictionary } from "@/app/[lang]/dictionaries";

type Props = {
  dict: Dictionary["waitlist"];
  lang: string;
  source: string;
  tone?: "light" | "dark";
  className?: string;
};

type Status = "idle" | "sending" | "done" | "error";

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const ENDPOINT = process.env.NEXT_PUBLIC_WAITLIST_ENDPOINT;

export function WaitlistForm({ dict, lang, source, tone = "light", className = "" }: Props) {
  const [email, setEmail] = useState("");
  const [status, setStatus] = useState<Status>("idle");
  const [error, setError] = useState<string | null>(null);
  const id = useId();
  const dark = tone === "dark";

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const value = email.trim();
    if (!EMAIL_RE.test(value)) {
      setError(dict.invalid);
      return;
    }
    setError(null);
    setStatus("sending");
    try {
      if (ENDPOINT) {
        const res = await fetch(ENDPOINT, {
          method: "POST",
          headers: { "Content-Type": "application/json", Accept: "application/json" },
          body: JSON.stringify({ email: value, locale: lang, source }),
        });
        if (!res.ok) throw new Error(`Waitlist request failed: ${res.status}`);
      } else {
        console.warn("NEXT_PUBLIC_WAITLIST_ENDPOINT is not set; the waitlist email was not sent anywhere.");
        await new Promise((r) => setTimeout(r, 500));
      }
      setStatus("done");
    } catch (err) {
      console.error(err);
      setStatus("error");
      setError(dict.error);
    }
  }

  if (status === "done") {
    return (
      <div
        role="status"
        className={`flex items-start gap-3 rounded-2xl p-4 text-left ${
          dark ? "bg-white/10 text-white ring-1 ring-white/20" : "bg-teal-soft text-ink ring-1 ring-teal/15"
        } ${className}`}
      >
        <CircleCheck className={`mt-0.5 size-5 shrink-0 ${dark ? "text-teal-light" : "text-teal"}`} />
        <div>
          <p className="font-semibold">{dict.success}</p>
          <p className={`mt-0.5 text-sm ${dark ? "text-white/75" : "text-muted"}`}>{dict.successSub}</p>
        </div>
      </div>
    );
  }

  return (
    <form onSubmit={onSubmit} noValidate className={className}>
      <div
        className={`flex flex-col gap-2 rounded-[20px] p-1.5 sm:flex-row sm:items-center ${
          dark ? "bg-white/10 ring-1 ring-white/20 backdrop-blur" : "bg-white shadow-lg shadow-navy/5 ring-1 ring-hairline"
        } ${error ? (dark ? "ring-coral" : "ring-coral/60") : ""}`}
      >
        <label htmlFor={id} className="sr-only">
          {dict.label}
        </label>
        <input
          id={id}
          type="email"
          inputMode="email"
          autoComplete="email"
          placeholder={dict.placeholder}
          value={email}
          onChange={(e) => {
            setEmail(e.target.value);
            if (error) setError(null);
          }}
          aria-invalid={!!error}
          aria-describedby={error ? `${id}-err` : undefined}
          className={`min-w-0 flex-1 bg-transparent px-4 py-3 text-base outline-none ${
            dark ? "text-white placeholder:text-white/50" : "text-ink placeholder:text-subtle"
          }`}
        />
        <button
          type="submit"
          disabled={status === "sending"}
          className="group inline-flex items-center justify-center gap-2 rounded-btn bg-teal px-5 py-3 text-base font-semibold text-white transition hover:bg-teal-dark focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-teal disabled:opacity-70"
        >
          {status === "sending" ? dict.sending : dict.button}
          <ArrowRight className="size-4 transition-transform group-hover:translate-x-0.5" />
        </button>
      </div>
      <p
        id={`${id}-err`}
        aria-live="polite"
        className={`mt-2 min-h-5 px-2 text-left text-sm ${error ? (dark ? "text-[#ffb4a6]" : "text-coral-text") : dark ? "text-white/60" : "text-subtle"}`}
      >
        {error ?? dict.note}
      </p>
    </form>
  );
}
