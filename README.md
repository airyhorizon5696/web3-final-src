# Sous la mycèle 


### Lien vers le site: 
- https://airyhorizon5696.github.io/Sous-la-mycele/



IA :

jeu.html 
- claude
- comment je fait une list mais avec des points je comprend psa explique 

            <ul class="list-disc list-inside"> 
                <br>
                <li>
                  <strong>La forêt champignon</strong> ...
                </li>
                <br>
                <li>
                  <strong>La grotte</strong> :...
                </li>
                <br>
                <li>
                  <strong>Le gouffre</strong> : ...
                </li>
              </ul>
J'y est demande de me faire une révision complète de mon code pour voir si je manquais des éléments de la grille de corrections 
- avec mes notes de cours et tout et projet final etc dit moi ce qui me manque, de ce que tu peux voir car je veux tout mes points https://tim-montmorency.com/compendium/582-311-web3/devoir/projet-final/index.html + mon code html de index.html et barba + gasap
-  <video class="w-full object-cover h-full" src="./src/assets/videos/video_jeu.webm" autoplay muted loop
          playsinline></video>
pk je peux jouer la video en incrustation

Claude ma expliquer que certain navigateur ajoute automatiquement un bouton: « Image dans l'image » (ou un clic droit → « Image dans l'image ») sur n'importe quel <video>, même sans contrôles visibles.
Certaines extensions (ou le geste automatique de Chrome quand tu changes d'onglet) peuvent aussi activer le PiP.
Comment le désactiver
Ajoute l'attribut disablepictureinpicture :
html
<video class="w-full object-cover h-full"
       src="./src/assets/videos/video_jeu.webm"
       autoplay muted loop playsinline
       disablepictureinpicture
       controlslist="nodownload noremoteplayback">
</video>
Mon SVG ne marchait pas. J'ai demandé à Chat Gibibi de le régler. Même après l'avoir mis dans Figma et nettoyé , j'arrivais pas à avoir le path en pixel que je voulais sans faire 40 000 path. Alors je lui ai demandé de me le faire en un seule path, pour que je puisse l'animer plus facilement ensuite 
