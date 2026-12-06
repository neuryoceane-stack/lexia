/**
 * Pack 5 — Santé & corps (langue nld).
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
  { terme: "de gezondheid", definition: "santé physique et mentale", type: "" },
  { terme: "het lichaam", definition: "corps humain", type: "" },
  { terme: "het hoofd", definition: "tête", type: "" },
  { terme: "de nek", definition: "nuque et cou", type: "" },
  { terme: "de schouder", definition: "épaule", type: "" },
  { terme: "de arm", definition: "bras", type: "" },
  { terme: "de elleboog", definition: "coude", type: "" },
  { terme: "de pols", definition: "poignet ; aussi le pouls au sens médical", type: "" },
  { terme: "de hand", definition: "main", type: "" },
  { terme: "de vinger", definition: "doigt de la main", type: "" },
  { terme: "de rug", definition: "dos", type: "" },
  { terme: "de borst", definition: "poitrine, cage thoracique", type: "" },
  { terme: "de buik", definition: "ventre", type: "" },
  { terme: "het been", definition: "jambe", type: "" },
  { terme: "de knie", definition: "genou", type: "" },
  { terme: "de enkel", definition: "cheville", type: "" },
  { terme: "de voet", definition: "pied", type: "" },
  { terme: "het hart", definition: "cœur, organe qui pompe le sang", type: "" },
  { terme: "de long", definition: "poumon", type: "" },
  { terme: "de maag", definition: "estomac", type: "" },
  { terme: "de lever", definition: "foie", type: "" },
  { terme: "het bot", definition: "os du squelette", type: "" },
  { terme: "de spier", definition: "muscle", type: "" },
  { terme: "de huid", definition: "peau", type: "" },
  { terme: "het bloed", definition: "sang", type: "" },
  { terme: "het symptoom", definition: "symptôme, signe d'une maladie", type: "" },
  { terme: "de pijn", definition: "douleur", type: "" },
  { terme: "de koorts", definition: "fièvre", type: "" },
  { terme: "de hoest", definition: "toux", type: "" },
  { terme: "de verkoudheid", definition: "rhume", type: "" },
  { terme: "de griep", definition: "grippe", type: "" },
  { terme: "de allergie", definition: "allergie", type: "" },
  { terme: "de misselijkheid", definition: "nausée, envie de vomir", type: "" },
  { terme: "de duizeligheid", definition: "étourdissement, vertige", type: "" },
  { terme: "de wond", definition: "plaie, blessure ouverte", type: "" },
  { terme: "de breuk", definition: "fracture d'un os", type: "" },
  { terme: "de brandwond", definition: "brûlure sur la peau", type: "" },
  { terme: "de blauwe plek", definition: "ecchymose, bleu sur la peau", type: "" },
  { terme: "de ziekte", definition: "maladie", type: "" },
  { terme: "de geestelijke gezondheid", definition: "santé mentale, équilibre psychologique", type: "" },
  { terme: "het ziekenhuis", definition: "hôpital", type: "" },
  { terme: "de spoedeisende hulp", definition: "service des urgences d'un hôpital", type: "" },
  { terme: "het gezondheidscentrum", definition: "centre de soins de proximité", type: "" },
  { terme: "de huisarts", definition: "médecin généraliste traitant", type: "" },
  { terme: "de verpleegkundige", definition: "infirmier ou infirmière", type: "" },
  { terme: "het consult", definition: "consultation chez un médecin", type: "" },
  { terme: "de afspraak", definition: "rendez-vous médical fixé à l'avance", type: "" },
  { terme: "de diagnose", definition: "diagnostic posé par le médecin", type: "" },
  { terme: "het doktersrecept", definition: "ordonnance médicale signée par le médecin", type: "" },
  { terme: "de apotheek", definition: "pharmacie", type: "" },
  { terme: "het medicijn", definition: "médicament", type: "" },
  { terme: "de pil", definition: "comprimé", type: "" },
  { terme: "de hoestsiroop", definition: "sirop contre la toux", type: "" },
  { terme: "het vaccin", definition: "vaccin", type: "" },
  { terme: "de injectie", definition: "piqûre, injection", type: "" },
  { terme: "de bloedafname", definition: "prise de sang pour analyse", type: "" },
  { terme: "de röntgenfoto", definition: "radiographie", type: "" },
  { terme: "de operatie", definition: "intervention chirurgicale", type: "" },
  { terme: "de pleister", definition: "pansement adhésif", type: "" },
  { terme: "het gips", definition: "plâtre qui immobilise un membre fracturé", type: "" },
  { terme: "de ambulance", definition: "ambulance", type: "" },
  { terme: "de zorgverzekering", definition: "assurance maladie obligatoire aux Pays-Bas", type: "" },
  { terme: "de slaap", definition: "sommeil", type: "" },
  { terme: "de gezonde voeding", definition: "alimentation saine et équilibrée", type: "" },
  { terme: "de sportschool", definition: "salle de sport, de musculation ou de fitness", type: "" },
  // —— 15 verbes et locutions verbales ——
  { terme: "ziek worden", definition: "tomber malade", type: "" },
  { terme: "pijn doen", definition: "faire mal, pour une partie du corps", type: "" },
  { terme: "hoesten", definition: "tousser", type: "" },
  { terme: "niezen", definition: "éternuer", type: "" },
  { terme: "flauwvallen", definition: "s'évanouir", type: "" },
  { terme: "zich bezeren", definition: "se blesser, se faire mal", type: "" },
  { terme: "zijn arm breken", definition: "se casser le bras", type: "" },
  { terme: "genezen", definition: "guérir, retrouver la santé", type: "" },
  { terme: "behandelen", definition: "soigner un patient ou une maladie", type: "" },
  { terme: "voorschrijven", definition: "prescrire un médicament", type: "" },
  { terme: "een afspraak maken", definition: "prendre rendez-vous chez le médecin", type: "" },
  { terme: "de bloeddruk meten", definition: "prendre la tension artérielle", type: "" },
  { terme: "fit blijven", definition: "rester en forme physique", type: "" },
  { terme: "afvallen", definition: "maigrir, perdre du poids", type: "" },
  { terme: "aankomen", definition: "prendre du poids", type: "" },
  // —— 20 expressions ——
  { terme: "blaken van gezondheid", definition: "rayonner de santé, respirer la santé", type: "expression" },
  { terme: "beter voorkomen dan genezen", definition: "mieux vaut prévenir que guérir", type: "expression" },
  { terme: "lachen is het beste medicijn", definition: "le rire est le meilleur des remèdes", type: "expression" },
  { terme: "geen oog dichtdoen", definition: "ne pas fermer l'œil de la nuit", type: "expression" },
  { terme: "slapen als een roos", definition: "dormir profondément (litt. dormir comme une rose)", type: "expression" },
  { terme: "met één voet in het graf staan", definition: "avoir un pied dans la tombe, être gravement malade", type: "expression" },
  { terme: "de ogen groter zijn dan de maag", definition: "avoir les yeux plus gros que le ventre", type: "expression" },
  { terme: "het kost een rib uit mijn lijf", definition: "ça coûte les yeux de la tête (litt. ça me coûte une côte)", type: "expression" },
  { terme: "met beide benen op de grond staan", definition: "avoir les pieds sur terre, rester réaliste", type: "expression" },
  { terme: "fit als een hoentje", definition: "être en pleine forme (litt. en forme comme une poule)", type: "expression" },
  { terme: "zijn verstand gebruiken", definition: "faire appel à sa raison, ne pas agir à la légère", type: "expression" },
  { terme: "de haren te berge rijzen", definition: "avoir les cheveux qui se dressent de peur ou de stupeur", type: "expression" },
  { terme: "zijn neus optrekken", definition: "faire la moue, montrer sa désapprobation", type: "expression" },
  { terme: "op zijn kop staan", definition: "être sens dessus dessous", type: "expression" },
  { terme: "zijn handen wassen van iets", definition: "s'en laver les mains, refuser toute responsabilité", type: "expression" },
  { terme: "niet lekker in zijn vel zitten", definition: "ne pas être dans son assiette, ne pas se sentir bien", type: "expression" },
  { terme: "gezond als een vis", definition: "être en excellente santé", type: "expression" },
  { terme: "koud zweet uitbreken", definition: "avoir une sueur froide d'angoisse", type: "expression" },
  { terme: "weer op de been zijn", definition: "être remis, avoir repris ses forces", type: "expression" },
  { terme: "de remedie erger dan de kwaal", definition: "le remède est pire que le mal", type: "expression" },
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
XLSX.writeFile(wb, join(__dirname, "pack-05-sante-corps.xlsx"));