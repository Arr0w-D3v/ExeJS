// Fonctions (Chapitre 4)
function addition(x, y) {
  return x + y;
}
function soustraction(x, y) {
  return x - y;
}
const multiplication = (x, y) => x * y;
/* function multiplication(x, y) {
    return x * y;
} */
const division = (x, y) => (y !== 0 ? x / y : "Erreur (division par 0)");
/* const division = (x, y) => {
    if (y !== 0) {
        return x / y;
    } else {
        return "Erreur (division par 0)";
    }
} */

// Récupération des éléments
const a = document.getElementById("a");
const b = document.getElementById("b");
const res = document.getElementById("res");

// Gestion des clics
document.getElementById("add").onclick = () => {}
  (res.textContent = addition(+a.value, +b.value)); 
// Méthode 1: Opérateur +
document.getElementById("sub").onclick = () =>
  (res.textContent = soustraction(parseInt(a.value), parseInt(b.value))); // Méthode 2: parseInt()
document.getElementById("mul").onclick = () =>
  (res.textContent = multiplication(parseFloat(a.value), parseFloat(b.value))); // Méthode 3: parseFloat()
document.getElementById("div").onclick = () =>
  (res.textContent = division(Number(a.value), Number(b.value))); // Méthode 4: Number()
