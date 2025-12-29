function saisieSecurisee() {
  try {
    let val = Number(prompt("Entrez un nombre entre 1 et 100"));

    if (isNaN(val)) throw "Ce n'est pas un nombre";
    if (val < 1 || val > 100) throw "Nombre hors plage";

    alert("Nombre valide : " + val);
  } catch (e) {
    alert("Erreur : " + e);
  }
}