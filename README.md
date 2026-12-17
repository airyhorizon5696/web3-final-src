# Sous la Mycèle

Site web du projet final (cours Web 3, 582-311) présentant le jeu Sous la Mycèle.

-site :
https://airyhorizon5696.github.io/Sous-la-mycele/

---

## l'IA

Conformément aux consignes du cours, voici la liste de mes utilisations de l'IA dans ce projet.

### `jeu.html`

**Outil : Claude**

- **Liste à puces** : je ne comprenais pas comment faire une liste avec des points. Claude m'a expliqué comment utiliser les classes Tailwind `list-disc list-inside` sur un `<ul>` :

  ```html
  <ul class="list-disc list-inside">
    <li><strong>La forêt champignon</strong> ...</li>
    <li><strong>La grotte</strong> : ...</li>
    <li><strong>Le gouffre</strong> : ...</li>
  </ul>
  ```

### Révision complète du code

**Outil : Claude**

J'ai demandé à Claude de revoir mon code (`index.html`, Barba et GSAP) en le comparant à la
[grille de correction du projet final](https://tim-montmorency.com/compendium/582-311-web3/devoir/projet-final/index.html)
ainsi qu'à mes notes de cours, afin de repérer les éléments manquants et de ne perdre aucun point.

### Vidéo en incrustation (Picture-in-Picture)

**Outil : Claude**

Ma vidéo pouvait se jouer en incrustation et je ne comprenais pas pourquoi.

- **Explication** : certains navigateurs (Chrome, Edge) ajoutent automatiquement un bouton « Image dans l'image » (ou un clic droit → « Image dans l'image ») sur n'importe quel `<video>`, même sans contrôles visibles. Certaines extensions peuvent aussi activer le PiP.
- **Solution** : ajouter l'attribut `disablepictureinpicture`.

```html
<video class="w-full object-cover h-full"
       src="./src/assets/videos/video_jeu.webm"
       autoplay muted loop playsinline
       disablepictureinpicture
       controlslist="nodownload noremoteplayback">
</video>
```

### SVG

**Outil : ChatGPT**

Mon SVG ne fonctionnait pas. Même après l'avoir importé dans Figma et nettoyé, je n'arrivais pas à obtenir le tracé en pixels que je voulais sans générer environ 40 000 paths.
J'ai donc demandé à ChatGPT de me le recréer en **un seul path**, pour pouvoir l'animer plus facilement ensuite.
