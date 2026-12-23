import Reveal from "./Reveal";

const socialLinks = [
  { label: "GitHub", href: "https://github.com/muppirisettyraviteja", handle: "@muppirisettyraviteja" },
  { label: "LinkedIn", href: "https://www.linkedin.com/in/ravitejamuppirisetty/", handle: "Ravi Teja Muppirisetty" },
  { label: "Email", href: "mailto:ravi2182003@gmail.com", handle: "ravi2182003@gmail.com" },
];

export default function Contact() {
  return (
    <section id="contact" className="py-28 md:py-36 px-6 md:px-12 border-t border-line">
      <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-[1.1fr_.9fr] gap-14 md:gap-24 items-start">
        <Reveal>
          <p className="font-mono text-[10px] tracking-[.18em] text-accent mb-6">05 / CONTACT</p>
          <h2 className="font-editorial text-5xl md:text-7xl leading-[1.02] tracking-tight mb-8">Have a good<br /><em className="text-accent">question?</em></h2>
          <p className="text-base text-muted leading-[1.85] max-w-md mb-9">
            I&apos;m interested in Data Analyst, Data Science / Machine Learning Intern and Python Developer opportunities, as well as thoughtful collaborations and real-world data problems.
          </p>
          <a href="mailto:ravi2182003@gmail.com?subject=Opportunity%20or%20Collaboration" className="inline-flex items-center gap-4 bg-fg text-bg px-6 py-4 font-mono text-[10px] tracking-[.14em] uppercase hover:bg-accent transition-colors">Start a conversation <span>↗</span></a>
        </Reveal>
        <Reveal delay={120}>
          <div className="border-t border-fg pt-5">
            <p className="font-mono text-[10px] tracking-[.18em] text-accent uppercase mb-10">Elsewhere on the internet</p>
            <div className="divide-y divide-line">
              {socialLinks.map((s) => (
                <a key={s.label} href={s.href} target={s.href.startsWith("mailto:") ? undefined : "_blank"} rel={s.href.startsWith("mailto:") ? undefined : "noopener noreferrer"} className="group flex justify-between items-center gap-4 py-6">
                  <span className="font-editorial text-2xl group-hover:text-accent transition-colors">{s.label}</span>
                  <span className="font-mono text-[10px] text-muted text-right">{s.handle} ↗</span>
                </a>
              ))}
            </div>
            <p className="font-mono text-[10px] tracking-[.14em] text-muted uppercase mt-10">Hyderabad, India · Open to opportunities</p>
          </div>
        </Reveal>
      </div>
    </section>
  );
}