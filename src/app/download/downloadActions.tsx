"use client";

import { useEffect, useState } from "react";

export function CopyChecksum({ value }: { value: string }) {
  const [copied, setCopied] = useState(false);

  if (!value) return null;

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(value);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      setCopied(false);
    }
  };

  return (
    <button
      type="button"
      onClick={copy}
      className="hover shrink-0 rounded-md border border-black/15 px-2.5 py-1 text-xs font-semibold tracking-wide uppercase transition hover:border-black/40 hover:bg-black/5"
      title={value}
    >
      {copied ? "Copied" : "Copy SHA-256"}
    </button>
  );
}

export function usePlatform(): "linux" | "windows" | null {
  const [platform, setPlatform] = useState<"linux" | "windows" | null>(null);

  useEffect(() => {
    const ua = navigator.userAgent.toLowerCase();
    if (ua.includes("windows")) setPlatform("windows");
    else if (ua.includes("linux") && !ua.includes("android")) setPlatform("linux");
  }, []);

  return platform;
}
