import type { ContactIconName } from "@/data/contact";

export default function ContactIcon({ icon }: { icon: ContactIconName }) {
  const common = { width: 20, height: 20, viewBox: "0 0 24 24", "aria-hidden": true } as const;

  if (icon === "facebook") {
    return <svg {...common} fill="currentColor"><path d="M14 8.5V7c0-.8.5-1 1-1h2.5V2.2L14.4 2C11.3 2 9 3.9 9 7.4v1.1H6V13h3v9h5v-9h3.4l.6-4.5H14Z" /></svg>;
  }

  if (icon === "tiktok") {
    return <svg {...common} fill="currentColor"><path d="M15 2h3c.2 2 1.5 3.5 4 3.8v3.1a9 9 0 0 1-4-1.2V15a7 7 0 1 1-6-6.9v3.3A3.8 3.8 0 1 0 15 15V2Z" /></svg>;
  }

  return (
    <svg {...common} fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
      {icon === "mail" && <><rect x="3" y="5" width="18" height="14" rx="2" /><path d="m4 7 8 6 8-6" /></>}
      {icon === "phone" && <path d="M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1 1 .4 2 .7 2.8a2 2 0 0 1-.4 2.1L8.1 9.9a16 16 0 0 0 6 6l1.3-1.3a2 2 0 0 1 2.1-.4c.9.3 1.8.6 2.8.7a2 2 0 0 1 1.7 2Z" />}
      {icon === "github" && <><path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3.3-.4 6.7-1.6 6.7-7.3A5.7 5.7 0 0 0 19.2 3 5.3 5.3 0 0 0 19 0s-1.2-.4-4 1.5a13.4 13.4 0 0 0-7 0C5.2-.4 4 0 4 0a5.3 5.3 0 0 0-.2 3A5.7 5.7 0 0 0 2.3 7.3c0 5.6 3.4 6.9 6.7 7.3A4.8 4.8 0 0 0 8 18v4" /><path d="M8 19c-3 .9-3-1.5-4.2-2" /></>}
      {icon === "linkedin" && <><rect x="3" y="9" width="4" height="12" /><path d="M11 21v-7a5 5 0 0 1 10 0v7h-4v-7a1 1 0 0 0-2 0v7h-4Z" /><circle cx="5" cy="5" r="2" /></>}
      {icon === "instagram" && <><rect x="3" y="3" width="18" height="18" rx="5" /><circle cx="12" cy="12" r="4" /><circle cx="17.5" cy="6.5" r=".5" fill="currentColor" stroke="none" /></>}
      {icon === "copy" && <><rect x="9" y="9" width="11" height="11" rx="2" /><path d="M15 9V6a2 2 0 0 0-2-2H6a2 2 0 0 0-2 2v7a2 2 0 0 0 2 2h3" /></>}
    </svg>
  );
}
