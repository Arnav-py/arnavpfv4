import { ArrowUpRight, Beaker, Boxes, Orbit } from "lucide-react";
import SectionHeading from "../components/SectionHeading.jsx";
import { labItems } from "../data/index.js";

const icons = [Orbit, Boxes, Beaker];
export default function Lab() {
  return (
    <div className="page-container inner-page">
      <section className="page-intro" data-reveal><p className="eyebrow">LAB / EXPERIMENTS & EXPLORATIONS</p><h1>Ideas in motion.<br /><span className="gradient-text">Work in progress.</span></h1><p>A space for prototypes, experiments and technical interests that may eventually turn into something bigger.</p></section>
      <section className="lab-section"><SectionHeading eyebrow="CURRENT EXPLORATIONS" title="Not everything starts as a product." description="These are learning areas and experiments, not claims of finished releases." /><div className="lab-grid">{labItems.map((item, i) => { const Icon = icons[i % icons.length]; return <article className="lab-card" key={item.title} data-reveal><div className="lab-card-top"><span className="mono">EXPERIMENT / 0{i + 1}</span><span className="lab-status">{item.status}</span></div><div className="lab-icon"><Icon size={27} strokeWidth={1.35} /></div><p className="eyebrow">{item.type}</p><h3>{item.title}</h3><p>{item.detail}</p><span className="lab-card-line" /></article>; })}</div></section>
      <section className="lab-bottom" data-reveal><p className="eyebrow">ALWAYS EXPLORING</p><h2>The next interesting thing is probably around the corner.</h2><a href="https://github.com/Arnav-py" target="_blank" rel="noreferrer">Follow experiments on GitHub <ArrowUpRight size={16} /></a></section>
    </div>
  );
}