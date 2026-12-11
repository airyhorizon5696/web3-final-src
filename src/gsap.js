import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

export function gsapAnimations() {
  // Code GSAP ici 🔥

  gsap.from(".card", {
    y: 50,
    opacity: 0,
    duration: 1.5,
    scrollTrigger: {
      trigger: ".card",
      start: "top 80%",
      toggleActions: "play none none reverse",
      markers: true, // repères visuels (à retirer en production)
    },
  });
}
