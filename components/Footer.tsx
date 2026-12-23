export default function Footer() {
  return (
    <footer className="px-6 md:px-12 py-9 border-t border-line">
      <div className="max-w-6xl mx-auto flex flex-col md:flex-row justify-between items-center gap-4">
        <p className="font-mono text-[10px] tracking-wider text-muted">© {new Date().getFullYear()} Ravi Teja Muppirisetty. Made with curiosity.</p>
        <a href="#hero" className="font-mono text-[10px] tracking-[.14em] uppercase text-muted hover:text-accent transition-colors">Back to top ↑</a>
      </div>
    </footer>
  );
}