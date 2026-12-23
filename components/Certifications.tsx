import Reveal from "./Reveal";

const certs = [
  { title: "Python Programming — Self Paced", issuer: "GeeksforGeeks", date: "2025", category: "Programming", link: "https://media.geeksforgeeks.org/courses/certificates/98b141c00b715cb0fee3f60b415a5e2d.pdf", desc: "Python programming fundamentals and problem-solving practice." },
  { title: "Deloitte Cyber Job Simulation", issuer: "Deloitte", date: "Dec 2025", category: "Professional simulation", link: "https://www.theforage.com/completion-certificates/9PBTqmSxAf6zZTseP/E9pA6qsdbeyEkp3ti_9PBTqmSxAf6zZTseP_TCkXMfXosZ4d3uBAE_1765766309230_completion_certificate.pdf", desc: "A practical job simulation covering structured tasks and professional workflows." },
  { title: "Fundamentals of Cyber Security (EDU-102)", issuer: "Zscaler", date: "2026", category: "Additional learning", link: "https://verify.skilljar.com/c/jfbxaatk622k", desc: "Additional technical learning in cybersecurity and Zero Trust fundamentals." },
  { title: "Cloud Security Fundamentals", issuer: "Palo Alto Networks", date: "2026", category: "Additional learning", link: "https://www.linkedin.com/in/ravitejamuppirisetty/", desc: "Foundational learning in cloud security architecture and data protection." },
];

export default function Certifications() {
  return (
    <section id="certifications" className="py-24 md:py-28 px-6 md:px-12 border-t border-line">
      <div className="max-w-6xl mx-auto">
        <Reveal>
          <div className="mb-12 pb-7 border-b border-line">
            <p className="font-mono text-[10px] tracking-[.18em] text-accent mb-5">04 / CONTINUOUS LEARNING</p>
            <h2 className="font-editorial text-4xl md:text-5xl tracking-tight">Learning along the way<span className="text-accent">.</span></h2>
            <p className="text-sm text-muted mt-4">Selected courses and professional simulations.</p>
          </div>
        </Reveal>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-x-10">
          {certs.map((cert, i) => (
            <Reveal key={cert.title} delay={i * 65}>
              <a href={cert.link} target="_blank" rel="noopener noreferrer" className="group block border-b border-line py-7 hover:px-3 transition-all duration-300">
                <div className="flex justify-between gap-4 mb-4">
                  <span className="font-mono text-[9px] tracking-[.14em] uppercase text-accent">{cert.category}</span>
                  <span className="font-mono text-[10px] text-muted">{cert.date}</span>
                </div>
                <h3 className="font-editorial text-2xl mb-1 group-hover:text-accent transition-colors">{cert.title} ↗</h3>
                <p className="font-mono text-[10px] text-muted mb-3">{cert.issuer}</p>
                <p className="text-sm leading-relaxed text-muted">{cert.desc}</p>
              </a>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}