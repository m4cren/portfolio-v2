"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

export default function SiteFooter() {
  const dark = usePathname() === "/expertise";
  return (
    <footer className={dark ? "footer-shell expertise-footer" : "footer-shell"}>
      <div className="wrap footer">
        <span>© 2026 Rainier Reyes</span>
        <Link href="/">Back to home ↑</Link>
      </div>
    </footer>
  );
}
