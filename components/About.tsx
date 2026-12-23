import Reveal from "./Reveal";

export default function About() {
  return (
    <section id="about" className="py-28 px-6 md:px-12 border-t border-line">
      <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-[0.7fr_2fr] gap-10 md:gap-24 items-start">
        <div className="font-mono text-xs tracking-widest text-muted uppercase md:sticky md:top-24">
          <span className="block text-accent mb-2">01 / PROFILE</span>
          About me
        </div>
        <Reveal>
          <h2 className="text-3xl md:text-5xl font-light tracking-tight leading-tight mb-8">
            Curious about data.
            <br />
            <em className="text-accent">Focused on impact.</em>
          </h2>
          <p className="text-muted text-base leading-relaxed mb-6">
            I&apos;m Ravi Teja, a Computer Science graduate from CMR Institute of
            Technology, Hyderabad, with a strong interest in data analytics,
            data science, and machine learning. I enjoy exploring datasets,
            finding patterns, and communicating results through clear
            visualisations and practical applications.
          </p>
          <p className="text-muted text-base leading-relaxed mb-10">
            My work brings together Python, SQL, data cleaning, exploratory data
            analysis, visualisation, and machine learning. I&apos;m especially
            interested in building end-to-end projects that connect technical
            analysis with real-world questions.
          </p>

          <div className="rounded-2xl border border-line bg-panel p-6 md:p-8 mb-10">
            <p className="font-mono text-[10px] tracking-[0.22em] text-accent uppercase mb-5">Experience</p>
            <div className="flex flex-col md:flex-row md:justify-between md:items-start gap-2 mb-3">
              <div>
                <h3 className="text-xl text-fg">Data Science Intern</h3>
                <p className="text-sm text-muted mt-1">Innomatics Research Labs</p>
              </div>
              <span className="font-mono text-xs text-muted border border-line rounded-full px-3 py-1.5 w-fit">Internship</span>
            </div>
            <p className="text-sm text-muted leading-relaxed">
              Building practical experience in data science through Python-based
              analysis, working with datasets, and applying machine learning
              concepts in project-oriented learning.
            </p>
          </div>

          <div className="border-t border-line pt-8">
            <p className="font-mono text-[10px] tracking-[0.22em] text-accent uppercase mb-6">Education</p>
            <div className="flex flex-col md:flex-row md:justify-between gap-2">
              <div>
                <p className="text-base text-fg">B.Tech — Computer Science and Engineering</p>
                <p className="text-sm text-muted mt-1">CMR Institute of Technology, Hyderabad</p>
              </div>
              <p className="font-mono text-xs text-muted">2022 — 2026</p>
            </div>
          </div>

          <div className="flex flex-wrap gap-6 font-mono text-xs tracking-wider mt-10">
            <a href="https://github.com/muppirisettyraviteja" target="_blank" rel="noopener noreferrer" className="text-fg border-b border-line pb-1 hover:text-accent hover:border-accent transition-colors">GitHub ↗</a>
            <a href="https://www.linkedin.com/in/ravitejamuppirisetty/" target="_blank" rel="noopener noreferrer" className="text-fg border-b border-line pb-1 hover:text-accent hover:border-accent transition-colors">LinkedIn ↗</a>
            <a href="https://ravi-portfolio-cyberedition.vercel.app/" target="_blank" rel="noopener noreferrer" className="text-fg border-b border-line pb-1 hover:text-accent hover:border-accent transition-colors">Live Portfolio ↗</a>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
