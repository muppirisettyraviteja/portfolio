import Reveal from "./Reveal";

const socialLinks = [
  { label: "GitHub", href: "https://github.com/muppirisettyraviteja", handle: "@muppirisettyraviteja" },
  { label: "LinkedIn", href: "https://www.linkedin.com/in/ravitejamuppirisetty/", handle: "Ravi Teja Muppirisetty" },
  { label: "Portfolio", href: "https://ravi-portfolio-cyberedition.vercel.app/", handle: "Live portfolio" },
];

export default function Contact() {
  return (
    <section id="contact" className="py-28 px-6 md:px-12 border-t border-line">
      <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-16 md:gap-24 items-start">
        <Reveal>
          <p className="font-mono text-[10px] tracking-[0.22em] text-accent mb-5">06 / CONTACT</p>
          <h2 className="text-4xl md:text-6xl font-light tracking-tight leading-tight mb-6">
            Let&apos;s make
            <br />
            <em className="text-accent">data useful.</em>
          </h2>
          <p className="text-muted text-sm leading-relaxed mb-10 max-w-md">
            I&apos;m interested in Data Analyst, Data Science / Machine Learning
            Intern, and Python Developer opportunities, along with meaningful
            collaborations and projects.
          </p>
          <a href="mailto:ravi2182003@gmail.com" className="inline-flex font-mono text-sm text-accent border-b border-accent pb-2 mb-10">
            ravi2182003@gmail.com ↗
          </a>
          <div className="flex flex-col gap-4 border-t border-line pt-8">
            <p className="font-mono text-[10px] tracking-[0.2em] text-muted uppercase mb-2">Find me online</p>
            {socialLinks.map((s) => (
              <a key={s.label} href={s.href} target="_blank" rel="noopener noreferrer" className="flex justify-between items-center gap-4 group">
                <span className="font-mono text-xs tracking-widest text-muted uppercase group-hover:text-accent transition-colors">{s.label}</span>
                <span className="font-mono text-xs text-muted group-hover:text-fg transition-colors">{s.handle} ↗</span>
              </a>
            ))}
          </div>
        </Reveal>
        <Reveal delay={100}>
          <div className="rounded-2xl border border-line bg-panel p-7 md:p-9">
            <p className="font-mono text-[10px] tracking-[0.2em] text-accent uppercase mb-6">A quick introduction</p>
            <p className="text-xl md:text-2xl font-light leading-relaxed text-fg mb-8">
              Interested in working together or discussing a data problem? I&apos;d be glad to hear from you.
            </p>
            <a href="mailto:ravi2182003@gmail.com?subject=Opportunity%20or%20Collaboration" className="inline-flex items-center justify-center w-full bg-accent text-[#07100e] font-mono text-xs tracking-widest px-6 py-4 hover:bg-transparent hover:text-accent border border-accent transition-all">
              SEND AN EMAIL →
            </a>
            <p className="font-mono text-[10px] tracking-wider text-muted mt-5">HYDERABAD, INDIA · OPEN TO OPPORTUNITIES</p>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
