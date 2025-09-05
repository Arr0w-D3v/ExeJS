const personnes = [
  { nom: "Alice", age: 25, ville: "Paris" },
  { nom: "Bob", age: 17, ville: "Lyon" },
  { nom: "Charlie", age: 30, ville: "Marseille" },
  { nom: "Diane", age: 16, ville: "Toulouse" },
  { nom: "Eve", age: 28, ville: "Nice" },
];

// Affichage simple - juste les noms
document.getElementById("showSimple").addEventListener("click", () => {
  const ul = document.getElementById("list");
  ul.innerHTML = ""; // vider la liste avant

  personnes.forEach((personne) => {
    const li = document.createElement("li");
    li.textContent = personne.nom;
    ul.appendChild(li);
  });
});

// Affichage détaillé - toutes les informations
document.getElementById("showDetailed").addEventListener("click", () => {
  const ul = document.getElementById("list");
  ul.innerHTML = ""; // vider la liste avant
  personnes.forEach((personne) => {
    const li = document.createElement("li");
    li.className = "personne";
    li.innerHTML = `
                    <span class="nom">${personne.nom}</span>, 
                    <span class="age">${personne.age} ans</span>, 
                    <span class="ville">${personne.ville}</span>
                `;
    ul.appendChild(li);
  });
});
// Affichage filtré - seulement les adultes (18 ans et plus)
document.getElementById("showFiltered").addEventListener("click", () => {
  const ul = document.getElementById("list");
  ul.innerHTML = ""; // vider la liste avant

  personnes.forEach((personne) => {
    if (personne.age >= 18) {
      const li = document.createElement("li");
      li.className = "personne";
      li.innerHTML = `
                        <span class="nom">${personne.nom}</span> - 
                        <span class="age">${personne.age} ans</span> - 
                        <span class="ville">${personne.ville}</span>
                        <em> (Adulte)</em>
                    `;
      ul.appendChild(li);
    }
  });
});
