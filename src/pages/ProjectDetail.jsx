import { ArrowLeft, ArrowUpRight, Check } from "lucide-react";
import { Link, Navigate, useParams } from "react-router-dom";
import { projects } from "../data/index.js";

export default function ProjectDetail() {
  const { slug } = useParams();
  const project = projects.find(item => item.slug === slug);
  if (!project) return <Navigate to="/work" replace />;
  return (
    <div className="page-container inner-page project-detail">
      <Link to="/work" className="back-link"><ArrowLeft size={15} /> ALL PROJECTS</Link>
      <section className="detail-hero" data-reveal>
        <div><p className="eyebrow">{project.category}</p><h1>{project.name}<span className="gradient-text">.</span></h1><p className="detail-summary">{project.description}</p><div className="detail-meta"><span><i className="live-dot" />{project.status}</span><span>{project.role}</span></div></div>
        <div className="detail-art" aria-hidden="true"><span className="detail-art-core" /><span className="detail-art-ring" /><span className="detail-art-orbit" /></div>
      </section>
      <div className="detail-tags">{project.tags.map(tag => <span key={tag}>{tag}</span>)}</div>
      <section className="detail-grid">
        <article data-reveal><p className="eyebrow">01 / THE CONTEXT</p><h2>What this is about</h2><p>{project.description}</p></article>
        <article data-reveal><p className="eyebrow">02 / THE CHALLENGE</p><h2>The problem space</h2><p>{project.challenge}</p></article>
        <article data-reveal><p className="eyebrow">03 / THE APPROACH</p><h2>How I contributed</h2><p>{project.approach}</p></article>
        <article data-reveal><p className="eyebrow">04 / THE RESULT</p><h2>Where it stands</h2><p>{project.outcome}</p></article>
      </section>
      <section className="detail-highlights" data-reveal><div><p className="eyebrow">CONTRIBUTION AREAS</p><h2>Work behind the scenes.</h2></div><ul>{project.highlights.map(item => <li key={item}><Check size={16} />{item}</li>)}</ul></section>
      <div className="detail-next"><Link to="/work">← Back to all work</Link><Link to="/contact">Discuss a project <ArrowUpRight size={16} /></Link></div>
    </div>
  );
}