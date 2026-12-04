"use client";

import { useState } from "react";
import ContactIcon from "@/components/contact-icon";

export default function CopyEmailButton({ email }: { email: string }) {
  const [status, setStatus] = useState<"idle" | "copied" | "error">("idle");

  async function copyEmail() {
    try {
      await navigator.clipboard.writeText(email);
      setStatus("copied");
    } catch {
      setStatus("error");
    }
  }

  const label = status === "copied" ? "Copied" : status === "error" ? "Copy failed" : "Copy";

  return (
    <button className="copy-email" type="button" onClick={copyEmail} aria-label={`Copy ${email} to clipboard`}>
      <ContactIcon icon="copy" />
      <span aria-live="polite">{label}</span>
    </button>
  );
}
