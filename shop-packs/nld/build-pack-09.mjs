/**
 * Pack 9 — Technologie & sciences (langue nld).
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
  { terme: "de technologie", definition: "technologie, ensemble des techniques modernes", type: "" },
  { terme: "de informatica", definition: "informatique", type: "" },
  { terme: "de computer", definition: "ordinateur de bureau", type: "" },
  { terme: "de laptop", definition: "ordinateur portable", type: "" },
  { terme: "de tablet", definition: "tablette tactile", type: "" },
  { terme: "het toetsenbord", definition: "clavier d'ordinateur", type: "" },
  { terme: "de muis", definition: "souris d'ordinateur ; désigne aussi l'animal", type: "" },
  { terme: "de printer", definition: "imprimante", type: "" },
  { terme: "het bestand", definition: "fichier informatique", type: "" },
  { terme: "de usb-stick", definition: "clé USB", type: "" },
  { terme: "de harde schijf", definition: "disque dur", type: "" },
  { terme: "het geheugen", definition: "mémoire vive ou de stockage d'un appareil", type: "" },
  { terme: "de processor", definition: "processeur, puce qui exécute les calculs", type: "" },
  { terme: "het programma", definition: "logiciel ; désigne aussi une émission de télévision", type: "" },
  { terme: "het besturingssysteem", definition: "système d'exploitation", type: "" },
  { terme: "het internet", definition: "internet, réseau mondial", type: "" },
  { terme: "het netwerk", definition: "réseau qui relie des appareils", type: "" },
  { terme: "de wifi", definition: "connexion sans fil", type: "" },
  { terme: "de server", definition: "serveur informatique", type: "" },
  { terme: "de website", definition: "site internet", type: "" },
  { terme: "de browser", definition: "navigateur web", type: "" },
  { terme: "de e-mail", definition: "courrier électronique", type: "" },
  { terme: "de bijlage", definition: "pièce jointe d'un message", type: "" },
  { terme: "de gegevens", definition: "données numériques", type: "" },
  { terme: "de database", definition: "base de données", type: "" },
  { terme: "de cloud", definition: "stockage en ligne ; au sens propre, un nuage", type: "" },
  { terme: "de update", definition: "mise à jour d'un logiciel", type: "" },
  { terme: "de storing", definition: "panne d'un appareil ou d'un réseau", type: "" },
  { terme: "het computervirus", definition: "virus informatique", type: "" },
  { terme: "de hacker", definition: "pirate informatique", type: "" },
  { terme: "de cyberveiligheid", definition: "cybersécurité", type: "" },
  { terme: "de kunstmatige intelligentie", definition: "intelligence artificielle", type: "" },
  { terme: "de robot", definition: "robot", type: "" },
  { terme: "de programmeur", definition: "développeur, programmeur", type: "" },
  { terme: "de broncode", definition: "code source d'un programme", type: "" },
  { terme: "de batterij", definition: "batterie d'un appareil", type: "" },
  { terme: "de oplader", definition: "chargeur", type: "" },
  { terme: "het stopcontact", definition: "prise électrique murale", type: "" },
  { terme: "de kabel", definition: "câble de branchement", type: "" },
  { terme: "de koptelefoon", definition: "casque audio", type: "" },
  { terme: "de glasvezel", definition: "fibre optique", type: "" },
  { terme: "het aanraakscherm", definition: "écran tactile", type: "" },
  { terme: "de ingenieur", definition: "ingénieur", type: "" },
  { terme: "de wetenschap", definition: "science, savoir systématique ; faux ami : wetenschappelijk veut dire scientifique, pas artistique", type: "" },
  { terme: "de wetenschapper", definition: "scientifique, chercheur", type: "" },
  { terme: "de onderzoeker", definition: "chercheur en laboratoire ; pas un enquêteur de police", type: "" },
  { terme: "het onderzoek", definition: "recherche scientifique", type: "" },
  { terme: "het laboratorium", definition: "laboratoire", type: "" },
  { terme: "het experiment", definition: "expérience scientifique", type: "" },
  { terme: "de hypothese", definition: "hypothèse", type: "" },
  { terme: "de ontdekking", definition: "découverte scientifique", type: "" },
  { terme: "de uitvinding", definition: "invention", type: "" },
  { terme: "de theorie", definition: "théorie scientifique", type: "" },
  { terme: "de natuurkunde", definition: "physique, science de la matière et de l'énergie", type: "" },
  { terme: "de scheikunde", definition: "chimie", type: "" },
  { terme: "de biologie", definition: "biologie, science du vivant", type: "" },
  { terme: "de microscoop", definition: "microscope", type: "" },
  { terme: "de telescoop", definition: "télescope", type: "" },
  { terme: "het atoom", definition: "atome", type: "" },
  { terme: "het molecuul", definition: "molécule", type: "" },
  { terme: "de cel", definition: "cellule d'un être vivant", type: "" },
  { terme: "het dna", definition: "ADN", type: "" },
  { terme: "de zwaartekracht", definition: "gravité, force d'attraction", type: "" },
  { terme: "de satelliet", definition: "satellite artificiel ou naturel", type: "" },
  { terme: "de raket", definition: "fusée spatiale ou missile", type: "" },
  // —— 15 verbes et locutions verbales ——
  { terme: "aanzetten", definition: "allumer un appareil ; verbe séparable : aan + zetten", type: "" },
  { terme: "installeren", definition: "installer un logiciel ou un appareil", type: "" },
  { terme: "bijwerken", definition: "mettre à jour ; verbe séparable : bij + werken", type: "" },
  { terme: "opslaan", definition: "enregistrer un fichier ; verbe séparable : op + slaan", type: "" },
  { terme: "afdrukken", definition: "imprimer ; verbe séparable : af + drukken", type: "" },
  { terme: "scannen", definition: "numériser un document", type: "" },
  { terme: "klikken", definition: "cliquer avec la souris", type: "" },
  { terme: "op het internet surfen", definition: "naviguer sur internet", type: "" },
  { terme: "informatie zoeken", definition: "rechercher une information en ligne", type: "" },
  { terme: "programmeren", definition: "écrire du code informatique", type: "" },
  { terme: "uitvinden", definition: "inventer", type: "" },
  { terme: "ontdekken", definition: "découvrir", type: "" },
  { terme: "onderzoek doen", definition: "mener une recherche scientifique", type: "" },
  { terme: "meten", definition: "mesurer une grandeur", type: "" },
  { terme: "kapotgaan", definition: "tomber en panne ; verbe séparable : kapot + gaan", type: "" },
  // —— 20 expressions ——
  { terme: "een schroefje los hebben", definition: "être un peu fou (litt. avoir une vis desserrée)", type: "expression" },
  { terme: "er gaat een lichtje branden", definition: "avoir soudain une idée claire (litt. une petite lumière s'allume)", type: "expression" },
  { terme: "de batterijen opladen", definition: "se reposer pour reprendre des forces (litt. recharger les batteries)", type: "expression" },
  { terme: "als een zwitsers uurwerk lopen", definition: "marcher parfaitement, sans accroc (litt. fonctionner comme une horloge suisse)", type: "expression" },
  { terme: "door vallen en opstaan leren", definition: "apprendre par essais et erreurs", type: "expression" },
  { terme: "het ijzer smeden zolang het heet is", definition: "profiter du moment favorable (litt. forger le fer tant qu'il est chaud)", type: "expression" },
  { terme: "het buskruit ontdekken", definition: "présenter comme neuf ce que tout le monde sait (litt. découvrir la poudre)", type: "expression" },
  { terme: "het ei van Columbus", definition: "solution évidente à laquelle personne n'avait pensé (litt. l'œuf de Colomb)", type: "expression" },
  { terme: "op één lijn zitten", definition: "être sur la même longueur d'onde", type: "expression" },
  { terme: "met lichtsnelheid", definition: "extrêmement vite (litt. à la vitesse de la lumière)", type: "expression" },
  { terme: "op de proef stellen", definition: "mettre à l'épreuve", type: "expression" },
  { terme: "niets gaat verloren, alles verandert van vorm", definition: "rien ne se perd, tout se transforme (formule de Lavoisier)", type: "expression" },
  { terme: "lichtjaren ver verwijderd zijn", definition: "être très loin de quelque chose (litt. être à des années-lumière)", type: "expression" },
  { terme: "een machine zijn", definition: "être d'une efficacité et d'une endurance remarquables (litt. être une machine)", type: "expression" },
  { terme: "geen raketwetenschap zijn", definition: "ne rien avoir de bien compliqué (litt. ce n'est pas de la fuséologie)", type: "expression" },
  { terme: "een nulletje zijn", definition: "ne compter pour rien (litt. être un petit zéro)", type: "expression" },
  { terme: "in koekjesbakken uitleggen", definition: "expliquer avec une simplicité extrême (litt. l'expliquer comme à des enfants)", type: "expression" },
  { terme: "uit de oude doos komen", definition: "être complètement dépassé technologiquement", type: "expression" },
  { terme: "met de tijd meegaan", definition: "évoluer avec son époque, ne pas rester dépassé (litt. suivre le rythme du temps)", type: "expression" },
  { terme: "de stekker eruit trekken", definition: "couper net, interrompre brusquement (litt. tirer la fiche)", type: "expression" },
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
XLSX.writeFile(wb, join(__dirname, "pack-09-technologie-sciences.xlsx"));