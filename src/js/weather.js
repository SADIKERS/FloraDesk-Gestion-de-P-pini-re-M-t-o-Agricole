
import { saveweatherVille, getweatherville } from "./storage.js";

const GEO_URL = "https://geocoding-api.open-meteo.com/v1/search";
const WEATHER_URL = "https://api.open-meteo.com/v1/forecast";

const cityInput = document.querySelector("#weather-city-search");
const selectedCity = document.querySelector("#selected-city");
const temperature = document.querySelector("#weather-temperature");
const condition = document.querySelector("#weather-condition");
const windSpeed = document.querySelector("#wind-speed");
const rainAmount = document.querySelector("#rain-amount");
const advice = document.querySelector("#watering-advice");
const status = document.querySelector("#city-search-status");

// Recherche d'une ville
async function rechercherVille(nom) {
    try {

        // 1. Récupérer les coordonnées de la ville
        const geoResponse = await fetch(
            `${GEO_URL}?name=${encodeURIComponent(nom)}&count=1&language=fr&format=json`
        );

        if (!geoResponse.ok) throw new Error("Erreur de recherche");

        const geoData = await geoResponse.json();

        if (!geoData.results || geoData.results.length === 0) {
            throw new Error("Ville introuvable");
        }

        const ville = geoData.results[0];

        // 2. Récupérer la météo
        const weatherResponse = await fetch(
            `${WEATHER_URL}?latitude=${ville.latitude}&longitude=${ville.longitude}&current=temperature_2m,precipitation,weather_code,wind_speed_10m&timezone=auto`
        );

        if (!weatherResponse.ok) throw new Error("Erreur météo");

        const weatherData = await weatherResponse.json();
        const meteo = weatherData.current;

        saveweatherVille(ville.name);

        // 3. Afficher les résultats
        selectedCity.textContent = `${ville.name}, ${ville.country}`;
        temperature.textContent = `${Math.round(meteo.temperature_2m)}°C`;

        const conditions = {
            0: "Ensoleillé",
            1: "Peu nuageux",
            2: "Partiellement nuageux",
            3: "Couvert",
            45: "Brouillard",
            48: "Brouillard givrant",
            51: "Bruine légère",
            53: "Bruine modérée",
            55: "Bruine forte",
            61: "Pluie légère",
            63: "Pluie modérée",
            65: "Pluie forte",
            71: "Neige légère",
            73: "Neige modérée",
            75: "Neige forte",
            80: "Averses légères",
            81: "Averses modérées",
            82: "Averses fortes",
            95: "Orage"
        };

        condition.textContent = conditions[meteo.weather_code];
        windSpeed.textContent = `${meteo.wind_speed_10m} km/h`;
        rainAmount.textContent = `${meteo.precipitation} mm`;

        if (meteo.temperature_2m < 0) {
            advice.textContent = "Risque de gel : protéger les plantes sensibles.";
        } else if (meteo.temperature_2m > 35) {
            advice.textContent = "Forte chaleur : arroser tôt le matin ou le soir.";
        } else if (meteo.temperature_2m >= 30) {
            advice.textContent = "Surveiller l'humidité du sol.";
        } else if (meteo.wind_speed_10m > 40) {
            advice.textContent = "Vent fort : surveiller le dessèchement du sol.";
        } else if (meteo.precipitation > 0) {
            advice.textContent = "Pluie : réduire l'arrosage.";
        } else if (meteo.temperature_2m <= 8) {
            advice.textContent = "Froid : vérifier l'humidité du sol.";
        } else if (meteo.temperature_2m < 20) {
            advice.textContent = "Espacer les arrosages.";
        } else {
            advice.textContent = "Arrosage modéré conseillé.";
        }

    } catch (error) {

        status.classList.remove("hidden");
        status.textContent = error.message;
        status.classList.add("text-red-600");
    }
}

// Rechercher avec Enter
cityInput.addEventListener("keydown", function (event) {
    if (event.key === "Enter") {
        const ville = cityInput.value.trim();

        if (ville.length > 0) {
            rechercherVille(ville);
        }
        status.classList.add("hidden");
    }
});

// Météo initiale

rechercherVille(getweatherville());
