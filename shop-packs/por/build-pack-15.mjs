/**
 * Pack 15 — Nature & animaux (langue por).
 * Portugais européen, Acordo Ortográfico. Noms : article défini, qui indique le genre.
 * Verbes à l'infinitif, pronominaux avec le pronom à la suite.
 */
import * as XLSX from "xlsx";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = dirname(fileURLToPath(import.meta.url));

/** @type {{ terme: string; definition: string; type: string }[]} */
const rows = [
  // —— 65 mots du thème ——
  { terme: "a natureza", definition: "nature, monde naturel", type: "" },
  { terme: "a fauna", definition: "faune, ensemble des animaux d'une région", type: "" },
  { terme: "a flora", definition: "flore, ensemble des plantes d'une région", type: "" },
  { terme: "o animal de estimação", definition: "animal de compagnie", type: "" },
  { terme: "o cão", definition: "chien", type: "" },
  { terme: "o gato", definition: "chat", type: "" },
  { terme: "o cavalo", definition: "cheval", type: "" },
  { terme: "a vaca", definition: "vache", type: "" },
  { terme: "o porco", definition: "cochon, porc (l'animal)", type: "" },
  { terme: "a ovelha", definition: "brebis, mouton", type: "" },
  { terme: "a cabra", definition: "chèvre", type: "" },
  { terme: "o burro", definition: "âne ; au figuré, personne bornée", type: "" },
  { terme: "a galinha", definition: "poule", type: "" },
  { terme: "o coelho", definition: "lapin", type: "" },
  { terme: "o pato", definition: "canard", type: "" },
  { terme: "o lobo", definition: "loup", type: "" },
  { terme: "a raposa", definition: "renard", type: "" },
  { terme: "o urso", definition: "ours", type: "" },
  { terme: "o javali", definition: "sanglier", type: "" },
  { terme: "o veado", definition: "cerf", type: "" },
  { terme: "o esquilo", definition: "écureuil", type: "" },
  { terme: "a águia", definition: "aigle", type: "" },
  { terme: "a cegonha", definition: "cigogne", type: "" },
  { terme: "a gaivota", definition: "mouette, goéland", type: "" },
  { terme: "o pássaro", definition: "oiseau, surtout un petit oiseau", type: "" },
  { terme: "a abelha", definition: "abeille", type: "" },
  { terme: "a formiga", definition: "fourmi", type: "" },
  { terme: "a borboleta", definition: "papillon", type: "" },
  { terme: "o mosquito", definition: "moustique", type: "" },
  { terme: "a aranha", definition: "araignée", type: "" },
  { terme: "a cobra", definition: "serpent ; en général, pas seulement le cobra", type: "" },
  { terme: "o golfinho", definition: "dauphin", type: "" },
  { terme: "a baleia", definition: "baleine", type: "" },
  { terme: "o tubarão", definition: "requin", type: "" },
  { terme: "a tartaruga", definition: "tortue", type: "" },
  { terme: "a pata", definition: "patte d'un animal", type: "" },
  { terme: "a cauda", definition: "queue d'un animal", type: "" },
  { terme: "as penas", definition: "plumes d'un oiseau ; au singulier, pena veut aussi dire peine, dommage", type: "" },
  { terme: "o bico", definition: "bec d'un oiseau", type: "" },
  { terme: "a espécie ameaçada", definition: "espèce menacée de disparition", type: "" },
  { terme: "o jardim zoológico", definition: "zoo, parc zoologique", type: "" },
  { terme: "o campo", definition: "campagne ; aussi un champ cultivé", type: "" },
  { terme: "a montanha", definition: "montagne", type: "" },
  { terme: "a serra", definition: "chaîne de montagnes, massif ; aussi une scie", type: "" },
  { terme: "o vale", definition: "vallée", type: "" },
  { terme: "a planície", definition: "plaine", type: "" },
  { terme: "o rio", definition: "rivière, fleuve", type: "" },
  { terme: "o lago", definition: "lac", type: "" },
  { terme: "a cascata", definition: "cascade, chute d'eau", type: "" },
  { terme: "a floresta", definition: "forêt", type: "" },
  { terme: "a praia", definition: "plage", type: "" },
  { terme: "a falésia", definition: "falaise", type: "" },
  { terme: "a ilha", definition: "île", type: "" },
  { terme: "a gruta", definition: "grotte", type: "" },
  { terme: "o deserto", definition: "désert", type: "" },
  { terme: "a árvore", definition: "arbre", type: "" },
  { terme: "o sobreiro", definition: "chêne-liège, arbre emblématique du Portugal", type: "" },
  { terme: "o pinheiro", definition: "pin", type: "" },
  { terme: "a oliveira", definition: "olivier", type: "" },
  { terme: "a folha", definition: "feuille d'arbre ; aussi une feuille de papier", type: "" },
  { terme: "a raiz", definition: "racine", type: "" },
  { terme: "a flor", definition: "fleur", type: "" },
  { terme: "o cogumelo", definition: "champignon", type: "" },
  { terme: "o ninho", definition: "nid", type: "" },
  { terme: "o parque natural", definition: "parc naturel protégé", type: "" },
  // —— 15 verbes et locutions verbales ——
  { terme: "ladrar", definition: "aboyer", type: "" },
  { terme: "miar", definition: "miauler", type: "" },
  { terme: "morder", definition: "mordre", type: "" },
  { terme: "voar", definition: "voler dans les airs ; jamais au sens de dérober (roubar)", type: "" },
  { terme: "caçar", definition: "chasser le gibier", type: "" },
  { terme: "pescar", definition: "pêcher", type: "" },
  { terme: "alimentar", definition: "nourrir un animal ou une personne", type: "" },
  { terme: "domesticar", definition: "domestiquer, apprivoiser", type: "" },
  { terme: "trepar", definition: "grimper, notamment aux arbres", type: "" },
  { terme: "esconder-se", definition: "se cacher", type: "" },
  { terme: "regar", definition: "arroser des plantes", type: "" },
  { terme: "florescer", definition: "fleurir", type: "" },
  { terme: "crescer", definition: "pousser, grandir", type: "" },
  { terme: "colher", definition: "cueillir, récolter ; le nom a colher veut dire cuillère", type: "" },
  { terme: "hibernar", definition: "hiberner", type: "" },
  // —— 20 expressions ——
  { terme: "ter memória de elefante", definition: "avoir une mémoire d'éléphant, ne rien oublier", type: "expression" },
  { terme: "chorar lágrimas de crocodilo", definition: "verser des larmes de crocodile, feindre le chagrin", type: "expression" },
  { terme: "cão que ladra não morde", definition: "ceux qui menacent le plus agissent le moins (≈ chien qui aboie ne mord pas)", type: "expression" },
  { terme: "gato escaldado de água fria tem medo", definition: "chat échaudé craint l'eau froide", type: "expression" },
  { terme: "mais vale um pássaro na mão do que dois a voar", definition: "un tiens vaut mieux que deux tu l'auras (litt. mieux vaut un oiseau dans la main que deux qui volent)", type: "expression" },
  { terme: "uma andorinha não faz a primavera", definition: "un seul signe ne suffit pas à conclure (≈ une hirondelle ne fait pas le printemps)", type: "expression" },
  { terme: "procurar uma agulha num palheiro", definition: "chercher une aiguille dans une botte de foin (litt. dans un pailler)", type: "expression" },
  { terme: "à noite todos os gatos são pardos", definition: "dans l'obscurité, on ne distingue plus les différences (≈ la nuit, tous les chats sont gris)", type: "expression" },
  { terme: "ter macaquinhos no sótão", definition: "avoir des idées farfelues, être un peu dérangé (litt. avoir des petits singes au grenier)", type: "expression" },
  { terme: "ter uma fome de lobo", definition: "avoir une faim de loup", type: "expression" },
  { terme: "quem não tem cão caça com gato", definition: "on fait avec ce qu'on a (≈ faute de grives, on mange des merles)", type: "expression" },
  { terme: "ser a ovelha negra", definition: "être le mouton noir d'un groupe ou d'une famille", type: "expression" },
  { terme: "o peixe morre pela boca", definition: "trop parler finit par nuire (litt. le poisson meurt par la bouche)", type: "expression" },
  { terme: "meter-se na boca do lobo", definition: "se jeter dans la gueule du loup", type: "expression" },
  { terme: "estar como peixe na água", definition: "être parfaitement à l'aise (≈ comme un poisson dans l'eau)", type: "expression" },
  { terme: "os cães ladram e a caravana passa", definition: "les critiques n'arrêtent pas celui qui avance (≈ les chiens aboient, la caravane passe)", type: "expression" },
  { terme: "as árvores não deixam ver a floresta", definition: "les détails empêchent de voir l'ensemble (≈ l'arbre qui cache la forêt)", type: "expression" },
  { terme: "ser um bicho do mato", definition: "être sauvage, fuir la compagnie (litt. être une bête des bois)", type: "expression" },
  { terme: "pôr o carro à frente dos bois", definition: "mettre la charrue avant les bœufs", type: "expression" },
  { terme: "ter olhos de lince", definition: "avoir une vue perçante (≈ des yeux de lynx)", type: "expression" },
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
XLSX.writeFile(wb, join(__dirname, "pack-15-nature-animaux.xlsx"));
