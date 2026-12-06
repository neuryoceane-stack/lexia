/**
 * Pack 14 — Relations & émotions (langue nld).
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
  { terme: "de vriendschap", definition: "amitié", type: "" },
  { terme: "de liefde", definition: "amour", type: "" },
  { terme: "de ouders", definition: "père et mère", type: "" },
  { terme: "de familie", definition: "famille élargie, au-delà du foyer", type: "" },
  { terme: "de broer", definition: "frère", type: "" },
  { terme: "de zus", definition: "sœur", type: "" },
  { terme: "de zoon", definition: "fils", type: "" },
  { terme: "de dochter", definition: "fille", type: "" },
  { terme: "de grootvader", definition: "grand-père", type: "" },
  { terme: "de grootmoeder", definition: "grand-mère", type: "" },
  { terme: "de oom", definition: "oncle", type: "" },
  { terme: "de tante", definition: "tante", type: "" },
  { terme: "de neef", definition: "cousin ou neveu, selon le contexte", type: "" },
  { terme: "de nicht", definition: "cousine ou nièce, selon le contexte", type: "" },
  { terme: "de kleinkind", definition: "petit-enfant", type: "" },
  { terme: "de schoonmoeder", definition: "belle-mère, mère du conjoint", type: "" },
  { terme: "de schoonzoon", definition: "gendre", type: "" },
  { terme: "de schoondochter", definition: "bru", type: "" },
  { terme: "de stiefvader", definition: "beau-père, nouvel époux de la mère", type: "" },
  { terme: "de stiefmoeder", definition: "belle-mère, nouvelle épouse du père", type: "" },
  { terme: "de verloofde", definition: "fiancé ou fiancée", type: "" },
  { terme: "de echtgenoot", definition: "mari", type: "" },
  { terme: "de echtgenote", definition: "épouse", type: "" },
  { terme: "het huwelijk", definition: "mariage", type: "" },
  { terme: "de scheiding", definition: "divorce", type: "" },
  { terme: "de relatiebreuk", definition: "rupture d'un couple", type: "" },
  { terme: "het vertrouwen", definition: "confiance", type: "" },
  { terme: "de jaloezie", definition: "jalousie", type: "" },
  { terme: "de woede", definition: "colère", type: "" },
  { terme: "de angst", definition: "peur", type: "" },
  { terme: "de vreugde", definition: "joie", type: "" },
  { terme: "het verdriet", definition: "tristesse, chagrin", type: "" },
  { terme: "de schaamte", definition: "honte", type: "" },
  { terme: "de hoop", definition: "espoir", type: "" },
  { terme: "de afgunst", definition: "envie, jalousie de ce que possède l'autre", type: "" },
  { terme: "het heimwee", definition: "nostalgie du pays ou du foyer ; faux ami : ce n'est pas un mal du home européen au sens médical", type: "" },
  { terme: "het schuldgevoel", definition: "remords, sentiment de culpabilité", type: "" },
  { terme: "alleen", definition: "seul", type: "" },
  { terme: "gevoelig", definition: "sensible aux émotions ; sensé se dit verstandig", type: "" },
  { terme: "de omhelzing", definition: "étreinte", type: "" },
  { terme: "de kus", definition: "baiser, bise", type: "" },
  { terme: "de handdruk", definition: "poignée de main", type: "" },
  { terme: "de ruzie", definition: "dispute", type: "" },
  { terme: "de excuses", definition: "excuses", type: "" },
  { terme: "het verraad", definition: "trahison", type: "" },
  { terme: "het geheim", definition: "secret", type: "" },
  { terme: "het respect", definition: "respect", type: "" },
  { terme: "de steun", definition: "soutien moral ou pratique", type: "" },
  { terme: "de weduwe", definition: "veuve", type: "" },
  { terme: "de weduwnaar", definition: "veuf", type: "" },
  { terme: "de wees", definition: "orphelin", type: "" },
  { terme: "de schoonouders", definition: "beaux-parents", type: "" },
  { terme: "de vergiffenis", definition: "pardon", type: "" },
  { terme: "het vertrouwensspel", definition: "confidence partagée", type: "" },
  { terme: "de lach", definition: "éclat de rire", type: "" },
  { terme: "de traan", definition: "larme", type: "" },
  { terme: "de glimlach", definition: "sourire", type: "" },
  { terme: "het humeur", definition: "humeur du moment", type: "" },
  { terme: "de teleurstelling", definition: "déception", type: "" },
  { terme: "de trots", definition: "fierté", type: "" },
  { terme: "de tederheid", definition: "tendresse", type: "" },
  { terme: "de partner", definition: "compagnon ou compagne de vie", type: "" },
  { terme: "de vreemdeling", definition: "inconnu, personne hors du cercle", type: "" },
  { terme: "de kennis", definition: "connaissance, pas un ami intime", type: "" },
  { terme: "de schat", definition: "cheri ou chérie ; faux ami : un trésor au sens objet se dit schat ook, le contexte tranche", type: "" },
  // —— 15 verbes et locutions verbales ——
  { terme: "houden van", definition: "aimer quelqu'un", type: "" },
  { terme: "liefhebben", definition: "éprouver de l'affection durable", type: "" },
  { terme: "verliefd worden", definition: "tomber amoureux", type: "" },
  { terme: "het uitmaken", definition: "rompre, pour un couple", type: "" },
  { terme: "ruzië maken", definition: "se disputer", type: "" },
  { terme: "vrede sluiten", definition: "se réconcilier", type: "" },
  { terme: "vertrouwen op", definition: "faire confiance à quelqu'un", type: "" },
  { terme: "boos worden", definition: "se mettre en colère", type: "" },
  { terme: "het zich aanstellen", definition: "le prendre pour soi, se vexer", type: "" },
  { terme: "goed overweg kunnen", definition: "bien s'entendre avec quelqu'un", type: "" },
  { terme: "missen", definition: "manquer à quelqu'un, comme en français", type: "" },
  { terme: "jij zeggen", definition: "tutoyer", type: "" },
  { terme: "u zeggen", definition: "vouvoyer", type: "" },
  { terme: "rekenen op", definition: "compter sur quelqu'un", type: "" },
  { terme: "excuses aanbieden", definition: "présenter des excuses", type: "" },
  // —— 20 expressions ——
  { terme: "smoorverliefd zijn", definition: "être follement amoureux", type: "expression" },
  { terme: "het ijs breken", definition: "détendre une première rencontre", type: "expression" },
  { terme: "vlinders in de buik hebben", definition: "avoir le trac amoureux (litt. des papillons dans le ventre)", type: "expression" },
  { terme: "het hart op de tong hebben", definition: "ne rien cacher de ce qu'on ressent (litt. avoir le cœur sur la langue)", type: "expression" },
  { terme: "op voet van oorlog zijn", definition: "être en froid avec quelqu'un", type: "expression" },
  { terme: "iemand de rug toekeren", definition: "rompre avec quelqu'un, lui tourner le dos", type: "expression" },
  { terme: "de bijl bij het wapen leggen", definition: "enterrer la hache de guerre", type: "expression" },
  { terme: "dikke vrienden", definition: "être inséparables (litt. gros amis)", type: "expression" },
  { terme: "uit het oog, uit het hart", definition: "loin des yeux, loin du cœur", type: "expression" },
  { terme: "iemand op handen dragen", definition: "couvrir quelqu'un d'éloges, le traiter avec une grande affection", type: "expression" },
  { terme: "het hart in de keel hebben", definition: "sentir son cœur battre sous l'émotion", type: "expression" },
  { terme: "op elkaars zenuwen werken", definition: "s'énerver mutuellement sans cesse", type: "expression" },
  { terme: "iemand voor schut zetten", definition: "humilier quelqu'un devant d'autres", type: "expression" },
  { terme: "zo goed als brood", definition: "d'une grande gentillesse (litt. aussi bon que du pain)", type: "expression" },
  { terme: "krokodillentranen huilen", definition: "pleurer des larmes de crocodile", type: "expression" },
  { terme: "zich suf piekeren", definition: "se ronger les sangs", type: "expression" },
  { terme: "bloed is dikker dan water", definition: "les liens du sang passent avant le reste", type: "expression" },
  { terme: "beter alleen dan slecht vergezeld", definition: "mieux vaut être seul qu'en mauvaise compagnie", type: "expression" },
  { terme: "soort zoekt soort", definition: "qui se ressemble s'assemble", type: "expression" },
  { terme: "tussen twee vuren", definition: "être pris entre deux feux dans un conflit", type: "expression" },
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
XLSX.writeFile(wb, join(__dirname, "pack-14-relations-emotions.xlsx"));