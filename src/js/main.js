
import { chargerplantes, afficherplantes } from "./plants.js";
import { afficherStatistiques } from "./dashboard.js";
import { validerPlante } from "./validation.js";
import { initialiserFiltres } from "./filters.js";
import { getStoragePlants, savePlants } from "./storage.js";
import "./weather.js";

let plants = [];
let modificationId = null;
let suppressionId = null;

// Initialisation dyal les filtres
const appliquerFiltres = initialiserFiltres(() => plants, afficherplantes);

// Function kat3awed taffichi les cartes w statistiques
function rafraichir() {
    appliquerFiltres();
    afficherStatistiques(plants);
}

// Function asynchrone kat7mel les plantes mn localStorage wla JSON
async function getplants() {
    try {
        const plantesSauvegardes = getStoragePlants();

        if (plantesSauvegardes !== null) {
            plants = plantesSauvegardes;
        } else {
            plants = await chargerplantes();
            savePlants(plants);
        }

        rafraichir();
    }
    catch (error) {
        console.error("Error:", error);
        document.querySelector("#plants-grid").textContent = "Impossible de charger les plantes";
    }
}


// Ajouter et modifier une plante avec le formulaire
const form = document.querySelector("#add-plant-form");
const formMessage = document.querySelector("#form-message");

// Function katlghi mode modification w katrj3 formulaire l mode ajout
function annulerModification() {
    modificationId = null;
    document.querySelector("#add-plant-title").textContent = "Ajouter une nouvelle plante";
    document.querySelector("#submit-button").textContent = "Ajouter la plante";
    document.querySelector("#cancel-edit").hidden = true;
}

// Event submit: traitement dyal formulaire
form.addEventListener("submit", function (event) {
    event.preventDefault();

    // Creation dyal Object fih les données dyal plante
    const nouvellePlante = {
        id: `plt-${Date.now()}`,
        name: document.querySelector("#plant-name").value.trim(),
        scientificName: document.querySelector("#scientific-name").value.trim(),
        category: document.querySelector("#plant-category").value,
        exposition: document.querySelector("#plant-exposition").value,
        watering: document.querySelector("#plant-watering").value,
        quantity: Number(document.querySelector("#plant-quantity").value),
        price: Number(document.querySelector("#plant-price").value),
        image: document.querySelector("#plant-image").value.trim()
    }

    // Validation dyal les données
    let Erreur = validerPlante(nouvellePlante);

    if (Object.keys(Erreur).length > 0) {
        document.querySelector("#name-error").textContent = Erreur.name || "";
        document.querySelector("#scientific-error").textContent = Erreur.scientificName || "";
        document.querySelector("#category-error").textContent = Erreur.category || "";
        document.querySelector("#image-error").textContent = Erreur.image || "";
        document.querySelector("#exposition-error").textContent = Erreur.exposition || "";
        document.querySelector("#watering-error").textContent = Erreur.watering || "";
        document.querySelector("#quantity-error").textContent = Erreur.quantity || "";
        document.querySelector("#price-error").textContent = Erreur.price || "";

        return;
    }

    // some katverifi wach smiya dyal plante deja kayna
    const nomExiste = plants.some(plant =>
        plant.name.trim().toLowerCase() === nouvellePlante.name.trim().toLowerCase()
        && plant.id !== modificationId
    );

    if (nomExiste) {
        document.querySelector("#name-error").textContent =
            "Cette plante existe déjà dans l'inventaire.";
        return;
    }

    let message = "";

    // Mode modification
    if (modificationId !== null) {
        plants = plants.map(plant => {
            if (plant.id === modificationId) {
                return { ...plant, ...nouvellePlante, id: plant.id };
            }
            return plant;
        });

        message = "Plante modifiée avec succès !";
        annulerModification()

    } else {
        // Mode ajout
        plants = [...plants, nouvellePlante];
        message = "Plante ajoutée avec succès !";
    }

    formMessage.textContent = message;

    // Sauvegarde w actualisation dyal l'affichage
    savePlants(plants);
    rafraichir();
    form.reset();

    document.querySelector("#name-error").textContent = "";
    document.querySelector("#scientific-error").textContent = "";
    document.querySelector("#quantity-error").textContent = "";
    document.querySelector("#price-error").textContent = "";
    document.querySelector("#image-error").textContent = "";
});


// Selection dyal les éléments liés à la suppression
const grid = document.querySelector("#plants-grid");
const deleteModal = document.querySelector("#delete-modal");
const cancelDelete = document.querySelector("#cancel-delete");
const confirmDelete = document.querySelector("#confirm-delete");

// Event Delegation: Listener wa7d kayt3amel m3a les boutons dyal toutes les cartes
grid.addEventListener("click", function (event) {
    const button = event.target.closest("button[data-action]");

    if (!button) return;

    const carte = button.closest("article[data-id]");
    if (!carte) return;

    const id = carte.dataset.id;
    const action = button.dataset.action;

    // find katjib plante li 3andha had ID
    const plant = plants.find(plant => plant.id === id);
    if (!plant) return;

    if (action === "modifier") {
        modificationId = id;

        // Remplissage dyal formulaire b les données dyal plante
        document.querySelector("#plant-name").value = plant.name;
        document.querySelector("#scientific-name").value = plant.scientificName;
        document.querySelector("#plant-category").value = plant.category;
        document.querySelector("#plant-exposition").value = plant.exposition;
        document.querySelector("#plant-watering").value = plant.watering;
        document.querySelector("#plant-quantity").value = plant.quantity;
        document.querySelector("#plant-price").value = plant.price;
        document.querySelector("#plant-image").value = plant.image;

        document.querySelector("#add-plant-title").textContent = "Modifier une plante";
        document.querySelector("#submit-button").textContent = "Enregistrer";
        document.querySelector("#cancel-edit").hidden = false;

        // Scroll automatique vers le formulaire
        form.scrollIntoView({ behavior: "smooth" });
    }

    if (action === "supprimer") {
        suppressionId = id;

        // Affichage dyal modal de confirmation
        deleteModal.classList.remove("hidden");
        deleteModal.classList.add("flex");
    }
});


// Annuler la modification
const cancelButton = document.querySelector("#cancel-edit");

cancelButton.addEventListener("click", function () {
    annulerModification()
    form.reset();
});


// Annuler la suppression
cancelDelete.addEventListener("click", function () {
    deleteModal.classList.add("hidden");
    deleteModal.classList.remove("flex");

    suppressionId = null;
});


// Confirmer la suppression
confirmDelete.addEventListener("click", function () {
    // filter kat7yed plante li 3andha ID correspondant
    plants = plants.filter(plant => plant.id !== suppressionId);

    if (modificationId === suppressionId) {
        annulerModification();
        form.reset();
    }

    // Sauvegarde w actualisation
    savePlants(plants);
    rafraichir();

    deleteModal.classList.add("hidden");
    deleteModal.classList.remove("flex");

    suppressionId = null;
});

// Lancement dyal chargement des plantes
getplants();
