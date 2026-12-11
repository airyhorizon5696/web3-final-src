import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

export function gsapAnimations() {
  // Code GSAP ici 🔥

  gsap.to("#card", {
    y: 50,
    opacity: 0,
    duration: 1,
    scrollTrigger: {
      trigger: {
        trigger: ".card",
        start: "top 10%",
        markers: true, // repères visuels (à retirer en production)
      },
    },
  });
}
