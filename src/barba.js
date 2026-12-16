import barba from "@barba/core";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { gsapAnimations } from "./gsap.js";

barba.init({
  transitions: [
    {
      // 1. La page actuelle s'efface
      leave(data) {
        ScrollTrigger.getAll().forEach((t) => t.kill());
        return gsap.to(data.current.container, {
          opacity: 0,
          y: -20,
          duration: 0.4,
        });
      },

      // 2. La nouvelle page apparaît
      enter(data) {
        data.current.container.remove(); // retire l'ancienne page (sinon elle pousse la nouvelle vers le bas)
        window.scrollTo(0, 0);
        return gsap.from(data.next.container, {
          opacity: 0,
          y: 20,
          duration: 0.4,
        });
      },

      // 3. Met à jour le lien actif de la navbar ;)
      after(data) {
        document.querySelectorAll("li a").forEach((lien) => {
          lien.classList.toggle(
            "tab-active",
            lien.dataset.navlink === data.next.namespace,
          );
        });
        // démarrer la vidéo
        const video = data.next.container.querySelector("video");
        if (video) video.play();

        // relancer les animations
        gsapAnimations();
        ScrollTrigger.refresh();
      },
    },
  ],
});
