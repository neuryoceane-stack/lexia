/**
 * Pack 7 — Vie quotidienne (langue nld).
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
  { terme: "het huis", definition: "maison, logement où l'on habite", type: "" },
  { terme: "het appartement", definition: "appartement dans un immeuble", type: "" },
  { terme: "de huur", definition: "loyer mensuel d'un logement", type: "" },
  { terme: "de rekening", definition: "facture d'électricité, de gaz ou d'eau", type: "" },
  { terme: "de sleutel", definition: "clé qui ouvre une serrure", type: "" },
  { terme: "het slot", definition: "serrure, mécanisme de fermeture", type: "" },
  { terme: "de deur", definition: "porte d'entrée ou de pièce", type: "" },
  { terme: "de deurbel", definition: "sonnette à la porte", type: "" },
  { terme: "de trap", definition: "escalier intérieur", type: "" },
  { terme: "de lift", definition: "ascenseur", type: "" },
  { terme: "de bank", definition: "canapé du salon", type: "" },
  { terme: "het bed", definition: "lit", type: "" },
  { terme: "het kussen", definition: "oreiller", type: "" },
  { terme: "het laken", definition: "drap de lit", type: "" },
  { terme: "de handdoek", definition: "serviette de toilette ou de bain", type: "" },
  { terme: "het bad", definition: "baignoire ou le fait de prendre un bain", type: "" },
  { terme: "de douche", definition: "douche, installation ou séance sous l'eau", type: "" },
  { terme: "de kraan", definition: "robinet, pas un animal", type: "" },
  { terme: "de wastafel", definition: "lavabo de salle de bain", type: "" },
  { terme: "de zeep", definition: "savon", type: "" },
  { terme: "de borstel", definition: "brosse à cheveux ou à dents", type: "" },
  { terme: "de spiegel", definition: "miroir", type: "" },
  { terme: "de prullenbak", definition: "poubelle d'intérieur", type: "" },
  { terme: "de plank", definition: "étagère murale", type: "" },
  { terme: "de la", definition: "tiroir d'un meuble", type: "" },
  { terme: "de koelkast", definition: "réfrigérateur", type: "" },
  { terme: "de oven", definition: "four de cuisine", type: "" },
  { terme: "de braadpan", definition: "poêle à frire profonde avec couvercle", type: "" },
  { terme: "de steelpan", definition: "casserole à long manche", type: "" },
  { terme: "het bord", definition: "assiette", type: "" },
  { terme: "de mok", definition: "mug, grande tasse à anse", type: "" },
  { terme: "de vork", definition: "fourchette", type: "" },
  { terme: "het mes", definition: "couteau de table", type: "" },
  { terme: "de lepel", definition: "cuillère", type: "" },
  { terme: "het ontbijt", definition: "petit-déjeuner", type: "" },
  { terme: "de lunch", definition: "déjeuner du midi", type: "" },
  { terme: "het tussendoortje", definition: "en-cas entre les repas", type: "" },
  { terme: "het avondeten", definition: "dîner du soir", type: "" },
  { terme: "de boodschappen", definition: "courses alimentaires à faire", type: "" },
  { terme: "het huishouden", definition: "tâches ménagères du foyer", type: "" },
  { terme: "de was", definition: "linge à laver", type: "" },
  { terme: "het strijken", definition: "repassage du linge", type: "" },
  { terme: "de stofzuiger", definition: "aspirateur", type: "" },
  { terme: "opgeruimd", definition: "rangé, en ordre", type: "" },
  { terme: "de rommel", definition: "désordre, fouillis", type: "" },
  { terme: "de gewoonte", definition: "habitude quotidienne", type: "" },
  { terme: "het dagelijks leven", definition: "train-train de la vie de tous les jours", type: "" },
  { terme: "de buurman", definition: "voisin d'à côté", type: "" },
  { terme: "de verhuurder", definition: "propriétaire qui loue un logement", type: "" },
  { terme: "de huurder", definition: "locataire qui paie un loyer", type: "" },
  { terme: "de klusjes", definition: "petits travaux et tâches domestiques", type: "" },
  { terme: "de wachtrij", definition: "file d'attente", type: "" },
  { terme: "de portemonnee", definition: "porte-monnaie", type: "" },
  { terme: "de kassabon", definition: "ticket de caisse", type: "" },
  { terme: "de korting", definition: "réduction sur un prix en magasin", type: "" },
  { terme: "de nutsvoorzieningen", definition: "abonnements d'eau, de gaz et d'électricité", type: "" },
  { terme: "het dutje", definition: "petite sieste", type: "" },
  { terme: "de magnetron", definition: "four à micro-ondes", type: "" },
  { terme: "de vaatwasser", definition: "lave-vaisselle", type: "" },
  { terme: "het wasmiddel", definition: "lessive pour le linge", type: "" },
  { terme: "de ophaaldag", definition: "jour de passage des éboueurs", type: "" },
  { terme: "de servicekosten", definition: "charges de copropriété", type: "" },
  { terme: "de huisgenoot", definition: "colocataire sous le même toit", type: "" },
  { terme: "het gordijn", definition: "rideau à la fenêtre", type: "" },
  { terme: "de intercom", definition: "interphone d'immeuble", type: "" },
  // —— 15 verbes et locutions verbales ——
  { terme: "opruimen", definition: "ranger une pièce", type: "" },
  { terme: "de afwas doen", definition: "faire la vaisselle", type: "" },
  { terme: "de was ophangen", definition: "étendre le linge humide", type: "" },
  { terme: "verhuizen", definition: "déménager ses meubles et affaires", type: "" },
  { terme: "intrekken", definition: "emménager dans un nouveau logement", type: "" },
  { terme: "afsluiten", definition: "fermer à clé ou verrouiller", type: "" },
  { terme: "het licht aandoen", definition: "allumer la lumière", type: "" },
  { terme: "het licht uitdoen", definition: "éteindre la lumière", type: "" },
  { terme: "opzij zetten", definition: "mettre de côté pour plus tard", type: "" },
  { terme: "meenemen", definition: "emporter avec soi ; verbe séparable : mee + nemen", type: "" },
  { terme: "drogen", definition: "sécher le linge ou une surface", type: "" },
  { terme: "afstoffen", definition: "épousseter les meubles", type: "" },
  { terme: "douchen", definition: "prendre une douche", type: "" },
  { terme: "de tafel dekken", definition: "mettre le couvert sur la table", type: "" },
  { terme: "de tafel afruimen", definition: "débarrasser la table après le repas", type: "" },
  // —— 20 expressions ——
  { terme: "thuis is het fijnst", definition: "on n'est nulle part aussi bien que chez soi", type: "expression" },
  { terme: "leven en laten leven", definition: "laisser chacun vivre à sa façon", type: "expression" },
  { terme: "duimen draaien", definition: "se tourner les pouces, ne rien faire", type: "expression" },
  { terme: "achter de geraniums zitten", definition: "mener une vie tranquille, un peu en marge", type: "expression" },
  { terme: "zijn eigen nest bevuilen", definition: "nuire au milieu dont on fait partie", type: "expression" },
  { terme: "vroeg uit de veren zijn", definition: "être matinal (litt. sortir tôt des plumes)", type: "expression" },
  { terme: "met de kippen op stok gaan", definition: "se coucher très tôt", type: "expression" },
  { terme: "het huis op stelten zetten", definition: "bouleverser le quotidien du foyer (litt. mettre la maison sens dessus dessous)", type: "expression" },
  { terme: "de rekening betalen", definition: "subir les conséquences à la place d'un autre", type: "expression" },
  { terme: "iets onder het tapijt vegen", definition: "cacher un problème embarrassant", type: "expression" },
  { terme: "het geld door de ramen gooien", definition: "dépenser sans compter", type: "expression" },
  { terme: "met de pet rond gaan", definition: "partager les frais entre les participants", type: "expression" },
  { terme: "het huishouden op een draadje houden", definition: "à peine joindre les deux bouts à la maison (litt. tenir le ménage sur un fil)", type: "expression" },
  { terme: "van huis en haard gerukt zijn", definition: "être arraché à son foyer et à ses repères", type: "expression" },
  { terme: "vol als een ei", definition: "être repu, plein à craquer", type: "expression" },
  { terme: "over de schreef gaan", definition: "aller trop loin, dépasser les bornes", type: "expression" },
  { terme: "wortels schieten", definition: "s'installer durablement quelque part", type: "expression" },
  { terme: "huisje boompje beestje", definition: "petit train-train paisible de la vie de couple", type: "expression" },
  { terme: "de ochtendstond heeft goud in de mond", definition: "le matin est le moment le plus productif", type: "expression" },
  { terme: "met het verkeerde been uit bed stappen", definition: "se lever de mauvaise humeur", type: "expression" },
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
XLSX.writeFile(wb, join(__dirname, "pack-07-vie-quotidienne.xlsx"));