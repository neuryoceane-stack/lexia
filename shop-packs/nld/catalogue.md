# Catalogue — packs vocabulaire (langue néerlandaise)

Série de 16 packs, mêmes thèmes et même ordre que l'italien et le portugais. Niveau : A2 → B2. Pas d'emoji dans ce catalogue. Les identifiants boutique sont `pack-nld-01` à `pack-nld-16`.

| # | Identifiant | Nom du pack | Contenu | Fichier .xlsx | Langue | Niveau | Mots | Expressions | Prix |
|---|-------------|-------------|---------|---------------|--------|--------|------|-------------|------|
| 1 | pack-nld-01 | Environnement & climat | Écologie, énergie, météo extrême | `pack-01-environnement.xlsx` | néerlandais | A2 → B2 | 80 | 20 | |
| 2 | pack-nld-02 | Voyage & transports | Aéroport, train, réservation, douane | `pack-02-voyage-transports.xlsx` | néerlandais | A2 → B2 | 80 | 20 | |
| 3 | pack-nld-03 | Travail & carrière | Entretien, bureau, salaire, démission | `pack-03-travail-carriere.xlsx` | néerlandais | A2 → B2 | 80 | 20 | |
| 4 | pack-nld-04 | Médias & réseaux sociaux | Posts, infos, vidéos, fausses informations | `pack-04-medias-reseaux.xlsx` | néerlandais | A2 → B2 | 80 | 20 | |
| 5 | pack-nld-05 | Santé & corps | Symptômes, hôpital, pharmacie, forme | `pack-05-sante-corps.xlsx` | néerlandais | A2 → B2 | 80 | 20 | |
| 6 | pack-nld-06 | Société & débats | Droits, élections, opinions | `pack-06-societe-debats.xlsx` | néerlandais | A2 → B2 | 80 | 20 | |
| 7 | pack-nld-07 | Vie quotidienne | Maison, repas, courses, routines | `pack-07-vie-quotidienne.xlsx` | néerlandais | A2 → B2 | 80 | 20 | |
| 8 | pack-nld-08 | Études & école | Cours, examens, notes, révisions | `pack-08-etudes-ecole.xlsx` | néerlandais | A2 → B2 | 80 | 20 | |
| 9 | pack-nld-09 | Technologie & sciences | Numérique, labo, innovations | `pack-09-technologie-sciences.xlsx` | néerlandais | A2 → B2 | 80 | 20 | |
| 10 | pack-nld-10 | Culture & arts | Cinéma, musique, théâtre, peinture | `pack-10-culture-arts.xlsx` | néerlandais | A2 → B2 | 80 | 20 | |
| 11 | pack-nld-11 | Sport & loisirs | Matchs, entraînement, compétition | `pack-11-sport-loisirs.xlsx` | néerlandais | A2 → B2 | 80 | 20 | |
| 12 | pack-nld-12 | Nourriture & cuisine | Recettes, restaurant, ingrédients | `pack-12-nourriture-cuisine.xlsx` | néerlandais | A2 → B2 | 80 | 20 | |
| 13 | pack-nld-13 | Argent & économie | Banque, budget, prix, achats | `pack-13-argent-economie.xlsx` | néerlandais | A2 → B2 | 80 | 20 | |
| 14 | pack-nld-14 | Relations & émotions | Amitié, amour, famille, sentiments | `pack-14-relations-emotions.xlsx` | néerlandais | A2 → B2 | 80 | 20 | |
| 15 | pack-nld-15 | Nature & animaux | Faune, paysages, plantes | `pack-15-nature-animaux.xlsx` | néerlandais | A2 → B2 | 80 | 20 | |
| 16 | pack-nld-16 | Ville & orientation | Rues, directions, transports, quartiers | `pack-16-ville-orientation.xlsx` | néerlandais | A2 → B2 | 80 | 20 | |

Chaque pack : 65 mots du thème, 15 verbes ou locutions verbales, 20 expressions. Le terme est en néerlandais standard des Pays-Bas (Nederlands), orthographe officielle (Woordenlijst). Les noms portent l'article défini (`de`, `het`), qui indique le genre. Les verbes sont à l'infinitif ; les verbes à particule séparable sont signalés dans la définition. Les définitions sont en français de France, courtes et précises. Chaque expression est une uitdrukking ou un spreekwoord courant : le sens donné est le sens figuré, avec le mot à mot entre parenthèses quand il éclaire l'image.

Les faux amis fréquents pour un élève francophone sont signalés dans la définition (`eventueel`, `actueel`, `gift`, `kantoor`, `ontvangen`, `slim`, `braaf`, `stimuleren`, `grave`, `wetenschap`, `uitgang`, `raad`, `mans`, `slag`, `argwaan`, `bekend`, `volk`, `schat`, `heimwee`, `wijzen`, `lijken`). On ne signale pas un piège qui n'existe qu'en anglais ni une ressemblance avec l'allemand.

Vérification : `node shop-packs/nld/check-duplicates.mjs` (aucun terme ni définition identique entre packs), puis `node shop-packs/nld/build-pack-NN.mjs` (100 lignes, 80 mots, 20 expressions).

## Visibilité

Ces packs restent invisibles tant qu'ils ne sont pas activés. Dans l'espace créateur, section Boutique : cochez les packs (ou « Tout sélectionner »), puis « Rendre visible ». Une confirmation précède la création des produits Stripe. Les packs sont traités l'un après l'autre par le PATCH existant. En cas d'échec, les autres continuent : le récapitulatif donne le nom du pack et la raison, et le pack en échec reste inactif.

Le prix n'est pas fixé ici : il se décide au moment de l'activation, comme pour l'anglais.