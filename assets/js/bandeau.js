export function initBandeau() {
  const bandeau = document.querySelector("#bandeau-info");

  if (!bandeau) {
    return;
  }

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