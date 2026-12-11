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

  // Il faut au moins un caractère après le dernier point.
  if (positionPoint === texte.length - 1) {
    return false;
  }

  return true;
}