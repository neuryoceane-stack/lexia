# Catalogue — packs vocabulaire (langue polonaise)

Série de 16 packs, mêmes thèmes et même ordre que l'italien. Niveau : A2 → B2. Le catalogue italien ne contient pas d'emoji : cette série n'en ajoute pas. Les identifiants boutique sont `pack-pol-01` à `pack-pol-16`.

| # | Identifiant | Nom du pack | Contenu | Fichier .xlsx | Langue | Niveau | Mots | Expressions | Prix |
|---|-------------|-------------|---------|---------------|--------|--------|------|-------------|------|
| 1 | pack-pol-01 | Environnement & climat | Écologie, énergie, météo extrême | `pack-01-environnement.xlsx` | polonais | A2 → B2 | 80 | 20 | |
| 2 | pack-pol-02 | Voyage & transports | Aéroport, train, réservation, douane | `pack-02-voyage-transports.xlsx` | polonais | A2 → B2 | 80 | 20 | |
| 3 | pack-pol-03 | Travail & carrière | Entretien, bureau, salaire, démission | `pack-03-travail-carriere.xlsx` | polonais | A2 → B2 | 80 | 20 | |
| 4 | pack-pol-04 | Médias & réseaux sociaux | Posts, infos, vidéos, fausses informations | `pack-04-medias-reseaux.xlsx` | polonais | A2 → B2 | 80 | 20 | |
| 5 | pack-pol-05 | Santé & corps | Symptômes, hôpital, pharmacie, forme | `pack-05-sante-corps.xlsx` | polonais | A2 → B2 | 80 | 20 | |
| 6 | pack-pol-06 | Société & débats | Droits, élections, opinions | `pack-06-societe-debats.xlsx` | polonais | A2 → B2 | 80 | 20 | |
| 7 | pack-pol-07 | Vie quotidienne | Maison, repas, courses, routines | `pack-07-vie-quotidienne.xlsx` | polonais | A2 → B2 | 80 | 20 | |
| 8 | pack-pol-08 | Études & école | Cours, examens, notes, révisions | `pack-08-etudes-ecole.xlsx` | polonais | A2 → B2 | 80 | 20 | |
| 9 | pack-pol-09 | Technologie & sciences | Numérique, labo, innovations | `pack-09-technologie-sciences.xlsx` | polonais | A2 → B2 | 80 | 20 | |
| 10 | pack-pol-10 | Culture & arts | Cinéma, musique, théâtre, peinture | `pack-10-culture-arts.xlsx` | polonais | A2 → B2 | 80 | 20 | |
| 11 | pack-pol-11 | Sport & loisirs | Matchs, entraînement, compétition | `pack-11-sport-loisirs.xlsx` | polonais | A2 → B2 | 80 | 20 | |
| 12 | pack-pol-12 | Nourriture & cuisine | Recettes, restaurant, ingrédients | `pack-12-nourriture-cuisine.xlsx` | polonais | A2 → B2 | 80 | 20 | |
| 13 | pack-pol-13 | Argent & économie | Banque, budget, prix, achats | `pack-13-argent-economie.xlsx` | polonais | A2 → B2 | 80 | 20 | |
| 14 | pack-pol-14 | Relations & émotions | Amitié, amour, famille, sentiments | `pack-14-relations-emotions.xlsx` | polonais | A2 → B2 | 80 | 20 | |
| 15 | pack-pol-15 | Nature & animaux | Faune, paysages, plantes | `pack-15-nature-animaux.xlsx` | polonais | A2 → B2 | 80 | 20 | |
| 16 | pack-pol-16 | Ville & orientation | Rues, directions, transports, quartiers | `pack-16-ville-orientation.xlsx` | polonais | A2 → B2 | 80 | 20 | |

Chaque pack : 65 mots du thème, 15 verbes ou locutions verbales, 20 expressions. Le terme est en polonais standard, avec tous les signes diacritiques. Les noms portent le genre en fin de définition : `(m.)`, `(ż.)` ou `(n.)` ; les noms pluriels seuls : `(pl.)`. Les verbes sont à l'infinitif imperfectif ; le perfectif est indiqué dans la définition quand il existe (`dokonany : …`). Les verbes pronominaux comportent `się`. Les définitions sont en français de France, courtes et précises. Chaque expression est un frazeologizm ou un proverbe courant attesté : le sens donné est le sens figuré, avec le mot à mot entre parenthèses quand il éclaire l'image.

Les faux amis fréquents pour un élève francophone sont signalés dans la définition (`pensja`, `kolega`, `magazyn`, `konkurs`, `pokój`, `aktualny`, `sympatyczny`, etc.). On ne signale pas un piège qui n'existe qu'en anglais.

Vérification : `node shop-packs/pol/check-duplicates.mjs` (aucun terme ni définition identique entre packs), puis `node shop-packs/pol/build-pack-NN.mjs` (100 lignes, 80 mots, 20 expressions).

## Visibilité

Ces packs restent invisibles tant qu'ils ne sont pas activés. Dans l'espace créateur, section Boutique : cochez les packs (ou « Tout sélectionner »), puis « Rendre visible ». Une confirmation précède la création des produits Stripe. Les packs sont traités l'un après l'autre par le PATCH existant. En cas d'échec, les autres continuent : le récapitulatif donne le nom du pack et la raison, et le pack en échec reste inactif.

Le prix n'est pas fixé ici : il se décide au moment de l'activation, comme pour l'anglais.