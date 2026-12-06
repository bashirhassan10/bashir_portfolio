import Link from "next/link";
import { profile } from "@/lib/portfolio";

export function SiteHeader() {
  return (
    <>
      <a className="skip-link" href="#main-content">Skip to content</a>
      <header className="site-header">
        <div className="container site-nav">
          <Link className="wordmark" href="/" aria-label="Bashir Hassan, home">
            BH<span>.</span>
          </Link>
          <nav className="navigation" aria-label="Main navigation">
            <Link href="/#work">Work</Link>
            <Link href="/#about">About</Link>
            <Link href="/#services">Services</Link>
          </nav>
          <Link className="nav-contact" href="/#contact">
            Let&apos;s talk <span aria-hidden="true">↗</span>
          </Link>
        </div>
      </header>
    </>
  );
}

export function SiteFooter() {
  return (
    <footer className="container footer">
      <Link className="wordmark" href="/" aria-label="Back to home">
        BH<span>.</span>
      </Link>
      <p>Building thoughtful software from Kano, Nigeria.</p>
      <div>
        <a href={profile.github} target="_blank" rel="noreferrer">GitHub ↗</a>
        <a href={profile.linkedin} target="_blank" rel="noreferrer">LinkedIn ↗</a>
        <a href={`mailto:${profile.email}`}>Email ↗</a>
      </div>
      <small>© {profile.name}</small>
    </footer>
  );
}
