# Catalogue — packs vocabulaire (langue portugaise)

Série de 16 packs, mêmes thèmes et même ordre que l'italien. Niveau : A2 → B2. Le catalogue italien ne contient pas d'emoji : cette série n'en ajoute pas. Les identifiants boutique sont `pack-por-01` à `pack-por-16`.

| # | Identifiant | Nom du pack | Contenu | Fichier .xlsx | Langue | Niveau | Mots | Expressions | Prix |
|---|-------------|-------------|---------|---------------|--------|--------|------|-------------|------|
| 1 | pack-por-01 | Environnement & climat | Écologie, énergie, météo extrême | `pack-01-environnement.xlsx` | portugais | A2 → B2 | 80 | 20 | |
| 2 | pack-por-02 | Voyage & transports | Aéroport, train, réservation, douane | `pack-02-voyage-transports.xlsx` | portugais | A2 → B2 | 80 | 20 | |
| 3 | pack-por-03 | Travail & carrière | Entretien, bureau, salaire, démission | `pack-03-travail-carriere.xlsx` | portugais | A2 → B2 | 80 | 20 | |
| 4 | pack-por-04 | Médias & réseaux sociaux | Posts, infos, vidéos, fausses informations | `pack-04-medias-reseaux.xlsx` | portugais | A2 → B2 | 80 | 20 | |
| 5 | pack-por-05 | Santé & corps | Symptômes, hôpital, pharmacie, forme | `pack-05-sante-corps.xlsx` | portugais | A2 → B2 | 80 | 20 | |
| 6 | pack-por-06 | Société & débats | Droits, élections, opinions | `pack-06-societe-debats.xlsx` | portugais | A2 → B2 | 80 | 20 | |
| 7 | pack-por-07 | Vie quotidienne | Maison, repas, courses, routines | `pack-07-vie-quotidienne.xlsx` | portugais | A2 → B2 | 80 | 20 | |
| 8 | pack-por-08 | Études & école | Cours, examens, notes, révisions | `pack-08-etudes-ecole.xlsx` | portugais | A2 → B2 | 80 | 20 | |
| 9 | pack-por-09 | Technologie & sciences | Numérique, labo, innovations | `pack-09-technologie-sciences.xlsx` | portugais | A2 → B2 | 80 | 20 | |
| 10 | pack-por-10 | Culture & arts | Cinéma, musique, théâtre, peinture | `pack-10-culture-arts.xlsx` | portugais | A2 → B2 | 80 | 20 | |
| 11 | pack-por-11 | Sport & loisirs | Matchs, entraînement, compétition | `pack-11-sport-loisirs.xlsx` | portugais | A2 → B2 | 80 | 20 | |
| 12 | pack-por-12 | Nourriture & cuisine | Recettes, restaurant, ingrédients | `pack-12-nourriture-cuisine.xlsx` | portugais | A2 → B2 | 80 | 20 | |
| 13 | pack-por-13 | Argent & économie | Banque, budget, prix, achats | `pack-13-argent-economie.xlsx` | portugais | A2 → B2 | 80 | 20 | |
| 14 | pack-por-14 | Relations & émotions | Amitié, amour, famille, sentiments | `pack-14-relations-emotions.xlsx` | portugais | A2 → B2 | 80 | 20 | |
| 15 | pack-por-15 | Nature & animaux | Faune, paysages, plantes | `pack-15-nature-animaux.xlsx` | portugais | A2 → B2 | 80 | 20 | |
| 16 | pack-por-16 | Ville & orientation | Rues, directions, transports, quartiers | `pack-16-ville-orientation.xlsx` | portugais | A2 → B2 | 80 | 20 | |

Chaque pack : 65 mots du thème, 15 verbes ou locutions verbales, 20 expressions. Le terme est en portugais européen (Portugal), orthographe de l'Acordo Ortográfico. Les noms portent l'article défini (`o`, `a`, `os`, `as`), qui indique le genre. Les verbes sont à l'infinitif ; les verbes pronominaux avec le pronom à la suite (`lembrar-se`). Les définitions sont en français de France, courtes et précises. Chaque expression est une expressão idiomática ou un provérbio courant : le sens donné est le sens figuré, avec le mot à mot entre parenthèses quand il éclaire l'image.

Les faux amis fréquents pour un élève francophone sont signalés dans la définition (`esquisito`, `pretender`, `apelido`, `puxar`, `carta`, `biblioteca`, `composto`, `licença`, `resumir`, `propina`, `pasta`, `candidatura`, `actual`, `exquisito`, `médio`, `oficina`, `receita`, `fábrica`, `dominó`, `câmara`, `gripe`, `livraria`, `tentar`, `assistir`, `largo`, `nervoso`, `aviso`, `amplo`, `longo`). On ne signale pas un piège qui n'existe qu'en anglais ni une ressemblance avec l'espagnol ou l'italien.

Vérification : `node shop-packs/por/check-duplicates.mjs` (aucun terme ni définition identique entre packs), puis `node shop-packs/por/build-pack-NN.mjs` (100 lignes, 80 mots, 20 expressions).

## Visibilité

Ces packs restent invisibles tant qu'ils ne sont pas activés. Dans l'espace créateur, section Boutique : cochez les packs (ou « Tout sélectionner »), puis « Rendre visible ». Une confirmation précède la création des produits Stripe. Les packs sont traités l'un après l'autre par le PATCH existant. En cas d'échec, les autres continuent : le récapitulatif donne le nom du pack et la raison, et le pack en échec reste inactif.

Le prix n'est pas fixé ici : il se décide au moment de l'activation, comme pour l'anglais.