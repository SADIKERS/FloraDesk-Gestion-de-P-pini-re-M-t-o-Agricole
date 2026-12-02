
export function validerPlante(plant) {
    const nameRegex = /^[\p{L}\s'-]{2,40}$/u;
    const scientificRegex = /^[A-Za-z\s.-]{2,60}$/;
    const priceRegex = /^\d+(\.\d{1,2})?$/;
    const quantityRegex = /^\d+$/;

    if (!nameRegex.test(plant.name)) return "Nom invalide";

    if (plant.scientificName && !scientificRegex.test(plant.scientificName)) {
        return "Nom scientifique invalide";
    }

    if (!priceRegex.test(String(plant.price)) || Number(plant.price) <= 0) {
        return "Prix invalide";
    }

    if (!quantityRegex.test(String(plant.quantity))) {
        return "Quantité invalide";
    }

    if (!plant.category || !plant.exposition || !plant.watering) {
        return "Veuillez remplir tous les champs obligatoires";
    }

    return null;
}