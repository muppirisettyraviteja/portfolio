import Reveal from "./Reveal";

const skillGroups = [
  { label: "Programming & Querying", items: ["Python", "SQL", "JavaScript"] },
  { label: "Data Analysis", items: ["Pandas", "NumPy", "EDA", "Data Cleaning", "Statistics"] },
  { label: "Visualisation & BI", items: ["Matplotlib", "Seaborn", "Plotly", "Power BI"] },
  { label: "Machine Learning", items: ["Scikit-learn", "Classification", "Regression", "Model Evaluation"] },
  { label: "Databases", items: ["MySQL", "MongoDB", "SQLite", "DuckDB"] },
  { label: "Tools & Deployment", items: ["Git", "GitHub", "Jupyter", "Streamlit"] },
];

export default function Skills() {
  return (
    <section id="skills" className="py-28 px-6 md:px-12 bg-[#0d1514] text-fg border-y border-line">
      <div className="max-w-6xl mx-auto">
        <Reveal>
          <div className="flex flex-col md:flex-row justify-between items-start md:items-end mb-14 pb-7 border-b border-line">
            <div>
              <p className="font-mono text-[10px] tracking-[0.22em] text-accent mb-4">04 / TOOLKIT</p>
              <h2 className="text-3xl md:text-5xl font-light tracking-tight">Skills & technologies</h2>
            </div>
            <p className="font-mono text-xs text-muted tracking-wider max-w-xs leading-relaxed mt-5 md:mt-0">Tools I use to explore data, build models, and develop useful applications.</p>
          </div>
        </Reveal>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
          {skillGroups.map((group, i) => (
            <Reveal key={group.label} delay={i * 50}>
              <div className="h-full rounded-2xl border border-line bg-panel p-6 md:p-7">
                <p className="font-mono text-[10px] tracking-[0.18em] text-accent uppercase mb-5">{group.label}</p>
                <div className="flex flex-wrap gap-2">
                  {group.items.map((item) => (
                    <span key={item} className="rounded-full border border-line bg-[#111c1a] px-3 py-2 text-xs text-fg">{item}</span>
                  ))}
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
