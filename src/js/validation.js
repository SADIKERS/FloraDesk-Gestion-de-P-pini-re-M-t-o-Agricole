
export function validerPlante(plant) {
    const nameRegex = /^[\p{L}\s'-]{2,40}$/u;
    const scientificRegex = /^[A-Za-z\s.-]{2,60}$/;
    const priceRegex = /^\d+(\.\d{1,2})?$/;
    const quantityRegex = /^\d+$/;
    const imageRegex = /^https?:\/\/\S+$/i;

    const errors = {};

    // Name validation
    if (!plant.name || !nameRegex.test(plant.name)) {
        errors.name = "Nom invalide ou obligatoire";
    }

    // Scientific name validation
    if (!plant.scientificName || !scientificRegex.test(plant.scientificName)) {
        errors.scientificName = "Nom scientifique obligatoire ou invalide";
    }

    // Category validation
    if (!plant.category) {
        errors.category = "Veuillez choisir une catégorie";
    }

    // Exposition validation
    if (!plant.exposition) {
        errors.exposition = "Veuillez choisir une exposition";
    }

    // Watering validation
    if (!plant.watering) {
        errors.watering = "Veuillez choisir une fréquence d'arrosage";
    }

    // Quantity validation
    if (plant.quantity === "" || !quantityRegex.test(String(plant.quantity)) || Number(plant.quantity) <= 0){
        errors.quantity = "Quantité obligatoire et invalide";
    }

    // Price validation
    if (plant.price === "" || !priceRegex.test(String(plant.price)) || Number(plant.price) <= 0) {
        errors.price = "Prix obligatoire et invalide";
    }

    // Image validation
    if (!plant.image || !imageRegex.test(plant.image)) {
        errors.image = "URL de l'image obligatoire ou invalide";
    }

    return errors;
}
