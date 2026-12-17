"use client";

import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

export const initHowWeWorkAnimation = (root: HTMLElement) => {
  const ctx = gsap.context(() => {
    const isRTL = getComputedStyle(root).direction === "rtl";

    const line = root.querySelector(".hww-line");
    const steps = gsap.utils.toArray<HTMLElement>("[data-hww-step]");

    if (!line || !steps.length) return;

    gsap.set(line, {
      scaleX: 0,
      transformOrigin: isRTL ? "right center" : "left center",
    });

    gsap.set(steps, {
      opacity: 0,
      y: 15,
      scale: 0.95,
    });

    const timeline = gsap.timeline({
      scrollTrigger: {
        trigger: root,
        start: "top 80%",
        once: true,
      },
    });

    timeline
      .to(line, {
        scaleX: 1,
        duration: 0.45,
        ease: "power2.out",
      })
      .to(
        steps,
        {
          opacity: 1,
          y: 0,
          scale: 1,
          duration: 0.3,
          stagger: 0.12,
          ease: "power2.out",
        },
        "-=0.15",
      );
  }, root);

  return () => ctx.revert();
};
