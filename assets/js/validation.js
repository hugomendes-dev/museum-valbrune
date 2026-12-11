export const MESSAGE_EMAIL_INVALIDE =
  "Saisissez une adresse e-mail valide, par exemple nom@domaine.fr";

export const MESSAGE_SUCCES =
  "Merci, votre message a bien été préparé. Ce site d'exercice ne l'envoie à personne.";

export function estRempli(texte) {
  return texte.trim() !== "";
}

export function estEmailValide(texte) {
  const positionArobase = texte.indexOf("@");
  const positionPoint = texte.lastIndexOf(".");

  if (positionArobase === -1) {
    return false;
  }

  if (positionArobase === 0) {
    return false;
  }

  if (positionPoint === -1) {
    return false;
  }

  // Il faut au moins un caractère entre le @ et le point.
  if (positionPoint < positionArobase + 2) {
    return false;
  }

  if (texte.includes(" ")) {
    return false;
  }

  // Le point ne peut pas être le dernier caractère de l'adresse.
  if (positionPoint === texte.length - 1) {
    return false;
  }

  return true;
}

export function afficherErreur(champ, message) {
  const zoneErreur = document.querySelector("#" + champ.id + "-erreur");

  zoneErreur.textContent = message;
  champ.setAttribute("aria-invalid", "true");
  champ.setAttribute("aria-describedby", champ.id + "-erreur");
}

export function effacerErreur(champ) {
  const zoneErreur = document.querySelector("#" + champ.id + "-erreur");

  zoneErreur.textContent = "";
  champ.removeAttribute("aria-invalid");
  champ.removeAttribute("aria-describedby");
}