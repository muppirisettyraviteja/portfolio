export default function Hero() {
  return (
    <section id="hero" className="relative min-h-[92vh] px-6 md:px-12 pt-32 pb-20 flex items-center">
      <div className="max-w-6xl mx-auto w-full grid grid-cols-1 lg:grid-cols-[1.35fr_.65fr] gap-14 items-end">
        <div>
          <p className="hero-intro font-mono text-[10px] md:text-xs tracking-[.22em] uppercase text-accent mb-8 flex items-center gap-3">
            <span className="w-8 h-px bg-accent" /> Data Science Intern · Innomatics Research Labs
          </p>
          <h1 className="hero-title font-editorial text-[clamp(4rem,10vw,8.8rem)] leading-[.94] tracking-[-.055em] mb-9">
            Ravi Teja<br /><em className="text-accent font-medium">Muppirisetty.</em>
          </h1>
          <p className="hero-copy max-w-2xl text-lg md:text-xl leading-[1.75] text-muted font-light">
            I work at the intersection of data, analysis and technology — turning complex datasets into useful insights and practical machine learning solutions.
          </p>
          <div className="hero-actions flex flex-wrap items-center gap-x-8 gap-y-5 mt-10">
            <a href="#projects" className="inline-flex items-center gap-4 bg-fg text-bg px-6 py-4 text-xs font-mono tracking-[.12em] hover:bg-accent transition-colors duration-300">
              EXPLORE MY WORK <span aria-hidden="true">↗</span>
            </a>
            <a href="#contact" className="text-link text-sm text-fg">Get in touch</a>
            <a href="https://github.com/muppirisettyraviteja" target="_blank" rel="noopener noreferrer" className="text-link text-sm text-muted">GitHub ↗</a>
          </div>
          <div className="mt-16 pt-6 border-t border-line flex flex-wrap gap-x-10 gap-y-3 text-[10px] font-mono tracking-[.12em] uppercase text-muted">
            <span>Based in Hyderabad, India</span>
            <span>Open to data & Python roles</span>
          </div>
        </div>

        <aside className="hero-aside lg:pb-3">
          <div className="border-t border-fg pt-5">
            <div className="flex justify-between items-start mb-12">
              <span className="font-mono text-[10px] tracking-[.18em] uppercase text-muted">A little about my work</span>
              <span className="font-editorial italic text-3xl text-accent">01—04</span>
            </div>
            <div className="space-y-7">
              {[
                ["01", "Data analytics", "Finding patterns and communicating what matters."],
                ["02", "Machine learning", "Building and evaluating practical models."],
                ["03", "Python & SQL", "Working from raw data to useful outputs."],
              ].map(([n, title, desc]) => (
                <div key={n} className="grid grid-cols-[34px_1fr] gap-3 group">
                  <span className="font-mono text-[10px] text-accent pt-1">{n}</span>
                  <div className="border-b border-line pb-5">
                    <h2 className="font-editorial text-2xl mb-1 group-hover:text-accent transition-colors">{title}</h2>
                    <p className="text-sm text-muted leading-relaxed">{desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
          <a href="#about" className="scroll-cue mt-10 inline-flex items-center gap-3 font-mono text-[10px] tracking-[.16em] text-muted uppercase">
            Scroll to discover <span className="text-accent text-lg">↓</span>
          </a>
        </aside>
      </div>
      <span className="absolute top-28 right-8 md:right-12 hidden md:block font-editorial italic text-sm text-muted [writing-mode:vertical-rl]">Portfolio / 2026</span>
    </section>
  );
}