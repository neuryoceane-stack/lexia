/**
 * Pack 8 — Études & école (langue rus).
 * Noms : genre en fin de définition. Verbes à l'infinitif imperfectif.
 */
import * as XLSX from "xlsx";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = dirname(fileURLToPath(import.meta.url));

/** @type {{ terme: string; definition: string; type: string }[]} */
const rows = [
  // —— 65 mots du thème ——
  { terme: "школа", definition: "établissement des premières années d'école (f.)", type: "" },
  { terme: "учеба", definition: "fait d'étudier (f.)", type: "" },
  { terme: "ученик", definition: "élève d'une école (m.)", type: "" },
  { terme: "учитель", definition: "personne qui enseigne à l'école (m.)", type: "" },
  { terme: "преподаватель", definition: "personne qui enseigne au lycée ou à l'université (m.)", type: "" },
  { terme: "урок", definition: "heure de cours (m.)", type: "" },
  { terme: "занятие", definition: "séance d'enseignement (n.)", type: "" },
  { terme: "предмет", definition: "matière au programme (m.)", type: "" },
  { terme: "задание", definition: "travail donné à faire (n.)", type: "" },
  { terme: "упражнение", definition: "exercice pour s'entraîner (n.)", type: "" },
  { terme: "тетрадь", definition: "cahier (f.)", type: "" },
  { terme: "учебник", definition: "manuel de cours (m.)", type: "" },
  { terme: "словарь", definition: "dictionnaire (m.)", type: "" },
  { terme: "ручка", definition: "stylo (f.)", type: "" },
  { terme: "карандаш", definition: "crayon (m.)", type: "" },
  { terme: "портфель", definition: "cartable (m.)", type: "" },
  { terme: "парта", definition: "table où s'assoit un élève (f.)", type: "" },
  { terme: "доска", definition: "tableau de la classe (f.)", type: "" },
  { terme: "класс", definition: "groupe d'élèves ; en langage familier, le mot veut dire « génial » (m.)", type: "" },
  { terme: "одноклассник", definition: "camarade de la même classe (m.)", type: "" },
  { terme: "перемена", definition: "pause entre deux cours (f.)", type: "" },
  { terme: "звонок", definition: "sonnerie qui ouvre ou ferme un cours (m.)", type: "" },
  { terme: "оценка", definition: "note donnée à un travail (f.)", type: "" },
  { terme: "экзамен", definition: "épreuve importante, souvent en fin de période (m.)", type: "" },
  { terme: "зачет", definition: "validation obtenue sans note chiffrée (m.)", type: "" },
  { terme: "вопрос", definition: "question posée à l'élève (m.)", type: "" },
  { terme: "ответ", definition: "réponse donnée par l'élève (m.)", type: "" },
  { terme: "ошибка", definition: "faute dans un travail (f.)", type: "" },
  { terme: "контрольная", definition: "devoir fait en classe, sous surveillance (f.)", type: "" },
  { terme: "диктант", definition: "exercice où l'on écrit un texte lu à voix haute (m.)", type: "" },
  { terme: "сочинение", definition: "rédaction (n.)", type: "" },
  { terme: "доклад", definition: "exposé préparé pour être dit à l'oral (m.)", type: "" },
  { terme: "конспект", definition: "notes prises pendant un cours (m.)", type: "" },
  { terme: "лекция", definition: "cours magistral (f.)", type: "" },
  { terme: "семинар", definition: "cours discuté en petit groupe (m.)", type: "" },
  { terme: "аудитория", definition: "grande salle de cours (f.)", type: "" },
  { terme: "университет", definition: "université (m.)", type: "" },
  { terme: "студент", definition: "personne inscrite à l'université (m.)", type: "" },
  { terme: "стипендия", definition: "bourse versée à un étudiant (f.)", type: "" },
  { terme: "каникулы", definition: "vacances scolaires, et non la canicule (plur.)", type: "" },
  { terme: "библиотека", definition: "lieu où l'on emprunte des livres (f.)", type: "" },
  { terme: "память", definition: "capacité à retenir ce que l'on a appris (f.)", type: "" },
  { terme: "внимание", definition: "attention portée à un cours (n.)", type: "" },
  { terme: "лень", definition: "envie de ne rien faire (f.)", type: "" },
  { terme: "успех", definition: "réussite (m.)", type: "" },
  { terme: "неудача", definition: "échec (f.)", type: "" },
  { terme: "грамматика", definition: "règles de fonctionnement d'une langue (f.)", type: "" },
  { terme: "произношение", definition: "façon de prononcer les sons (n.)", type: "" },
  { terme: "ударение", definition: "accent placé sur une syllabe (n.)", type: "" },
  { terme: "алфавит", definition: "liste ordonnée des lettres (m.)", type: "" },
  { terme: "буква", definition: "lettre, signe d'un alphabet (f.)", type: "" },
  { terme: "цифра", definition: "signe de 0 à 9, et non un nombre entier (число) (f.)", type: "" },
  { terme: "диплом", definition: "diplôme de fin d'études (m.)", type: "" },
  { terme: "аттестат", definition: "certificat de fin d'études secondaires (m.)", type: "" },
  { terme: "дневник", definition: "carnet où l'école note les résultats (m.)", type: "" },
  { terme: "четверть", definition: "division de l'année scolaire (f.)", type: "" },
  { terme: "семестр", definition: "moitié d'une année à l'université (m.)", type: "" },
  { terme: "курс", definition: "année d'études ; à la banque, le même mot désigne le taux (m.)", type: "" },
  { terme: "математика", definition: "mathématiques (f.)", type: "" },
  { terme: "литература", definition: "enseignement des textes littéraires (f.)", type: "" },
  { terme: "история", definition: "enseignement du passé ; le mot désigne aussi un récit (f.)", type: "" },
  { terme: "химия", definition: "chimie, comme matière (f.)", type: "" },
  { terme: "физика", definition: "physique, comme matière (f.)", type: "" },
  { terme: "шпаргалка", definition: "antisèche cachée pendant une épreuve (f.)", type: "" },
  { terme: "столовая", definition: "cantine (f.)", type: "" },
  // —— 15 verbes et locutions verbales ——
  { terme: "учиться", definition: "étudier, suivre des cours (perf. : научиться)", type: "" },
  { terme: "учить", definition: "apprendre par cœur, ou enseigner à quelqu'un (perf. : выучить)", type: "" },
  { terme: "преподавать", definition: "enseigner une matière (попреподавать marque une durée)", type: "" },
  { terme: "изучать", definition: "étudier un sujet à fond (perf. : изучить)", type: "" },
  { terme: "повторять", definition: "réviser, repasser une leçon (perf. : повторить)", type: "" },
  { terme: "запоминать", definition: "fixer quelque chose dans sa mémoire (perf. : запомнить)", type: "" },
  { terme: "забывать", definition: "oublier (perf. : забыть)", type: "" },
  { terme: "понимать", definition: "comprendre (perf. : понять)", type: "" },
  { terme: "объяснять", definition: "expliquer (perf. : объяснить)", type: "" },
  { terme: "отвечать", definition: "répondre à une question (perf. : ответить)", type: "" },
  { terme: "спрашивать", definition: "poser une question (perf. : спросить)", type: "" },
  { terme: "сдавать", definition: "passer un examen pour être noté (perf. : сдать)", type: "" },
  { terme: "конспектировать", definition: "prendre des notes pendant un cours (perf. : законспектировать)", type: "" },
  { terme: "поступать", definition: "entrer dans un établissement après sélection (perf. : поступить)", type: "" },
  { terme: "ошибаться", definition: "se tromper (perf. : ошибиться)", type: "" },
  // —— 20 expressions ——
  { terme: "век живи — век учись", definition: "on apprend tout au long de la vie", type: "expression" },
  { terme: "повторение — мать учения", definition: "réviser est le cœur de l'apprentissage", type: "expression" },
  { terme: "учение — свет, а неучение — тьма", definition: "le savoir éclaire, l'ignorance laisse dans le noir", type: "expression" },
  { terme: "знать на зубок", definition: "savoir une leçon sur le bout des doigts", type: "expression" },
  { terme: "ни аза не знать", definition: "ne rien savoir du tout sur un sujet (litt. ignorer jusqu'à la première lettre)", type: "expression" },
  { terme: "схватывать на лету", definition: "comprendre du premier coup", type: "expression" },
  { terme: "в одно ухо влетело, в другое вылетело", definition: "oublier aussi vite que l'on a entendu", type: "expression" },
  { terme: "семи пядей во лбу", definition: "d'une intelligence hors du commun (litt. un front de sept empans)", type: "expression" },
  { terme: "звезд с неба не хватает", definition: "ne pas être particulièrement brillant (litt. ne pas décrocher les étoiles)", type: "expression" },
  { terme: "начать с чистого листа", definition: "reprendre à zéro (litt. commencer sur une page blanche)", type: "expression" },
  { terme: "от корки до корки", definition: "lire un livre d'un bout à l'autre", type: "expression" },
  { terme: "книга за семью печатями", definition: "un sujet hermétique (litt. un livre fermé de sept sceaux)", type: "expression" },
  { terme: "зарубить на носу", definition: "se mettre une chose bien en mémoire (litt. l'entailler sur le nez)", type: "expression" },
  { terme: "мотать на ус", definition: "retenir ce qu'on entend pour plus tard (litt. l'enrouler sur sa moustache)", type: "expression" },
  { terme: "дойти своим умом", definition: "comprendre par soi-même, sans qu'on vous l'explique", type: "expression" },
  { terme: "на ошибках учатся", definition: "on progresse en tirant leçon de ses fautes", type: "expression" },
  { terme: "ни пуха ни пера", definition: "formule de chance avant une épreuve (litt. ni duvet ni plume)", type: "expression" },
  { terme: "сесть в калошу", definition: "essuyer un échec embarrassant (litt. s'asseoir dans une galoche)", type: "expression" },
  { terme: "с треском провалиться", definition: "rater une épreuve de façon retentissante", type: "expression" },
  { terme: "грызть гранит науки", definition: "s'acharner sur les études (litt. ronger le granit du savoir)", type: "expression" },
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
