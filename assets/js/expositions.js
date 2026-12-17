import { chargerJSON } from "./donnees.js";

const MESSAGE_ERREUR = "Les expositions n'ont pas pu être chargées. Réessayez plus tard.";

function creerCarte(exposition) {
  const colonne = document.createElement("div");
  colonne.className = "col-md-6";

  const article = document.createElement("article");
  article.className = "card h-100";

  const titre = document.createElement("h3");
  titre.className = "card-title";
  titre.textContent = exposition.titre;

  article.appendChild(titre);
  colonne.appendChild(article);

  return colonne;
}

export async function initExpositions() {
  const listeExpositions = document.querySelector("#liste-expositions");
  const statutExpositions = document.querySelector("#statut-expositions");

  // On vérifie que les éléments existent avant de continuer.
  // Cela évite les erreurs sur les pages qui ne contiennent pas la liste des expositions.
  if (!listeExpositions || !statutExpositions) {
    return;
  }

  try {
    const expositions = await chargerJSON("assets/data/expositions.json");

    statutExpositions.textContent = "";

    for (const exposition of expositions) {
      const carte = creerCarte(exposition);
      listeExpositions.appendChild(carte);
    }
  } catch (erreur) {
    statutExpositions.textContent = MESSAGE_ERREUR;
  }
}