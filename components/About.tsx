import Reveal from "./Reveal";

export default function About() {
  return (
    <section id="about" className="py-28 md:py-36 px-6 md:px-12 border-t border-line">
      <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-[.55fr_1.45fr] gap-10 md:gap-24 items-start">
        <div className="font-mono text-[10px] tracking-[.18em] text-muted uppercase md:sticky md:top-28">
          <span className="block text-accent mb-3">01 / PROFILE</span> A bit about me
        </div>
        <Reveal>
          <h2 className="font-editorial text-4xl md:text-6xl leading-[1.08] tracking-tight mb-9">
            Curious by nature.<br /><em className="text-accent">Analytical by habit.</em>
          </h2>
          <p className="text-lg leading-[1.85] text-muted mb-6">
            I&apos;m Ravi Teja, a Computer Science graduate from CMR Institute of Technology, Hyderabad. I enjoy working with data — understanding its structure, asking better questions, finding patterns and translating analysis into clear, useful outcomes.
          </p>
          <p className="text-base leading-[1.85] text-muted mb-12">
            My interests span data analytics, machine learning and Python development. I work with Python, SQL, data preparation, exploratory analysis, visualisation and model evaluation, and I&apos;m keen to keep building projects that solve practical problems.
          </p>

          <div className="border-y border-line py-8 md:py-10 mb-10">
            <p className="font-mono text-[10px] tracking-[.18em] text-accent uppercase mb-6">Experience / 01</p>
            <div className="flex flex-col md:flex-row md:justify-between md:items-start gap-3">
              <div>
                <h3 className="font-editorial text-3xl mb-2">Data Science Intern</h3>
                <p className="text-muted">Innomatics Research Labs</p>
              </div>
              <span className="font-mono text-[10px] tracking-wider uppercase border border-line px-3 py-2 text-muted w-fit">Internship</span>
            </div>
            <p className="text-sm leading-[1.8] text-muted mt-5 max-w-2xl">
              Developing practical data science experience through Python-based data analysis, working with datasets, applying machine learning concepts and building project-oriented solutions.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-[1fr_auto] gap-5 items-start">
            <div>
              <p className="font-mono text-[10px] tracking-[.18em] text-accent uppercase mb-4">Education</p>
              <h3 className="font-editorial text-2xl">B.Tech — Computer Science & Engineering</h3>
              <p className="text-sm text-muted mt-2">CMR Institute of Technology, Hyderabad</p>
            </div>
            <p className="font-mono text-xs text-muted pt-1">2022 — 2026</p>
          </div>
          <div className="flex flex-wrap gap-7 font-mono text-[10px] tracking-[.12em] uppercase mt-12">
            <a href="https://github.com/muppirisettyraviteja" target="_blank" rel="noopener noreferrer" className="text-link">GitHub ↗</a>
            <a href="https://www.linkedin.com/in/ravitejamuppirisetty/" target="_blank" rel="noopener noreferrer" className="text-link">LinkedIn ↗</a>
          </div>
        </Reveal>
      </div>
    </section>
  );
}