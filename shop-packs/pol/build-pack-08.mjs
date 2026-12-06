/**
 * Pack 8 — Études & école (langue pol).
 * Noms : genre en fin de définition. Verbes à l'infinitif imperfectif.
 */
import * as XLSX from "xlsx";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = dirname(fileURLToPath(import.meta.url));

/** @type {{ terme: string; definition: string; type: string }[]} */
const rows = [
  // —— 65 mots du thème ——
  { terme: "szkoła", definition: "établissement où l'on enseigne aux élèves (ż.)", type: "" },
  { terme: "uczeń", definition: "enfant ou adolescent qui va à l'école, élève (m.)", type: "" },
  { terme: "nauczyciel", definition: "personne qui enseigne à l'école (m.)", type: "" },
  { terme: "student", definition: "personne inscrite à l'université, et non un élève de collège (m.)", type: "" },
  { terme: "uniwersytet", definition: "établissement d'enseignement supérieur et de recherche (m.)", type: "" },
  { terme: "wydział", definition: "grande subdivision d'une université selon la discipline, faculté (m.)", type: "" },
  { terme: "kierunek", definition: "filière choisie pour ses études supérieures (m.)", type: "" },
  { terme: "klasa", definition: "groupe d'élèves du même niveau, ou salle où ils travaillent (ż.)", type: "" },
  { terme: "lekcja", definition: "séance d'enseignement donnée à une classe (ż.)", type: "" },
  { terme: "przedmiot", definition: "discipline enseignée, comme les maths ou l'histoire (m.)", type: "" },
  { terme: "zajęcia", definition: "cours ou activités inscrits à l'emploi du temps (pl.)", type: "" },
  { terme: "wykład", definition: "cours magistral donné à l'université (m.)", type: "" },
  { terme: "ćwiczenia", definition: "séance de travaux dirigés à l'université (pl.)", type: "" },
  { terme: "sprawdzian", definition: "contrôle court pour tester les connaissances (m.)", type: "" },
  { terme: "egzamin", definition: "épreuve qui sanctionne un niveau de connaissances (m.)", type: "" },
  { terme: "matura", definition: "examen de fin de lycée donnant accès aux études supérieures (ż.)", type: "" },
  { terme: "ocena", definition: "note ou appréciation donnée à un travail (ż.)", type: "" },
  { terme: "świadectwo", definition: "bulletin ou attestation délivrée en fin d'année (n.)", type: "" },
  { terme: "dyplom", definition: "document qui certifie la fin d'un cycle d'études (m.)", type: "" },
  { terme: "stypendium", definition: "aide financière versée à un étudiant, bourse (n.)", type: "" },
  { terme: "podręcznik", definition: "livre que l'on utilise en cours, manuel scolaire (m.)", type: "" },
  { terme: "zeszyt", definition: "cahier où l'on écrit ses leçons (m.)", type: "" },
  { terme: "notatki", definition: "lignes prises à la main pendant un cours (pl.)", type: "" },
  { terme: "długopis", definition: "stylo à bille (m.)", type: "" },
  { terme: "ołówek", definition: "crayon à mine de graphite (m.)", type: "" },
  { terme: "tablica", definition: "grande surface sur laquelle le professeur écrit, tableau (ż.)", type: "" },
  { terme: "ławka", definition: "table et siège d'élève dans une salle de classe (ż.)", type: "" },
  { terme: "biblioteka", definition: "lieu où l'on emprunte ou consulte des livres (ż.)", type: "" },
  { terme: "przerwa", definition: "pause entre deux cours, récréation (ż.)", type: "" },
  { terme: "ferie", definition: "courtes vacances scolaires en hiver (pl.)", type: "" },
  { terme: "semestr", definition: "moitié d'une année universitaire (m.)", type: "" },
  { terme: "wychowawca", definition: "enseignant responsable d'une classe, professeur principal (m.)", type: "" },
  { terme: "dziekan", definition: "responsable élu d'une faculté (m.)", type: "" },
  { terme: "promotor", definition: "enseignant qui dirige un mémoire ou une thèse (m.)", type: "" },
  { terme: "referat", definition: "exposé préparé et présenté devant la classe (m.)", type: "" },
  { terme: "wypracowanie", definition: "rédaction écrite sur un sujet donné (n.)", type: "" },
  { terme: "zadanie domowe", definition: "travail à faire à la maison pour le lendemain (n.)", type: "" },
  { terme: "ściąga", definition: "aide-mémoire dissimulé pour tricher à un contrôle (ż.)", type: "" },
  { terme: "pytanie", definition: "phrase par laquelle on demande une réponse (n.)", type: "" },
  { terme: "odpowiedź", definition: "réponse donnée à une question (ż.)", type: "" },
  { terme: "błąd", definition: "faute commise dans un travail (m.)", type: "" },
  { terme: "poprawka", definition: "nouvelle épreuve pour rattraper une mauvaise note (ż.)", type: "" },
  { terme: "powtórka", definition: "révision d'une leçon avant un contrôle (ż.)", type: "" },
  { terme: "średnia", definition: "moyenne calculée à partir des notes (ż.)", type: "" },
  { terme: "frekwencja", definition: "taux de présence des élèves aux cours (ż.)", type: "" },
  { terme: "nieobecność", definition: "fait de ne pas être présent en cours (ż.)", type: "" },
  { terme: "kolokwium", definition: "contrôle écrit ou oral passé pendant le semestre à l'université (n.)", type: "" },
  { terme: "zaliczenie", definition: "validation d'une matière sans examen final (n.)", type: "" },
  { terme: "indeks", definition: "livret où l'on consigne les résultats d'un étudiant (m.)", type: "" },
  { terme: "akademik", definition: "résidence où logent les étudiants (m.)", type: "" },
  { terme: "stołówka", definition: "salle où l'on mange à l'école, cantine (ż.)", type: "" },
  { terme: "korepetycje", definition: "cours particuliers donnés contre rémunération (pl.)", type: "" },
  { terme: "kurs", definition: "série de leçons sur un sujet précis (m.)", type: "" },
  { terme: "lektura", definition: "livre à lire pour le cours de langue ou de littérature (ż.)", type: "" },
  { terme: "liceum", definition: "établissement qui prépare à la matura, lycée (n.)", type: "" },
  { terme: "przedszkole", definition: "école pour les enfants avant l'âge de lire, maternelle (n.)", type: "" },
  { terme: "edukacja", definition: "ensemble des activités qui transmettent des connaissances (ż.)", type: "" },
  { terme: "wiedza", definition: "ensemble de ce que l'on sait (ż.)", type: "" },
  { terme: "pamięć", definition: "faculté de retenir ce que l'on a appris (ż.)", type: "" },
  { terme: "kolega", definition: "camarade ou ami de classe, et non un collègue de travail (m.)", type: "" },
  { terme: "konkurs", definition: "compétition ouverte à tous avec des prix, et non un concours d'entrée (m.)", type: "" },
  { terme: "uczelnia", definition: "établissement d'enseignement supérieur en général (ż.)", type: "" },
  { terme: "plan lekcji", definition: "emploi du temps des cours de la semaine (m.)", type: "" },
  { terme: "praca dyplomowa", definition: "mémoire écrit pour obtenir un diplôme (ż.)", type: "" },
  { terme: "czytelnia", definition: "salle de bibliothèque réservée à la lecture sur place (ż.)", type: "" },
  // —— 15 verbes et locutions verbales ——
  { terme: "uczyć się", definition: "acquérir des connaissances en travaillant (dokonany : nauczyć się)", type: "" },
  { terme: "uczyć", definition: "transmettre un savoir à des élèves (dokonany : nauczyć)", type: "" },
  { terme: "studiować", definition: "suivre des études supérieures (dokonany : przestudiować)", type: "" },
  { terme: "zdawać egzamin", definition: "passer une épreuve d'examen (dokonany : zdać egzamin)", type: "" },
  { terme: "oblewać", definition: "rater une épreuve d'examen (dokonany : oblać)", type: "" },
  { terme: "zaliczać", definition: "valider une matière ou un semestre (dokonany : zaliczyć)", type: "" },
  { terme: "powtarzać", definition: "réviser une leçon pour la retenir (dokonany : powtórzyć)", type: "" },
  { terme: "zapamiętywać", definition: "fixer dans sa mémoire (dokonany : zapamiętać)", type: "" },
  { terme: "notować", definition: "écrire les points importants d'un cours (dokonany : zanotować)", type: "" },
  { terme: "poprawiać", definition: "corriger une copie ou refaire une mauvaise note (dokonany : poprawić)", type: "" },
  { terme: "oceniać", definition: "attribuer une note à un travail (dokonany : ocenić)", type: "" },
  { terme: "rozwiązywać", definition: "trouver la solution d'un exercice (dokonany : rozwiązać)", type: "" },
  { terme: "wagarować", definition: "sécher les cours sans autorisation", type: "" },
  { terme: "ściągać", definition: "copier en cachette sur un camarade ou une feuille (dokonany : ściągnąć)", type: "" },
  { terme: "tłumaczyć", definition: "expliquer clairement une leçon à quelqu'un (dokonany : wytłumaczyć)", type: "" },
  // —— 20 expressions ——
  { terme: "nauka nie poszła w las", definition: "l'enseignement a porté ses fruits (litt. l'étude n'est pas partie dans la forêt)", type: "expression" },
  { terme: "powtarzanie jest matką nauki", definition: "on retient en répétant (litt. la répétition est la mère de l'étude)", type: "expression" },
  { terme: "uczyć się na błędach", definition: "progresser grâce aux fautes commises (litt. apprendre de ses erreurs)", type: "expression" },
  { terme: "nauka to potęgi klucz", definition: "étudier ouvre les portes de la réussite (litt. l'étude est la clé de la puissance)", type: "expression" },
  { terme: "czego Jaś się nie nauczy, tego Jan nie będzie umiał", definition: "ce qu'on n'apprend pas jeune, on ne le sait jamais bien (litt. ce que Jeannot n'apprend pas, Jean ne le saura pas)", type: "expression" },
  { terme: "wbijać do głowy", definition: "faire entrer une leçon à force de répétitions (litt. enfoncer dans la tête)", type: "expression" },
  { terme: "wpadać jednym uchem, wypadać drugim", definition: "ne rien retenir de ce qu'on entend (litt. entrer par une oreille, sortir par l'autre)", type: "expression" },
  { terme: "kuć na blachę", definition: "apprendre par cœur sans comprendre (litt. marteler sur la tôle)", type: "expression" },
  { terme: "znać na wylot", definition: "maîtriser parfaitement un sujet (litt. connaître de part en part)", type: "expression" },
  { terme: "iść jak po nitce do kłębka", definition: "progresser logiquement vers la solution (litt. suivre le fil jusqu'à la pelote)", type: "expression" },
  { terme: "pisać na kolanie", definition: "rédiger à la hâte, sans préparation (litt. écrire sur son genou)", type: "expression" },
  { terme: "mądrej głowie dość dwie słowie", definition: "un esprit vif comprend à demi-mot (litt. à tête sage, deux mots suffisent)", type: "expression" },
  { terme: "uczył Marcin Marcina", definition: "un ignorant en instruit un autre (litt. Martin enseignait à Martin)", type: "expression" },
  { terme: "nauczyć kogoś rozumu", definition: "donner une leçon à quelqu'un pour le corriger (litt. apprendre la raison à quelqu'un)", type: "expression" },
  { terme: "wypaść z głowy", definition: "être oublié d'un coup (litt. tomber de la tête)", type: "expression" },
  { terme: "ani be, ani me", definition: "ne savoir rien répondre quand on est interrogé (litt. ni bê ni mê)", type: "expression" },
  { terme: "szkoła życia", definition: "expérience concrète qui apprend plus que les livres (litt. école de la vie)", type: "expression" },
  { terme: "ciężki orzech do zgryzienia", definition: "problème difficile à résoudre (litt. noix dure à croquer)", type: "expression" },
  { terme: "wiedza to potęga", definition: "celui qui sait pèse davantage dans les décisions (litt. la connaissance est une puissance)", type: "expression" },
  { terme: "lepiej późno niż wcale", definition: "mieux vaut agir tard que ne jamais agir (proverbe)", type: "expression" },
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
