"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

export default function SiteHeader() {
  const pathname = usePathname();
  const workActive = pathname.startsWith("/projects") || pathname.startsWith("/experience");
  return (
    <header className="nav">
      <div className="wrap">
        <Link className="brand" href="/">Rainier Reyes<span style={{color:"#999"}}>.</span></Link>
        <nav className="navlinks" aria-label="Main navigation">
          <Link href="/#work" className={workActive ? "active" : undefined}>Work</Link>
          <Link href="/sauli" className={pathname === "/sauli" ? "active" : undefined} aria-current={pathname === "/sauli" ? "page" : undefined}>SAULI</Link>
          <Link href="/expertise" className={pathname === "/expertise" ? "active" : undefined} aria-current={pathname === "/expertise" ? "page" : undefined}>Expertise</Link>
          <Link className="desktop" href="/#about">About</Link>
          <Link href="/#contact">Contact</Link>
        </nav>
      </div>
    </header>
  );
}
