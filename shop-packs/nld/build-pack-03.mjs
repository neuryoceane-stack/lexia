/**
 * Pack 3 — Travail & carrière (langue nld).
 * Néerlandais standard (Pays-Bas), Woordenlijst. Noms avec l'article défini. Verbes à l'infinitif.
 */
import * as XLSX from "xlsx";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = dirname(fileURLToPath(import.meta.url));

/** @type {{ terme: string; definition: string; type: string }[]} */
const rows = [
  // —— 65 mots du thème ——
  { terme: "de baan", definition: "emploi, poste que l'on occupe", type: "" },
  { terme: "het beroep", definition: "métier, profession exercée", type: "" },
  { terme: "de carrière", definition: "parcours professionnel, carrière", type: "" },
  { terme: "de functie", definition: "fonction, poste occupé dans l'entreprise", type: "" },
  { terme: "het cv", definition: "curriculum vitæ, CV", type: "" },
  { terme: "de motivatiebrief", definition: "lettre de motivation", type: "" },
  { terme: "de open sollicitatie", definition: "candidature spontanée envoyée sans offre publiée", type: "" },
  { terme: "het sollicitatiegesprek", definition: "entretien d'embauche", type: "" },
  { terme: "de werving", definition: "recrutement de nouveaux salariés", type: "" },
  { terme: "de vacature", definition: "poste vacant à pourvoir", type: "" },
  { terme: "de vacatureadvertentie", definition: "annonce d'emploi publiée", type: "" },
  { terme: "het salaris", definition: "salaire", type: "" },
  { terme: "het loon", definition: "salaire versé au travailleur", type: "" },
  { terme: "de loonstrook", definition: "bulletin de paie", type: "" },
  { terme: "de vakantietoeslag", definition: "prime de vacances légale (8 % du salaire annuel aux Pays-Bas)", type: "" },
  { terme: "de eindejaarsuitkering", definition: "prime de fin d'année", type: "" },
  { terme: "de werkloosheidsuitkering", definition: "allocation chômage", type: "" },
  { terme: "de werkloosheid", definition: "chômage", type: "" },
  { terme: "de werkgever", definition: "employeur", type: "" },
  { terme: "de baas", definition: "patron, chef d'entreprise", type: "" },
  { terme: "de leidinggevende", definition: "supérieur hiérarchique direct", type: "" },
  { terme: "de collega", definition: "collègue", type: "" },
  { terme: "het team", definition: "équipe de travail", type: "" },
  { terme: "de directeur", definition: "directeur d'un service ou d'une entreprise", type: "" },
  { terme: "de stagiair", definition: "stagiaire", type: "" },
  { terme: "de stage", definition: "stage en entreprise", type: "" },
  { terme: "de leerling", definition: "apprenti qui se forme chez un professionnel", type: "" },
  { terme: "de zzp'er", definition: "travailleur indépendant sans salariés (zelfstandige zonder personeel)", type: "" },
  { terme: "de ambtenaar", definition: "fonctionnaire", type: "" },
  { terme: "het bedrijf", definition: "entreprise", type: "" },
  { terme: "het hoofdkantoor", definition: "siège social", type: "" },
  { terme: "het filiaal", definition: "filiale d'un groupe", type: "" },
  { terme: "het kantoor", definition: "bureau, lieu où l'on travaille ; pas un bureau-meuble, qui se dit bureau", type: "" },
  { terme: "het bureau", definition: "bureau, le meuble ; pas le lieu de travail, qui se dit kantoor", type: "" },
  { terme: "de werkplaats", definition: "atelier, lieu de production ou de réparation", type: "" },
  { terme: "de fabriek", definition: "usine de production", type: "" },
  { terme: "de ploeg", definition: "équipe en rotation pour un travail posté", type: "" },
  { terme: "het dienstverband", definition: "lien contractuel entre employeur et salarié", type: "" },
  { terme: "de werktijd", definition: "temps de travail, horaire", type: "" },
  { terme: "de overuren", definition: "heures supplémentaires", type: "" },
  { terme: "het thuiswerken", definition: "télétravail", type: "" },
  { terme: "de deeltijd", definition: "temps partiel", type: "" },
  { terme: "het tijdelijk contract", definition: "contrat à durée déterminée, CDD", type: "" },
  { terme: "het vast contract", definition: "contrat à durée indéterminée, CDI", type: "" },
  { terme: "de proeftijd", definition: "période d'essai", type: "" },
  { terme: "de promotie", definition: "promotion à un poste plus élevé", type: "" },
  { terme: "de salarisverhoging", definition: "augmentation de salaire", type: "" },
  { terme: "het ontslag", definition: "rupture du contrat de travail ; ontslag nemen = démissionner, ontslaan = licencier", type: "" },
  { terme: "de ontslagvergoeding", definition: "indemnité versée au salarié au départ", type: "" },
  { terme: "het pensioen", definition: "retraite", type: "" },
  { terme: "het zwangerschapsverlof", definition: "congé maternité", type: "" },
  { terme: "de vrije dag", definition: "jour de repos dans la semaine de travail", type: "" },
  { terme: "het ziekteverlof", definition: "arrêt maladie", type: "" },
  { terme: "de vakbond", definition: "syndicat", type: "" },
  { terme: "de staking", definition: "grève", type: "" },
  { terme: "het minimumloon", definition: "salaire minimum légal", type: "" },
  { terme: "de vergadering", definition: "réunion de travail", type: "" },
  { terme: "de deadline", definition: "date limite, échéance", type: "" },
  { terme: "de taak", definition: "tâche à accomplir", type: "" },
  { terme: "de beroepsopleiding", definition: "formation professionnelle", type: "" },
  { terme: "de arbeidsmarkt", definition: "marché du travail", type: "" },
  { terme: "de burnout", definition: "épuisement professionnel, burn-out", type: "" },
  { terme: "de personeelsafdeling", definition: "ressources humaines, service du personnel", type: "" },
  { terme: "de werknemer", definition: "salarié", type: "" },
  { terme: "de arbeidsinspectie", definition: "inspection du travail, organisme de contrôle", type: "" },
  // —— 15 verbes et locutions verbales ——
  { terme: "solliciteren", definition: "postuler à un emploi", type: "" },
  { terme: "aannemen", definition: "embaucher", type: "" },
  { terme: "ontslaan", definition: "licencier ; ontslag nemen veut dire démissionner", type: "" },
  { terme: "ontslag nemen", definition: "démissionner", type: "" },
  { terme: "onderhandelen", definition: "négocier", type: "" },
  { terme: "een deadline halen", definition: "respecter un délai", type: "" },
  { terme: "met pensioen gaan", definition: "prendre sa retraite", type: "" },
  { terme: "een contract tekenen", definition: "signer un contrat", type: "" },
  { terme: "verlof nemen", definition: "prendre des congés", type: "" },
  { terme: "staken", definition: "faire grève", type: "" },
  { terme: "zich ziekmelden", definition: "se déclarer en arrêt maladie", type: "" },
  { terme: "gepromoveerd worden", definition: "être promu", type: "" },
  { terme: "inklokken", definition: "pointer à l'arrivée ou au départ", type: "" },
  { terme: "leidinggeven", definition: "diriger une équipe", type: "" },
  { terme: "een sollicitatie indienen", definition: "déposer une candidature écrite", type: "" },
  // —— 20 expressions ——
  { terme: "de handen uit de mouwen steken", definition: "se mettre sérieusement au travail (litt. sortir les mains des manches)", type: "expression" },
  { terme: "aan de slag gaan", definition: "commencer à travailler sans tarder", type: "expression" },
  { terme: "op straat gezet worden", definition: "être licencié, mis à la porte", type: "expression" },
  { terme: "er vol voor gaan", definition: "se donner à fond", type: "expression" },
  { terme: "voor een appel en een ei werken", definition: "travailler pour un salaire dérisoire (litt. pour une pomme et un œuf)", type: "expression" },
  { terme: "van alle markten thuis zijn", definition: "être bon à tout faire (litt. être chez soi sur tous les marchés)", type: "expression" },
  { terme: "door het vuur gaan voor", definition: "s'investir corps et âme pour quelqu'un ou une entreprise", type: "expression" },
  { terme: "de baas naar de hand zetten", definition: "gagner la faveur de son supérieur (litt. mettre le patron dans sa main)", type: "expression" },
  { terme: "via de achterdeur binnenkomen", definition: "obtenir un poste grâce à des relations (litt. entrer par la porte de derrière)", type: "expression" },
  { terme: "zich kapot werken", definition: "se donner un mal fou (litt. se travailler à mort)", type: "expression" },
  { terme: "rondlopen als een kip zonder kop", definition: "courir partout sans méthode (litt. courir comme une poule sans tête)", type: "expression" },
  { terme: "twee vliegen in één klap slaan", definition: "faire d'une pierre deux coups (litt. tuer deux mouches d'un coup)", type: "expression" },
  { terme: "wie niet waagt die niet wint", definition: "il faut oser pour obtenir quelque chose", type: "expression" },
  { terme: "vroeg opstaan is geld waard", definition: "se lever tôt permet d'accomplir plus", type: "expression" },
  { terme: "het mes op de keel zetten", definition: "mettre quelqu'un sous forte pression (litt. mettre le couteau sur la gorge)", type: "expression" },
  { terme: "met man en macht werken", definition: "travailler de toutes ses forces (litt. avec homme et pouvoir)", type: "expression" },
  { terme: "er naast zitten", definition: "se tromper complètement dans son jugement ou son calcul", type: "expression" },
  { terme: "het hoofd boven water houden", definition: "tenir bon malgré les difficultés (litt. garder la tête hors de l'eau)", type: "expression" },
  { terme: "alle hens aan dek", definition: "tout le monde au travail, mobilisation générale", type: "expression" },
  { terme: "zijn nek uitsteken", definition: "prendre un risque pour défendre une idée ou une personne", type: "expression" },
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
XLSX.writeFile(wb, join(__dirname, "pack-03-travail-carriere.xlsx"));