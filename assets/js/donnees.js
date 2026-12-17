export async function chargerJSON(url) {
  const reponse = await fetch(url);
  if (!reponse.ok) {
    throw new Error(`Erreur ${reponse.status} sur ${url}`);
  }
  return reponse.json();
}