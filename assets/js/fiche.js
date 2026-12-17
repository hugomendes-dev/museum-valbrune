import { texteDatesLieu } from "./dates.js";

export function ouvrirFiche(exposition) {
  const fiche = document.querySelector("#fiche-exposition");
  const titreFiche = document.querySelector("#fiche-exposition-titre");
  const datesLieuFiche = document.querySelector("#fiche-exposition-dates-lieu");
  const imageFiche = document.querySelector("#fiche-exposition-image");
  const descriptionFiche = document.querySelector("#fiche-exposition-description");
  const detailsFiche = document.querySelector("#fiche-exposition-details");

  // On vérifie que tous les éléments existent avant de remplir la fiche.
  if (!fiche || !titreFiche || !datesLieuFiche || !imageFiche
    || !descriptionFiche || !detailsFiche) {
    return;
  }

  titreFiche.textContent = exposition.titre;
  datesLieuFiche.textContent = texteDatesLieu(exposition);

  // On vide le conteneur avant de créer la nouvelle image.
  imageFiche.textContent = "";

  const image = document.createElement("img");
  image.className = "img-fluid";
  image.src = "assets/img/" + exposition.image.fichier;
  image.alt = exposition.image.alt;

  imageFiche.appendChild(image);

  descriptionFiche.textContent = exposition.description;

  // On vide la liste avant d'ajouter les détails de la nouvelle exposition.
  detailsFiche.textContent = "";

  for (const detail of exposition.details) {
    const element = document.createElement("li");
    element.textContent = detail;

    detailsFiche.appendChild(element);
  }

  fiche.showModal();
}

export function initFiche() {
  const fiche = document.querySelector("#fiche-exposition");
  const boutonFermer = document.querySelector("#fiche-exposition-fermer");

  // On vérifie que les éléments existent car cette fonction est aussi appelée sur les autres pages du site.
  if (!fiche || !boutonFermer) {
    return;
  }

  boutonFermer.addEventListener("click", function () {
    fiche.close();
  });
}