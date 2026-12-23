"use client";
import { useEffect, useState } from "react";

const links = ["About", "Projects", "Skills", "Certifications", "Contact"];

export default function Nav() {
  const [scrolled, setScrolled] = useState(false);
  const [active, setActive] = useState("hero");
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    window.addEventListener("scroll", onScroll, { passive: true });
    const sections = ["hero", ...links.map((link) => link.toLowerCase())]
      .map((id) => document.getElementById(id)).filter(Boolean) as HTMLElement[];
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => { if (entry.isIntersecting) setActive(entry.target.id); });
    }, { rootMargin: "-35% 0px -55% 0px" });
    sections.forEach((section) => observer.observe(section));
    return () => { window.removeEventListener("scroll", onScroll); observer.disconnect(); };
  }, []);

  return (
    <nav className={`fixed top-0 left-0 right-0 z-50 px-6 md:px-12 py-5 flex items-center justify-between bg-bg/90 backdrop-blur-xl transition-all duration-300 ${scrolled ? "border-b border-line shadow-[0_5px_25px_rgba(40,35,25,.04)]" : "border-b border-transparent"}`}>
      <a href="#hero" className="font-editorial text-xl tracking-tight text-fg">Ravi Teja<span className="text-accent">.</span></a>
      <div className="hidden md:flex items-center gap-7">
        {links.map((link) => {
          const id = link.toLowerCase();
          return <a key={link} href={`#${id}`} className={`font-mono text-[10px] tracking-[.12em] uppercase transition-colors ${active === id ? "text-accent" : "text-muted hover:text-fg"}`}>{link}</a>;
        })}
      </div>
      <div className="flex items-center gap-4">
        <a href="https://github.com/muppirisettyraviteja" target="_blank" rel="noopener noreferrer" className="hidden sm:inline-flex border border-fg px-4 py-2 font-mono text-[10px] tracking-[.12em] uppercase hover:bg-fg hover:text-bg transition-colors">GitHub ↗</a>
        <button type="button" aria-label="Toggle navigation" aria-expanded={menuOpen} onClick={() => setMenuOpen(!menuOpen)} className="md:hidden font-mono text-xs text-fg border border-line px-3 py-2">{menuOpen ? "CLOSE" : "MENU"}</button>
      </div>
      {menuOpen && <div className="absolute top-full left-0 right-0 bg-bg border-b border-line px-6 py-5 flex flex-col gap-5 md:hidden">
        {links.map((link) => <a key={link} href={`#${link.toLowerCase()}`} onClick={() => setMenuOpen(false)} className="font-mono text-xs tracking-widest uppercase text-muted">{link}</a>)}
      </div>}
    </nav>
  );
}