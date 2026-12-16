import "./style.css";
import "./barba.js";
import { gsapAnimations } from "./gsap.js";
import "./contact.js";
gsapAnimations();
const interrupteur = document.querySelector("#theme");
const musique = document.querySelector("#musique");
const sonClic = document.querySelector("#sonClick");

const btnLecture = document.querySelector("#btn-lecture");
// Au chargement, on vérifie le contenu du localStorage
// et on coche le theme controller selon la condition
if (localStorage.getItem("theme") === "dark") {
  interrupteur.checked = true;
}
// Au changement, on sauvegarde
interrupteur.addEventListener("change", () => {
  if (interrupteur.checked) {
    localStorage.setItem("theme", "dark");
  } else {
    localStorage.setItem("theme", "light");
  }
});

document.querySelectorAll("a, svg, button").forEach((element) => {
  element.addEventListener("click", () => {
    sonClic.currentTime = 0;
    sonClic.play();
  });
});
btnLecture.addEventListener("click", () => {
  if (musique.paused) {
    musique.play();
    btnLecture.innerHTML = '<span class="icon-volume-2"></span>';
  } else {
    musique.pause();
    btnLecture.innerHTML = '<span class="icon-volume-x"></span>';
  }
});
