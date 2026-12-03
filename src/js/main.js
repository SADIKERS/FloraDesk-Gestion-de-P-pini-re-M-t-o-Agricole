import { chargerplantes, afficherplantes } from "./plants.js";
import { afficherStatistiques } from "./dashboard.js";
import { validerPlante } from "./validation.js";

let plants = [];

async function getplants() {
    try {
        plants = await chargerplantes();
        afficherplantes(plants);
        afficherStatistiques(plants);
    }
    catch (error) {
        console.error("Error:", error);
        document.querySelector("#plants-grid").textContent = "Impossible de charger les plantes";
    }
}
//Ajouter une plante avec le formulaire
const form = document.querySelector("#add-plant-form");

form.addEventListener("submit", function (event) {
    event.preventDefault();
console.log("SUBMIT WORKS");

console.log(
    document.querySelector("#plant-quantity").value
);
    const nouvellePlante = {
        id: `plt-${Date.now()}`,
        name: document.querySelector("#plant-name").value.trim(),
        scientificName: document.querySelector("#scientific-name").value.trim(),
        category: document.querySelector("#plant-category").value,
        exposition: document.querySelector("#plant-exposition").value,
        watering: document.querySelector("#plant-watering").value,
        quantity: document.querySelector("#plant-quantity").value,
        price: document.querySelector("#plant-price").value,
        image: document.querySelector("#plant-image").value.trim()
    }

    let Erreur = validerPlante(nouvellePlante);
    if (Object.keys(Erreur).length > 0) {

        document.querySelector("#name-error").textContent = Erreur.name || "";
        document.querySelector("#scientific-error").textContent = Erreur.scientificName || "";
        document.querySelector("#quantity-error").textContent = Erreur.quantity || "";
        document.querySelector("#price-error").textContent = Erreur.price || "";
        document.querySelector("#image-error").textContent = Erreur.image || "";

        return;
    }

   const planteFinale = {
        ...nouvellePlante,
        quantity: Number(nouvellePlante.quantity),
        price: Number(nouvellePlante.price)
    };
    plants = [...plants, planteFinale];

    afficherplantes(plants);
    afficherStatistiques(plants);
    
    form.reset();

    document.querySelector("#name-error").textContent = "";
    document.querySelector("#scientific-error").textContent = "";
    document.querySelector("#quantity-error").textContent = "";
    document.querySelector("#price-error").textContent = "";
    document.querySelector("#image-error").textContent = "";
    
});



getplants();