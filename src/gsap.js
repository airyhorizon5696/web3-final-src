import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

export function gsapAnimations() {
  // Code GSAP ici 🔥
  if (document.querySelector("#acceuil")) {
    gsap.from(".card", {
      y: 50,
      opacity: 0,
      duration: 1,
      scrollTrigger: {
        trigger: ".card",
        start: "top 80%",
        toggleActions: "play none none reverse",
        markers: true, // repères visuels (à retirer en production)
      },
    });
  }

  if (document.querySelector("#jeu")) {
    gsap
      .timeline({
        defaults: { ease: "power1.inOut" },
        scrollTrigger: {
          trigger: "#infoJeu",
          start: "top 50%",
          end: "bottom 50%",
          toggleActions: "play none none none",
          markers: true,
        },
      })
      .from(".card-1", {
        x: "-100vw",
        opacity: 0,
      })
      .from(".card-2", { x: "100vw", opacity: 0 })
      .from(".card-3", { x: "-100vw", opacity: 0 })
      .from(".card-4", { x: "100vw", opacity: 0 });
  }
  if (document.querySelector("#contact")) {
  }
}
