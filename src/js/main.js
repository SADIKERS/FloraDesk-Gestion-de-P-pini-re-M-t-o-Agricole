import {chargerplantes, afficherplantes} from "./plants.js";
import{afficherStatiques} from "./dashboard.js";

let plants = [];

async function getplants(){
    try{
         plants = await chargerplantes();
         afficherplantes(plants);
         afficherStatiques(plants);
        }
        catch(error){
            console.error("Error:", error);
             document.querySelector("#plants-grid").textContent = "Impossible de charger les plantes";

        }
}
//Ajouter une plante avec le formulaire



getplants();