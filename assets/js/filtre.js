export function filtrerExpositions(filtre) {
  const cartes = document.querySelectorAll("[data-type]");
  const compteur = document.querySelector("#nombre-expositions");

  let nombre = 0;

  for (const carte of cartes) {
    if (filtre === "toutes" || carte.dataset.type === filtre) {
      carte.hidden = false;
      nombre++;
    } else {
      carte.hidden = true;
    }
  }

  if (compteur) {
    // On utilise le singulier lorsqu'il n'y a qu'une seule exposition.
    if (nombre === 1) {
      compteur.textContent = "1 exposition";
    } else {
      compteur.textContent = nombre + " expositions";
    }
  }
}

export function initFiltre() {
  const boutons = document.querySelectorAll("[data-filtre]");

  for (const bouton of boutons) {
    bouton.addEventListener("click", function () {
      // On désactive tous les boutons avant d'activer celui qui vient d'être cliqué.
      for (const autreBouton of boutons) {
        autreBouton.setAttribute("aria-pressed", "false");
      }

      bouton.setAttribute("aria-pressed", "true");

      filtrerExpositions(bouton.dataset.filtre);
    });
  }
}