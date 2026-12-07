
export function initialiserFiltres(getPlants, afficher) {

    // Selection dyal les éléments HTML
    const searchInput = document.querySelector("#plant-search");
    const categoryFilter = document.querySelector("#category-filter");
    const sortSelect = document.querySelector("#plant-sort");

    // Function katappliqui recherche, filtres w tri
    function appliquerFiltres() {

        // Kanjibou tableau actuel dyal les plantes
        const plants = getPlants();

        // Récupération dyal valeurs mn les inputs
        const recherche = searchInput.value.trim().toLowerCase();
        const categorie = categoryFilter.value;
        const tri = sortSelect.value;

        // Filtrage dyal les plantes selon recherche w catégorie
        let resultat = plants.filter(plant => {

            const matchRecherche =
                plant.name.toLowerCase().includes(recherche) ||
                plant.scientificName.toLowerCase().includes(recherche);

            const matchCategorie =
                categorie === "all" || plant.category === categorie;

            return matchRecherche && matchCategorie;
        });

        // Tri dyal les plantes selon choix dyal utilisateur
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

        // Affichage dyal résultat final
        afficher(resultat);
    }

    // Events: kol ma utilisateur ybeddel recherche, catégorie wla tri
    searchInput.addEventListener("input", appliquerFiltres);
    categoryFilter.addEventListener("change", appliquerFiltres);
    sortSelect.addEventListener("change", appliquerFiltres);

    // Kanrj3o function bach main.js y9der y3ayet liha
    return appliquerFiltres;
}
