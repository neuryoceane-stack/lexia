/**
 * Pack 8 — Études & école (langue por).
 * Portugais européen, Acordo Ortográfico. Noms avec l'article défini. Verbes à l'infinitif.
 */
import * as XLSX from "xlsx";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = dirname(fileURLToPath(import.meta.url));

/** @type {{ terme: string; definition: string; type: string }[]} */
const rows = [
  // —— 65 mots du thème ——
  { terme: "a escola", definition: "école, établissement scolaire en général", type: "" },
  { terme: "o jardim de infância", definition: "école maternelle", type: "" },
  { terme: "a escola primária", definition: "école élémentaire, de la 1re à la 4e année", type: "" },
  { terme: "a escola secundária", definition: "lycée, de la 10e à la 12e année", type: "" },
  { terme: "o colégio", definition: "école privée ; faux ami : pas le collège français", type: "" },
  { terme: "o ensino superior", definition: "enseignement supérieur", type: "" },
  { terme: "a universidade", definition: "université", type: "" },
  { terme: "a faculdade", definition: "faculté, composante d'une université", type: "" },
  { terme: "o curso", definition: "filière d'études, cursus ; faux ami : un cours se dit aula", type: "" },
  { terme: "a licenciatura", definition: "premier diplôme universitaire, en trois ans", type: "" },
  { terme: "o mestrado", definition: "master", type: "" },
  { terme: "o doutoramento", definition: "doctorat (terme usuel au Portugal)", type: "" },
  { terme: "a tese", definition: "thèse ou mémoire de recherche", type: "" },
  { terme: "o ano letivo", definition: "année scolaire, de septembre à juin", type: "" },
  { terme: "o período", definition: "trimestre de l'année scolaire", type: "" },
  { terme: "o semestre", definition: "moitié de l'année universitaire", type: "" },
  { terme: "as férias grandes", definition: "grandes vacances d'été", type: "" },
  { terme: "a matrícula", definition: "inscription dans un établissement ; aussi plaque d'immatriculation", type: "" },
  { terme: "a propina", definition: "frais de scolarité à l'université ; un pourboire se dit gorjeta", type: "" },
  { terme: "a bolsa de estudo", definition: "bourse versée à un élève ou un étudiant", type: "" },
  { terme: "a residência universitária", definition: "résidence étudiante", type: "" },
  { terme: "o caloiro", definition: "étudiant de première année, bizut", type: "" },
  { terme: "a praxe", definition: "rites d'accueil des nouveaux étudiants à l'université", type: "" },
  { terme: "a turma", definition: "classe, groupe d'élèves qui suivent les cours ensemble", type: "" },
  { terme: "o colega de turma", definition: "camarade de classe", type: "" },
  { terme: "o aluno", definition: "élève", type: "" },
  { terme: "o professor", definition: "professeur, enseignant à tous les niveaux", type: "" },
  { terme: "o diretor de turma", definition: "professeur principal d'une classe", type: "" },
  { terme: "o encarregado de educação", definition: "responsable légal de l'élève, interlocuteur de l'école", type: "" },
  { terme: "a explicação", definition: "cours particulier payant ; veut aussi dire explication", type: "" },
  { terme: "a sala de aula", definition: "salle de classe", type: "" },
  { terme: "a aula", definition: "cours, leçon donnée en classe", type: "" },
  { terme: "o sumário", definition: "résumé de la leçon que l'élève recopie en début de cours", type: "" },
  { terme: "a disciplina", definition: "matière scolaire ; veut aussi dire discipline", type: "" },
  { terme: "a cadeira", definition: "matière à l'université ; le mot veut aussi dire chaise", type: "" },
  { terme: "a matéria", definition: "contenu d'un cours à apprendre", type: "" },
  { terme: "o quadro", definition: "tableau de la salle de classe", type: "" },
  { terme: "o giz", definition: "craie", type: "" },
  { terme: "a carteira", definition: "pupitre d'écolier ; veut aussi dire portefeuille", type: "" },
  { terme: "o caderno", definition: "cahier", type: "" },
  { terme: "o manual escolar", definition: "manuel scolaire", type: "" },
  { terme: "o dicionário", definition: "dictionnaire", type: "" },
  { terme: "o estojo", definition: "trousse d'écolier", type: "" },
  { terme: "a borracha", definition: "gomme ; le mot veut aussi dire caoutchouc", type: "" },
  { terme: "a régua", definition: "règle graduée", type: "" },
  { terme: "a esferográfica", definition: "stylo à bille", type: "" },
  { terme: "a calculadora", definition: "calculatrice", type: "" },
  { terme: "os apontamentos", definition: "notes prises pendant un cours", type: "" },
  { terme: "a sebenta", definition: "polycopié d'un cours à l'université", type: "" },
  { terme: "a ficha de trabalho", definition: "fiche d'exercices distribuée en classe", type: "" },
  { terme: "o trabalho de casa", definition: "devoirs à faire à la maison", type: "" },
  { terme: "o teste", definition: "contrôle écrit en classe", type: "" },
  { terme: "a frequência", definition: "partiel à l'université ; veut aussi dire fréquence", type: "" },
  { terme: "o exame nacional", definition: "examen national de fin de lycée, qui compte pour l'entrée à l'université", type: "" },
  { terme: "a nota", definition: "note attribuée à un travail ; aussi billet de banque", type: "" },
  { terme: "a média", definition: "moyenne des notes", type: "" },
  { terme: "a pauta", definition: "liste des notes affichée par l'école", type: "" },
  { terme: "o chumbo", definition: "échec à un examen, redoublement ; le mot veut aussi dire plomb", type: "" },
  { terme: "a cábula", definition: "antisèche ; comme adjectif, élève paresseux", type: "" },
  { terme: "a falta", definition: "absence notée en cours ; aussi manque", type: "" },
  { terme: "o intervalo", definition: "pause entre deux cours", type: "" },
  { terme: "o recreio", definition: "récréation, et la cour où elle a lieu", type: "" },
  { terme: "a biblioteca", definition: "bibliothèque où l'on emprunte des livres ; une librairie se dit livraria", type: "" },
  { terme: "a tabuada", definition: "table de multiplication", type: "" },
  { terme: "o ditado", definition: "dictée ; le mot veut aussi dire dicton", type: "" },
  // —— 15 verbes et locutions verbales ——
  { terme: "estudar", definition: "étudier, travailler ses cours", type: "" },
  { terme: "aprender", definition: "apprendre une chose nouvelle", type: "" },
  { terme: "ensinar", definition: "enseigner", type: "" },
  { terme: "decorar", definition: "apprendre par cœur ; veut aussi dire décorer", type: "" },
  { terme: "rever a matéria", definition: "réviser ses cours avant une épreuve", type: "" },
  { terme: "tirar apontamentos", definition: "prendre des notes", type: "" },
  { terme: "marrar", definition: "bûcher, étudier sans relâche (familier)", type: "" },
  { terme: "faltar às aulas", definition: "manquer les cours", type: "" },
  { terme: "copiar", definition: "tricher en recopiant sur un autre", type: "" },
  { terme: "chumbar", definition: "échouer à un examen, ou redoubler une année", type: "" },
  { terme: "passar de ano", definition: "passer dans la classe supérieure", type: "" },
  { terme: "fazer um exame", definition: "passer un examen, s'y présenter", type: "" },
  { terme: "passar num exame", definition: "réussir un examen ; faux ami : « passer » un examen, sans le réussir, se dit fazer", type: "" },
  { terme: "matricular-se", definition: "s'inscrire dans un établissement", type: "" },
  { terme: "licenciar-se", definition: "obtenir sa licenciatura", type: "" },
  // —— 20 expressions ——
  { terme: "saber de cor e salteado", definition: "savoir sur le bout des doigts (litt. par cœur et dans le désordre)", type: "expression" },
  { terme: "queimar as pestanas", definition: "étudier tard le soir (litt. se brûler les cils)", type: "expression" },
  { terme: "ter cabeça de alho chocho", definition: "être étourdi, tout oublier (litt. avoir une tête d'ail creux)", type: "expression" },
  { terme: "não perceber patavina", definition: "ne rien comprendre du tout", type: "expression" },
  { terme: "ser um crânio", definition: "être très intelligent, un as (litt. être un crâne)", type: "expression" },
  { terme: "dar uma branca", definition: "avoir un trou de mémoire soudain (litt. donner un blanc)", type: "expression" },
  { terme: "puxar pela cabeça", definition: "se creuser la tête ; puxar veut dire tirer, pas pousser", type: "expression" },
  { terme: "ver-se grego", definition: "avoir beaucoup de mal à faire quelque chose (litt. se voir grec)", type: "expression" },
  { terme: "isso para mim é chinês", definition: "c'est de l'hébreu pour moi (litt. pour moi, c'est du chinois)", type: "expression" },
  { terme: "ser burro como uma porta", definition: "être bête à manger du foin (litt. être âne comme une porte)", type: "expression" },
  { terme: "dar cartas", definition: "exceller dans un domaine (litt. distribuer les cartes)", type: "expression" },
  { terme: "ter dois dedos de testa", definition: "avoir un minimum de bon sens (litt. avoir deux doigts de front)", type: "expression" },
  { terme: "estar na lua", definition: "être distrait, ne pas écouter (litt. être dans la lune)", type: "expression" },
  { terme: "fazer gazeta", definition: "sécher les cours pour aller se promener", type: "expression" },
  { terme: "o saber não ocupa lugar", definition: "on n'a jamais trop de connaissances (litt. le savoir ne prend pas de place)", type: "expression" },
  { terme: "burro velho não aprende línguas", definition: "il est difficile d'apprendre passé un certain âge (litt. un vieil âne n'apprend pas les langues)", type: "expression" },
  { terme: "de pequenino se torce o pepino", definition: "c'est dès l'enfance qu'on éduque (litt. c'est petit qu'on tord le concombre)", type: "expression" },
  { terme: "passar à rasca", definition: "réussir de justesse", type: "expression" },
  { terme: "provar por A mais B", definition: "démontrer de façon rigoureuse, point par point (litt. prouver par A plus B)", type: "expression" },
  { terme: "tintim por tintim", definition: "dans les moindres détails", type: "expression" },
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
