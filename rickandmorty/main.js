let currentPage = 1;
let totalPages = 1;
let currentSearch = "";

// URL de base de l'API
const API_BASE = "https://rickandmortyapi.com/api/character";

// Fonction pour charger les personnages
async function loadCharacters(page = 1, searchName = "") {
  const loading = document.getElementById("loading");
  const error = document.getElementById("error");
  const grid = document.getElementById("charactersGrid");

  loading.style.display = "block";
  error.style.display = "none";
  grid.innerHTML = "";

  try {
    let url = `${API_BASE}?page=${page}`;
    if (searchName) {
      url += `&name=${encodeURIComponent(searchName)}`;
    }

    const response = await fetch(url);

    if (!response.ok) {
      throw new Error("Aucun personnage trouvé");
    }

    const data = await response.json();

    currentPage = page;
    totalPages = data.info.pages;
    currentSearch = searchName;

    displayCharacters(data.results);
    updatePagination(data.info);
  } catch (err) {
    error.textContent = err.message;
    error.style.display = "block";
    document.getElementById("pagination").innerHTML = "";
  } finally {
    loading.style.display = "none";
  }
}

// Fonction pour afficher les personnages
function displayCharacters(characters) {
  const grid = document.getElementById("charactersGrid");

  characters.forEach((character) => {
    const card = createCharacterCard(character);
    grid.appendChild(card);
  });
}

// Fonction pour créer une carte de personnage
function createCharacterCard(character) {
  const card = document.createElement("div");
  card.className = "character-card";

  const statusClass = `status-${character.status.toLowerCase()}`;

  card.innerHTML = `
                <img src="${character.image}" alt="${character.name}" class="character-image">
                <div class="character-info">
                    <div class="character-name">${character.name}</div>
                    <span class="character-status ${statusClass}">${character.status}</span>
                    <div class="character-details">
                        <div><span class="character-species">${character.species}</span> - ${character.gender}</div>
                        <div><strong>Origine:</strong> ${character.origin.name}</div>
                        <div><strong>Localisation:</strong> ${character.location.name}</div>
                        <div><strong>Épisodes:</strong> ${character.episode.length}</div>
                    </div>
                </div>
            `;

  // Ajouter un effet de clic
  card.addEventListener("click", () => {
    showCharacterDetails(character);
  });

  return card;
}

// Fonction pour afficher les détails d'un personnage (modal simple)
function showCharacterDetails(character) {
  const details = `
Nom: ${character.name}
Statut: ${character.status}
Espèce: ${character.species}
Genre: ${character.gender}
Origine: ${character.origin.name}
Localisation actuelle: ${character.location.name}
Nombre d'épisodes: ${character.episode.length}
Créé le: ${new Date(character.created).toLocaleDateString("fr-FR")}
            `;
  alert(details);
}

// Fonction pour mettre à jour la pagination
function updatePagination(info) {
  const pagination = document.getElementById("pagination");
  pagination.innerHTML = "";

  // Bouton précédent
  const prevBtn = document.createElement("button");
  prevBtn.className = "page-btn";
  prevBtn.textContent = "← Précédent";
  prevBtn.disabled = !info.prev;
  prevBtn.onclick = () => loadCharacters(currentPage - 1, currentSearch);
  pagination.appendChild(prevBtn);

  // Info sur la page
  const pageInfo = document.createElement("div");
  pageInfo.className = "page-info";
  pageInfo.textContent = `Page ${currentPage} sur ${totalPages}`;
  pagination.appendChild(pageInfo);

  // Bouton suivant
  const nextBtn = document.createElement("button");
  nextBtn.className = "page-btn";
  nextBtn.textContent = "Suivant →";
  nextBtn.disabled = !info.next;
  nextBtn.onclick = () => loadCharacters(currentPage + 1, currentSearch);
  pagination.appendChild(nextBtn);

  // Boutons de pages spécifiques (quelques-unes autour de la page actuelle)
  const startPage = Math.max(1, currentPage - 2); // On calcule le nombre de pages à afficher
  const endPage = Math.min(totalPages, currentPage + 2); // On calcule le nombre de pages à afficher

  if (startPage > 1) {
    const firstBtn = document.createElement("button");
    firstBtn.className = "page-btn";
    firstBtn.textContent = "1";
    firstBtn.onclick = () => loadCharacters(1, currentSearch);
    pagination.insertBefore(firstBtn, pageInfo);

    if (startPage > 2) {
      const dots = document.createElement("span");
      dots.textContent = "...";
      dots.style.color = "white";
      pagination.insertBefore(dots, pageInfo);
    }
  }

  for (let i = startPage; i <= endPage; i++) {
    if (i !== currentPage) {
      const pageBtn = document.createElement("button");
      pageBtn.className = "page-btn";
      pageBtn.textContent = i;
      pageBtn.onclick = () => loadCharacters(i, currentSearch);
      pagination.insertBefore(pageBtn, nextBtn);
    }
  }
}

// Fonction de recherche
const searchCharacter = () => {
  const searchInput = document.getElementById("searchInput");
  const searchTerm = searchInput.value.trim();
  loadCharacters(1, searchTerm);
};

// Recherche en appuyant sur Entrée
document
  .getElementById("searchInput")
  .addEventListener("keypress", function (e) {
    if (e.key === "Enter") {
      searchCharacter();
    }
  });

// Charger les personnages au démarrage
loadCharacters();
