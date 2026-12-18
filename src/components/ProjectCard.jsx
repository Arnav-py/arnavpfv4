import { ArrowUpRight } from "lucide-react";
import { Link } from "react-router-dom";
import { motion } from "motion/react";

export default function ProjectCard({ project }) {
  return (
    <motion.article className="project-card" whileHover={{ y: -6 }} transition={{ type: "spring", stiffness: 260, damping: 22 }}>
      <Link to={`/work/${project.slug}`} className="project-card-link" aria-label={`View ${project.name} case study`}>
        <div className="project-card-top">
          <span className="mono muted">{project.number} / SELECTED WORK</span>
          <span className="project-status"><i />{project.status}</span>
        </div>
        <div className="project-art" aria-hidden="true"><span className="art-orbit" /><span className="art-shape" /><span className="art-cross">✳</span></div>
        <p className="eyebrow">{project.category}</p>
        <div className="project-title-row"><h3>{project.name}</h3><ArrowUpRight size={22} strokeWidth={1.5} /></div>
        <p className="project-summary">{project.summary}</p>
        <div className="tag-list">{project.tags.map(tag => <span key={tag}>{tag}</span>)}</div>
      </Link>
    </motion.article>
  );
}