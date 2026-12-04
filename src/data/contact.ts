export type ContactIconName = "mail" | "phone" | "github" | "linkedin" | "facebook" | "instagram" | "tiktok" | "copy";

interface DirectContact {
  label: string;
  value: string;
  href: `mailto:${string}` | `tel:${string}`;
  icon: ContactIconName;
}

interface ExternalContact {
  label: string;
  href: `https://${string}`;
  icon: ContactIconName;
}

interface ContactConfig {
  email: DirectContact;
  phone: DirectContact;
  professional: readonly ExternalContact[];
  socials: readonly ExternalContact[];
}

export const contact = {
  email: {
    label: "Email",
    value: "marcrainierreyes27@gmail.com",
    href: "mailto:marcrainierreyes27@gmail.com",
    icon: "mail",
  },
  phone: {
    label: "Phone",
    value: "+63 961 813 7972",
    href: "tel:+639618137972",
    icon: "phone",
  },
  professional: [
    { label: "GitHub", href: "https://github.com/m4cren", icon: "github" },
    { label: "LinkedIn", href: "https://www.linkedin.com/in/rainier-reyes-a71867336/", icon: "linkedin" },
  ],
  socials: [
    { label: "Facebook", href: "https://www.facebook.com/@diakosirenren", icon: "facebook" },
    { label: "Instagram", href: "https://www.instagram.com/_m4cren/", icon: "instagram" },
    { label: "TikTok", href: "https://www.tiktok.com/@notmacrenn", icon: "tiktok" },
  ],
} as const satisfies ContactConfig;
