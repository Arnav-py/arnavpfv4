import { siteConfig } from "../config.js";
import { profile, projects, principles, journey } from "../content.js";

const root = document.getElementById("root");
const escapeHTML = value => String(value).replace(/[&<>"']/g, char => ({
  "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;"
})[char]);

const sectionHeading = (kicker, title, note = "") => `
  <div class="section-heading reveal">
    <div><p class="section-kicker">${escapeHTML(kicker)}</p><h2 class="section-title">${escapeHTML(title)}</h2></div>
    ${note ? `<p class="section-note">${escapeHTML(note)}</p>` : ""}
  </div>`;

function render() {
  const links = Object.entries(siteConfig.links).filter(([, url]) => Boolean(url));
  const contactLinks = [
    siteConfig.email ? `<a class="button button-primary" href="mailto:${escapeHTML(siteConfig.email)}">Send an email <span class="button-arrow">↗</span></a>` : "",
    ...links.map(([label, url]) => `<a class="button" href="${escapeHTML(url)}" target="_blank" rel="noopener noreferrer">${escapeHTML(label[0].toUpperCase() + label.slice(1))} <span class="button-arrow">↗</span></a>`)
  ].join("");

  root.innerHTML = `
    <div class="site-shell">
      <div class="ambient-3d" aria-hidden="true"><span class="ambient-shape ambient-cube"></span><span class="ambient-shape ambient-crystal"></span><span class="ambient-shape ambient-ring"></span><span class="ambient-shape ambient-orb"></span><span class="ambient-shape ambient-cube ambient-cube-two"></span></div>
      <div class="top-progress" aria-hidden="true"></div>
      <header class="site-header">
        <div class="page-width nav-wrap">
          <a class="brand" href="#top" aria-label="${escapeHTML(siteConfig.name)} home">
            <span class="brand-mark">A.</span><span>${escapeHTML(siteConfig.name)}<small>${escapeHTML(siteConfig.title.toUpperCase())}</small></span>
          </a>
          <button class="menu-toggle" type="button" aria-expanded="false" aria-controls="primary-navigation" aria-label="Open navigation">☰</button>
          <nav class="nav-links" id="primary-navigation" aria-label="Main navigation">
            <a href="#about">About</a><a href="#work">Work</a><a href="#approach">Approach</a><a href="#journey">Journey</a><a class="nav-contact" href="#contact">Get in touch ↗</a>
          </nav>
        </div>
      </header>
      <main>
        <section class="hero" id="top">
          <div class="page-width hero-grid">
            <div class="hero-copy">
              <p class="eyebrow">${escapeHTML(profile.eyebrow)}</p>
              <h1>${profile.headline.map((line, index) => `<span class="${index === 2 ? "accent-line" : ""}">${escapeHTML(line)}</span>`).join("")}</h1>
              <p class="hero-summary">${escapeHTML(profile.summary)}</p>
              <div class="hero-actions">
                <a class="button button-primary" href="#work">Explore selected work <span class="button-arrow">↘</span></a>
                <a class="button" href="#about">A little about me</a>
              </div>
              <div class="hero-meta"><span><i class="status-dot"></i>${escapeHTML(siteConfig.location)}</span><span>Software · Automation · Product</span></div>
            </div>
            <div class="hero-visual" aria-hidden="true">
              <div class="orb-frame"><div class="orb-core"></div><span class="hero-object hero-cube" aria-hidden="true"><i></i><i></i><i></i><i></i><i></i><i></i></span><span class="hero-object hero-crystal" aria-hidden="true"></span><span class="hero-object hero-mini-orb" aria-hidden="true"></span><span class="hero-object hero-orbit" aria-hidden="true"></span><div class="orb-label"><span class="status-dot"></span><strong>Systems in motion</strong></div></div>
              <span class="hero-index">BUILD / REFINE / REPEAT</span>
            </div>
          </div>
        </section>
        <section class="section" id="about"><div class="page-width">
          ${sectionHeading("01 / About", "Curiosity, translated into useful work.", "A practical approach to building software and the systems around it.")}
          <div class="about-grid">
            <p class="about-lead reveal">${escapeHTML(profile.introduction)}</p>
            <div class="reveal"><p class="about-copy">I enjoy working across the full picture: understanding a problem, designing a system, building the implementation and making sure it holds up in real use. The goal is always the same — make complex things feel simple without hiding the engineering underneath.</p>
              <div class="focus-list">${profile.focus.map(item => `<div class="focus-item">${escapeHTML(item)}</div>`).join("")}</div>
              <div class="about-3d" aria-hidden="true"><span class="about-glass-sphere"></span><span class="about-wire-cube"><i></i><i></i><i></i><i></i><i></i><i></i></span><span class="about-orbit"></span><span class="about-3d-label">IDEAS / SYSTEMS / EXECUTION</span></div>
            </div>
          </div>
        </div></section>
        <section class="section work-section" id="work"><div class="page-width">
          ${sectionHeading("02 / Selected work", "Built around real problems.", "A few areas where engineering, operations and product thinking come together.")}
          <div class="project-list">${projects.map(project => `
            <article class="project-card reveal">
              <span class="project-number">${escapeHTML(project.number)}</span>
              <span class="project-object" aria-hidden="true"><i></i><i></i><i></i><i></i><i></i><i></i></span>
              <div><p class="project-category">${escapeHTML(project.category)}</p><h3>${escapeHTML(project.name)}</h3><p class="project-description">${escapeHTML(project.description)}</p></div>
              <div class="project-tags">${project.tags.map(tag => `<span>${escapeHTML(tag)}</span>`).join("")}</div>
              <span class="project-arrow" aria-hidden="true">↗</span>
            </article>`).join("")}</div>
        </div></section>
        <section class="section" id="approach"><div class="page-width">
          ${sectionHeading("03 / Approach", "A few things I won't compromise on.")}
          <div class="principles-grid">${principles.map(item => `
            <article class="principle-card reveal"><span class="principle-number">${escapeHTML(item.number)}</span><span class="principle-object" aria-hidden="true"></span><h3>${escapeHTML(item.title)}</h3><p>${escapeHTML(item.description)}</p></article>`).join("")}</div>
        </div></section>
        <section class="section" id="journey"><div class="page-width journey-grid">
          <div><p class="section-kicker">04 / Journey</p><h2 class="section-title reveal">Always learning. Always building.</h2></div>
          <div class="journey-list">${journey.map(item => `
            <article class="journey-item reveal"><span class="journey-period">${escapeHTML(item.period)}</span><span class="journey-object" aria-hidden="true"></span><div><h3>${escapeHTML(item.title)}</h3><p>${escapeHTML(item.detail)}</p></div></article>`).join("")}</div>
        </div></section>
        <section class="contact-section" id="contact"><div class="page-width">
          <div class="contact-panel reveal"><p class="section-kicker">05 / Contact</p><div class="contact-3d" aria-hidden="true"><span class="contact-sphere"></span><span class="contact-torus"></span><span class="contact-cube"></span><span class="contact-diamond"></span></div><h2>Have a good problem? Let's solve it.</h2><p>I’m always interested in thoughtful ideas, useful products and conversations about how things can work better.</p>
            ${contactLinks ? `<div class="contact-links">${contactLinks}</div>` : ""}
          </div>
        </div></section>
      </main>
      <footer class="site-footer"><div class="page-width footer-inner"><span>© ${new Date().getFullYear()} ${escapeHTML(siteConfig.name)}</span><span>Designed with intent. Built with care.</span><a class="footer-top" href="#top">Back to top ↑</a></div></footer>
    </div>`;

  const header = root.querySelector(".site-header");
  const menu = root.querySelector(".menu-toggle");
  const nav = root.querySelector(".nav-links");
  const closeMenu = () => {
    nav.classList.remove("open");
    menu.setAttribute("aria-expanded", "false");
    menu.setAttribute("aria-label", "Open navigation");
    menu.textContent = "☰";
  };
  menu.addEventListener("click", () => {
    const open = menu.getAttribute("aria-expanded") !== "true";
    nav.classList.toggle("open", open);
    menu.setAttribute("aria-expanded", String(open));
    menu.setAttribute("aria-label", open ? "Close navigation" : "Open navigation");
    menu.textContent = open ? "×" : "☰";
  });
  nav.querySelectorAll("a").forEach(link => link.addEventListener("click", closeMenu));

  const progress = root.querySelector(".top-progress");
  let ticking = false;
  const updateScroll = () => {
    if (ticking) return;
    ticking = true;
    requestAnimationFrame(() => {
      const max = document.documentElement.scrollHeight - window.innerHeight;
      progress.style.transform = `scaleX(${max > 0 ? window.scrollY / max : 0})`;
      header.classList.toggle("scrolled", window.scrollY > 24);
      ticking = false;
    });
  };
  window.addEventListener("scroll", updateScroll, { passive: true });
  updateScroll();

  const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  root.style.setProperty("--scene-depth", siteConfig.visual.sceneDepth + "px");
  root.style.setProperty("--parallax-strength", siteConfig.visual.parallaxStrength + "px");
  const finePointer = window.matchMedia("(hover: hover) and (pointer: fine)").matches;
  if (!reducedMotion && finePointer) {
    root.querySelectorAll(".project-card, .principle-card").forEach(card => {
      card.addEventListener("pointermove", event => {
        const bounds = card.getBoundingClientRect();
        const x = (event.clientX - bounds.left) / bounds.width - 0.5;
        const y = (event.clientY - bounds.top) / bounds.height - 0.5;
        card.style.setProperty("--tilt-x", ((-y * siteConfig.visual.cardTiltStrength * 0.83).toFixed(2)) + "deg");
        card.style.setProperty("--tilt-y", ((x * siteConfig.visual.cardTiltStrength).toFixed(2)) + "deg");
      }, { passive: true });
      card.addEventListener("pointerleave", () => {
        card.style.setProperty("--tilt-x", "0deg");
        card.style.setProperty("--tilt-y", "0deg");
      }, { passive: true });
    });
    let pointerFrame = 0;
    root.addEventListener("pointermove", event => {
      if (pointerFrame) return;
      pointerFrame = requestAnimationFrame(() => {
        root.style.setProperty("--pointer-x", ((event.clientX / window.innerWidth - 0.5) * 2).toFixed(3));
        root.style.setProperty("--pointer-y", ((event.clientY / window.innerHeight - 0.5) * 2).toFixed(3));
        pointerFrame = 0;
      });
    }, { passive: true });
  }

  if ("IntersectionObserver" in window && !reducedMotion) {
    const observer = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12 });
    root.querySelectorAll(".reveal").forEach(element => observer.observe(element));
  } else {
    root.querySelectorAll(".reveal").forEach(element => element.classList.add("is-visible"));
  }
}

try {
  render();
} catch (error) {
  console.error("Portfolio failed to render:", error);
  root.innerHTML = '<main class="boot-screen"><span class="boot-mark">A.</span><span>The page could not load. Please refresh in a moment.</span></main>';
}