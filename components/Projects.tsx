import Reveal from "./Reveal";

const projects = [
  {
    num: "01",
    category: "DATA ANALYTICS",
    title: "FleetSense — NYC Taxi Analytics",
    year: "2026",
    desc: "An analytics dashboard built around NYC Yellow Taxi trip records. It explores demand patterns, revenue, pickup zones, borough-level activity, and hourly trends to make a large trip dataset easier to understand.",
    highlights: [
      "Processed and queried large trip datasets with DuckDB",
      "Built data analysis workflows with Python and Pandas",
      "Explored pickup-zone, borough, revenue, and time-based patterns",
      "Created an interactive dashboard with Streamlit and Plotly",
    ],
    tags: ["Python", "DuckDB", "Pandas", "Streamlit", "Plotly"],
    link: "https://github.com/muppirisettyraviteja/fleet_sense",
    linkLabel: "VIEW PROJECT",
    featured: true,
  },
  {
    num: "02",
    category: "MACHINE LEARNING",
    title: "Credit Card Approval Prediction",
    year: "2026",
    desc: "A classification project exploring credit card approval outcomes, with attention to preprocessing, class imbalance, model comparison, and evaluation beyond accuracy.",
    highlights: [
      "Prepared features for classification workflows",
      "Compared machine learning classification approaches",
      "Evaluated precision, recall, F1-score, and confusion matrices",
    ],
    tags: ["Python", "Pandas", "Scikit-learn", "Classification"],
    link: "https://github.com/muppirisettyraviteja/Credit-Card-Approval",
    linkLabel: "VIEW PROJECT",
  },
  {
    num: "03",
    category: "NLP / TEXT ANALYTICS",
    title: "Movie Verdict — Review Sentiment Analysis",
    year: "2026",
    desc: "A movie-review sentiment analysis application that uses natural language processing to classify review sentiment and presents predictions through a Streamlit interface.",
    highlights: [
      "Applied text preprocessing and TF-IDF feature extraction",
      "Trained a Logistic Regression classification model",
      "Built an interactive Streamlit application",
    ],
    tags: ["Python", "NLP", "TF-IDF", "Logistic Regression", "Streamlit"],
    link: "https://github.com/muppirisettyraviteja/Movie-Verdict",
    linkLabel: "VIEW PROJECT",
  },
  {
    num: "04",
    category: "COMPUTER VISION",
    title: "Image Classification Project",
    year: "2026",
    desc: "A Python machine learning project exploring image classification and model-based prediction using Scikit-learn.",
    highlights: [
      "Worked with image data and a machine learning workflow",
      "Explored feature preparation and model prediction",
    ],
    tags: ["Python", "Scikit-learn", "Machine Learning"],
    link: "https://github.com/muppirisettyraviteja/Image-Project",
    linkLabel: "VIEW PROJECT",
  },
  {
    num: "05",
    category: "WEB APPLICATION",
    title: "ShareWear — Community Donation Platform",
    year: "2025",
    desc: "A community-focused platform for sharing and donating clothing, with user authentication, item browsing, and request workflows.",
    highlights: [
      "Implemented item upload, browsing, and request flows",
      "Worked with server-side application logic and MongoDB",
    ],
    tags: ["JavaScript", "Node.js", "Express", "MongoDB"],
    link: "https://github.com/muppirisettyraviteja/micro",
    linkLabel: "VIEW PROJECT",
  },
];

export default function Projects() {
  return (
    <section id="projects" className="py-28 px-6 md:px-12 border-t border-line">
      <div className="max-w-6xl mx-auto">
        <Reveal>
          <div className="flex flex-col md:flex-row md:justify-between md:items-end gap-5 mb-14 pb-7 border-b border-line">
            <div>
              <p className="font-mono text-[10px] tracking-[0.22em] text-accent mb-4">03 / SELECTED WORK</p>
              <h2 className="text-3xl md:text-5xl font-light tracking-tight">Projects & experiments</h2>
              <p className="font-mono text-xs text-muted tracking-wider mt-3">A selection of data, machine learning, and software projects.</p>
            </div>
            <a href="https://github.com/muppirisettyraviteja?tab=repositories" target="_blank" rel="noopener noreferrer" className="font-mono text-xs tracking-widest text-accent border-b border-accent pb-1 w-fit">ALL REPOSITORIES ↗</a>
          </div>
        </Reveal>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
          {projects.map((p, i) => (
            <Reveal key={p.num} delay={i * 60}>
              <article className={`h-full rounded-2xl border border-line bg-panel p-6 md:p-8 flex flex-col transition-all duration-300 hover:border-accent/60 hover:-translate-y-1 ${p.featured ? "lg:col-span-2" : ""}`}>
                <div className="flex items-center justify-between gap-3 mb-7">
                  <span className="font-mono text-[10px] tracking-[0.18em] text-accent">{p.category}</span>
                  <span className="font-mono text-xs text-muted">{p.num} / {p.year}</span>
                </div>
                <h3 className="text-2xl md:text-3xl font-light tracking-tight mb-4">{p.title}</h3>
                <p className="text-sm text-muted leading-relaxed max-w-3xl mb-6">{p.desc}</p>
                <ul className="flex flex-col gap-2 mb-7">
                  {p.highlights.map((h) => (
                    <li key={h} className="flex items-start gap-3 text-sm text-muted">
                      <span className="text-accent font-mono">↳</span>{h}
                    </li>
                  ))}
                </ul>
                <div className="flex flex-wrap gap-2 mb-8 mt-auto">
                  {p.tags.map((tag) => <span key={tag} className="rounded-full border border-line px-3 py-1.5 text-[11px] text-muted">{tag}</span>)}
                </div>
                <a href={p.link} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 font-mono text-xs tracking-widest text-accent border-b border-accent/50 pb-2 w-fit hover:border-accent">
                  {p.linkLabel} ↗
                </a>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
