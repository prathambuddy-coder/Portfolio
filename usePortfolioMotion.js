import { useLayoutEffect } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

export function usePortfolioMotion() {
  useLayoutEffect(() => {
    const media = gsap.matchMedia();
    media.add("(prefers-reduced-motion: no-preference)", () => {
      gsap.to(".reading-line", {
        scaleX: 1,
        ease: "none",
        scrollTrigger: { start: 0, end: "max", scrub: true },
      });

      gsap.fromTo(
        ".contact-art",
        { yPercent: 8 },
        {
          yPercent: 0,
          ease: "none",
          scrollTrigger: {
            trigger: "#contact",
            start: "top bottom",
            end: "bottom bottom",
            scrub: true,
          },
        },
      );

      const contactReveal = gsap.timeline({
        defaults: { ease: "power3.out" },
        scrollTrigger: {
          trigger: "#contact",
          start: "top 78%",
          once: true,
        },
      });

      contactReveal
        .from(".contact-print, .contact-script", {
          y: 28,
          opacity: 0,
          duration: 0.65,
          stagger: 0.08,
          clearProps: "transform,opacity",
        })
        .fromTo(
          ".contact-script svg path",
          { strokeDashoffset: 1 },
          {
            strokeDashoffset: 0,
            duration: 0.6,
            stagger: 0.14,
            ease: "power2.out",
          },
          "-=0.35",
        )
        .from(
          ".contact-copy > p, .contact-address, #contact .social",
          {
            y: 16,
            opacity: 0,
            duration: 0.5,
            stagger: 0.08,
            clearProps: "transform,opacity",
          },
          "-=0.45",
        );
    });
    return () => media.revert();
  }, []);
}
