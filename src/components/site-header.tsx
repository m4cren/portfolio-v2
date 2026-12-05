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
  return <HeaderNavigation key={pathname} pathname={pathname} />;
}

function HeaderNavigation({ pathname }: { pathname: string }) {
  const [menuOpen, setMenuOpen] = useState(false);
  const panelRef = useRef<HTMLDialogElement>(null);
  const toggleRef = useRef<HTMLButtonElement>(null);
  const closeRef = useRef<HTMLButtonElement>(null);
  const scrollPosition = useRef<number | null>(null);
  const workActive = pathname.startsWith("/projects") || pathname.startsWith("/experience");

  const closeMenu = () => {
    const panel = panelRef.current;
    if (panel?.open) panel.close();
    document.documentElement.classList.remove("mobile-menu-open");
    document.body.classList.remove("mobile-menu-open");
    if (scrollPosition.current !== null) {
      window.scrollTo({ top: scrollPosition.current, behavior: "instant" });
      scrollPosition.current = null;
    }
    setMenuOpen(false);
  };

  useEffect(() => {
    if (!menuOpen) return;
    const panel = panelRef.current;
    const media = window.matchMedia("(max-width: 700px)");
    if (!panel || !media.matches) return;

    // A modal dialog is placed in the browser top layer, outside the sticky
    // header's backdrop-filter containing block, even on a scrolled route.
    scrollPosition.current = window.scrollY;
    if (!panel.open) panel.showModal();
    document.documentElement.classList.add("mobile-menu-open");
    document.body.classList.add("mobile-menu-open");
    closeRef.current?.focus({ preventScroll: true });

    const dismiss = () => {
      if (panel.open) panel.close();
      document.documentElement.classList.remove("mobile-menu-open");
      document.body.classList.remove("mobile-menu-open");
      if (scrollPosition.current !== null) {
        window.scrollTo({ top: scrollPosition.current, behavior: "instant" });
        scrollPosition.current = null;
      }
      setMenuOpen(false);
    };
    const handleResize = () => { if (!media.matches) dismiss(); };
    media.addEventListener("change", handleResize);
    window.addEventListener("popstate", dismiss);
    window.addEventListener("hashchange", dismiss);
    window.addEventListener("pagehide", dismiss);

    return () => {
      media.removeEventListener("change", handleResize);
      window.removeEventListener("popstate", dismiss);
      window.removeEventListener("hashchange", dismiss);
      window.removeEventListener("pagehide", dismiss);
      if (panel.open) panel.close();
      document.documentElement.classList.remove("mobile-menu-open");
      document.body.classList.remove("mobile-menu-open");
      scrollPosition.current = null;
    };
  }, [menuOpen]);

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
          aria-haspopup="dialog"
          aria-label={menuOpen ? "Close navigation menu" : "Open navigation menu"}
          className="menu-toggle"
          onClick={() => setMenuOpen(true)}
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
      <dialog
        aria-label="Mobile navigation"
        className="mobile-menu"
        id="mobile-navigation"
        onCancel={event => { event.preventDefault(); closeMenu(); }}
        ref={panelRef}
      >
        <div className="mobile-menu-header">
          <div className="wrap nav-shell">
            <Link className="brand" href="/" onClick={closeMenu}>Rainier Reyes<span>.</span></Link>
            <button
              aria-label="Close navigation menu"
              className="menu-toggle mobile-menu-close"
              onClick={() => { closeMenu(); toggleRef.current?.focus({ preventScroll: true }); }}
              ref={closeRef}
              type="button"
            >
              <svg aria-hidden="true" viewBox="0 0 24 24">
                <path className="menu-line" d="m6 6 12 12M18 6 6 18" />
              </svg>
            </button>
          </div>
        </div>
        <nav aria-label="Mobile menu links" className="wrap mobile-menu-inner">
          <div className="label">Menu</div>
          <div className="mobile-menu-links">
            {mobileLinks.map((link, index) => (
              link.href.includes("#") ? (
                <a href={link.href} key={link.label} onClick={closeMenu} style={{ "--menu-index": index } as CSSProperties}>
                  <span>{link.label}</span>
                  <svg aria-hidden="true" viewBox="0 0 24 24"><path d="m9 6 6 6-6 6" /></svg>
                </a>
              ) : (
                <Link href={link.href} key={link.label} onClick={closeMenu} style={{ "--menu-index": index } as CSSProperties}>
                  <span>{link.label}</span>
                  <svg aria-hidden="true" viewBox="0 0 24 24"><path d="m9 6 6 6-6 6" /></svg>
                </Link>
              )
            ))}
          </div>
          <a className="btn mobile-menu-cv" href="/documents/Rainier_Reyes_CV.pdf" onClick={closeMenu} rel="noopener noreferrer" target="_blank">View CV</a>
          <div className="mobile-menu-socials" aria-label="Social links">
            {[...contact.professional, ...contact.socials].map(item => (
              <a aria-label={item.label} href={item.href} key={item.label} onClick={closeMenu} rel="noopener noreferrer" target="_blank">
                <ContactIcon icon={item.icon} />
              </a>
            ))}
            <a aria-label="Email" href={contact.email.href} onClick={closeMenu}><ContactIcon icon="mail" /></a>
          </div>
        </nav>
      </dialog>
    </header>
  );
}
