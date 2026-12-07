export function savePlants(plants){
    localStorage.setItem("plants", JSON.stringify(plants));
}

export function getStoragePlants(){
    const data = localStorage.getItem("plants");

    if(data === null){
        return null;
    }

    return JSON.parse(data);
}

// Store weather city
export function saveweatherVille(ville){
    localStorage.setItem("ville", ville);
}

export function getweatherville(){
    return localStorage.getItem("ville") || "Safi";
}