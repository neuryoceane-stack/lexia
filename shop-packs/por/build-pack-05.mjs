/**
 * Pack 5 — Santé & corps (langue por).
 * Portugais européen, Acordo Ortográfico. Noms avec l'article défini. Verbes à l'infinitif.
 */
import * as XLSX from "xlsx";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = dirname(fileURLToPath(import.meta.url));

/** @type {{ terme: string; definition: string; type: string }[]} */
const rows = [
  // —— 65 mots du thème ——
  { terme: "a saúde", definition: "santé physique et mentale", type: "" },
  { terme: "o corpo", definition: "corps humain", type: "" },
  { terme: "a cabeça", definition: "tête", type: "" },
  { terme: "o pescoço", definition: "cou", type: "" },
  { terme: "o ombro", definition: "épaule", type: "" },
  { terme: "o braço", definition: "bras", type: "" },
  { terme: "o cotovelo", definition: "coude", type: "" },
  { terme: "o pulso", definition: "poignet ; aussi le pouls", type: "" },
  { terme: "a mão", definition: "main", type: "" },
  { terme: "o dedo", definition: "doigt de la main ou orteil", type: "" },
  { terme: "as costas", definition: "dos (toujours au pluriel)", type: "" },
  { terme: "o peito", definition: "poitrine", type: "" },
  { terme: "a barriga", definition: "ventre", type: "" },
  { terme: "a perna", definition: "jambe", type: "" },
  { terme: "o joelho", definition: "genou", type: "" },
  { terme: "o tornozelo", definition: "cheville", type: "" },
  { terme: "o pé", definition: "pied", type: "" },
  { terme: "o coração", definition: "cœur, organe qui pompe le sang", type: "" },
  { terme: "os pulmões", definition: "poumons", type: "" },
  { terme: "o estômago", definition: "estomac", type: "" },
  { terme: "o fígado", definition: "foie", type: "" },
  { terme: "o osso", definition: "os du squelette", type: "" },
  { terme: "o músculo", definition: "muscle", type: "" },
  { terme: "a pele", definition: "peau", type: "" },
  { terme: "o sangue", definition: "sang", type: "" },
  { terme: "o sintoma", definition: "symptôme, signe d'une maladie", type: "" },
  { terme: "a dor", definition: "douleur", type: "" },
  { terme: "a febre", definition: "fièvre", type: "" },
  { terme: "a tosse", definition: "toux", type: "" },
  { terme: "a constipação", definition: "rhume ; pas la constipation (prisão de ventre)", type: "" },
  { terme: "a gripe", definition: "grippe, infection virale saisonnière", type: "" },
  { terme: "a alergia", definition: "allergie", type: "" },
  { terme: "a náusea", definition: "nausée, envie de vomir", type: "" },
  { terme: "a tontura", definition: "étourdissement, sensation de vertige", type: "" },
  { terme: "a ferida", definition: "plaie, blessure ouverte", type: "" },
  { terme: "a fratura", definition: "fracture d'un os", type: "" },
  { terme: "a queimadura", definition: "brûlure", type: "" },
  { terme: "a nódoa negra", definition: "bleu sur la peau, ecchymose (litt. tache noire)", type: "" },
  { terme: "a doença", definition: "maladie", type: "" },
  { terme: "a saúde mental", definition: "santé mentale, équilibre psychologique", type: "" },
  { terme: "o hospital", definition: "hôpital", type: "" },
  { terme: "as urgências", definition: "service des urgences d'un hôpital", type: "" },
  { terme: "o centro de saúde", definition: "centre de soins public de proximité", type: "" },
  { terme: "o médico de família", definition: "médecin traitant, généraliste attitré", type: "" },
  { terme: "o enfermeiro", definition: "infirmier", type: "" },
  { terme: "a consulta", definition: "consultation chez un médecin", type: "" },
  { terme: "a marcação", definition: "rendez-vous pris à l'avance, chez le médecin par exemple", type: "" },
  { terme: "o diagnóstico", definition: "diagnostic posé par le médecin", type: "" },
  { terme: "a receita", definition: "ordonnance du médecin ; aussi une recette de cuisine", type: "" },
  { terme: "a farmácia", definition: "pharmacie", type: "" },
  { terme: "o medicamento", definition: "médicament", type: "" },
  { terme: "o comprimido", definition: "comprimé à avaler", type: "" },
  { terme: "o xarope", definition: "sirop contre la toux", type: "" },
  { terme: "a vacina", definition: "vaccin", type: "" },
  { terme: "a injeção", definition: "piqûre, injection", type: "" },
  { terme: "a análise ao sangue", definition: "prise de sang pour analyse", type: "" },
  { terme: "a radiografia", definition: "radiographie", type: "" },
  { terme: "a cirurgia", definition: "chirurgie, opération", type: "" },
  { terme: "o penso rápido", definition: "pansement adhésif (au Portugal ; curativo au Brésil)", type: "" },
  { terme: "o gesso", definition: "plâtre qui immobilise un membre", type: "" },
  { terme: "a ambulância", definition: "ambulance", type: "" },
  { terme: "o seguro de saúde", definition: "assurance santé, mutuelle", type: "" },
  { terme: "o sono", definition: "sommeil", type: "" },
  { terme: "a alimentação saudável", definition: "alimentation saine et équilibrée", type: "" },
  { terme: "o ginásio", definition: "salle de sport, de musculation ou de fitness", type: "" },
  // —— 15 verbes et locutions verbales ——
  { terme: "adoecer", definition: "tomber malade", type: "" },
  { terme: "doer", definition: "faire mal (dói-me a cabeça : j'ai mal à la tête)", type: "" },
  { terme: "tossir", definition: "tousser", type: "" },
  { terme: "espirrar", definition: "éternuer", type: "" },
  { terme: "desmaiar", definition: "s'évanouir", type: "" },
  { terme: "magoar-se", definition: "se faire mal, se blesser", type: "" },
  { terme: "partir o braço", definition: "se casser le bras", type: "" },
  { terme: "curar-se", definition: "guérir, se rétablir", type: "" },
  { terme: "tratar", definition: "soigner un patient ou une maladie", type: "" },
  { terme: "receitar", definition: "prescrire un médicament", type: "" },
  { terme: "marcar uma consulta", definition: "prendre rendez-vous chez le médecin", type: "" },
  { terme: "medir a tensão", definition: "prendre la tension artérielle", type: "" },
  { terme: "manter-se em forma", definition: "rester en forme", type: "" },
  { terme: "emagrecer", definition: "maigrir, perdre du poids", type: "" },
  { terme: "engordar", definition: "grossir, prendre du poids", type: "" },
  // —— 20 expressions ——
  { terme: "vender saúde", definition: "respirer la santé (litt. vendre de la santé)", type: "expression" },
  { terme: "mais vale prevenir do que remediar", definition: "mieux vaut prévenir que guérir", type: "expression" },
  { terme: "rir é o melhor remédio", definition: "le rire est le meilleur des remèdes", type: "expression" },
  { terme: "não pregar olho", definition: "ne pas fermer l'œil de la nuit (litt. ne pas clouer l'œil)", type: "expression" },
  { terme: "dormir como uma pedra", definition: "dormir comme une souche (litt. dormir comme une pierre)", type: "expression" },
  { terme: "estar com um pé na cova", definition: "avoir un pied dans la tombe", type: "expression" },
  { terme: "o que não mata engorda", definition: "ce qui ne tue pas rend plus fort (litt. ce qui ne tue pas fait grossir)", type: "expression" },
  { terme: "ter mais olhos que barriga", definition: "avoir les yeux plus gros que le ventre", type: "expression" },
  { terme: "custar os olhos da cara", definition: "coûter les yeux de la tête (litt. les yeux du visage)", type: "expression" },
  { terme: "ter os pés assentes na terra", definition: "avoir les pieds sur terre, être réaliste", type: "expression" },
  { terme: "estar com a pulga atrás da orelha", definition: "avoir des soupçons (litt. avoir la puce derrière l'oreille)", type: "expression" },
  { terme: "dar uma mãozinha", definition: "donner un coup de main (litt. donner une petite main)", type: "expression" },
  { terme: "meter o pé na argola", definition: "faire une gaffe (litt. mettre le pied dans l'anneau)", type: "expression" },
  { terme: "ser unha com carne", definition: "être inséparables, comme cul et chemise (litt. être ongle et chair)", type: "expression" },
  { terme: "perder a cabeça", definition: "perdre son sang-froid, s'emporter", type: "expression" },
  { terme: "ficar com os cabelos em pé", definition: "avoir les cheveux qui se dressent sur la tête de peur", type: "expression" },
  { terme: "torcer o nariz", definition: "faire la moue, montrer sa désapprobation (litt. tordre le nez)", type: "expression" },
  { terme: "estar de pernas para o ar", definition: "être sens dessus dessous (litt. avoir les jambes en l'air)", type: "expression" },
  { terme: "lavar as mãos", definition: "s'en laver les mains, refuser toute responsabilité", type: "expression" },
  { terme: "ter os nervos à flor da pele", definition: "avoir les nerfs à fleur de peau", type: "expression" },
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
