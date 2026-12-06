/**
 * Pack 1 — Environnement & climat (langue nld).
 * Néerlandais NL, articles de/het, verbes séparables signalés.
 * Orthographe officielle (Woordenlijst), pas de belgicismes.
 */
import * as XLSX from "xlsx";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = dirname(fileURLToPath(import.meta.url));

/** @type {{ terme: string; definition: string; type: string }[]} */
const rows = [
  // —— 65 mots du thème ——
  { terme: "het milieu", definition: "environnement naturel et cadre de vie", type: "" },
  { terme: "het klimaat", definition: "climat d'une région sur le long terme", type: "" },
  { terme: "de klimaatverandering", definition: "évolution du climat planétaire", type: "" },
  { terme: "de opwarming van de aarde", definition: "réchauffement de la planète", type: "" },
  { terme: "het broeikaseffect", definition: "effet qui retient la chaleur dans l'atmosphère", type: "" },
  { terme: "de broeikasgassen", definition: "gaz qui renforcent l'effet de serre", type: "" },
  { terme: "het koolstofdioxide", definition: "dioxyde de carbone, CO2", type: "" },
  { terme: "de koolstofvoetafdruk", definition: "empreinte carbone d'une activité", type: "" },
  { terme: "de vervuiling", definition: "pollution de l'air, de l'eau ou du sol", type: "" },
  { terme: "de luchtkwaliteit", definition: "qualité de l'air respirable", type: "" },
  { terme: "de rook", definition: "fumée issue d'un feu", type: "" },
  { terme: "het afval", definition: "déchets ménagers", type: "" },
  { terme: "het restafval", definition: "ordures non triées", type: "" },
  { terme: "de afvalbak", definition: "poubelle de la maison", type: "" },
  { terme: "het milieustation", definition: "point de collecte pour le tri sélectif", type: "" },
  { terme: "de recycling", definition: "recyclage des matières usagées", type: "" },
  { terme: "de afvalscheiding", definition: "tri des déchets par matière", type: "" },
  { terme: "de verpakking", definition: "emballage d'un produit", type: "" },
  { terme: "het plastic", definition: "matière plastique", type: "" },
  { terme: "de plastic zak", definition: "sac en plastique", type: "" },
  { terme: "de stortplaats", definition: "décharge contrôlée", type: "" },
  { terme: "de verspilling", definition: "gaspillage d'une ressource", type: "" },
  { terme: "de duurzaamheid", definition: "durabilité, développement durable", type: "" },
  { terme: "duurzaam", definition: "durable, respectueux des ressources", type: "" },
  { terme: "biologisch afbreekbaar", definition: "qui se décompose naturellement", type: "" },
  { terme: "wegwerp", definition: "jetable, à usage unique", type: "" },
  { terme: "herbruikbaar", definition: "qu'on peut réemployer", type: "" },
  { terme: "ecologisch", definition: "qui respecte l'environnement", type: "" },
  { terme: "vervuilend", definition: "qui pollue", type: "" },
  { terme: "de hernieuwbare energie", definition: "énergie renouvelable", type: "" },
  { terme: "de zonne-energie", definition: "énergie tirée du soleil", type: "" },
  { terme: "de windenergie", definition: "énergie tirée du vent", type: "" },
  { terme: "de windturbine", definition: "éolienne qui produit de l'électricité", type: "" },
  { terme: "het zonnepaneel", definition: "panneau solaire", type: "" },
  { terme: "de dam", definition: "barrage qui retient l'eau", type: "" },
  { terme: "de kerncentrale", definition: "centrale nucléaire", type: "" },
  { terme: "de fossiele brandstof", definition: "combustible fossile : pétrole, charbon, gaz", type: "" },
  { terme: "de aardolie", definition: "pétrole brut", type: "" },
  { terme: "de steenkool", definition: "charbon", type: "" },
  { terme: "de energietransitie", definition: "passage vers des énergies moins polluantes", type: "" },
  { terme: "de olieramp", definition: "marée noire, catastrophe pétrolière", type: "" },
  { terme: "de droogte", definition: "sécheresse prolongée", type: "" },
  { terme: "de overstroming", definition: "inondation, crue qui déborde", type: "" },
  { terme: "de bosbrand", definition: "incendie de forêt", type: "" },
  { terme: "de hittegolf", definition: "épisode de canicule", type: "" },
  { terme: "het onweer", definition: "orage avec tonnerre", type: "" },
  { terme: "de orkaan", definition: "ouragan", type: "" },
  { terme: "de bliksem", definition: "éclair dans le ciel", type: "" },
  { terme: "de hagel", definition: "grêle", type: "" },
  { terme: "de mist", definition: "brouillard épais", type: "" },
  { terme: "de zure regen", definition: "pluie acide", type: "" },
  { terme: "de ozonlaag", definition: "couche d'ozone protectrice", type: "" },
  { terme: "de ontbossing", definition: "déforestation", type: "" },
  { terme: "de herbebossing", definition: "reboisement", type: "" },
  { terme: "de biodiversiteit", definition: "diversité des espèces vivantes", type: "" },
  { terme: "het uitsterven", definition: "disparition d'une espèce", type: "" },
  { terme: "het ecosysteem", definition: "écosystème", type: "" },
  { terme: "de erosie", definition: "usure d'un sol ou d'une côte", type: "" },
  { terme: "de zeespiegelstijging", definition: "montée du niveau des mers", type: "" },
  { terme: "de dooi", definition: "fonte des glaces ou de la neige", type: "" },
  { terme: "de gletsjer", definition: "glacier", type: "" },
  { terme: "het watertekort", definition: "pénurie d'eau", type: "" },
  { terme: "de milieuactivist", definition: "militant pour l'environnement", type: "" },
  { terme: "de biologische landbouw", definition: "agriculture biologique", type: "" },
  { terme: "de uitstoot", definition: "rejets polluants dans l'air", type: "" },
  // —— 15 verbes et locutions verbales ——
  { terme: "vervuilen", definition: "polluer un milieu", type: "" },
  { terme: "recyclen", definition: "recycler une matière", type: "" },
  { terme: "het afval scheiden", definition: "trier ses déchets", type: "" },
  { terme: "weggooien", definition: "jeter ; verbe séparable : weg + gooien", type: "" },
  { terme: "besparen", definition: "économiser l'eau ou l'énergie", type: "" },
  { terme: "verspillen", definition: "gaspiller", type: "" },
  { terme: "hergebruiken", definition: "réutiliser", type: "" },
  { terme: "beschermen", definition: "protéger un milieu ou une espèce", type: "" },
  { terme: "opwarmen", definition: "chauffer, se réchauffer ; verbe séparable : op + warmen", type: "" },
  { terme: "smelten", definition: "fondre, pour la glace ou la neige", type: "" },
  { terme: "uitschakelen", definition: "éteindre un appareil ; verbe séparable : uit + schakelen", type: "" },
  { terme: "bomen planten", definition: "planter des arbres", type: "" },
  { terme: "een brand blussen", definition: "éteindre un incendie", type: "" },
  { terme: "de uitstoot verminderen", definition: "réduire les émissions polluantes", type: "" },
  { terme: "opraken", definition: "s'épuiser, pour une ressource ou un stock", type: "" },
  // —— 20 expressions ——
  { terme: "het regent pijpenstelen", definition: "pleuvoir à verse (litt. pleuvoir des tuyaux)", type: "expression" },
  { terme: "na regen komt zonneschijn", definition: "après les difficultés revient le meilleur (litt. après la pluie vient le soleil)", type: "expression" },
  { terme: "een storm in een glas water", definition: "beaucoup de bruit pour peu de chose (litt. une tempête dans un verre d'eau)", type: "expression" },
  { terme: "met je hoofd in de wolken lopen", definition: "être distrait, rêveur (litt. marcher la tête dans les nuages)", type: "expression" },
  { terme: "waar rook is, is vuur", definition: "toute rumeur a un fond de vérité (litt. pas de fumée sans feu)", type: "expression" },
  { terme: "olie op het vuur gooien", definition: "envenimer une dispute (litt. jeter de l'huile sur le feu)", type: "expression" },
  { terme: "met het vuur spelen", definition: "prendre un risque en connaissant le danger", type: "expression" },
  { terme: "door het vuur gaan voor iemand", definition: "se sacrifier pour quelqu'un (litt. traverser le feu pour lui)", type: "expression" },
  { terme: "het zal wel overwaaien", definition: "ça passera, ce n'est pas grave (litt. ça soufflera)", type: "expression" },
  { terme: "tegen de wind in gaan", definition: "aller à contre-courant (litt. aller contre le vent)", type: "expression" },
  { terme: "het water staat aan de lippen", definition: "être dans une situation critique (litt. l'eau monte aux lèvres)", type: "expression" },
  { terme: "door dik en dun", definition: "dans les bons et les mauvais jours (litt. à travers épais et mince)", type: "expression" },
  { terme: "april doet wat hij wil", definition: "le temps d'avril est imprévisible", type: "expression" },
  { terme: "de zon schijnt voor iedereen", definition: "le bonheur est accessible à tous (litt. le soleil brille pour tout le monde)", type: "expression" },
  { terme: "wie wind zaait, zal storm oogsten", definition: "qui agit imprudemment en subira les conséquences (litt. qui sème le vent récoltera la tempête)", type: "expression" },
  { terme: "de put dichtstampen als het kalf verdronken is", definition: "réagir trop tard face au danger (litt. fermer la fosse quand le veau est noyé)", type: "expression" },
  { terme: "wie het kleine niet eert, is het grote niet weerd", definition: "ménager les petites ressources pour préserver l'essentiel (litt. qui ne respecte pas le petit ne mérite pas le grand)", type: "expression" },
  { terme: "in de prak rijden", definition: "ruiner quelque chose (litt. rouler dessus en l'écrasant)", type: "expression" },
  { terme: "voor het blok gezet worden", definition: "être mis face à ses responsabilités (litt. placé devant le bloc de coupe)", type: "expression" },
  { terme: "het hart op de goede plaats hebben", definition: "être une personne généreuse et juste", type: "expression" },
];

function validate(data) {
  if (data.length !== 100) throw new Error(`Expected 100 rows, got ${data.length}`);
  const terms = new Set();
  for (const row of data) {
    if (!row.terme?.trim() || !row.definition?.trim()) throw new Error(`Empty: ${JSON.stringify(row)}`);
    const key = row.terme.trim().toLowerCase();
    if (terms.has(key)) throw new Error(`Duplicate: ${row.terme}`);
    terms.add(key);
  }
  const words = data.filter((r) => r.type !== "expression").length;
  const expressions = data.filter((r) => r.type === "expression").length;
  if (words !== 80 || expressions !== 20) throw new Error(`words=${words} expressions=${expressions}`);
}

validate(rows);
const ws = XLSX.utils.json_to_sheet(rows, { header: ["terme", "definition", "type"] });
const wb = XLSX.utils.book_new();
XLSX.utils.book_append_sheet(wb, ws, "Sheet1");
XLSX.writeFile(wb, join(__dirname, "pack-01-environnement.xlsx"));