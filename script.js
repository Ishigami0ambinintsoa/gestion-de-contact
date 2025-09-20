// Récupérer les éléments
const form = document.getElementById("contact-form");
const contactList = document.getElementById("contact-list");

// Tableau des contacts
let contacts = [];

// Charger les contacts s’ils existent déjà
if (localStorage.getItem("contacts")) {
    contacts = JSON.parse(localStorage.getItem("contacts"));
    afficherContacts();
}

// Quand on envoie le formulaire
form.addEventListener("submit", function(event) {
    event.preventDefault();

    // Récupérer les valeurs
    const nom = document.getElementById("nom").value;
    const telephone = document.getElementById("telephone").value;
    const email = document.getElementById("email").value;

    // Ajouter dans le tableau
    contacts.push({ nom, telephone, email });

    // Sauvegarder dans localStorage
    localStorage.setItem("contacts", JSON.stringify(contacts));

    // Réafficher
    afficherContacts();

    // Vider le formulaire
    form.reset();
});

// Fonction pour afficher la liste
function afficherContacts() {
    contactList.innerHTML = ""; // vider la liste
    contacts.forEach((c, index) => {
        const li = document.createElement("li");
        li.textContent = `${c.nom} - ${c.telephone} - ${c.email}`;
        contactList.appendChild(li);
    });
}
