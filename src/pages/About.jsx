import { ArrowUpRight, Compass, Fingerprint, Workflow } from "lucide-react";
import SectionHeading from "../components/SectionHeading.jsx";
import { profile, principles } from "../data/index.js";

const pillars = [
  { icon: Compass, title: "Think in systems", text: "Look beyond the immediate feature. Understand the people, dependencies and operational context around it." },
  { icon: Workflow, title: "Make it usable", text: "A system is only useful when people can understand it, trust it and work with it." },
  { icon: Fingerprint, title: "Own the details", text: "The small decisions — permissions, edge cases, performance and feedback — shape the whole experience." }
];

export default function About() {
  return (
    <div className="page-container inner-page">
      <section className="page-intro" data-reveal><p className="eyebrow">ABOUT / THE PERSON BEHIND THE WORK</p><h1>Curious by nature.<br /><span className="gradient-text">Builder by choice.</span></h1><p>{profile.introduction}</p></section>
      <section className="about-story">
        <div className="about-statement" data-reveal><span className="eyebrow">A LITTLE CONTEXT</span><p>{profile.philosophy}</p></div>
        <div className="about-detail" data-reveal><p className="eyebrow">HOW I APPROACH THINGS</p><p>My interests span software development, automation, digital infrastructure and product experience. I enjoy moving between the technical details and the bigger picture — from shaping a workflow to understanding how it will be maintained once people depend on it.</p><p>I'm still learning, experimenting and refining my craft. This portfolio is a record of that process, including ongoing work and explorations rather than a list of inflated claims.</p></div>
      </section>
      <section className="section-block compact-section"><SectionHeading eyebrow="MY APPROACH" title="Three ideas that guide the work." /><div className="pillar-grid">{pillars.map((item, i) => <article className="pillar-card" key={item.title} data-reveal><span className="mono">0{i + 1}</span><item.icon size={25} /><h3>{item.title}</h3><p>{item.text}</p></article>)}</div></section>
      <section className="section-block compact-section"><SectionHeading eyebrow="CORE AREAS" title="Where I spend my time." /><div className="focus-cloud">{profile.focus.map(item => <span key={item}>{item}<ArrowUpRight size={14} /></span>)}</div></section>
      <div className="page-bottom-link"><a href="https://github.com/Arnav-py" target="_blank" rel="noreferrer">Find me on GitHub <ArrowUpRight size={16} /></a></div>
    </div>
  );
}