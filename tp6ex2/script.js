const form = document.getElementById("form-tache");
const input = document.getElementById("input-tache");
const liste = document.getElementById("liste-taches");

form.addEventListener("submit", function(e) {
    e.preventDefault();
    
    const texte = input.value.trim();
    if (texte === "") return;
    
    const li = document.createElement("li");
    li.className = "tache";
    
    li.innerHTML = `
        <span>${texte}</span>
        <button class="btn-accomplir">Accomplie</button>
        <button class="btn-supprimer">Supprimer</button>
    `;
    
    li.querySelector(".btn-accomplir").addEventListener("click", function() {
        li.classList.toggle("accomplie");
    });
    
    li.querySelector(".btn-supprimer").addEventListener("click", function() {
        li.remove();
    });
    
    liste.appendChild(li);
    input.value = "";
    input.focus();
});