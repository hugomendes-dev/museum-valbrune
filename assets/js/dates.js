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

export function texteDatesLieu(exposition) {
  if (exposition.debut === null) {
    return exposition.lieu;
  }

  return "Du " + formaterDate(exposition.debut)
    + " au " + formaterDate(exposition.fin)
    + " · " + exposition.lieu;
}