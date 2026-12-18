import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

export function initScrollAnimations(scope = document) {
  const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (reduced) return () => {};

  const elements = scope.querySelectorAll("[data-reveal]");
  const context = gsap.context(() => {
    elements.forEach((element) => {
      gsap.fromTo(element,
        { autoAlpha: 0, y: 28 },
        {
          autoAlpha: 1,
          y: 0,
          duration: 0.85,
          ease: "power3.out",
          scrollTrigger: { trigger: element, start: "top 88%", once: true }
        }
      );
    });
  }, scope);

  return () => context.revert();
}