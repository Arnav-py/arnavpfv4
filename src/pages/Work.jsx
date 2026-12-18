import SectionHeading from "../components/SectionHeading.jsx";
import ProjectCard from "../components/ProjectCard.jsx";
import { projects } from "../data/index.js";

export default function Work() {
  return (
    <div className="page-container inner-page">
      <section className="page-intro" data-reveal><p className="eyebrow">WORK / SELECTED PROJECTS</p><h1>Things I've helped<br /><span className="gradient-text">bring to life.</span></h1><p>Projects across software, automation and digital systems. Each case study is transparent about my role and whether the work is ongoing or experimental.</p></section>
      <section className="work-list"><SectionHeading eyebrow="PROJECT INDEX" title="A closer look at the work." description="Select a project to see the context, contribution and approach." /><div className="project-grid">{projects.map(project => <ProjectCard key={project.slug} project={project} />)}</div></section>
    </div>
  );
}