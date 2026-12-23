"use client";

import {useState} from "react";
import {ArrowUp, Check, Copy, Mail} from "lucide-react";

export function FooterEmailChip({email}: {email: string}) {
  const [copied, setCopied] = useState(false);

  async function handleCopy() {
    try {
      await navigator.clipboard.writeText(email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1800);
    } catch {
      window.location.href = `mailto:${email}`;
    }
  }

  return (
    <div className="flex flex-wrap items-center justify-between gap-2 pt-3 text-xs">
      <a
        className="inline-flex items-center gap-2 font-mono text-[#c5cbd4] transition hover:text-[#f2c85b]"
        href={`mailto:${email}`}
      >
        <Mail className="text-[#f2c85b]" size={13} />
        <span>{email}</span>
      </a>
      <button
        aria-label={`Copy ${email}`}
        className="inline-flex items-center gap-1 rounded-md border border-white/10 bg-white/[0.03] px-2 py-1 font-mono text-[10px] font-semibold uppercase tracking-[0.12em] text-[#9aa2ae] transition hover:border-[rgba(242,200,91,0.45)] hover:text-[#f2c85b]"
        onClick={() => void handleCopy()}
        type="button"
      >
        {copied ? <Check size={11} /> : <Copy size={11} />}
        <span>{copied ? "Copied" : "Copy"}</span>
      </button>
    </div>
  );
}

export function FooterBackToTopButton() {
  return (
    <button
      aria-label="Scroll back to top"
      className="inline-flex items-center gap-1.5 rounded-lg border border-white/10 bg-white/[0.03] px-3 py-1.5 font-mono text-[11px] font-semibold uppercase tracking-[0.12em] text-[#9aa2ae] transition hover:border-[rgba(242,200,91,0.45)] hover:text-[#f2c85b]"
      onClick={() =>
        window.scrollTo({
          top: 0,
          behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches
            ? "auto"
            : "smooth"
        })
      }
      type="button"
    >
      <span>Top</span>
      <ArrowUp size={13} />
    </button>
  );
}
