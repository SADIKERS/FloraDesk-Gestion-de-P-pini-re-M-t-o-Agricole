
export function initialiserFiltres(getPlants, afficher) {

    const searchInput = document.querySelector("#plant-search");
    const categoryFilter = document.querySelector("#category-filter");
    const sortSelect = document.querySelector("#plant-sort");

    function appliquerFiltres() {

        const plants = getPlants();

        // 1. Récupérer les valeurs des filtres
        const recherche = searchInput.value.trim().toLowerCase();
        const categorie = categoryFilter.value;
        const tri = sortSelect.value;

        // 2. Filtrer les plantes
        let resultat = plants.filter(plant => {

            const matchRecherche =
                plant.name.toLowerCase().includes(recherche) ||
                plant.scientificName.toLowerCase().includes(recherche);

            const matchCategorie =
                categorie === "all" || plant.category === categorie;

            return matchRecherche && matchCategorie;
        });

        // 3. Trier les plantes
        resultat.sort((a, b) => {

            switch (tri) {

                case "name-asc":
                    return a.name.localeCompare(b.name);

                case "name-desc":
                    return b.name.localeCompare(a.name);

                case "price-asc":
                    return a.price - b.price;

                case "price-desc":
                    return b.price - a.price;

                case "quantity-asc":
                    return a.quantity - b.quantity;

                case "quantity-desc":
                    return b.quantity - a.quantity;

                default:
                    return 0;
            }
        });

        // 4. Afficher le résultat
        afficher(resultat);
    }

    // Écouter les changements
    searchInput.addEventListener("input", appliquerFiltres);
    categoryFilter.addEventListener("change", appliquerFiltres);
    sortSelect.addEventListener("change", appliquerFiltres);

    return appliquerFiltres;
}
