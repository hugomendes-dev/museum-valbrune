import { chargerJSON } from "./donnees.js";
import { filtrerExpositions } from "./filtre.js";

const MESSAGE_ERREUR = "Les expositions n'ont pas pu être chargées. Réessayez plus tard.";

const MOIS = [
  "janvier",
  "février",
  "mars",
  "avril",
  "mai",
  "juin",
  "juillet",
  "août",
  "septembre",
  "octobre",
  "novembre",
  "décembre"
];

function texteType(type) {
  if (type === "permanente") {
    return "Permanente";
  }

  return "Temporaire";
}

function formaterDate(dateIso) {
  // On découpe le texte pour éviter les problèmes de fuseau horaire avec new Date().
  const parties = dateIso.split("-");

  const annee = parties[0];
  const moisNumero = Number(parties[1]);
  const jour = Number(parties[2]);

  let jourTexte = jour;

  // On affiche 1er au lieu de 1 pour le premier jour du mois.
  if (jour === 1) {
    jourTexte = "1er";
  }

  // On retire 1 car les tableaux commencent à l'indice 0.
  return jourTexte + " " + MOIS[moisNumero - 1] + " " + annee;
}

function texteDatesLieu(exposition) {
  if (exposition.debut === null) {
    return exposition.lieu;
  }

  return "Du " + formaterDate(exposition.debut)
    + " au " + formaterDate(exposition.fin)
    + " · " + exposition.lieu;
}

function trierExpositions(expositions) {
  const temporaires = [];
  const permanentes = [];

  // On sépare les expositions selon leur type.
  for (const exposition of expositions) {
    if (exposition.type === "temporaire") {
      temporaires.push(exposition);
    } else {
      permanentes.push(exposition);
    }
  }

  // R12 : les expositions temporaires sont classées par date de fin, de la plus proche à la plus éloignée.
  temporaires.sort(function (a, b) {
    if (a.fin < b.fin) {
      return -1;
    }

    if (a.fin > b.fin) {
      return 1;
    }

    return 0;
  });

  return temporaires.concat(permanentes);
}

function creerCarte(exposition) {
  const colonne = document.createElement("div");
  colonne.className = "col-md-6";
  colonne.dataset.type = exposition.type;

  const article = document.createElement("article");
  article.className = "card h-100";

  const image = document.createElement("img");
  image.className = "card-img-top img-fluid";
  image.src = "assets/img/" + exposition.image.fichier;
  image.alt = exposition.image.alt;
  image.width = 800;
  image.height = 600;
  image.loading = "lazy";

  const corps = document.createElement("div");
  corps.className = "card-body";

  const badge = document.createElement("span");
  badge.className = "badge rounded-pill mv-badge";
  badge.textContent = texteType(exposition.type);

  const titre = document.createElement("h3");
  titre.className = "card-title";
  titre.textContent = exposition.titre;

  const datesLieu = document.createElement("p");
  datesLieu.className = "text-uppercase small";
  datesLieu.textContent = texteDatesLieu(exposition);

  const resume = document.createElement("p");
  resume.className = "card-text";
  resume.textContent = exposition.resume;

  corps.appendChild(badge);
  corps.appendChild(titre);
  corps.appendChild(datesLieu);
  corps.appendChild(resume);

  article.appendChild(image);
  article.appendChild(corps);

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

    for (const exposition of trierExpositions(expositions)) {
      const carte = creerCarte(exposition);
      listeExpositions.appendChild(carte);
    }

    filtrerExpositions("toutes");
  } catch (erreur) {
    statutExpositions.textContent = MESSAGE_ERREUR;
    filtrerExpositions("toutes");
  }
}