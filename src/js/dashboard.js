
export function afficherStatistiques(plants) {

    // Nombre total dyal les plantes
    const totalPlants = plants.length;

    // reduce kat7seb somme dyal quantité dyal les plantes
    const totalQuantite = plants.reduce((acc, plant) => {
        return acc + Number(plant.quantity);
    }, 0);

    // Calcul dyal valeur totale du stock (quantité × prix)
    const totalValeur = plants.reduce((acc, plant) => {
        return acc + (Number(plant.quantity) * Number(plant.price));
    }, 0);

    // Nombre dyal les plantes li 3andhom stock critique
    const stockCritique = plants.filter(plant => {
        return (Number(plant.quantity) <= 5);
    }).length;

    // Affichage dyal statistiques f Dashboard
    document.querySelector("#total-plants").textContent = totalPlants;
    document.querySelector("#total-quantity").textContent = totalQuantite;
    document.querySelector("#stock-value").textContent = `${totalValeur.toLocaleString("fr-FR")} DH`;
    document.querySelector("#critical-stock").textContent = stockCritique;
}
