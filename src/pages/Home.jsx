import { lazy, Suspense } from "react";
import { ArrowDownRight, ArrowRight, ArrowUpRight, Braces, Cpu, Layers3, MoveUpRight } from "lucide-react";
import { Link } from "react-router-dom";
import { motion } from "motion/react";
import SectionHeading from "../components/SectionHeading.jsx";
import ProjectCard from "../components/ProjectCard.jsx";
import { profile, projects, principles } from "../data/index.js";

const HeroScene = lazy(() => import("../three/HeroScene.jsx"));

const capabilities = [
  { icon: Braces, title: "Software development", text: "Building practical applications, bots and backend systems." },
  { icon: Cpu, title: "Automation & systems", text: "Turning repetitive workflows into dependable tools." },
  { icon: Layers3, title: "Product & experience", text: "Connecting engineering decisions to the people using the product." }
];

export default function Home() {
  return (
    <>
      <section className="home-hero page-container">
        <div className="hero-copy">
          <motion.p className="eyebrow hero-eyebrow" initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.12 }}>{profile.eyebrow}</motion.p>
          <motion.h1 initial={{ opacity: 0, y: 22 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2, duration: 0.7 }}>{profile.headline.split(". ").map((part, i, arr) => <span key={part} className={i === arr.length - 1 ? "gradient-text" : ""}>{part}{i < arr.length - 1 ? "." : ""} </span>)}</motion.h1>
          <motion.p className="hero-summary" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.55 }}>{profile.summary}</motion.p>
          <motion.div className="hero-actions" initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.68 }}>
            <Link to="/work" className="button button-primary">Explore my work <ArrowUpRight size={17} /></Link>
            <Link to="/about" className="text-link">More about me <ArrowRight size={16} /></Link>
          </motion.div>
          <div className="hero-footnote"><span className="live-dot" /> BASED IN { "INDIA" } <span className="footnote-divider" /> OPEN TO BUILDING USEFUL THINGS</div>
        </div>
        <div className="hero-visual">
          <div className="scene-grid" />
          <Suspense fallback={<div className="scene-fallback"><span /></div>}><HeroScene /></Suspense>
          <div className="scene-label scene-label-top"><span>FIG. 001</span><span>FORM / FUNCTION</span></div>
          <div className="scene-label scene-label-bottom"><span>INDEPENDENT BY DESIGN</span><span>01 — 07</span></div>
          <div className="scene-coordinate">19°04' N<br />72°52' E</div>
        </div>
        <a className="scroll-cue" href="#selected-work"><span>SCROLL TO EXPLORE</span><ArrowDownRight size={15} /></a>
      </section>

      <section className="section-block page-container" id="selected-work">
        <SectionHeading index="01" eyebrow="SELECTED WORK" title="Built around real problems." description="A look at the systems, products and experiments I've contributed to." />
        <div className="project-grid">{projects.map(project => <ProjectCard key={project.slug} project={project} />)}</div>
        <div className="section-end-link"><Link to="/work">Explore all work <MoveUpRight size={16} /></Link></div>
      </section>

      <section className="capabilities-section">
        <div className="page-container">
          <SectionHeading index="02" eyebrow="WHAT I DO" title="From the first idea to the working system." description="I enjoy connecting the moving parts — engineering, operations and the experience around a product." />
          <div className="capability-grid">
            {capabilities.map((item, i) => <article className="capability-card" key={item.title} data-reveal><span className="capability-index">0{i + 1}</span><item.icon size={24} strokeWidth={1.4} /><h3>{item.title}</h3><p>{item.text}</p></article>)}
          </div>
        </div>
      </section>

      <section className="section-block page-container">
        <SectionHeading index="03" eyebrow="WORKING PRINCIPLES" title="A few things I won't compromise on." />
        <div className="principle-list">
          {principles.map(item => <article className="principle-row" key={item.number} data-reveal><span className="mono">{item.number}</span><h3>{item.title}</h3><p>{item.description}</p><ArrowUpRight size={18} /></article>)}
        </div>
      </section>

      <section className="home-cta page-container" data-reveal>
        <div><p className="eyebrow">HAVE SOMETHING IN MIND?</p><h2>Let's make it <span className="gradient-text">work.</span></h2><p>Good ideas deserve thoughtful execution.</p></div>
        <Link to="/contact" className="round-link" aria-label="Contact Arnav"><ArrowUpRight size={28} /></Link>
        <div className="cta-orbit" aria-hidden="true" />
      </section>
    </>
  );
}