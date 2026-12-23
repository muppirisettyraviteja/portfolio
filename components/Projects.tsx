import Reveal from "./Reveal";

const projects = [
  {
    num: "01", category: "DATA ANALYTICS", title: "FleetSense — NYC Taxi Analytics", year: "2026",
    desc: "A data exploration and analytics project built around NYC Yellow Taxi trip records. FleetSense examines demand patterns, revenue, pickup zones, borough-level activity and hourly trends to make a large urban mobility dataset easier to understand.",
    highlights: ["Processed and queried large trip datasets with DuckDB", "Built data workflows using Python and Pandas", "Explored pickup-zone, borough, revenue and time-based patterns", "Designed an interactive Streamlit dashboard with Plotly"],
    tags: ["Python", "DuckDB", "Pandas", "Streamlit", "Plotly"],
    link: "https://github.com/muppirisettyraviteja/fleet_sense", featured: true, note: "Featured case study"
  },
  {
    num: "02", category: "MACHINE LEARNING", title: "Credit Card Approval Prediction", year: "2026",
    desc: "A classification study focused on predicting credit approval outcomes, with particular attention to preprocessing, class imbalance and evaluation beyond accuracy.",
    highlights: ["Prepared features for classification workflows", "Compared machine learning classification approaches", "Evaluated precision, recall, F1-score and confusion matrices"],
    tags: ["Python", "Pandas", "Scikit-learn", "Classification"],
    link: "https://github.com/muppirisettyraviteja/Credit-Card-Approval"
  },
  {
    num: "03", category: "NLP / TEXT ANALYTICS", title: "Movie Verdict — Review Sentiment Analysis", year: "2026",
    desc: "A movie-review sentiment analysis application that uses natural language processing to classify review sentiment and presents predictions through a Streamlit interface.",
    highlights: ["Applied text preprocessing and TF-IDF feature extraction", "Trained a Logistic Regression model", "Built an interactive Streamlit application"],
    tags: ["Python", "NLP", "TF-IDF", "Logistic Regression", "Streamlit"],
    link: "https://github.com/muppirisettyraviteja/Movie-Verdict"
  },
  {
    num: "04", category: "COMPUTER VISION", title: "Image Classification Project", year: "2026",
    desc: "A Python project exploring image classification and model-based prediction using a machine learning workflow.",
    highlights: ["Worked with image data and a machine learning workflow", "Explored feature preparation and model prediction"],
    tags: ["Python", "Scikit-learn", "Machine Learning"],
    link: "https://github.com/muppirisettyraviteja/Image-Project"
  },
  {
    num: "05", category: "WEB APPLICATION", title: "ShareWear — Community Donation Platform", year: "2025",
    desc: "A community-focused platform for sharing and donating clothing, with user authentication, item browsing and request workflows.",
    highlights: ["Implemented item upload, browsing and request flows", "Worked with server-side application logic and MongoDB"],
    tags: ["JavaScript", "Node.js", "Express", "MongoDB"],
    link: "https://github.com/muppirisettyraviteja/micro"
  },
];

export default function Projects() {
  return (
    <section id="projects" className="py-28 md:py-36 px-6 md:px-12 border-t border-line">
      <div className="max-w-6xl mx-auto">
        <Reveal>
          <div className="flex flex-col md:flex-row md:justify-between md:items-end gap-6 mb-14 pb-7 border-b border-line">
            <div>
              <p className="font-mono text-[10px] tracking-[.18em] text-accent mb-5">02 / SELECTED WORK</p>
              <h2 className="font-editorial text-4xl md:text-6xl tracking-tight">Projects & explorations<span className="text-accent">.</span></h2>
              <p className="text-sm text-muted mt-4">A selection of work across analytics, machine learning and software.</p>
            </div>
            <a href="https://github.com/muppirisettyraviteja?tab=repositories" target="_blank" rel="noopener noreferrer" className="text-link font-mono text-[10px] tracking-[.14em] uppercase w-fit">Browse all repositories ↗</a>
          </div>
        </Reveal>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
          {projects.map((p, i) => (
            <Reveal key={p.num} delay={i * 75} className={p.featured ? "lg:col-span-2" : ""}>
              <article className="editorial-card h-full bg-panel border border-line p-7 md:p-9 flex flex-col">
                <div className="flex justify-between items-center gap-3 mb-9">
                  <span className="font-mono text-[10px] tracking-[.16em] text-accent uppercase">{p.category}</span>
                  <span className="font-mono text-[10px] text-muted">{p.num} / {p.year}</span>
                </div>
                {p.featured && <p className="font-mono text-[9px] tracking-[.15em] uppercase text-accent mb-3">✳ {p.note}</p>}
                <h3 className="font-editorial text-3xl md:text-4xl leading-tight tracking-tight mb-5">{p.title}</h3>
                <p className="text-sm leading-[1.85] text-muted max-w-3xl mb-7">{p.desc}</p>
                <div className={p.featured ? "grid grid-cols-1 md:grid-cols-2 gap-3 mb-8" : "mb-8"}>
                  {p.highlights.map((h) => <div key={h} className="flex items-start gap-3 text-sm text-muted"><span className="text-accent">↳</span><span>{h}</span></div>)}
                </div>
                <div className="flex flex-wrap gap-2 mb-8 mt-auto">
                  {p.tags.map((tag) => <span key={tag} className="border border-line px-3 py-1.5 text-[10px] font-mono text-muted">{tag}</span>)}
                </div>
                <a href={p.link} target="_blank" rel="noopener noreferrer" className="text-link inline-flex items-center gap-2 font-mono text-[10px] tracking-[.14em] uppercase text-accent w-fit">Explore project ↗</a>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}