# FloraDesk · Jour 3 · Tâches

**Sprint 2 · Logique JavaScript, DOM et données · mercredi 02/12**

**Objectif du jour :** à la fin de la journée, le CRUD de votre application est complet. On peut **modifier** une plante avec un formulaire pré-rempli et **supprimer** une plante après confirmation. Les cartes, les badges et les KPIs se mettent à jour tout de suite après chaque action, sans rechargement de la page.

Demain (jour 4) : météo avec l'API Open-Meteo, recherche, filtre par catégorie et tri.

---

## Avant de commencer

- Vérifiez que le travail du jour 2 marche : chargement de `plants.json`, cartes, badge « Stock critique », KPIs, ajout validé par Regex. Si ce n'est pas le cas, **commencez par la tâche 1**.
- Ouvrez le projet avec **Live Server**.
- Dans votre tableau GitHub Projects ou Jira, passez les User Stories du jour en « En cours ».

---

## Tâche 1 · Rattraper le jour 2 (si besoin)

- [ ] Les plantes se chargent depuis `plants.json` avec `fetch` et `async` / `await`, avec un message de chargement et un message d'erreur.
- [ ] Une carte par plante, avec le badge « Stock critique » quand la quantité vaut 5 ou moins.
- [ ] Les 3 KPIs : références, unités en stock, valeur de l'inventaire.
- [ ] L'ajout d'une plante, validé par Regex.

**C'est réussi quand :** l'étape 4 du scénario du jour 2 donne bien 9 références, 70 unités et 3800 DH.

---

## Tâche 2 · Les boutons sur chaque carte

- [ ] Ajoutez deux boutons sur chaque carte : « Modifier » et « Supprimer ».
- [ ] Donnez à chaque bouton un attribut `data-action` (`"modifier"` ou `"supprimer"`), et gardez le `data-id` de la plante sur la carte.
- [ ] Les boutons sont de vrais `<button type="button">` : ils s'utilisent au clavier (Tab, puis Entrée).

```html
<article class="carte" data-id="4">
  …
  <button type="button" data-action="modifier">Modifier</button>
  <button type="button" data-action="supprimer">Supprimer</button>
</article>
```

---

## Tâche 3 · Un seul écouteur pour tous les boutons

Les cartes sont recréées à chaque affichage : un écouteur posé sur un bouton disparaît avec lui. On pose donc **un seul écouteur sur la grille** (la délégation d'événements).

- [ ] Un écouteur `click` sur le conteneur des cartes.
- [ ] Avec `event.target.closest("[data-action]")`, trouvez le bouton cliqué (s'il n'y en a pas, on ne fait rien).
- [ ] Avec `bouton.closest("[data-id]").dataset.id`, trouvez l'`id` de la plante.
- [ ] Selon `bouton.dataset.action`, appelez `demarrerModification(id)` ou `supprimerPlante(id)`.

> **Attention au type de l'id :** `dataset.id` est toujours un **texte**. Si vos `id` sont des nombres, convertissez avec `Number(...)` avant de comparer avec `===`. Si vous utilisez `crypto.randomUUID()`, ce sont déjà des textes.

**C'est réussi quand :** un clic sur « Modifier » ou « Supprimer » affiche le bon `id` dans la console, même après l'ajout d'une nouvelle plante.

---

## Tâche 4 · Supprimer une plante

- [ ] Au clic sur « Supprimer », demandez une confirmation qui cite le nom de la plante, par exemple avec `confirm("Supprimer « Basilic » ?")`, ou avec une petite modale.
- [ ] Si l'utilisateur annule, il ne se passe rien.
- [ ] Sinon, retirez la plante du tableau d'état **avec `filter`**, sans le modifier en place : `plantes = plantes.filter(...)`.
- [ ] Réaffichez les cartes et les KPIs, et affichez un message : « Plante supprimée. »
- [ ] Si la dernière plante est supprimée, l'état vide « Aucune plante dans l'inventaire » s'affiche.

**C'est réussi quand :** l'étape 4 du scénario de test donne le bon résultat, et l'étape 5 ne change rien.

---

## Tâche 5 · Modifier une plante

On réutilise **le même formulaire** que pour l'ajout (ou une modale avec les mêmes champs).

- [ ] Gardez dans une variable l'`id` de la plante en cours de modification, par exemple `let idEnModification = null;` (`null` = on est en mode ajout).
- [ ] Au clic sur « Modifier » : retrouvez la plante avec `find`, **pré-remplissez** tous les champs du formulaire avec ses valeurs, changez le texte du bouton en « Enregistrer », et affichez un bouton « Annuler ».
- [ ] À la soumission, validez avec **la même fonction `validerPlante`** que pour l'ajout : les mêmes Regex, les mêmes messages d'erreur sous les champs.
- [ ] Si tout est valide et qu'on est en mode modification : mettez à jour la plante **avec `map` et le spread**, sans toucher à son `id` :

```js
plantes = plantes.map((plante) =>
  plante.id === idEnModification ? { ...plante, ...donneesDuFormulaire } : plante
);
```

- [ ] Puis : réaffichez les cartes et les KPIs, videz le formulaire, remettez `idEnModification` à `null` et le bouton à « Ajouter », et affichez « Plante modifiée. ».
- [ ] Le bouton « Annuler » vide le formulaire et revient en mode ajout, sans rien modifier.

**C'est réussi quand :** les étapes 1 à 3 du scénario de test donnent les bons résultats, et l'ajout d'une plante juste après une modification crée bien une **nouvelle** plante.

---

## Tâche 6 · Tout se met à jour après chaque action

Regroupez l'affichage dans une seule fonction, appelée après **chaque** changement de l'inventaire (chargement, ajout, modification, suppression) :

```js
function rafraichir() {
  afficherPlantes(plantes);
  afficherKpis();
}
```

- [ ] Plus aucun appel séparé à `afficherPlantes` ou `afficherKpis` dans les fonctions d'ajout, de modification et de suppression : seulement `rafraichir()`.
- [ ] Aucune erreur rouge dans la console pendant tout le scénario.

---

## Scénario de test

Chargez le jeu de test de 8 plantes du jour 2, puis suivez les étapes dans l'ordre.

| Étape | Action | Ce que vous devez voir |
|---|---|---|
| 1 | Clic sur « Modifier » du Ficus | Le formulaire contient Ficus, Plante d'intérieur, Mi-ombre, 10, 95 ; le bouton affiche « Enregistrer » |
| 2 | Quantité `abc`, puis « Enregistrer » | Erreur sous la quantité ; rien n'est modifié |
| 3 | Quantité `4`, puis « Enregistrer » | « Plante modifiée. » ; le Ficus affiche 4 unités et le badge « Stock critique » ; KPIs : **8 références, 61 unités, 3155 DH** ; le formulaire revient en mode ajout |
| 4 | Clic sur « Supprimer » du Basilic, puis confirmer | « Plante supprimée. » ; 7 cartes ; KPIs : **7 références, 61 unités, 3155 DH** (le Basilic avait 0 unité) |
| 5 | Clic sur « Supprimer » de la Monstera, puis annuler | Rien ne change : toujours 7 cartes |
| 6 | Clic sur « Modifier » de l'Aloe vera, puis « Annuler » | Le formulaire est vidé, le bouton affiche « Ajouter » ; l'Aloe vera n'a pas changé |
| 7 | Ajouter `Lavande`, Aromatique, Soleil, `3`, `25` | Une **nouvelle** carte Lavande ; KPIs : **8 références, 64 unités, 3230 DH** |
| 8 | Recharger la page | Retour aux 8 plantes de départ : normal, les données sont en mémoire |

---

## Git et suivi

- [ ] Au moins un commit par fonctionnalité, avec des messages conventionnels. Par exemple :
  - `feat: boutons modifier et supprimer sur les cartes`
  - `refactor: délégation des clics sur la grille`
  - `feat: suppression avec confirmation`
  - `feat: modification avec formulaire pré-rempli`
  - `refactor: fonction rafraichir après chaque action`
- [ ] Un `git push` en fin de journée.
- [ ] Le tableau de suivi à jour : les User Stories finies en « Terminé ».

---

## À rendre ce soir à 17h30

- Le lien du dépôt GitHub, avec le travail du jour poussé.
- Une capture d'écran de l'application après l'étape 7 du scénario.
- Une phrase dans le README : ce qui marche, et ce qui reste à finir.

---

## Si vous avez fini en avance

- **Modale accessible** pour la modification : elle se ferme avec la touche Échap, et le focus revient sur le bouton « Modifier ».
- **Annuler la dernière suppression** : un bouton « Annuler » dans le message « Plante supprimée. », qui remet la plante.
- **Prendre de l'avance sur demain** : une barre de recherche par nom, et un filtre par catégorie.
