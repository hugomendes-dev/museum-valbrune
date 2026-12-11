import { estRempli, estEmailValide } from "./validation.js";

const MESSAGE_OBLIGATOIRE = "Ce champ est obligatoire.";

const MESSAGE_EMAIL_INVALIDE =
  "Saisissez une adresse e-mail valide, par exemple nom@domaine.fr";

const MESSAGE_CONSENTEMENT =
  "Merci d'accepter l'utilisation de vos données pour envoyer le formulaire.";

const MESSAGE_SUCCES =
  "Merci, votre message a bien été préparé. Ce site d'exercice ne l'envoie à personne.";

const MESSAGE_LIMITE_PROCHE =
  "Attention, vous approchez de la limite autorisée.";

function afficherErreur(champ, message) {
  const zoneErreur = document.querySelector("#" + champ.id + "-erreur");

  zoneErreur.textContent = message;
  champ.setAttribute("aria-invalid", "true");
  champ.setAttribute("aria-describedby", champ.id + "-erreur");
}

function effacerErreur(champ) {
  const zoneErreur = document.querySelector("#" + champ.id + "-erreur");

  zoneErreur.textContent = "";
  champ.removeAttribute("aria-invalid");
  champ.removeAttribute("aria-describedby");
}

function verifierChamp(champ, estValide, message) {
  if (!estValide) {
    afficherErreur(champ, message);
    return false;
  }

  effacerErreur(champ);
  return true;
}

function mettreAJourCompteur() {
  const message = document.querySelector("#message");
  const compteur = document.querySelector("#compteur-message");
  const annonce = document.querySelector("#annonce-compteur");

  if (!message || !compteur || !annonce) {
    return;
  }

  const limite = message.maxLength;
  const caracteresSaisis = message.value.length;
  const caracteresRestants = limite - caracteresSaisis;

  compteur.textContent =
    caracteresSaisis + " / " + limite + " caractères";

  if (caracteresRestants < 50) {
    compteur.classList.add("mv-compteur-proche");
    annonce.textContent = MESSAGE_LIMITE_PROCHE;
  } else {
    compteur.classList.remove("mv-compteur-proche");
    annonce.textContent = "";
  }
}

export function initFormulaire() {
  const formulaire = document.querySelector("#form-contact");

  if (!formulaire) {
    return;
  }

  formulaire.addEventListener("submit", function (evenement) {
    evenement.preventDefault();

    const nom = document.querySelector("#nom");
    const email = document.querySelector("#adresse-email");
    const message = document.querySelector("#message");
    const consentement = document.querySelector("#consentement");
    const messageSucces = document.querySelector("#message-succes");

    let champEnErreur = null;

    messageSucces.textContent = "";
    messageSucces.classList.remove("mv-message-succes");

    if (
      !verifierChamp(nom, estRempli(nom.value), MESSAGE_OBLIGATOIRE) &&
      champEnErreur === null
    ) {
      champEnErreur = nom;
    }

    if (
      !verifierChamp(
        email,
        estEmailValide(email.value.trim()),
        MESSAGE_EMAIL_INVALIDE
      ) &&
      champEnErreur === null
    ) {
      champEnErreur = email;
    }

    if (
      !verifierChamp(message, estRempli(message.value), MESSAGE_OBLIGATOIRE) &&
      champEnErreur === null
    ) {
      champEnErreur = message;
    }

    if (
      !verifierChamp(
        consentement,
        consentement.checked,
        MESSAGE_CONSENTEMENT
      ) &&
      champEnErreur === null
    ) {
      champEnErreur = consentement;
    }

    if (champEnErreur !== null) {
      champEnErreur.focus();
      return;
    }

    formulaire.reset();
    mettreAJourCompteur();

    messageSucces.textContent = MESSAGE_SUCCES;
    messageSucces.classList.add("mv-message-succes");
  });
}

export function initCompteur() {
  const message = document.querySelector("#message");

  if (!message) {
    return;
  }

  message.addEventListener("input", mettreAJourCompteur);

  mettreAJourCompteur();
}