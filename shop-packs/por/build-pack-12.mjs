/**
 * Pack 12 — Nourriture & cuisine (langue por).
 * Portugais européen, Acordo Ortográfico. Noms avec l'article défini. Verbes à l'infinitif.
 */
import * as XLSX from "xlsx";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = dirname(fileURLToPath(import.meta.url));

/** @type {{ terme: string; definition: string; type: string }[]} */
const rows = [
  // —— 65 mots du thème ——
  { terme: "a comida", definition: "nourriture ; aussi plat cuisiné", type: "" },
  { terme: "a refeição", definition: "repas, quel que soit le moment de la journée", type: "" },
  { terme: "a culinária", definition: "art culinaire, cuisine d'un pays", type: "" },
  { terme: "o livro de receitas", definition: "livre de cuisine, recueil de recettes", type: "" },
  { terme: "o ingrediente", definition: "ingrédient", type: "" },
  { terme: "o restaurante", definition: "restaurant", type: "" },
  { terme: "a tasca", definition: "petit restaurant populaire et bon marché", type: "" },
  { terme: "a pastelaria", definition: "pâtisserie-café où l'on prend un café et un gâteau", type: "" },
  { terme: "a esplanada", definition: "terrasse de café ; faux ami : pas une esplanade", type: "" },
  { terme: "a ementa", definition: "carte d'un restaurant, liste des plats", type: "" },
  { terme: "o prato do dia", definition: "plat du jour", type: "" },
  { terme: "a dose", definition: "portion servie au restaurant ; meia dose : demi-portion", type: "" },
  { terme: "a entrada", definition: "entrée d'un repas ; aussi entrée d'un bâtiment", type: "" },
  { terme: "o prato principal", definition: "plat principal", type: "" },
  { terme: "a sobremesa", definition: "dessert", type: "" },
  { terme: "o couvert", definition: "pain, beurre et olives posés d'office sur la table et facturés si on y touche", type: "" },
  { terme: "o empregado de mesa", definition: "serveur au restaurant", type: "" },
  { terme: "a gorjeta", definition: "pourboire laissé au serveur", type: "" },
  { terme: "o cozinheiro", definition: "cuisinier", type: "" },
  { terme: "o petisco", definition: "petite assiette à partager, en-cas savoureux", type: "" },
  { terme: "a bica", definition: "expresso, à Lisbonne ; dans le Nord on dit cimbalino", type: "" },
  { terme: "o galão", definition: "café au lait servi dans un grand verre", type: "" },
  { terme: "o pastel de nata", definition: "flan pâtissier portugais en pâte feuilletée", type: "" },
  { terme: "o bacalhau", definition: "morue salée, plat national portugais", type: "" },
  { terme: "a sardinha", definition: "sardine, grillée surtout aux fêtes de juin", type: "" },
  { terme: "o caldo verde", definition: "soupe au chou vert et au chouriço", type: "" },
  { terme: "a francesinha", definition: "sandwich gratiné de Porto, nappé de sauce", type: "" },
  { terme: "o polvo", definition: "poulpe", type: "" },
  { terme: "o marisco", definition: "fruits de mer", type: "" },
  { terme: "o camarão", definition: "crevette", type: "" },
  { terme: "a carne", definition: "viande", type: "" },
  { terme: "o frango", definition: "poulet servi à table", type: "" },
  { terme: "a carne de porco", definition: "viande de porc", type: "" },
  { terme: "o bife", definition: "steak, tranche de viande grillée", type: "" },
  { terme: "o fiambre", definition: "jambon blanc ; le jambon cru se dit presunto", type: "" },
  { terme: "o presunto", definition: "jambon cru", type: "" },
  { terme: "o chouriço", definition: "saucisson fumé au paprika", type: "" },
  { terme: "o peixe", definition: "poisson, comme aliment ou animal", type: "" },
  { terme: "o arroz", definition: "riz", type: "" },
  { terme: "o feijão", definition: "haricots secs", type: "" },
  { terme: "a batata", definition: "pomme de terre", type: "" },
  { terme: "a massa", definition: "pâtes ; aussi pâte à pain ou à gâteau", type: "" },
  { terme: "os legumes", definition: "légumes", type: "" },
  { terme: "a cebola", definition: "oignon", type: "" },
  { terme: "o alho", definition: "ail", type: "" },
  { terme: "o tomate", definition: "tomate", type: "" },
  { terme: "a alface", definition: "laitue, salade verte", type: "" },
  { terme: "a fruta", definition: "fruits, au sens d'aliment", type: "" },
  { terme: "o limão", definition: "citron", type: "" },
  { terme: "o azeite", definition: "huile d'olive ; l'huile végétale se dit óleo", type: "" },
  { terme: "o sal", definition: "sel", type: "" },
  { terme: "a pimenta", definition: "poivre ; faux ami : le piment se dit malagueta", type: "" },
  { terme: "o açúcar", definition: "sucre", type: "" },
  { terme: "a farinha", definition: "farine", type: "" },
  { terme: "o ovo", definition: "œuf", type: "" },
  { terme: "a manteiga", definition: "beurre", type: "" },
  { terme: "o queijo", definition: "fromage", type: "" },
  { terme: "as natas", definition: "crème fraîche liquide", type: "" },
  { terme: "o molho", definition: "sauce d'accompagnement", type: "" },
  { terme: "os coentros", definition: "coriandre fraîche, très utilisée au Portugal", type: "" },
  { terme: "o bolo", definition: "gâteau ; faux ami : un bol se dit tigela", type: "" },
  { terme: "a garrafa", definition: "bouteille ; faux ami : une carafe se dit jarro", type: "" },
  { terme: "a frigideira", definition: "poêle à frire", type: "" },
  { terme: "a panela", definition: "casserole, marmite", type: "" },
  { terme: "esquisito", definition: "bizarre ; aussi difficile à table, qui chipote ; faux ami : exquis se dit delicioso", type: "" },
  // —— 15 verbes et locutions verbales ——
  { terme: "cozinhar", definition: "cuisiner, préparer à manger", type: "" },
  { terme: "cozer", definition: "faire cuire dans l'eau ; à ne pas confondre avec coser, coudre", type: "" },
  { terme: "assar", definition: "rôtir au four ou griller sur la braise", type: "" },
  { terme: "fritar", definition: "frire", type: "" },
  { terme: "grelhar", definition: "griller", type: "" },
  { terme: "refogar", definition: "faire revenir oignon et ail dans l'huile d'olive", type: "" },
  { terme: "descascar", definition: "éplucher, peler", type: "" },
  { terme: "picar", definition: "hacher menu ; aussi piquer", type: "" },
  { terme: "mexer", definition: "remuer, mélanger ; aussi toucher", type: "" },
  { terme: "provar", definition: "goûter un plat ; aussi essayer un vêtement", type: "" },
  { terme: "temperar", definition: "assaisonner", type: "" },
  { terme: "ferver", definition: "bouillir", type: "" },
  { terme: "pôr de molho", definition: "faire tremper (la morue, les haricots secs)", type: "" },
  { terme: "pedir a conta", definition: "demander l'addition", type: "" },
  { terme: "jantar fora", definition: "dîner au restaurant", type: "" },
  // —— 20 expressions ——
  { terme: "pão, pão, queijo, queijo", definition: "dire les choses telles qu'elles sont (litt. pain, pain, fromage, fromage)", type: "expression" },
  { terme: "ser canja", definition: "être un jeu d'enfant (litt. être du bouillon de poule)", type: "expression" },
  { terme: "encher chouriços", definition: "faire du remplissage (litt. remplir des saucissons)", type: "expression" },
  { terme: "fazer render o peixe", definition: "faire traîner les choses en longueur (litt. faire durer le poisson)", type: "expression" },
  { terme: "pôr água na fervura", definition: "calmer le jeu (litt. mettre de l'eau dans ce qui bout)", type: "expression" },
  { terme: "chorar sobre leite derramado", definition: "regretter ce qui ne peut plus être changé (litt. pleurer sur le lait renversé)", type: "expression" },
  { terme: "não se fazem omeletas sem ovos", definition: "on n'obtient rien sans sacrifice (litt. on ne fait pas d'omelette sans œufs)", type: "expression" },
  { terme: "estar feito ao bife", definition: "être dans de beaux draps (litt. être cuit comme un steak)", type: "expression" },
  { terme: "a fome é o melhor tempero", definition: "quand on a faim, tout semble bon (litt. la faim est le meilleur assaisonnement)", type: "expression" },
  { terme: "comer o pão que o diabo amassou", definition: "en baver, traverser une période très dure (litt. manger le pain pétri par le diable)", type: "expression" },
  { terme: "estar com os azeites", definition: "être de mauvaise humeur (litt. être avec les huiles)", type: "expression" },
  { terme: "ficar com água na boca", definition: "en avoir l'eau à la bouche", type: "expression" },
  { terme: "de comer e chorar por mais", definition: "délicieux, à s'en lécher les doigts (litt. à manger et à pleurer pour en avoir plus)", type: "expression" },
  { terme: "cair que nem ginjas", definition: "tomber à pic, convenir parfaitement (litt. tomber comme des griottes)", type: "expression" },
  { terme: "pagar o pato", definition: "payer pour les fautes des autres (litt. payer le canard)", type: "expression" },
  { terme: "ter a barriga a dar horas", definition: "avoir l'estomac dans les talons (litt. avoir le ventre qui sonne les heures)", type: "expression" },
  { terme: "comer como um abade", definition: "manger comme quatre (litt. manger comme un abbé)", type: "expression" },
  { terme: "pôr as mãos na massa", definition: "mettre la main à la pâte", type: "expression" },
  { terme: "ser farinha do mesmo saco", definition: "être du même acabit, en mauvaise part (litt. être de la farine du même sac)", type: "expression" },
  { terme: "tirar as castanhas do lume com a mão do gato", definition: "faire faire le sale travail par un autre (litt. tirer les châtaignes du feu avec la patte du chat)", type: "expression" },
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
