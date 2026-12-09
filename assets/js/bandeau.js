export function initBandeau() {
  const bandeau = document.querySelector("#bandeau-info");

  // Évite une erreur dans la console sur les pages sans bandeau.
  if (!bandeau) {
    return;
  }

  // On garde le bandeau fermé jusqu'à la fin de la session.
  if (sessionStorage.getItem("bandeauFerme") === "true") {
    bandeau.remove();
    return;
  }

  const bouton = bandeau.querySelector(".btn-close");

  bouton.addEventListener("click", () => {
    bandeau.remove();
    sessionStorage.setItem("bandeauFerme", "true");
  });
}