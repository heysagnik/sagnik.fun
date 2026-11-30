"use client";

import { useState } from "react";

export default function CopyUpi({ id, className }: { id: string; className: string }) {
  const [copied, setCopied] = useState(false);

  async function copy() {
    try {
      await navigator.clipboard.writeText(id);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      // Clipboard blocked; the ID is on screen to copy by hand.
    }
  }

  return (
    <button type="button" onClick={copy} className={className}>
      <span aria-live="polite">{copied ? "Copied" : "Copy UPI ID"}</span>
    </button>
  );
}
