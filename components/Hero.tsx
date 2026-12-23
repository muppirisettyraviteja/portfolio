export default function Hero() {
  return (
    <section id="hero" className="min-h-screen flex items-center px-6 md:px-12 relative">
      <div className="max-w-6xl mx-auto w-full grid grid-cols-1 md:grid-cols-[1.2fr_0.8fr] gap-12 md:gap-20 items-center pt-24">
        <div>
          <p className="hero-label font-mono text-xs tracking-[0.25em] text-accent uppercase mb-7">
            DATA SCIENCE INTERN · INNOMATICS RESEARCH LABS
          </p>
          <h1 className="hero-h1 text-5xl md:text-7xl font-light tracking-tight leading-[1.05] mb-7">
            Ravi Teja
            <br />
            <em className="text-accent">Muppirisetty.</em>
          </h1>
          <p className="hero-desc text-base md:text-lg text-muted max-w-xl leading-relaxed mb-9">
            I turn raw data into clear insights and practical machine learning
            solutions. Working across Python, SQL, analytics, and model building.
          </p>
          <div className="hero-cta flex flex-wrap gap-3 items-center">
            <a href="#projects" className="font-mono text-xs tracking-widest px-6 py-3 bg-accent text-[#07100e] border border-accent hover:bg-transparent hover:text-accent transition-all duration-200">
              EXPLORE PROJECTS
            </a>
            <a href="#contact" className="font-mono text-xs tracking-widest px-6 py-3 bg-transparent text-fg border border-line hover:border-accent hover:text-accent transition-all duration-200">
              GET IN TOUCH
            </a>
            <a href="https://github.com/muppirisettyraviteja" target="_blank" rel="noopener noreferrer" className="font-mono text-xs tracking-widest text-muted border-b border-line pb-1 hover:text-accent hover:border-accent transition-all duration-200">
              GITHUB ↗
            </a>
          </div>
          <div className="mt-12 flex flex-wrap gap-x-8 gap-y-3 text-xs font-mono tracking-wider text-muted">
            <span><span className="text-accent">●</span> Hyderabad, India</span>
            <span>OPEN TO DATA & PYTHON ROLES</span>
          </div>
        </div>

        <div className="hero-right">
          <div className="rounded-2xl border border-line bg-panel p-6 md:p-8">
            <div className="flex items-center justify-between mb-8">
              <span className="font-mono text-xs tracking-widest text-muted">PROFILE / 2026</span>
              <span className="w-2 h-2 rounded-full bg-accent shadow-[0_0_12px_#65e6b4]" />
            </div>
            <div className="grid grid-cols-2 gap-3">
              {[
                { num: "01", label: "Data Science Internship" },
                { num: "04+", label: "Featured Projects" },
                { num: "Python", label: "Primary Language" },
                { num: "SQL", label: "Data Querying" },
              ].map((item) => (
                <div key={item.label} className="min-h-32 rounded-xl border border-line p-5 flex flex-col justify-between">
                  <span className="font-mono text-2xl md:text-3xl text-accent">{item.num}</span>
                  <span className="text-xs leading-relaxed text-muted">{item.label}</span>
                </div>
              ))}
            </div>
            <div className="mt-6 pt-5 border-t border-line">
              <p className="font-mono text-[10px] tracking-[0.2em] text-muted mb-3">CURRENT TOOLKIT</p>
              <div className="flex flex-wrap gap-2">
                {["Python", "SQL", "Pandas", "Scikit-learn", "Power BI"].map((skill) => (
                  <span key={skill} className="rounded-full border border-line px-3 py-1.5 text-xs text-fg">{skill}</span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
      <div className="hero-scroll absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-3">
        <div className="scroll-line" />
        <span className="font-mono text-[10px] tracking-widest text-muted uppercase">SCROLL TO EXPLORE</span>
      </div>
    </section>
  );
}
