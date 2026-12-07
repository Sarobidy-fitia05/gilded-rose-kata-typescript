# Gilded Rose – version TypeScript refactorée

Transposition en TypeScript de la version Java refactorée du kata Gilded Rose
(dépôt `hei-ryan/gilded-rose-kata-java`), en appliquant les six principes de code propre.
Même architecture que la version PHP.

## Commandes

```bash
npm install
npm test                       # tests (Vitest)
npm run typecheck              # vérification des types, mode strict
npm run mutation               # test de mutation (Stryker), rapport dans reports/mutation/
npm run golden-master:update   # regénère le golden master (seulement si le changement est voulu)
```

Node 20 ou plus récent.

## Structure

```
src/
├── item.ts                         # classe du kata (seuls les types des paramètres ont été ajoutés)
├── item-state.ts                   # état immuable (sellIn, quality) + bornes 0..50
├── errors.ts                       # InvalidInventoryError
├── gilded-rose.ts                  # seul endroit qui modifie les Item
└── updater/
    ├── item-updater.ts             # interface : nextState(aujourd'hui) -> demain
    ├── aging-item-updater.ts       # modèle d'une journée (qualité, jour qui passe, péremption)
    ├── degrading-item-updater.ts   # articles normaux (perte 1) et Conjured (perte 2)
    ├── aged-brie-updater.ts
    ├── backstage-pass-updater.ts
    ├── sulfuras-updater.ts
    └── item-updater-factory.ts     # choisit la règle à partir du nom
test/
├── gilded-rose.test.ts             # tests de caractérisation + entrées invalides
├── item-state.test.ts              # immuabilité et cas limites
├── golden-master.test.ts           # 3 690 scénarios sur 3 jours
└── fixtures/golden-master.txt      # identique au fichier des versions Java et PHP
```

## Les six principes, appliqués

| Principe | Où le voir |
|---|---|
| **1. Nommer** | `withQualityIncreasedBy()`, `oneDayLater()`, `isExpired()`, `pointsGainedWith(daysBeforeConcert)`, constantes `DOUBLE_GAIN_BELOW_DAYS`, `NORMAL_DAILY_LOSS`… Les tests se lisent comme des phrases : `a backstage pass › drops to zero after the concert`. |
| **2. Découper en fonctions** | `AgingItemUpdater.nextState()` raconte la journée en trois étapes ; chaque type d'article n'écrit que ce qui le distingue. Aucune fonction ne dépasse une dizaine de lignes. |
| **3. Maîtriser les effets de bord** | Les règles sont des fonctions pures : `nextState(today: ItemState): ItemState`. Le seul effet de bord (écrire dans `Item`, imposé par le kata) est isolé dans `GildedRose.updateItem()`. |
| **4. Préférer l'immuable** | `ItemState` a des champs `readonly` et est gelé (`Object.freeze`) : on ne peut le modifier ni à la compilation ni à l'exécution. La table des règles est une `ReadonlyMap`. |
| **5. Traiter les erreurs** | TypeScript protège à la compilation, mais pas à l'exécution (appel depuis du JavaScript, données JSON). Un inventaire qui contient autre chose qu'un `Item`, ou une qualité/date qui n'est pas un entier (`NaN`, `"20"`), est refusé avec un message qui dit quoi et où (`InvalidInventoryError`). |
| **6. Éviter la duplication** | Les bornes 0 et 50 n'existent qu'une fois (`item-state.ts`). Articles normaux et Conjured partagent `DegradingItemUpdater`. Le déroulé d'une journée n'est écrit qu'une fois. |

## Comportement

- **Identique** : le golden master est le même fichier que dans les versions Java et PHP. Le code TypeScript
  d'origine du kata produit exactement cette sortie, et la version refactorée aussi.
- `updateQuality()` renvoie toujours le tableau d'articles, comme dans le code d'origine.
- **Seul changement voulu** : les entrées invalides sont refusées au lieu de produire des valeurs absurdes
  (par exemple `"20" + 1 = "201"` dans le code d'origine).
- `item.ts` : les paramètres du constructeur ont reçu leurs types (`string`, `number`), indispensables en mode
  `strict`. C'est un changement de typage uniquement : le JavaScript produit est identique.

## Test de mutation

Stryker modifie automatiquement le code (inverse une condition, change une constante, vide une chaîne…) et vérifie
qu'au moins un test échoue. Score : **98 %**, toutes les règles métier sont couvertes.

Les deux mutants survivants sont **équivalents** (ils ne changent pas le comportement) :
`quality >= MAX_QUALITY` → `quality > MAX_QUALITY` (à 50, `Math.min(50, …)` donne de toute façon 50),
et symétriquement pour le minimum.
