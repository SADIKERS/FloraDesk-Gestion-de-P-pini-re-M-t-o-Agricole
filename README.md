# 🌱 FloraDesk – Gestion de Pépinière & Météo Agricole

**FloraDesk** est une application web Front-End dédiée à la gestion intelligente de l'inventaire d'une pépinière. Elle permet de gérer les plantes, suivre les niveaux de stock, consulter les indicateurs clés et afficher les conditions météorologiques selon la ville sélectionnée.

🔗 **Live Demo :** [Visiter FloraDesk](https://sadikers.github.io/FloraDesk-Gestion-de-P-pini-re-M-t-o-Agricole/)

---

## 🎯 Objectifs du projet

L'objectif de FloraDesk est de digitaliser la gestion quotidienne d'une pépinière en proposant une interface intuitive, responsive et facile à utiliser.

L'application permet de :

- Centraliser les informations des plantes.
- Gérer les entrées et les modifications du stock.
- Identifier rapidement les plantes en stock critique.
- Suivre la valeur financière de l'inventaire.
- Consulter les conditions météorologiques locales.
- Retrouver facilement une plante grâce à la recherche et aux filtres.

---

## ✨ Fonctionnalités

### 📊 Tableau de bord – KPIs
- Nombre total de références.
- Quantité globale des plantes en stock.
- Valeur financière totale de l'inventaire.
- Nombre de plantes en stock critique.

### 🌿 Gestion de l'inventaire – CRUD
- Affichage dynamique des plantes.
- Ajout d'une nouvelle plante.
- Modification des informations d'une plante.
- Suppression avec confirmation.
- Validation des formulaires avec Regex.
- Alerte visuelle lorsque le stock est inférieur ou égal à 5 unités.

### 🌤️ Météo de la pépinière
- Recherche et sélection d'une ville.
- Récupération des coordonnées géographiques.
- Affichage de la température actuelle.
- Affichage de la vitesse du vent et des précipitations.
- Conseils d'entretien selon les conditions météorologiques.
- Gestion des états de chargement et des erreurs.

### 🔎 Recherche et organisation
- Recherche par nom commun ou scientifique.
- Filtrage par catégorie.
- Tri par nom, prix et quantité.
- Gestion des résultats inexistants avec un Empty State.

---

## 🛠️ Technologies utilisées

| Technologie | Utilisation |
|---|---|
| HTML5 | Structure sémantique |
| Tailwind CSS | Styling et Responsive Design |
| CSS3 | Personnalisation des styles |
| JavaScript ES6+ | Logique et interactions |
| Fetch API | Chargement des données et API |
| Open-Meteo API | Données météorologiques |
| JSON | Stockage initial des plantes |
| Git & GitHub | Versioning et collaboration |

---

## 📁 Structure du projet

```text
FloraDesk/
│
├── index.html
├── plants.json
├── package.json
├── .gitignore
├── README.md
│
├── src/
│   ├── input.css
│   │
│   ├── js/
│   │   ├── main.js
│   │   ├── plants.js
│   │   ├── dashboard.js
│   │   ├── weather.js
│   │   ├── filters.js
│   │   └── validation.js
│   │
│   └── images/
│
└── dist/
    └── output.css

```

---

## ⚙️ Installation et lancement

### 1. Cloner le repository

```bash
git clone https://github.com/YOUR-USERNAME/FloraDesk.git
```

### 2. Accéder au projet

```bash
cd FloraDesk
```

### 3. Installer les dépendances

```bash
npm install
```

### 4. Lancer le projet

Utilisez l'extension **Live Server** sur VS Code pour lancer l'application localement.

Pour compiler Tailwind CSS en mode développement :

```bash
npm run dev
```

---

## 🌦️ API utilisée

FloraDesk utilise les services gratuits d'Open-Meteo :

- [Open-Meteo Forecast API](https://open-meteo.com/en/docs)
- [Open-Meteo Geocoding API](https://open-meteo.com/en/docs/geocoding-api)

Aucune clé API n'est nécessaire.

---

## 📱 Responsive Design

L'interface est conçue pour s'adapter aux différentes tailles d'écran :

- **Mobile :** 375px
- **Tablet :** 768px
- **Desktop :** 1440px

---

## 🚀 Améliorations possibles

- Persistance des données avec localStorage.
- Sauvegarde de la dernière ville sélectionnée.
- Déploiement en ligne.
- Exportation de l'inventaire au format CSV.
- Suivi des dates d'arrosage.
- Module de vente rapide et calcul du chiffre d'affaires.

---

## 📚 Contexte pédagogique

Ce projet est réalisé dans le cadre de la formation **Développement Web – YouCode**, dans le but de mettre en pratique les compétences Front-End à travers un projet concret.

**Principaux axes d'apprentissage :**
- HTML5 et CSS responsive.
- Manipulation du DOM.
- JavaScript Vanilla et ES6+.
- Méthodes de manipulation des tableaux.
- Fetch API et programmation asynchrone.
- Validation des formulaires avec Regex.
- Gestion de projet avec Git et GitHub.

---

## 👨‍💻 Auteur
**Abdelilah Sadik**


---

*FloraDesk – Cultivons une gestion plus intelligente.* 🌱
