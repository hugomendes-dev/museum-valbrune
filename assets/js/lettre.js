import {
  estEmailValide,
  afficherErreur,
  effacerErreur,
  MESSAGE_EMAIL_INVALIDE,
  MESSAGE_SUCCES
} from "./validation.js";

export function initLettre() {
  const formulaire = document.querySelector("#form-lettre");

  if (!formulaire) {
    return;
  }

  formulaire.addEventListener("submit", function (evenement) {
    evenement.preventDefault();

    const email = formulaire.querySelector("#adresse-email");
    const messageSucces = formulaire.querySelector("#message-succes-lettre");

    if (!estEmailValide(email.value.trim())) {
      afficherErreur(email, MESSAGE_EMAIL_INVALIDE);
      email.focus();

      messageSucces.textContent = "";
      messageSucces.classList.remove("mv-message-succes");

      return;
    }

    effacerErreur(email);
    formulaire.reset();

    messageSucces.textContent = MESSAGE_SUCCES;
    messageSucces.classList.add("mv-message-succes");
  });
}