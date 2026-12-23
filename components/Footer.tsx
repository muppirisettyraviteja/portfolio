export default function Footer() {
  return (
    <footer className="px-6 md:px-12 py-10 border-t border-line">
      <div className="max-w-6xl mx-auto flex flex-col md:flex-row justify-between items-center gap-4">
        <p className="font-mono text-xs tracking-wider text-muted">
          © {new Date().getFullYear()} Ravi Teja Muppirisetty. Built with curiosity and data.
        </p>
        <div className="flex flex-wrap justify-center gap-7">
          {[
            { label: "GitHub", href: "https://github.com/muppirisettyraviteja" },
            { label: "LinkedIn", href: "https://www.linkedin.com/in/ravitejamuppirisetty/" },
            { label: "Email", href: "mailto:ravi2182003@gmail.com" },
          ].map((link) => (
            <a key={link.label} href={link.href} target={link.href.startsWith("mailto") ? undefined : "_blank"} rel={link.href.startsWith("mailto") ? undefined : "noopener noreferrer"} className="font-mono text-xs tracking-wider text-muted hover:text-accent transition-colors">
              {link.label}
            </a>
          ))}
        </div>
      </div>
    </footer>
  );
}
