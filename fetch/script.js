const afficherUtilisateur = (u) => {
  // On crée une fonction pour afficher les utilisateurs
  const li = document.createElement("li"); // On crée un élément li
  li.textContent = `${u.name} (${u.email}) ${u.username} ${u.address.street} ${u.address.suite} ${u.address.city} ${u.address.zipcode} ${u.address.geo.lat} ${u.address.geo.lng}`; // On ajoute le nom et l'email à l'élément li avec une template string
  document.getElementById("users").appendChild(li); // On ajoute l'élément li à l'élément ul
};

const afficherErreur = (e) => {
  const li = document.createElement("li"); // On crée un élément li
  li.textContent = `Erreur : ${e.message}`; // On ajoute l'erreur à l'élément li avec une template string
  document.getElementById("users").appendChild(li); // On ajoute l'élément li à l'élément ul
};

document.getElementById("load").onclick = async () => {
  // On crée une fonction pour charger les utilisateurs
  const ul = document.getElementById("users");
  ul.innerHTML = "";
  try {
    const res = await fetch("https://jsonplaceholder.typicode.com/users"); // On fetch les utilisateurs
    if (!res.ok) throw new Error("HTTP " + res.status); // Si la réponse n'est pas ok, on throw une erreur
    const data = await res.json(); // On récupère les données
    data.forEach(afficherUtilisateur); // On affiche les utilisateurs
  } catch (e) {
    afficherErreur(e); // On affiche l'erreur
  }
};
