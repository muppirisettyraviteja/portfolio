import Reveal from "./Reveal";

const certs = [
  {
    title: "Python Programming — Self Paced",
    issuer: "GeeksforGeeks",
    date: "2025",
    category: "Programming",
    link: "https://media.geeksforgeeks.org/courses/certificates/98b141c00b715cb0fee3f60b415a5e2d.pdf",
    desc: "Python programming fundamentals and problem-solving practice.",
  },
  {
    title: "Deloitte Cyber Job Simulation",
    issuer: "Deloitte",
    date: "Dec 2025",
    category: "Professional Simulation",
    link: "https://www.theforage.com/completion-certificates/9PBTqmSxAf6zZTseP/E9pA6qsdbeyEkp3ti_9PBTqmSxAf6zZTseP_TCkXMfXosZ4d3uBAE_1765766309230_completion_certificate.pdf",
    desc: "A practical job simulation covering structured tasks and professional workflows.",
  },
  {
    title: "Fundamentals of Cyber Security (EDU-102)",
    issuer: "Zscaler",
    date: "2026",
    category: "Additional Learning",
    link: "https://verify.skilljar.com/c/jfbxaatk622k",
    desc: "Additional technical learning in cybersecurity and Zero Trust fundamentals.",
  },
  {
    title: "Cloud Security Fundamentals",
    issuer: "Palo Alto Networks",
    date: "2026",
    category: "Additional Learning",
    link: "https://www.linkedin.com/in/ravitejamuppirisetty/",
    desc: "Foundational learning in cloud security architecture and data protection.",
  },
];

export default function Certifications() {
  return (
    <section id="certifications" className="py-24 px-6 md:px-12 border-t border-line">
      <div className="max-w-6xl mx-auto">
        <Reveal>
          <div className="flex flex-col md:flex-row md:justify-between md:items-end gap-4 mb-10 pb-6 border-b border-line">
            <div>
              <p className="font-mono text-[10px] tracking-[0.22em] text-accent mb-4">05 / CONTINUOUS LEARNING</p>
              <h2 className="text-3xl md:text-4xl font-light tracking-tight">Certifications & learning</h2>
              <p className="font-mono text-xs text-muted tracking-wider mt-2">Selected courses and professional simulations</p>
            </div>
          </div>
        </Reveal>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
          {certs.map((cert, i) => (
            <Reveal key={cert.title} delay={i * 60}>
              <a href={cert.link} target="_blank" rel="noopener noreferrer" className="rounded-xl border border-line bg-panel p-6 flex flex-col gap-4 h-full hover:border-accent/60 transition-colors">
                <div className="flex items-center justify-between gap-3">
                  <span className="font-mono text-[10px] tracking-widest text-accent uppercase">{cert.category}</span>
                  <span className="font-mono text-xs text-muted">{cert.date}</span>
                </div>
                <div>
                  <h3 className="text-lg text-fg mb-1">{cert.title}</h3>
                  <p className="font-mono text-xs text-muted">{cert.issuer}</p>
                </div>
                <p className="text-sm text-muted leading-relaxed">{cert.desc}</p>
                <span className="font-mono text-[10px] tracking-widest text-accent mt-auto">VIEW DETAILS ↗</span>
              </a>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
