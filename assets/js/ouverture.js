// Le client a confirmé une fermeture à 21 h. La dernière entrée à 20 h 15 reste une hypothèse.
const FERMETURE_NOCTURNE = "21:00";

const horaires = {
  "_description": "Horaires d'ouverture du Muséum. semaine[0] = dimanche, comme Date.getDay(). null = fermé.",
  "semaine": [
    {
      "jour": "dimanche",
      "ouverture": "10:00",
      "fermeture": "19:00"
    },
    {
      "jour": "lundi",
      "ouverture": null,
      "fermeture": null
    },
    {
      "jour": "mardi",
      "ouverture": "10:00",
      "fermeture": "18:00"
    },
    {
      "jour": "mercredi",
      "ouverture": "10:00",
      "fermeture": "18:00"
    },
    {
      "jour": "jeudi",
      "ouverture": "10:00",
      "fermeture": "18:00"
    },
    {
      "jour": "vendredi",
      "ouverture": "10:00",
      "fermeture": "18:00"
    },
    {
      "jour": "samedi",
      "ouverture": "10:00",
      "fermeture": "19:00"
    }
  ],
  "derniereEntreeMinutes": 45,
  "fermeturesAnnuelles": [
    "01-01",
    "05-01",
    "12-25"
  ]
};

// Convertit une heure en minutes pour faciliter les comparaisons.
function heureEnMinutes(texte) {
  const morceaux = texte.split(":");

  const heures = morceaux[0];
  const minutes = morceaux[1];

  return Number(heures) * 60 + Number(minutes);
}

// Convertit les minutes en texte pour afficher une heure.
function minutesEnTexte(minutes) {
  const heures = Math.floor(minutes / 60);
  const minutesRestantes = minutes % 60;

  if (minutesRestantes === 0) {
    return heures + " h";
  }

  return heures + " h " + minutesRestantes;
}

// Vérifie si une date correspond à une fermeture annuelle.
function estFermetureAnnuelle(date, horaires) {
  // Le format MM-JJ permet de comparer la date sans tenir compte de l'année.
  const mois = String(date.getMonth() + 1).padStart(2, "0");
  const jour = String(date.getDate()).padStart(2, "0");

  const dateTexte = mois + "-" + jour;

  return horaires.fermeturesAnnuelles.includes(dateTexte);
}

// Vérifie si c'est le premier jeudi du mois.
function estNocturne(date) {
  // La valeur 4 correspond au jeudi avec Date.getDay().
  return date.getDay() === 4 && date.getDate() <= 7;
}

// Vérifie si le Muséum accueille du public ce jour-là.
function estJourOuvert(date, horaires) {
  const horairesJour = horaires.semaine[date.getDay()];

  // Évite de considérer comme ouvert un jour fermé ou une fermeture annuelle.
  return horairesJour.ouverture !== null &&
    !estFermetureAnnuelle(date, horaires);
}

// Trouve le prochain jour d'ouverture.
function texteReouverture(date, horaires) {
  for (let nombreDeJours = 1; nombreDeJours <= 7; nombreDeJours++) {
    const dateSuivante = new Date(date);

    dateSuivante.setDate(dateSuivante.getDate() + nombreDeJours);

    // On ignore les jours fermés pour annoncer une vraie date de réouverture.
    if (estJourOuvert(dateSuivante, horaires)) {
      const horairesJour = horaires.semaine[dateSuivante.getDay()];
      const ouverture = heureEnMinutes(horairesJour.ouverture);

      if (nombreDeJours === 1) {
        return "demain à " + minutesEnTexte(ouverture);
      }

      return horairesJour.jour + " à " + minutesEnTexte(ouverture);
    }
  }
}

// Détermine le message d'ouverture correspondant à une date.
function etatOuverture(date, horaires) {
  const horairesJour = horaires.semaine[date.getDay()];

  // Les fermetures annuelles passent avant les horaires habituels.
  if (!estJourOuvert(date, horaires)) {
    return "Fermé aujourd'hui, réouverture " +
      texteReouverture(date, horaires);
  }

  const ouverture = heureEnMinutes(horairesJour.ouverture);
  let fermeture = heureEnMinutes(horairesJour.fermeture);

  // Le premier jeudi du mois, le Muséum ferme à 21 h.
  if (estNocturne(date)) {
    fermeture = heureEnMinutes(FERMETURE_NOCTURNE);
  }

  const derniereEntree = fermeture - horaires.derniereEntreeMinutes;

  const heureActuelle = date.getHours() * 60 + date.getMinutes();

  if (heureActuelle < ouverture) {
    return "Ouvre aujourd'hui à " + minutesEnTexte(ouverture);
  }

  if (heureActuelle >= fermeture) {
    return "Fermé, réouverture " + texteReouverture(date, horaires);
  }

  // L'entrée reste autorisée jusqu'à l'heure limite incluse.
  if (heureActuelle <= derniereEntree) {
    return "Ouvert jusqu'à " + minutesEnTexte(fermeture) +
      " (dernière entrée " + minutesEnTexte(derniereEntree) + ")";
  }

  return "Dernière entrée passée, fermeture à " + minutesEnTexte(fermeture);
}

export function initOuverture() {
  // Ces tests vérifient les cas du dossier sans dépendre de l'heure réelle.
  console.log("Cas 1 :", etatOuverture(new Date("2026-12-08T09:00"), horaires));
  console.log("Cas 2 :", etatOuverture(new Date("2026-12-08T15:00"), horaires));
  console.log("Cas 3 :", etatOuverture(new Date("2026-12-08T17:30"), horaires));
  console.log("Cas 4 :", etatOuverture(new Date("2026-12-08T18:30"), horaires));
  console.log("Cas 5 :", etatOuverture(new Date("2026-12-12T18:00"), horaires));
  console.log("Cas 6 :", etatOuverture(new Date("2026-12-13T20:00"), horaires));
  console.log("Cas 7 :", etatOuverture(new Date("2026-12-14T11:00"), horaires));
  console.log("Cas 8 :", etatOuverture(new Date("2026-12-25T11:00"), horaires));
  console.log("Cas 9 :", etatOuverture(new Date("2026-12-31T20:00"), horaires));

  // Vérifie que seule la première nocturne du mois bénéficie de la fermeture à 21 h.
  console.log("Nocturne 1 :", etatOuverture(new Date("2026-12-03T19:00"), horaires));
  console.log("Nocturne 2 :", etatOuverture(new Date("2026-12-03T20:30"), horaires));
  console.log("Nocturne 3 :", etatOuverture(new Date("2026-12-10T19:00"), horaires));
}