/**
 * Pack 8 — Études & école (langue nld).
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
  { terme: "de school", definition: "établissement scolaire", type: "" },
  { terme: "het klaslokaal", definition: "salle de classe", type: "" },
  { terme: "de middelbare school", definition: "enseignement secondaire, équivalent du collège-lycée", type: "" },
  { terme: "het eindexamen", definition: "examen final du secondaire aux Pays-Bas", type: "" },
  { terme: "het mondeling", definition: "épreuve orale devant le professeur", type: "" },
  { terme: "de schriftelijke overhoring", definition: "contrôle écrit en classe", type: "" },
  { terme: "het huiswerk", definition: "devoirs à faire à la maison", type: "" },
  { terme: "voldoende", definition: "note suffisante, au-dessus de la moyenne", type: "" },
  { terme: "onvoldoende", definition: "note insuffisante, en dessous de la moyenne", type: "" },
  { terme: "het rapport", definition: "bulletin scolaire trimestriel", type: "" },
  { terme: "het cijfer", definition: "note chiffrée ; niet cijfer, de chiffre", type: "" },
  { terme: "het gemiddelde", definition: "moyenne des notes", type: "" },
  { terme: "het klassenregister", definition: "cahier d'appel et de notes du professeur", type: "" },
  { terme: "de conciërge", definition: "personnel d'entretien dans une école", type: "" },
  { terme: "de toets", definition: "contrôle, test écrit ou oral", type: "" },
  { terme: "de leraar", definition: "enseignant du secondaire", type: "" },
  { terme: "het vak", definition: "matière scolaire enseignée", type: "" },
  { terme: "de bankgenoot", definition: "camarade assis à la même table", type: "" },
  { terme: "de bijles", definition: "cours particulier de soutien", type: "" },
  { terme: "de leerachterstand", definition: "retard scolaire à rattraper", type: "" },
  { terme: "de universiteit", definition: "université", type: "" },
  { terme: "het diploma", definition: "diplôme de fin d'études", type: "" },
  { terme: "de master", definition: "diplôme de master, deuxième cycle", type: "" },
  { terme: "het semester", definition: "semestre universitaire", type: "" },
  { terme: "de les", definition: "cours, heure de classe", type: "" },
  { terme: "de pauze", definition: "récréation entre deux cours", type: "" },
  { terme: "de rugzak", definition: "sac à dos d'écolier", type: "" },
  { terme: "de pen", definition: "stylo", type: "" },
  { terme: "het schrift", definition: "cahier d'écolier", type: "" },
  { terme: "het potlood", definition: "crayon à papier", type: "" },
  { terme: "het schoolbord", definition: "tableau noir ou blanc en classe", type: "" },
  { terme: "het krijt", definition: "craie pour écrire au tableau", type: "" },
  { terme: "het tentamen", definition: "examen écrit à l'université", type: "" },
  { terme: "het examengesprek", definition: "oral final d'un examen", type: "" },
  { terme: "de beurs", definition: "bourse d'études", type: "" },
  { terme: "de bibliotheek", definition: "bibliothèque où l'on emprunte des livres", type: "" },
  { terme: "de boekwinkel", definition: "librairie ; pas une bibliothèque d'emprunt", type: "" },
  { terme: "de rector", definition: "chef d'établissement scolaire", type: "" },
  { terme: "de klassenvergadering", definition: "conseil de classe", type: "" },
  { terme: "het schooluitje", definition: "sortie scolaire, voyage de classe", type: "" },
  { terme: "de studiekeuze", definition: "choix d'une filière d'études", type: "" },
  { terme: "de faculteit", definition: "faculté universitaire", type: "" },
  { terme: "de student", definition: "étudiant à l'université", type: "" },
  { terme: "de inschrijving", definition: "inscription dans un établissement", type: "" },
  { terme: "het collegegeld", definition: "frais de scolarité universitaires", type: "" },
  { terme: "de samenvatting", definition: "résumé d'un cours ou d'un chapitre", type: "" },
  { terme: "het essay", definition: "dissertation ou rédaction argumentative", type: "" },
  { terme: "de vertaling", definition: "exercice de traduction", type: "" },
  { terme: "de versie", definition: "exercice de version, texte à traduire en néerlandais", type: "" },
  { terme: "het dictee", definition: "dictée", type: "" },
  { terme: "het studiepunt", definition: "crédit ECTS validé à l'université", type: "" },
  { terme: "de schoolbel", definition: "sonnerie qui marque le début ou la fin des cours", type: "" },
  { terme: "het gedrag", definition: "comportement de l'élève noté au bulletin", type: "" },
  { terme: "het practicumlokaal", definition: "salle de travaux pratiques", type: "" },
  { terme: "het rooster", definition: "emploi du temps de la semaine", type: "" },
  { terme: "het werkstuk", definition: "dossier ou exposé à rendre", type: "" },
  { terme: "de presentatie", definition: "exposé oral devant la classe", type: "" },
  { terme: "de klasgenoot", definition: "camarade de classe", type: "" },
  { terme: "de juf", definition: "institutrice de l'école primaire", type: "" },
  { terme: "het woordenboek", definition: "dictionnaire", type: "" },
  { terme: "het etui", definition: "trousse à stylos", type: "" },
  { terme: "de inhaalles", definition: "cours de rattrapage", type: "" },
  { terme: "het leerlingvolgsysteem", definition: "registre numérique des notes et absences", type: "" },
  { terme: "de scholier", definition: "élève du secondaire", type: "" },
  { terme: "de mentor", definition: "professeur principal qui suit une classe", type: "" },
  // —— 15 verbes et locutions verbales ——
  { terme: "studeren", definition: "étudier, travailler ses cours", type: "" },
  { terme: "herhalen", definition: "réviser avant un contrôle", type: "" },
  { terme: "een examen afleggen", definition: "passer une épreuve", type: "" },
  { terme: "zakken", definition: "échouer à un examen ou redoubler", type: "" },
  { terme: "overgaan", definition: "être admis dans la classe supérieure", type: "" },
  { terme: "zich inschrijven", definition: "s'inscrire à un cours ou une université", type: "" },
  { terme: "spieken", definition: "tricher en copiant sur un camarade", type: "" },
  { terme: "aantekeningen maken", definition: "prendre des notes en cours", type: "" },
  { terme: "een opdracht inleveren", definition: "rendre un devoir à rendre", type: "" },
  { terme: "ondervragen", definition: "interroger un élève à l'oral", type: "" },
  { terme: "zijn hand opsteken", definition: "lever la main pour prendre la parole", type: "" },
  { terme: "spijbelen", definition: "sécher les cours", type: "" },
  { terme: "afstuderen", definition: "obtenir son diplôme universitaire", type: "" },
  { terme: "het jaar overdoen", definition: "redoubler une année scolaire", type: "" },
  { terme: "zich concentreren", definition: "se concentrer sur sa leçon", type: "" },
  // —— 20 expressions ——
  { terme: "op zijn duimpje kennen", definition: "maîtriser un sujet parfaitement", type: "expression" },
  { terme: "ergens anders met zijn hoofd zijn", definition: "être distrait, penser à autre chose qu'aux cours", type: "expression" },
  { terme: "geen jota begrijpen", definition: "ne rien comprendre du tout", type: "expression" },
  { terme: "een pluim op je hoed verdienen", definition: "mériter les félicitations pour un travail réussi", type: "expression" },
  { terme: "een lesje leren", definition: "recevoir une leçon salutaire (litt. apprendre une petite leçon)", type: "expression" },
  { terme: "wie vroeg opstaat vindt het meeste", definition: "se lever tôt permet d'accomplir davantage", type: "expression" },
  { terme: "met vlag en wimpel slagen", definition: "réussir haut la main (litt. passer avec fanions et fanfreluches)", type: "expression" },
  { terme: "de draad kwijtraken", definition: "perdre le fil de son raisonnement", type: "expression" },
  { terme: "een topper zijn", definition: "exceller dans un domaine scolaire", type: "expression" },
  { terme: "een ramp zijn in", definition: "être très faible dans une matière", type: "expression" },
  { terme: "een hart onder de riem steken", definition: "encourager quelqu'un au moment décisif", type: "expression" },
  { terme: "iets in zijn hoofd stampen", definition: "mémoriser par répétition (litt. taper quelque chose dans sa tête)", type: "expression" },
  { terme: "een black-out hebben", definition: "avoir un trou de mémoire au moment crucial", type: "expression" },
  { terme: "zwart op wit hebben", definition: "avoir une obligation clairement fixée par écrit", type: "expression" },
  { terme: "de neus in de boeken steken", definition: "étudier avec sérieux (litt. planter le nez dans les livres)", type: "expression" },
  { terme: "weer op schoolbanken zitten", definition: "reprendre des études après une pause", type: "expression" },
  { terme: "van fouten leert men", definition: "on progresse grâce à ses erreurs", type: "expression" },
  { terme: "beter laat dan nooit", definition: "mieux vaut tard que jamais", type: "expression" },
  { terme: "in het diepe worden gegooid", definition: "être lancé dans une tâche sans préparation", type: "expression" },
  { terme: "de boeken induiken", definition: "se plonger dans les révisions", type: "expression" },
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
XLSX.writeFile(wb, join(__dirname, "pack-08-etudes-ecole.xlsx"));