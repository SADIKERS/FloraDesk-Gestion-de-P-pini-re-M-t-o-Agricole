export async function chargerplantes() {
    try {
        // Fetch katjib data mn fichier plants.json
        const response = await fetch("./plants.json");

        if (!response.ok) {
            throw new Error("Erreur de chargement des plantes");
        }

        // Conversion dyal réponse l JSON
        const data = await response.json();

        return data.plants;

    } catch (error) {
        // Gestion dyal erreur f chargement
        console.error("Erreur :", error);
        throw error;
    }
}

export function afficherplantes(plants) {
    const grid = document.querySelector("#plants-grid");

    grid.innerHTML = plants.map(plant => {
        return `<article
                  data-id="${plant.id}" class="group overflow-hidden rounded-xl border border-black bg-white shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-green-300 hover:shadow-lg">
                 <div class="relative h-20 overflow-hidden sm:h-24">
                        <img src="${plant.image}"
                           alt="${plant.name}"
                        class="h-full w-full object-cover transition-transform duration-500 group-hover:scale-110">
                        ${plant.quantity <= 5 ? `
                         <span
                          class="absolute bottom-2 right-2 flex items-center gap-1 rounded-full bg-white px-1.5 py-1 text-[10px] font-bold text-red-600 shadow">
                           <img src="./src/images/danger.png" alt="" class="h-3.5 w-3.5 shrink-0">Stock critique
                      </span>
                        `: ""}
                 </div>
                 <div class="p-2 sm:p-2.5">
                     <span
                          class="inline-block rounded-full bg-green-100 px-2 py-0.5 text-[10px] font-semibold text-green-800">${plant.category}</span>
                     <h3 class="mt-1 truncate text-xs font-bold text-gray-950 sm:text-sm">${plant.name}</h3>
                     <p class="truncate text-[10px] italic text-gray-600 sm:text-xs">${plant.scientificName}</p>
                    <div class="mt-3 flex items-center justify-between gap-1">
                         <span class="flex items-center gap-1 text-sm font-bold text-red-600"><img
                                   src="./src/images/file.png" alt="" class="h-7 w-7 shrink-0">${plant.quantity} unité</span>
                        <span class="flex items-center gap-1 text-sm font-bold text-orange-600"><img
                                   src="./src/images/money.png" alt="" class="h-5 w-5 shrink-0">${plant.price} price</span>
                     </div>
                    <div class="mt-3 flex justify-end gap-2">
                         <button type="button" data-action="modifier" aria-label="Modifier ${plant.name}"
                            class="flex h-9 w-9 items-center justify-center rounded-xl bg-green-100 transition-all duration-300 hover:scale-110 hover:bg-green-200 hover:shadow-md active:scale-95 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-green-700">
                            <img src="./src/images/pencil.png" alt="" class="h-5 w-5">
                        </button>
                         <button type="button" data-action="supprimer" aria-label="Supprimer ${plant.name}"
                            class="flex h-9 w-9 items-center justify-center rounded-xl bg-red-100 transition-all duration-300 hover:scale-110 hover:bg-red-200 hover:shadow-md active:scale-95 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-red-700">
                            <img src="./src/images/delete.png" alt="" class="h-5 w-5">
                        </button>
                    </div>
                 </div>
        </article>`
    }).join("");
}
