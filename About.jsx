import { useLayoutEffect, useRef, useState } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ArrowUpRight, ChevronDown } from "lucide-react";
import ScrollReveal from "./bits/ScrollReveal.jsx";
import "./about.css";

gsap.registerPlugin(ScrollTrigger);

const reveal = {
  splitBy: "chars",
  baseRotation: 0,
  baseOpacity: 0.2,
  enableBlur: false,
};

const introduction =
  "I’m Pratham, a curious mind somewhere between AI, code, and video games. I enjoy turning ideas into working projects, exploring new possibilities, and getting lost in a good game.";

const highlights = [
  "Top 10 · Hack on Track (24h)",
  "Google & Kaggle · AI Agents Intensive",
  "ET AI 2.0 & Adobe Hackathons",
];

export default function About({ children }) {
  const frame = useRef(null);
  const [expanded, setExpanded] = useState(false);

  useLayoutEffect(() => {
    const stage = frame.current;
    const motion = gsap.matchMedia();
    motion.add("(prefers-reduced-motion: no-preference)", () => {
      function spinPair(selector, start, end) {
        gsap.fromTo(
          stage.querySelectorAll(selector),
          { "--spin": (i) => (i === 0 ? "-360deg" : "360deg") },
          {
            "--spin": "0deg",
            ease: "power1.out",
            scrollTrigger: { trigger: stage, start, end, scrub: 0.35 },
          },
        );
      }

      spinPair(".satellite, .headphones", "top 96%", "top 64px");
      // The lower pair can enter much later on short screens.
      const controller = stage.querySelector(".controller");
      spinPair(
        ".controller, .sensor",
        () => `bottom bottom+=${stage.offsetHeight - controller.offsetTop}`,
        "bottom bottom",
      );
    });
    return () => motion.revert();
  }, []);

  return (
    <section id="about" className="creator-about" aria-labelledby="about-title">
      <div className="about-stage" ref={frame}>
        <div className="about-symbols" aria-hidden="true">
          <span className="satellite" />
          <span className="headphones" />
          <span className="controller" />
          <span className="sensor" />
        </div>
        <div className="about-intro">
          <ScrollReveal
            {...reveal}
            as="h2"
            id="about-title"
            stagger={0.24}
            wordAnimationEnd="top 60%"
          >
            About me
          </ScrollReveal>
          <ScrollReveal
            {...reveal}
            stagger={0.018}
            wordAnimationEnd="top 47%"
          >
            {introduction}
          </ScrollReveal>
          <ul className="about-highlights" aria-label="Highlights">
            {highlights.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
          <a className="about-contact" href="#contact">
            Contact me
          </a>
          <div className="about-links">
            <a href="/resume.pdf" target="_blank" rel="noopener">
              Résumé <ArrowUpRight />
            </a>
            <button
              type="button"
              aria-expanded={expanded}
              aria-controls="about-more"
              onClick={() => setExpanded(!expanded)}
            >
              More about me <ChevronDown />
            </button>
          </div>
        </div>
      </div>
      <div id="about-more" hidden={!expanded}>
        {expanded && children}
      </div>
    </section>
  );
}
