export function afficherStatistiques(plants){
    const totalPlants = plants.length;

    const totalQuantite = plants.reduce((acc, plant) =>{
        return acc + Number(plant.quantity);
    }, 0);

    const totalValeur = plants.reduce((acc, plant) => {
        return acc + (Number(plant.quantity) * Number(plant.price));
    }, 0);

    const stockCritique = plants.filter(plant => {
        return (Number(plant.quantity) <= 5);
    }).length;

    document.querySelector("#total-plants").textContent = totalPlants;
    document.querySelector("#total-quantity").textContent = totalQuantite;
    document.querySelector("#stock-value").textContent = `${totalValeur.toLocaleString("fr-FR")} DH`;
    document.querySelector("#critical-stock").textContent = stockCritique;
}