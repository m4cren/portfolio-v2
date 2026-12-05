"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState, type CSSProperties } from "react";
import ContactIcon from "@/components/contact-icon";
import { contact } from "@/data/contact";

const mobileLinks = [
  { href: "/", label: "Home" },
  { href: "/#work", label: "Work" },
  { href: "/sauli", label: "SAULI" },
  { href: "/expertise", label: "Expertise" },
  { href: "/#contact", label: "Contact" },
] as const;

export default function SiteHeader() {
  const pathname = usePathname();
  const [menuOpen, setMenuOpen] = useState(false);
  const panelRef = useRef<HTMLElement>(null);
  const toggleRef = useRef<HTMLButtonElement>(null);
  const workActive = pathname.startsWith("/projects") || pathname.startsWith("/experience");

  useEffect(() => {
    if (!menuOpen) return;

    const panel = panelRef.current;
    const toggle = toggleRef.current;
    const previousFocus = document.activeElement instanceof HTMLElement ? document.activeElement : null;
    const focusable = panel?.querySelectorAll<HTMLElement>(
      'a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])',
    );
    const first = focusable?.[0];
    const last = focusable?.[focusable.length - 1];
    const previousHtmlOverflow = document.documentElement.style.overflow;
    const previousBodyOverflow = document.body.style.overflow;

    document.documentElement.classList.add("mobile-menu-open");
    document.body.classList.add("mobile-menu-open");
    document.documentElement.style.overflow = "hidden";
    document.body.style.overflow = "hidden";

    const focusTimer = window.setTimeout(() => first?.focus({ preventScroll: true }), 80);
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        event.preventDefault();
        setMenuOpen(false);
        return;
      }
      if (event.key !== "Tab" || !first || !last) return;
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    };

    document.addEventListener("keydown", handleKeyDown);
    return () => {
      window.clearTimeout(focusTimer);
      document.removeEventListener("keydown", handleKeyDown);
      document.documentElement.classList.remove("mobile-menu-open");
      document.body.classList.remove("mobile-menu-open");
      document.documentElement.style.overflow = previousHtmlOverflow;
      document.body.style.overflow = previousBodyOverflow;
      if (previousFocus?.isConnected) previousFocus.focus();
      else toggle?.focus();
    };
  }, [menuOpen]);

  const closeMenu = () => setMenuOpen(false);

  return (
    <header className="nav">
      <div className="wrap nav-shell">
        <Link className="brand" href="/" onClick={closeMenu}>Rainier Reyes<span>.</span></Link>
        <nav className="navlinks" aria-label="Main navigation">
          <Link href="/#work" className={workActive ? "active" : undefined}>Work</Link>
          <Link href="/sauli" className={pathname === "/sauli" ? "active" : undefined} aria-current={pathname === "/sauli" ? "page" : undefined}>SAULI</Link>
          <Link href="/expertise" className={pathname === "/expertise" ? "active" : undefined} aria-current={pathname === "/expertise" ? "page" : undefined}>Expertise</Link>
          <Link className="desktop" href="/#about">About</Link>
          <Link href="/#contact">Contact</Link>
        </nav>
        <button
          aria-controls="mobile-navigation"
          aria-expanded={menuOpen}
          aria-label={menuOpen ? "Close navigation menu" : "Open navigation menu"}
          className="menu-toggle"
          onClick={() => setMenuOpen(open => !open)}
          ref={toggleRef}
          type="button"
        >
          <svg aria-hidden="true" viewBox="0 0 24 24">
            <path className="menu-line menu-line-top" d="M4 7.5h16" />
            <path className="menu-line menu-line-middle" d="M4 12h16" />
            <path className="menu-line menu-line-bottom" d="M4 16.5h16" />
          </svg>
        </button>
      </div>
      <nav
        aria-hidden={!menuOpen}
        aria-label="Mobile navigation"
        className={menuOpen ? "mobile-menu is-open" : "mobile-menu"}
        id="mobile-navigation"
        ref={panelRef}
      >
        <div className="wrap mobile-menu-inner">
          <div className="label">Menu</div>
          <div className="mobile-menu-links">
            {mobileLinks.map((link, index) => (
              <Link href={link.href} key={link.label} onClick={closeMenu} style={{ "--menu-index": index } as CSSProperties}>
                <span>{link.label}</span>
                <svg aria-hidden="true" viewBox="0 0 24 24"><path d="m9 6 6 6-6 6" /></svg>
              </Link>
            ))}
          </div>
          <a className="btn mobile-menu-cv" href="/documents/Rainier_Reyes_CV.pdf" onClick={closeMenu} rel="noopener noreferrer" target="_blank">View CV</a>
          <div className="mobile-menu-socials" aria-label="Social links">
            {[...contact.professional, ...contact.socials].map(item => (
              <a aria-label={item.label} href={item.href} key={item.label} rel="noopener noreferrer" target="_blank">
                <ContactIcon icon={item.icon} />
              </a>
            ))}
            <a aria-label="Email" href={contact.email.href}><ContactIcon icon="mail" /></a>
          </div>
        </div>
      </nav>
    </header>
  );
}
