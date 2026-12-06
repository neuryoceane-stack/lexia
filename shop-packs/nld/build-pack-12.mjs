/**
 * Pack 12 — Nourriture & cuisine (langue nld).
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
  { terme: "het eten", definition: "nourriture, ce que l'on mange", type: "" },
  { terme: "de maaltijd", definition: "repas, quel que soit le moment de la journée", type: "" },
  { terme: "de keuken", definition: "cuisine, art culinaire ou pièce de la maison", type: "" },
  { terme: "het kookboek", definition: "livre de cuisine, recueil de recettes", type: "" },
  { terme: "het ingrediënt", definition: "ingrédient", type: "" },
  { terme: "het recept", definition: "recette de cuisine", type: "" },
  { terme: "het restaurant", definition: "restaurant", type: "" },
  { terme: "het eetcafé", definition: "café-restaurant simple et convivial", type: "" },
  { terme: "de bakkerij", definition: "boulangerie-pâtisserie", type: "" },
  { terme: "het terras", definition: "terrasse de café ou de restaurant", type: "" },
  { terme: "de menukaart", definition: "carte d'un restaurant, liste des plats", type: "" },
  { terme: "het dagschotel", definition: "plat du jour", type: "" },
  { terme: "de portie", definition: "portion servie au restaurant", type: "" },
  { terme: "het voorgerecht", definition: "entrée d'un repas", type: "" },
  { terme: "het hoofdgerecht", definition: "plat principal", type: "" },
  { terme: "het nagerecht", definition: "dessert", type: "" },
  { terme: "het broodmandje", definition: "corbeille de pain sur la table", type: "" },
  { terme: "de ober", definition: "serveur au restaurant", type: "" },
  { terme: "de fooi", definition: "pourboire laissé au serveur", type: "" },
  { terme: "de kok", definition: "cuisinier", type: "" },
  { terme: "de borrelhap", definition: "petite bouchée à partager à l'apéritif", type: "" },
  { terme: "de espresso", definition: "expresso", type: "" },
  { terme: "de stroopwafel", definition: "gaufrette fourrée au sirop, spécialité néerlandaise", type: "" },
  { terme: "de haring", definition: "hareng cru mariné, vendu en rue aux Pays-Bas", type: "" },
  { terme: "de erwtensoep", definition: "soupe épaisse aux pois et au saucisson", type: "" },
  { terme: "de stamppot", definition: "purée de légumes avec saucisse, plat d'hiver typique", type: "" },
  { terme: "de bitterbal", definition: "boulette frite servie au comptoir", type: "" },
  { terme: "de mosselen", definition: "moules", type: "" },
  { terme: "de zeevruchten", definition: "fruits de mer", type: "" },
  { terme: "de garnaal", definition: "crevette", type: "" },
  { terme: "het vlees", definition: "viande", type: "" },
  { terme: "de kip", definition: "poulet servi à table", type: "" },
  { terme: "het varkensvlees", definition: "viande de porc", type: "" },
  { terme: "de biefstuk", definition: "steak, tranche de viande grillée", type: "" },
  { terme: "de boterhamworst", definition: "saucisson de sandwich", type: "" },
  { terme: "de rookvlees", definition: "viande fumée sur tranche", type: "" },
  { terme: "de rookworst", definition: "saucisse fumée pour la soupe aux pois", type: "" },
  { terme: "de vis", definition: "poisson, comme aliment", type: "" },
  { terme: "de rijst", definition: "riz", type: "" },
  { terme: "de bonen", definition: "haricots secs ou en sauce", type: "" },
  { terme: "de aardappel", definition: "pomme de terre", type: "" },
  { terme: "de pasta", definition: "pâtes", type: "" },
  { terme: "de groenten", definition: "légumes", type: "" },
  { terme: "de ui", definition: "oignon", type: "" },
  { terme: "de knoflook", definition: "ail", type: "" },
  { terme: "de tomaat", definition: "tomate", type: "" },
  { terme: "de sla", definition: "laitue, salade verte", type: "" },
  { terme: "het fruit", definition: "fruits, au sens d'aliment", type: "" },
  { terme: "de citroen", definition: "citron", type: "" },
  { terme: "de olijfolie", definition: "huile d'olive", type: "" },
  { terme: "het zout", definition: "sel", type: "" },
  { terme: "de peper", definition: "poivre", type: "" },
  { terme: "de suiker", definition: "sucre", type: "" },
  { terme: "het meel", definition: "farine", type: "" },
  { terme: "het ei", definition: "œuf", type: "" },
  { terme: "de boter", definition: "beurre", type: "" },
  { terme: "de kaas", definition: "fromage ; les Pays-Bas en produisent beaucoup de variétés", type: "" },
  { terme: "de room", definition: "crème liquide pour cuisine ou desserts", type: "" },
  { terme: "de saus", definition: "sauce d'accompagnement", type: "" },
  { terme: "de peterselie", definition: "persil frais", type: "" },
  { terme: "de taart", definition: "gâteau ; faux ami : une assiette profonde se dit kom", type: "" },
  { terme: "de fles", definition: "bouteille", type: "" },
  { terme: "de koekenpan", definition: "poêle à frire", type: "" },
  { terme: "de pan", definition: "casserole, marmite", type: "" },
  { terme: "merkwaardig", definition: "bizarre ; à table, difficile qui chipote ; faux ami : remarquable se dit opmerkelijk", type: "" },
  // —— 15 verbes et locutions verbales ——
  { terme: "koken", definition: "cuisiner, préparer à manger", type: "" },
  { terme: "koken in water", definition: "faire cuire dans l'eau bouillante", type: "" },
  { terme: "braden", definition: "rôtir au four", type: "" },
  { terme: "bakken", definition: "frire ou faire cuire à la poêle", type: "" },
  { terme: "grillen", definition: "griller", type: "" },
  { terme: "aanbakken", definition: "faire revenir dans la poêle ; verbe séparable : aan + bakken", type: "" },
  { terme: "schillen", definition: "éplucher, peler", type: "" },
  { terme: "hakken", definition: "hacher menu", type: "" },
  { terme: "roeren", definition: "remuer, mélanger", type: "" },
  { terme: "proeven", definition: "goûter un plat", type: "" },
  { terme: "kruiden", definition: "assaisonner", type: "" },
  { terme: "koken op het vuur", definition: "faire bouillir à feu vif", type: "" },
  { terme: "een paar uur weken", definition: "faire tremper quelques heures", type: "" },
  { terme: "de rekening vragen", definition: "demander l'addition", type: "" },
  { terme: "uit eten gaan", definition: "dîner au restaurant", type: "" },
  // —— 20 expressions ——
  { terme: "brood, brood, kaas, kaas", definition: "dire les choses telles qu'elles sont (litt. pain, pain, fromage, fromage)", type: "expression" },
  { terme: "kinderspel zijn", definition: "être un jeu d'enfant (litt. être un jeu d'enfant)", type: "expression" },
  { terme: "worstjes vullen", definition: "faire du remplissage inutile (litt. remplir des saucissons)", type: "expression" },
  { terme: "de vis uitrekken", definition: "faire traîner les choses en longueur (litt. étirer le poisson)", type: "expression" },
  { terme: "water op de kool gooien", definition: "calmer le jeu (litt. jeter de l'eau sur les choux)", type: "expression" },
  { terme: "huilen over de gemorste melk", definition: "regretter ce qui ne peut plus être changé (litt. pleurer sur le lait renversé)", type: "expression" },
  { terme: "zonder eieren geen omelet bakken", definition: "on n'obtient rien sans sacrifice (litt. on ne fait pas d'omelette sans œufs)", type: "expression" },
  { terme: "aan het spit staan", definition: "être dans de beaux draps (litt. être sur la broche)", type: "expression" },
  { terme: "honger is de beste saus", definition: "quand on a faim, tout semble bon (litt. la faim est la meilleure sauce)", type: "expression" },
  { terme: "het brood eten dat de duivel kneden heeft", definition: "en baver, traverser une période très dure", type: "expression" },
  { terme: "de olie bijt", definition: "être de mauvaise humeur (litt. l'huile pique)", type: "expression" },
  { terme: "water in de mond krijgen", definition: "en avoir l'eau à la bouche", type: "expression" },
  { terme: "om van te smullen", definition: "délicieux, à s'en lécher les doigts", type: "expression" },
  { terme: "als de zoete koek vallen", definition: "tomber à pic, convenir parfaitement", type: "expression" },
  { terme: "de sisser betalen", definition: "payer pour les fautes des autres (litt. payer le soufflet)", type: "expression" },
  { terme: "een hongerige maag krijgen", definition: "avoir l'estomac dans les talons", type: "expression" },
  { terme: "eten als een vos", definition: "manger comme quatre (litt. manger comme un renard)", type: "expression" },
  { terme: "aan de kook gaan", definition: "mettre la main à la pâte en cuisine (litt. se mettre à cuisiner)", type: "expression" },
  { terme: "uit hetzelfde deeg zijn", definition: "être du même acabit, en mauvaise part (litt. être de la même pâte)", type: "expression" },
  { terme: "de kastanjes uit het vuur halen voor iemand anders", definition: "faire faire le sale travail par un autre (litt. tirer les châtaignes du feu pour quelqu'un d'autre)", type: "expression" },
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
XLSX.writeFile(wb, join(__dirname, "pack-12-nourriture-cuisine.xlsx"));