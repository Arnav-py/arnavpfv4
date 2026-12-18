import { ArrowDownRight, ArrowUpRight, Github, Mail } from "lucide-react";
import { siteConfig } from "../data/index.js";

export default function Contact() {
  return (
    <div className="page-container inner-page contact-page">
      <section className="contact-hero" data-reveal><p className="eyebrow">CONTACT / START A CONVERSATION</p><h1>Have a good problem?<br /><span className="gradient-text">Let's work it out.</span></h1><p>I'm interested in thoughtful ideas, useful products and conversations about building things that work better.</p><a className="button button-primary" href={siteConfig.email ? `mailto:${siteConfig.email}` : "https://github.com/Arnav-py"}>{siteConfig.email ? "Send me an email" : "Reach me on GitHub"} <ArrowUpRight size={17} /></a></section>
      <section className="contact-methods" data-reveal><div><span className="contact-method-icon"><Github size={20} /></span><div><p className="eyebrow">GITHUB</p><h3>See what I'm building</h3><a href="https://github.com/Arnav-py" target="_blank" rel="noreferrer">github.com/Arnav-py <ArrowUpRight size={14} /></a></div></div>{siteConfig.email && <div><span className="contact-method-icon"><Mail size={20} /></span><div><p className="eyebrow">EMAIL</p><h3>Send a message</h3><a href={`mailto:${siteConfig.email}`}>{siteConfig.email} <ArrowUpRight size={14} /></a></div></div>}</section>
      <div className="contact-footnote"><span>NO FORMS. NO NOISE.</span><span>JUST A GOOD CONVERSATION.</span><ArrowDownRight size={17} /></div>
    </div>
  );
}