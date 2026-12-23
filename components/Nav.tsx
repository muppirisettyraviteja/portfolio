"use client";
import { useEffect, useState } from "react";

const links = ["About", "Projects", "Skills", "Certifications", "Contact"];

export default function Nav() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <nav className={`fixed top-0 left-0 right-0 z-50 px-6 md:px-12 py-5 flex items-center justify-between bg-bg/90 backdrop-blur-xl transition-all duration-300 ${scrolled ? "border-b border-line" : "border-b border-transparent"}`}>
      <a href="#hero" className="font-mono text-sm tracking-wider text-fg">ravi.teja / DS</a>
      <div className="hidden md:flex gap-7">
        {links.map((link) => (
          <a key={link} href={`#${link.toLowerCase()}`} className="font-mono text-[10px] tracking-widest text-muted hover:text-accent transition-colors">{link}</a>
        ))}
      </div>
      <a href="https://github.com/muppirisettyraviteja" target="_blank" rel="noopener noreferrer" className="font-mono text-[10px] tracking-widest text-accent border border-accent/50 px-4 py-2 hover:bg-accent hover:text-[#07100e] transition-colors">
        GITHUB ↗
      </a>
    </nav>
  );
}
