const prenoms = ["Alice", "Bob", "Charlie", "Diane"];

document.getElementById("show").addEventListener("click", () => {
  const list = document.getElementById("list");

  
  list.innerHTML = ""; // vider la liste avant
  prenoms.forEach((prenom) => {
    const li = document.createElement("li");
    li.textContent = prenom;
    list.appendChild(li);
  }); 
});
