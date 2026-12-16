import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { DrawSVGPlugin } from "gsap/DrawSVGPlugin";
import { Timeline } from "lucide-static";

gsap.registerPlugin(DrawSVGPlugin);
gsap.registerPlugin(ScrollTrigger);

export function gsapAnimations() {
  // Code GSAP ici 🔥
  if (document.querySelector("#accueil")) {
    gsap.from(".card", {
      y: 50,
      opacity: 0,

      scrollTrigger: {
        trigger: ".card",
        start: "top 80%",
        toggleActions: "play none none reverse",
        markers: true, // repères visuels (à retirer en production)
      },
    });
  }

  if (document.querySelector("#infoJeu")) {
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
    timelineNyx = gsap
      .timeline({
        scrollTrigger: {
          trigger: "#nyx",
          start: "top 50%",
          end: "bottom 50%",
          toggleActions: "play none none reverse",
        },
      })
      .from("#nyx", { drawSVG: 0, duration: 2 })
      .to("#nyx", {
        scale: 1.04,
        yoyo: true,
        repeat: -1,
        transformOrigin: "50% 50%",
      });
    // gsap.from("#nyx", {
    //   drawSVG: "0%",
    //   duration: 1,
    //   ease: "none",
    //   scrollTrigger: {
    //     trigger: "#nyx",
    //     start: "top 80%",
    //     end: "bottom 50%",
    //     toggleActions: "play none none reverse",
    //     // scrub: true,
    //     markers: true,
    //   },
    // });
  }
  if (document.querySelector("#contact")) {
  }
}
