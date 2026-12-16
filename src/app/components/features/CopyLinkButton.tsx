"use client";

import { useState } from "react";

export function CopyLinkButton() {
  const [copied, setCopied] = useState(false);

  async function copyLink() {
    try {
      await navigator.clipboard.writeText(location.href);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      alert(
        "Failed to copy link. Please try again or copy it manually from the address bar."
      );
    }
  }

  return (
    <button
      type="button"
      onClick={copyLink}
      className="rounded-lg border border-primary-400 font-semibold px-5 py-2 transition hover:bg-primary-700 cursor-pointer"
    >
      <span aria-live="polite">{copied ? "Link copied!" : "Copy link"}</span>
    </button>
  );
}
