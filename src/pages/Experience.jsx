import { ArrowUpRight } from "lucide-react";
import SectionHeading from "../components/SectionHeading.jsx";
import { experience } from "../data/index.js";

export default function Experience() {
  return (
    <div className="page-container inner-page">
      <section className="page-intro" data-reveal><p className="eyebrow">EXPERIENCE / THE JOURNEY SO FAR</p><h1>Learning through<br /><span className="gradient-text">building and doing.</span></h1><p>My experience is a mix of hands-on development, technical operations and coordinating the people and workflows around online platforms.</p></section>
      <section className="timeline-section"><SectionHeading eyebrow="TIMELINE" title="A practical path, still in progress." /><div className="experience-timeline">{experience.map((item, i) => <article className="timeline-item" key={item.title} data-reveal><div className="timeline-marker"><span /></div><div className="timeline-period">{item.period}</div><div className="timeline-content"><span className="eyebrow">{item.area}</span><h3>{item.title}</h3><p>{item.detail}</p></div><span className="timeline-number">0{i + 1}</span></article>)}</div></section>
      <section className="experience-note" data-reveal><div><p className="eyebrow">A NOTE ON EXPERIENCE</p><h2>Built through real project work.</h2><p>I prefer describing what I actually contributed over relying on vague titles or inflated metrics. The focus is on the work, the responsibility and what I learned from it.</p></div><a href="https://github.com/Arnav-py" target="_blank" rel="noreferrer">View GitHub <ArrowUpRight size={16} /></a></section>
    </div>
  );
}