import { chargerplantes, afficherplantes } from "./plants.js";
import { afficherStatistiques } from "./dashboard.js";
import { validerPlante } from "./validation.js";
import { initialiserFiltres } from "./filters.js";
import { getStoragePlants, savePlants } from "./storage.js";
import "./weather.js";



let plants = [];
let modificationId = null;
let suppressionId = null;

const appliquerFiltres = initialiserFiltres(() => plants, afficherplantes);

function rafraichir() {
    appliquerFiltres();
    afficherStatistiques(plants);
}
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
//Ajouter and modifier une plante avec le formulaire
const form = document.querySelector("#add-plant-form");
const formMessage = document.querySelector("#form-message");

function annulerModification() {
    modificationId = null;
    document.querySelector("#add-plant-title").textContent = "Ajouter une nouvelle plante";
    document.querySelector("#submit-button").textContent = "Ajouter la plante";
    document.querySelector("#cancel-edit").hidden = true;
}

form.addEventListener("submit", function (event) {
    event.preventDefault();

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

        plants = [...plants, nouvellePlante];

        message = "Plante ajoutée avec succès !";
    }

    formMessage.textContent = message;



    savePlants(plants);

    rafraichir();
    form.reset();

    document.querySelector("#name-error").textContent = "";
    document.querySelector("#scientific-error").textContent = "";
    document.querySelector("#quantity-error").textContent = "";
    document.querySelector("#price-error").textContent = "";
    document.querySelector("#image-error").textContent = "";

});

const grid = document.querySelector("#plants-grid");
const deleteModal = document.querySelector("#delete-modal");
const cancelDelete = document.querySelector("#cancel-delete");
const confirmDelete = document.querySelector("#confirm-delete");

grid.addEventListener("click", function (event) {
    const button = event.target.closest("button[data-action]");

    if (!button) return;

    const carte = button.closest("article[data-id]");
    if (!carte) return;

    const id = carte.dataset.id;
    const action = button.dataset.action;

    const plant = plants.find(plant => plant.id === id);
    if (!plant) return;

    if (action === "modifier") {

        modificationId = id;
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
        form.scrollIntoView({ behavior: "smooth" });
    }
    if (action === "supprimer") {
        suppressionId = id;

        deleteModal.classList.remove("hidden");
        deleteModal.classList.add("flex");
    }
});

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

    plants = plants.filter(plant => plant.id !== suppressionId);

    if (modificationId === suppressionId) {
        annulerModification();
        form.reset();
    }

    savePlants(plants);

    rafraichir();

    deleteModal.classList.add("hidden");
    deleteModal.classList.remove("flex");

    suppressionId = null;
});
getplants();