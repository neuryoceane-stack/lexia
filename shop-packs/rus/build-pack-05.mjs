/**
 * Pack 5 — Santé & corps (langue rus).
 * Noms : genre en fin de définition. Verbes à l'infinitif imperfectif.
 */
import * as XLSX from "xlsx";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = dirname(fileURLToPath(import.meta.url));

/** @type {{ terme: string; definition: string; type: string }[]} */
const rows = [
  // —— 65 mots du thème ——
  { terme: "здоровье", definition: "bon état du corps (n.)", type: "" },
  { terme: "тело", definition: "corps humain (n.)", type: "" },
  { terme: "врач", definition: "médecin ; le généraliste se dit терапевт (m.)", type: "" },
  { terme: "анализ", definition: "examen de laboratoire prescrit par un médecin (m.)", type: "" },
  { terme: "диагноз", definition: "nom que le médecin donne à la maladie (m.)", type: "" },
  { terme: "медсестра", definition: "infirmière (f.)", type: "" },
  { terme: "пациент", definition: "personne reçue pour être soignée (m.)", type: "" },
  { terme: "больница", definition: "hôpital (f.)", type: "" },
  { terme: "поликлиника", definition: "centre médical de quartier (f.)", type: "" },
  { terme: "аптека", definition: "pharmacie, boutique de médicaments (f.)", type: "" },
  { terme: "лекарство", definition: "médicament (n.)", type: "" },
  { terme: "таблетка", definition: "comprimé à avaler (f.)", type: "" },
  { terme: "мазь", definition: "pommade à étaler sur la peau (f.)", type: "" },
  { terme: "назначение", definition: "traitement indiqué par le médecin (n.)", type: "" },
  { terme: "доза", definition: "quantité de médicament à prendre en une fois (f.)", type: "" },
  { terme: "симптом", definition: "signe qui révèle une maladie (m.)", type: "" },
  { terme: "боль", definition: "douleur (f.)", type: "" },
  { terme: "температура", definition: "chaleur mesurée du corps ; au-dessus de la normale, la fièvre (f.)", type: "" },
  { terme: "жар", definition: "sensation de fièvre (m.)", type: "" },
  { terme: "кашель", definition: "toux (m.)", type: "" },
  { terme: "насморк", definition: "nez qui coule lors d'un rhume (m.)", type: "" },
  { terme: "простуда", definition: "rhume attrapé après un coup de froid (f.)", type: "" },
  { terme: "грипп", definition: "grippe (m.)", type: "" },
  { terme: "аллергия", definition: "réaction excessive du corps à une substance (f.)", type: "" },
  { terme: "инфекция", definition: "maladie due à un microbe (f.)", type: "" },
  { terme: "рана", definition: "plaie ouverte (f.)", type: "" },
  { terme: "синяк", definition: "marque bleue laissée par un coup (m.)", type: "" },
  { terme: "перелом", definition: "os cassé (m.)", type: "" },
  { terme: "ожог", definition: "brûlure de la peau (m.)", type: "" },
  { terme: "кровь", definition: "sang (f.)", type: "" },
  { terme: "давление", definition: "tension artérielle (n.)", type: "" },
  { terme: "пульс", definition: "battement du sang au poignet ou au cou (m.)", type: "" },
  { terme: "дыхание", definition: "respiration (n.)", type: "" },
  { terme: "сердце", definition: "cœur, organe qui fait circuler le sang (n.)", type: "" },
  { terme: "легкое", definition: "poumon (n.)", type: "" },
  { terme: "желудок", definition: "estomac (m.)", type: "" },
  { terme: "мышца", definition: "muscle (f.)", type: "" },
  { terme: "кость", definition: "os (f.)", type: "" },
  { terme: "кожа", definition: "peau (f.)", type: "" },
  { terme: "спина", definition: "dos (f.)", type: "" },
  { terme: "горло", definition: "gorge (n.)", type: "" },
  { terme: "зуб", definition: "dent (m.)", type: "" },
  { terme: "глаз", definition: "œil (m.)", type: "" },
  { terme: "ухо", definition: "oreille (n.)", type: "" },
  { terme: "нос", definition: "nez (m.)", type: "" },
  { terme: "язык", definition: "langue dans la bouche ; une langue étudiée se dit aussi язык (m.)", type: "" },
  { terme: "слух", definition: "ouïe (m.)", type: "" },
  { terme: "зрение", definition: "vue, sens des yeux (n.)", type: "" },
  { terme: "рука", definition: "bras, main comprise (f.)", type: "" },
  { terme: "палец", definition: "doigt (m.)", type: "" },
  { terme: "нога", definition: "jambe, pied compris (f.)", type: "" },
  { terme: "колено", definition: "genou (n.)", type: "" },
  { terme: "голова", definition: "tête (f.)", type: "" },
  { terme: "лицо", definition: "visage (n.)", type: "" },
  { terme: "рот", definition: "bouche (m.)", type: "" },
  { terme: "сон", definition: "sommeil (m.)", type: "" },
  { terme: "усталость", definition: "fatigue du corps (f.)", type: "" },
  { terme: "тошнота", definition: "envie de vomir (f.)", type: "" },
  { terme: "травма", definition: "blessure causée par un choc (f.)", type: "" },
  { terme: "скорая", definition: "ambulance et équipe d'urgence (f.)", type: "" },
  { terme: "операция", definition: "intervention chirurgicale (f.)", type: "" },
  { terme: "укол", definition: "piqûre (m.)", type: "" },
  { terme: "прививка", definition: "vaccin (f.)", type: "" },
  { terme: "градусник", definition: "thermomètre pour mesurer la fièvre (m.)", type: "" },
  { terme: "лечение", definition: "ensemble des soins donnés à un malade (n.)", type: "" },
  // —— 15 verbes et locutions verbales ——
  { terme: "болеть", definition: "être malade, ou faire mal (début : заболеть)", type: "" },
  { terme: "лечить", definition: "soigner une personne (perf. : вылечить)", type: "" },
  { terme: "лечиться", definition: "suivre un traitement (perf. : вылечиться)", type: "" },
  { terme: "выздоравливать", definition: "retrouver la santé (perf. : выздороветь)", type: "" },
  { terme: "кашлять", definition: "tousser (une quinte brève : кашлянуть)", type: "" },
  { terme: "чихать", definition: "éternuer (une fois : чихнуть)", type: "" },
  { terme: "глотать", definition: "avaler (perf. : проглотить)", type: "" },
  { terme: "дышать", definition: "respirer (подышать marque une durée)", type: "" },
  { terme: "измерять", definition: "mesurer la fièvre ou la tension (perf. : измерить)", type: "" },
  { terme: "принимать", definition: "prendre un médicament (perf. : принять)", type: "" },
  { terme: "заражаться", definition: "attraper une maladie contagieuse (perf. : заразиться)", type: "" },
  { terme: "прививать", definition: "vacciner (perf. : привить)", type: "" },
  { terme: "осматривать", definition: "examiner un patient (perf. : осмотреть)", type: "" },
  { terme: "поправляться", definition: "aller mieux après une maladie (perf. : поправиться)", type: "" },
  { terme: "оперировать", definition: "opérer un patient (même forme au perfectif)", type: "" },
  // —— 20 expressions ——
  { terme: "в здоровом теле здоровый дух", definition: "un corps en forme soutient l'esprit", type: "expression" },
  { terme: "береги платье снову, а здоровье смолоду", definition: "il faut ménager sa santé dès le jeune âge", type: "expression" },
  { terme: "как огурчик", definition: "en pleine forme (litt. frais comme un cornichon)", type: "expression" },
  { terme: "кровь с молоком", definition: "une mine éclatante de santé (litt. du sang mêlé de lait)", type: "expression" },
  { terme: "еле ноги волочить", definition: "avoir à peine la force d'avancer", type: "expression" },
  { terme: "валиться с ног", definition: "tomber de fatigue", type: "expression" },
  { terme: "ни жив ни мертв", definition: "figé par la peur, sans réaction", type: "expression" },
  { terme: "довести до белого каления", definition: "pousser quelqu'un à bout (litt. jusqu'au métal chauffé à blanc)", type: "expression" },
  { terme: "как кость в горле", definition: "un obstacle qui gêne sans cesse (litt. comme un os dans la gorge)", type: "expression" },
  { terme: "ком в горле", definition: "gorge nouée par l'émotion (litt. une boule dans la gorge)", type: "expression" },
  { terme: "сердце не на месте", definition: "être inquiet sans savoir se calmer", type: "expression" },
  { terme: "сердце кровью обливается", definition: "être bouleversé de peine (litt. le cœur saigne)", type: "expression" },
  { terme: "рука не поднимается", definition: "ne pas se résoudre à faire le geste (litt. la main ne se lève pas)", type: "expression" },
  { terme: "зуб на зуб не попадает", definition: "claquer des dents de froid ou de peur", type: "expression" },
  { terme: "голова идет кругом", definition: "ne plus savoir où donner de la tête", type: "expression" },
  { terme: "каша в голове", definition: "avoir les idées en désordre (litt. de la bouillie dans la tête)", type: "expression" },
  { terme: "ломать голову", definition: "chercher longtemps la solution d'un problème", type: "expression" },
  { terme: "кожа да кости", definition: "être d'une maigreur extrême (litt. la peau et les os)", type: "expression" },
  { terme: "заживать как на собаке", definition: "cicatriser très vite (litt. guérir comme sur un chien)", type: "expression" },
  { terme: "перевести дух", definition: "reprendre son souffle après un effort", type: "expression" },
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
