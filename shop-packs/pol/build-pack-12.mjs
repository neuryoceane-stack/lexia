/**
 * Pack 12 — Nourriture & cuisine (langue pol).
 * Noms : genre en fin de définition. Verbes à l'infinitif imperfectif.
 */
import * as XLSX from "xlsx";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = dirname(fileURLToPath(import.meta.url));

/** @type {{ terme: string; definition: string; type: string }[]} */
const rows = [
  // —— 65 mots du thème ——
  { terme: "przepis", definition: "recette de cuisine (m.)", type: "" },
  { terme: "składnik", definition: "élément qui entre dans un plat (m.)", type: "" },
  { terme: "mąka", definition: "poudre de blé moulu pour faire du pain ou des gâteaux (ż.)", type: "" },
  { terme: "drożdże", definition: "levure qui fait gonfler la pâte (pl.)", type: "" },
  { terme: "olej", definition: "matière grasse liquide pour cuisiner (m.)", type: "" },
  { terme: "oliwa", definition: "huile d'olive (ż.)", type: "" },
  { terme: "ocet", definition: "liquide acide pour assaisonner ou conserver (m.)", type: "" },
  { terme: "pieprz", definition: "épice piquante moulue sur les plats (m.)", type: "" },
  { terme: "przyprawa", definition: "épice ou herbe qui donne du goût (ż.)", type: "" },
  { terme: "czosnek", definition: "bulbe au goût fort qui parfume les plats (m.)", type: "" },
  { terme: "cebula", definition: "bulbe à pelures qui fait pleurer en le coupant (ż.)", type: "" },
  { terme: "marchewka", definition: "racine orange et croquante (ż.)", type: "" },
  { terme: "pomidor", definition: "tomate (m.)", type: "" },
  { terme: "ogórek", definition: "concombre ; en conserve, cornichon (m.)", type: "" },
  { terme: "sałata", definition: "laitue ; faux ami : la salade composée se dit sałatka (ż.)", type: "" },
  { terme: "papryka", definition: "poivron ; aussi poudre de paprika (ż.)", type: "" },
  { terme: "grzyb", definition: "champignon que l'on ramasse en forêt (m.)", type: "" },
  { terme: "kapusta", definition: "chou, très présent dans la cuisine polonaise (ż.)", type: "" },
  { terme: "burak", definition: "betterave rouge (m.)", type: "" },
  { terme: "jabłko", definition: "pomme (n.)", type: "" },
  { terme: "gruszka", definition: "poire (ż.)", type: "" },
  { terme: "banan", definition: "fruit jaune et allongé aux tropiques (m.)", type: "" },
  { terme: "cytryna", definition: "citron (ż.)", type: "" },
  { terme: "truskawka", definition: "fraise (ż.)", type: "" },
  { terme: "malina", definition: "framboise (ż.)", type: "" },
  { terme: "pomarańcza", definition: "orange (ż.)", type: "" },
  { terme: "mięso", definition: "chair d'animal que l'on cuisine (n.)", type: "" },
  { terme: "kurczak", definition: "poulet (m.)", type: "" },
  { terme: "wieprzowina", definition: "viande de porc (ż.)", type: "" },
  { terme: "wołowina", definition: "viande de bœuf (ż.)", type: "" },
  { terme: "kiełbasa", definition: "saucisse ou saucisson de viande hachée (ż.)", type: "" },
  { terme: "szynka", definition: "jambon (ż.)", type: "" },
  { terme: "ryba", definition: "poisson que l'on cuisine ou que l'on pêche (ż.)", type: "" },
  { terme: "jogurt", definition: "lait fermenté crémeux (m.)", type: "" },
  { terme: "śmietana", definition: "crème épaisse du lait, souvent aigrelette (ż.)", type: "" },
  { terme: "twaróg", definition: "fromage blanc égoutté (m.)", type: "" },
  { terme: "pierogi", definition: "raviolis polonais farcis de viande, de chou ou de fromage (pl.)", type: "" },
  { terme: "naleśnik", definition: "crêpe fine, sucrée ou salée (m.)", type: "" },
  { terme: "kotlet", definition: "escalope ou côtelette panée (m.)", type: "" },
  { terme: "bigos", definition: "ragoût polonais de chou et de viandes (m.)", type: "" },
  { terme: "barszcz", definition: "soupe de betterave rouge (m.)", type: "" },
  { terme: "kanapka", definition: "sandwich ; faux ami : kanapa désigne un canapé (ż.)", type: "" },
  { terme: "sałatka", definition: "plat froid de légumes ou de fruits coupés, salade composée (ż.)", type: "" },
  { terme: "tort", definition: "grand gâteau de fête à étages (m.)", type: "" },
  { terme: "ciasto", definition: "gâteau, ou pâte à pain ou à tarte (n.)", type: "" },
  { terme: "ciastko", definition: "petit gâteau sec, biscuit (n.)", type: "" },
  { terme: "czekolada", definition: "friandise brune à base de cacao (ż.)", type: "" },
  { terme: "lody", definition: "crème glacée (pl.)", type: "" },
  { terme: "miód", definition: "substance sucrée fabriquée par les abeilles (m.)", type: "" },
  { terme: "sok", definition: "boisson tirée de fruits ou de légumes pressés (m.)", type: "" },
  { terme: "piwo", definition: "boisson alcoolisée à base d'orge et de houblon (n.)", type: "" },
  { terme: "wino", definition: "boisson alcoolisée tirée du raisin (n.)", type: "" },
  { terme: "garnek", definition: "récipient profond pour faire bouillir ou mijoter (m.)", type: "" },
  { terme: "patelnia", definition: "poêle plate pour faire revenir ou frire (ż.)", type: "" },
  { terme: "piekarnik", definition: "four qui cuit les plats (m.)", type: "" },
  { terme: "widelec", definition: "couvert à dents pour piquer les aliments (m.)", type: "" },
  { terme: "łyżka", definition: "couvert creux pour manger la soupe (ż.)", type: "" },
  { terme: "szklanka", definition: "verre à boire (ż.)", type: "" },
  { terme: "miska", definition: "récipient rond et creux, bol ou saladier (ż.)", type: "" },
  { terme: "kelner", definition: "serveur qui sert les clients au restaurant (m.)", type: "" },
  { terme: "restauracja", definition: "établissement où l'on mange sur place (ż.)", type: "" },
  { terme: "menu", definition: "carte qui liste les plats proposés (n.)", type: "" },
  { terme: "rachunek", definition: "addition que le client règle ; aussi calcul (m.)", type: "" },
  { terme: "napiwek", definition: "pourboire laissé au serveur (m.)", type: "" },
  { terme: "smak", definition: "sensation qu'un aliment laisse en bouche, goût (m.)", type: "" },
  // —— 15 verbes et locutions verbales ——
  { terme: "piec", definition: "cuire au four un pain ou un gâteau (dokonany : upiec)", type: "" },
  { terme: "kroić", definition: "couper en morceaux ou en tranches (dokonany : pokroić)", type: "" },
  { terme: "mieszać", definition: "remuer un mélange avec une cuillère (dokonany : zmieszać)", type: "" },
  { terme: "dodawać", definition: "ajouter un ingrédient à la préparation (dokonany : dodać)", type: "" },
  { terme: "obierać", definition: "ôter la peau d'un fruit ou d'un légume (dokonany : obrać)", type: "" },
  { terme: "solić", definition: "assaisonner avec du sel (dokonany : posolić)", type: "" },
  { terme: "doprawiać", definition: "relever un plat avec des épices (dokonany : doprawić)", type: "" },
  { terme: "podawać", definition: "présenter un plat à table (dokonany : podać)", type: "" },
  { terme: "zamawiać", definition: "commander un plat ou une boisson (dokonany : zamówić)", type: "" },
  { terme: "pić", definition: "avaler un liquide (dokonany : wypić)", type: "" },
  { terme: "smakować", definition: "avoir bon goût, plaire au palais (dokonany : posmakować)", type: "" },
  { terme: "dusić", definition: "cuire à feu doux et à couvert, mijoter (dokonany : udusić)", type: "" },
  { terme: "kosztować", definition: "goûter un plat (dokonany : skosztować) ; signifie aussi coûter", type: "" },
  { terme: "parzyć", definition: "faire infuser du thé ou du café avec de l'eau chaude (dokonany : zaparzyć)", type: "" },
  { terme: "zagniatać", definition: "travailler une pâte avec les mains (dokonany : zagnieść)", type: "" },
  // —— 20 expressions ——
  { terme: "głodny jak wilk", definition: "avoir très faim (litt. affamé comme un loup)", type: "expression" },
  { terme: "rozchodzić się jak ciepłe bułeczki", definition: "se vendre très vite et en grande quantité (litt. partir comme des petits pains chauds)", type: "expression" },
  { terme: "kawa na ławę", definition: "dire les choses crûment et sans détour (litt. le café sur le banc)", type: "expression" },
  { terme: "wtrącać swoje trzy grosze", definition: "donner son avis sans que personne l'ait demandé (litt. y mettre ses trois sous)", type: "expression" },
  { terme: "zjeść z kimś beczkę soli", definition: "connaître quelqu'un à fond après des années passées ensemble (litt. manger un tonneau de sel avec lui)", type: "expression" },
  { terme: "łakomy kąsek", definition: "chose très convoitée, belle occasion (litt. morceau gourmand)", type: "expression" },
  { terme: "kisić się we własnym sosie", definition: "rester entre soi, sans ouverture sur l'extérieur (litt. mariner dans son propre jus)", type: "expression" },
  { terme: "gorący kartofel", definition: "affaire embarrassante dont personne ne veut s'occuper (litt. pomme de terre brûlante)", type: "expression" },
  { terme: "nie dla psa kiełbasa", definition: "ce qui est bon ne revient pas à n'importe qui (litt. la saucisse n'est pas pour le chien)", type: "expression" },
  { terme: "zarabiać na chleb", definition: "gagner de quoi vivre (litt. gagner son pain)", type: "expression" },
  { terme: "pozjadać wszystkie rozumy", definition: "se croire plus savant que tout le monde (litt. avoir mangé toute la raison)", type: "expression" },
  { terme: "bułka z masłem", definition: "chose d'une grande facilité (litt. petit pain au beurre)", type: "expression" },
  { terme: "mieć mleko pod nosem", definition: "être trop jeune et inexpérimenté pour parler (litt. avoir encore du lait sous le nez)", type: "expression" },
  { terme: "czerwony jak burak", definition: "rouge de honte ou de gêne (litt. rouge comme une betterave)", type: "expression" },
  { terme: "nawarzyć piwa", definition: "provoquer des ennuis dont on devra assumer les suites (litt. brasser de la bière)", type: "expression" },
  { terme: "wycisnąć jak cytrynę", definition: "exploiter quelqu'un jusqu'au bout (litt. presser comme un citron)", type: "expression" },
  { terme: "być solą w oku", definition: "déranger fortement quelqu'un par sa seule présence (litt. être du sel dans l'œil)", type: "expression" },
  { terme: "piec dwie pieczenie przy jednym ogniu", definition: "atteindre deux buts avec une seule action (litt. rôtir deux viandes sur un seul feu)", type: "expression" },
  { terme: "podać na tacy", definition: "offrir sans aucun effort à fournir (litt. servir sur un plateau)", type: "expression" },
  { terme: "podgrzewać atmosferę", definition: "faire monter la tension ou l'enthousiasme (litt. réchauffer l'ambiance)", type: "expression" },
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
