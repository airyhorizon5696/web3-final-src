import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

export function gsapAnimations() {
  // Code GSAP ici 🔥
  if (document.querySelector("#accueil")) {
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
    // gsap
    //   .timeline({
    //     defaults: { ease: "power1.inOut" },
    //     scrollTrigger: {
    //       trigger: "#infoJeu",
    //       start: "top top",
    //       toggleActions: "play none none reverse",
    //       markers: true,
    //     },
    //   })
    gsap.fromTo(
      ".card-1",
      { x: "-100vw", opacity: 0 },
      {
        x: 0,
        opacity: 1,
        ease: "power1.inOut",
        scrollTrigger: {
          trigger: ".card-1",
          start: "top 70%",
          toggleActions: "play none none reverse",
          markers: true,
        },
      },
    );
    gsap.fromTo(
      ".card-2",
      { x: "100vw", opacity: 0 },
      {
        x: 0,
        opacity: 1,
        ease: "power1.inOut",
        scrollTrigger: {
          trigger: ".card-2",
          start: "top 70%",
          toggleActions: "play none none reverse",
          markers: true,
        },
      },
    );
    gsap.fromTo(
      ".card-3",
      { x: "-100vw", opacity: 0 },
      {
        x: 0,
        opacity: 1,
        ease: "power1.inOut",
        scrollTrigger: {
          trigger: ".card-3",
          start: "top 70%",
          toggleActions: "play none none reverse",
          markers: true,
        },
      },
    );
    gsap.fromTo(
      ".card-4",
      { x: "100vw", opacity: 0 },
      {
        x: 0,
        opacity: 1,
        ease: "power1.inOut",
        scrollTrigger: {
          trigger: ".card-4",
          start: "top 70%",
          toggleActions: "play none none reverse",
          markers: true,
        },
      },
    );
  }
  if (document.querySelector("#contact")) {
  }
}
