
export function validerPlante(plant) {
    const nameRegex = /^[\p{L}\s'-]{2,40}$/u;
    const scientificRegex = /^[A-Za-z\s.-]{2,60}$/;
    const priceRegex = /^\d+(\.\d{1,2})?$/;
    const quantityRegex = /^\d+$/;
    const imageRegex = /^https?:\/\/\S+$/i;

    const errors = {};

    // Name validation
    if (!nameRegex.test(plant.name)) {
        errors.name = "Nom invalide";
    }

    // Scientific name validation
    if (plant.scientificName && !scientificRegex.test(plant.scientificName)) {
        errors.scientificName = "Nom scientifique invalide";
    }

    // Quantity validation
    if (!quantityRegex.test(String(plant.quantity))) {
        errors.quantity = "Quantité invalide";
    }

    // Price validation
    if (!priceRegex.test(String(plant.price)) || Number(plant.price) <= 0) {
        errors.price = "Prix invalide";
    }

    // Image validation
    if (!imageRegex.test(plant.image)) {
        errors.image = "URL de l'image invalide";
    }

    return errors;
}
