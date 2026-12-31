"use client";

import { useState } from "react";
import { Check, Copy } from "lucide-react";

interface CopyButtonProps {
  value: string;
  label: string;
  compact?: boolean;
}

export function CopyButton({ value, label, compact = false }: CopyButtonProps) {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(value);
    } catch {
      const textarea = document.createElement("textarea");
      textarea.value = value;
      textarea.setAttribute("readonly", "");
      textarea.style.position = "absolute";
      textarea.style.left = "-9999px";
      document.body.appendChild(textarea);
      textarea.select();
      document.execCommand("copy");
      document.body.removeChild(textarea);
    }

    setCopied(true);
    window.setTimeout(() => setCopied(false), 1800);
  };

  return (
    <button
      type="button"
      onClick={handleCopy}
      aria-label={copied ? `${label} copied` : `Copy ${label}`}
      className={
        compact
          ? "inline-flex shrink-0 cursor-pointer items-center justify-center rounded-lg border border-[#26262B] bg-[#151519] p-1.5 text-[#9A9DA3] transition-colors hover:border-[#8EF0C0]/40 hover:text-[#F2F2EE]"
          : "inline-flex shrink-0 cursor-pointer items-center gap-1.5 rounded-lg border border-[#26262B] bg-[#151519] px-2.5 py-1 font-mono text-xs text-[#9A9DA3] transition-colors hover:border-[#8EF0C0]/40 hover:text-[#F2F2EE]"
      }
    >
      {copied ? (
        <>
          <Check className="h-3.5 w-3.5 text-[#8EF0C0]" aria-hidden="true" />
          {!compact && <span className="text-[#8EF0C0]">Copied</span>}
        </>
      ) : (
        <>
          <Copy className="h-3.5 w-3.5" aria-hidden="true" />
          {!compact && <span>Copy</span>}
        </>
      )}
    </button>
  );
}
