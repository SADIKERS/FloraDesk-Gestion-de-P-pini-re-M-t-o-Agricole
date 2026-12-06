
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