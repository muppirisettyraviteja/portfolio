import Reveal from "./Reveal";

const skillGroups = [
  { label: "Programming & querying", items: ["Python", "SQL", "JavaScript"] },
  { label: "Data analysis", items: ["Pandas", "NumPy", "EDA", "Data cleaning", "Statistics"] },
  { label: "Visualisation & BI", items: ["Matplotlib", "Seaborn", "Plotly", "Power BI"] },
  { label: "Machine learning", items: ["Scikit-learn", "Classification", "Regression", "Model evaluation"] },
  { label: "Databases", items: ["MySQL", "MongoDB", "SQLite", "DuckDB"] },
  { label: "Tools & applications", items: ["Git", "GitHub", "Jupyter", "Streamlit"] },
];

export default function Skills() {
  return (
    <section id="skills" className="py-28 md:py-36 px-6 md:px-12 bg-[#efede6] border-y border-line">
      <div className="max-w-6xl mx-auto">
        <Reveal>
          <div className="grid grid-cols-1 md:grid-cols-[1fr_.65fr] gap-6 items-end mb-14 pb-8 border-b border-line">
            <div>
              <p className="font-mono text-[10px] tracking-[.18em] text-accent mb-5">03 / TOOLKIT</p>
              <h2 className="font-editorial text-4xl md:text-6xl tracking-tight">Tools of the trade<span className="text-accent">.</span></h2>
            </div>
            <p className="text-sm leading-[1.8] text-muted max-w-sm">A practical toolkit for exploring data, building models, communicating findings and developing useful applications.</p>
          </div>
        </Reveal>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-10 gap-y-9">
          {skillGroups.map((group, i) => (
            <Reveal key={group.label} delay={i * 60}>
              <div className="border-t border-fg pt-5 h-full">
                <p className="font-mono text-[10px] tracking-[.14em] text-accent uppercase mb-5">0{i + 1} / {group.label}</p>
                <div className="flex flex-wrap gap-x-2 gap-y-3">
                  {group.items.map((item) => <span key={item} className="text-lg md:text-xl font-editorial text-fg hover:text-accent transition-colors cursor-default">{item}<span className="text-line px-1">·</span></span>)}
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}