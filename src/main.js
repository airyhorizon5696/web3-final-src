import "./style.css";
const interrupteur = document.querySelector("#theme");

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

const btnSon = document.querySelector("#btn-mute");
btnLecture.addEventListener("click", () => {
  if (btnSon.paused) {
    btnSon.play();
    btnSon.innerHTML = '<span class="icon-volume-2"></span>';
  } else {
    btnSon.pause();
    btnLecture.innerHTML = '<span class="icon-volume-x"></span>"';
  }
});
