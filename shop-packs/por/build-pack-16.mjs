/**
 * Pack 16 — Ville & orientation (langue por).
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
  { terme: "a cidade", definition: "ville", type: "" },
  { terme: "a vila", definition: "petite ville, bourg ; faux ami : pas une villa", type: "" },
  { terme: "a aldeia", definition: "village", type: "" },
  { terme: "o centro histórico", definition: "centre historique d'une ville", type: "" },
  { terme: "a baixa", definition: "ville basse, quartier central et commerçant (la Baixa de Lisbonne)", type: "" },
  { terme: "os arredores", definition: "environs, alentours d'une ville", type: "" },
  { terme: "o subúrbio", definition: "banlieue", type: "" },
  { terme: "o bairro", definition: "quartier", type: "" },
  { terme: "a freguesia", definition: "plus petite division administrative, équivalent d'un quartier ou d'une petite commune", type: "" },
  { terme: "o morador", definition: "habitant d'une rue ou d'un quartier, résident", type: "" },
  { terme: "a rua", definition: "rue", type: "" },
  { terme: "a avenida", definition: "avenue", type: "" },
  { terme: "a praça", definition: "place d'une ville", type: "" },
  { terme: "o largo", definition: "petite place, souvent devant une église ; l'adjectif largo veut dire large", type: "" },
  { terme: "a rotunda", definition: "rond-point", type: "" },
  { terme: "o cruzamento", definition: "carrefour, croisement", type: "" },
  { terme: "o semáforo", definition: "feu de circulation", type: "" },
  { terme: "a passadeira", definition: "passage piéton", type: "" },
  { terme: "o passeio", definition: "trottoir ; aussi une promenade", type: "" },
  { terme: "a esquina", definition: "coin de rue, angle", type: "" },
  { terme: "o beco", definition: "ruelle étroite, impasse", type: "" },
  { terme: "a calçada", definition: "rue pavée ; la calçada portuguesa est le pavage en mosaïque des trottoirs", type: "" },
  { terme: "a ponte", definition: "pont", type: "" },
  { terme: "o quarteirão", definition: "pâté de maisons", type: "" },
  { terme: "a zona pedonal", definition: "zone piétonne", type: "" },
  { terme: "o parque de estacionamento", definition: "parking", type: "" },
  { terme: "o parquímetro", definition: "horodateur", type: "" },
  { terme: "o táxi", definition: "taxi", type: "" },
  { terme: "a ciclovia", definition: "piste cyclable", type: "" },
  { terme: "a trotinete", definition: "trottinette", type: "" },
  { terme: "a linha", definition: "ligne de bus ou de métro ; aussi un fil", type: "" },
  { terme: "o trânsito", definition: "circulation routière, trafic", type: "" },
  { terme: "a hora de ponta", definition: "heure de pointe", type: "" },
  { terme: "o peão", definition: "piéton ; aussi un pion aux échecs", type: "" },
  { terme: "o sinal de trânsito", definition: "panneau de signalisation", type: "" },
  { terme: "o sentido único", definition: "sens unique", type: "" },
  { terme: "os pontos cardeais", definition: "points cardinaux", type: "" },
  { terme: "a planta da cidade", definition: "plan de ville ; planta veut aussi dire plante", type: "" },
  { terme: "a bússola", definition: "boussole", type: "" },
  { terme: "o posto de turismo", definition: "office de tourisme", type: "" },
  { terme: "a morada", definition: "adresse postale ; faux ami : pas une demeure", type: "" },
  { terme: "o código postal", definition: "code postal", type: "" },
  { terme: "a igreja", definition: "église", type: "" },
  { terme: "a sé", definition: "cathédrale", type: "" },
  { terme: "o castelo", definition: "château fort", type: "" },
  { terme: "o miradouro", definition: "belvédère, point de vue aménagé", type: "" },
  { terme: "o jardim público", definition: "jardin public", type: "" },
  { terme: "a feira", definition: "marché en plein air, foire", type: "" },
  { terme: "o centro comercial", definition: "centre commercial", type: "" },
  { terme: "a montra", definition: "vitrine d'un magasin ; faux ami : pas une montre", type: "" },
  { terme: "o quiosque", definition: "kiosque à journaux", type: "" },
  { terme: "os correios", definition: "la poste, bureau de poste", type: "" },
  { terme: "a esquadra da polícia", definition: "commissariat de police", type: "" },
  { terme: "o quartel dos bombeiros", definition: "caserne de pompiers", type: "" },
  { terme: "o arranha-céus", definition: "gratte-ciel", type: "" },
  { terme: "o edifício", definition: "bâtiment, édifice", type: "" },
  { terme: "as obras", definition: "travaux dans la rue ou dans un bâtiment", type: "" },
  { terme: "o banco de jardim", definition: "banc public", type: "" },
  { terme: "urbano", definition: "urbain", type: "" },
  { terme: "movimentado", definition: "animé, très fréquenté, pour une rue ou un lieu", type: "" },
  { terme: "perto", definition: "près, à proximité", type: "" },
  { terme: "longe", definition: "loin", type: "" },
  { terme: "atrás de", definition: "derrière", type: "" },
  { terme: "ao lado de", definition: "à côté de", type: "" },
  { terme: "ao fundo da rua", definition: "au bout de la rue", type: "" },
  // —— 15 verbes et locutions verbales ——
  { terme: "virar à esquerda", definition: "tourner à gauche", type: "" },
  { terme: "virar à direita", definition: "tourner à droite", type: "" },
  { terme: "seguir em frente", definition: "continuer tout droit", type: "" },
  { terme: "atravessar a rua", definition: "traverser la rue", type: "" },
  { terme: "orientar-se", definition: "s'orienter, se repérer", type: "" },
  { terme: "indicar o caminho", definition: "indiquer le chemin à quelqu'un", type: "" },
  { terme: "perguntar o caminho", definition: "demander son chemin", type: "" },
  { terme: "estacionar", definition: "se garer, stationner", type: "" },
  { terme: "apanhar um táxi", definition: "prendre un taxi", type: "" },
  { terme: "passear", definition: "se promener, flâner", type: "" },
  { terme: "morar", definition: "habiter, résider", type: "" },
  { terme: "voltar para trás", definition: "rebrousser chemin, faire demi-tour", type: "" },
  { terme: "ficar", definition: "se trouver, être situé (o museu fica perto) ; aussi rester", type: "" },
  { terme: "andar a pé", definition: "aller à pied, marcher", type: "" },
  { terme: "localizar", definition: "localiser, repérer sur un plan", type: "" },
  // —— 20 expressions ——
  { terme: "todos os caminhos vão dar a Roma", definition: "tous les chemins mènent à Rome", type: "expression" },
  { terme: "Roma e Pavia não se fizeram num dia", definition: "les grandes choses demandent du temps (≈ Rome ne s'est pas faite en un jour)", type: "expression" },
  { terme: "quem tem boca vai a Roma", definition: "en demandant, on trouve toujours son chemin (litt. qui a une bouche va à Rome)", type: "expression" },
  { terme: "estar num beco sem saída", definition: "être dans une impasse, sans solution", type: "expression" },
  { terme: "andar às voltas", definition: "tourner en rond, ne pas avancer", type: "expression" },
  { terme: "perder o norte", definition: "perdre le nord, ne plus savoir où l'on en est", type: "expression" },
  { terme: "quem se mete por atalhos mete-se em trabalhos", definition: "les raccourcis attirent les ennuis (litt. qui prend des raccourcis se met dans les tracas)", type: "expression" },
  { terme: "estar ao virar da esquina", definition: "être tout proche, imminent (litt. être au coin de la rue)", type: "expression" },
  { terme: "andar na rua da amargura", definition: "traverser une période de misère (litt. marcher dans la rue de l'amertume)", type: "expression" },
  { terme: "ficar a ver a banda passar", definition: "rester spectateur sans agir (litt. regarder passer la fanfare)", type: "expression" },
  { terme: "conhecer como a palma da mão", definition: "connaître comme sa poche (litt. comme la paume de sa main)", type: "expression" },
  { terme: "andar de porta em porta", definition: "faire du porte-à-porte, solliciter tout le monde", type: "expression" },
  { terme: "onde Judas perdeu as botas", definition: "au fin fond de nulle part (litt. là où Judas a perdu ses bottes)", type: "expression" },
  { terme: "cortar caminho", definition: "prendre un raccourci", type: "expression" },
  { terme: "ir dar uma volta", definition: "aller faire un tour ; à l'impératif, envoyer promener quelqu'un", type: "expression" },
  { terme: "o caminho faz-se caminhando", definition: "on trouve sa voie en agissant (litt. le chemin se fait en marchant)", type: "expression" },
  { terme: "ir por maus caminhos", definition: "mal tourner, prendre une mauvaise pente", type: "expression" },
  { terme: "bater a todas as portas", definition: "frapper à toutes les portes, solliciter toutes les aides possibles", type: "expression" },
  { terme: "quem não viu Lisboa não viu coisa boa", definition: "Lisbonne est incomparable (litt. qui n'a pas vu Lisbonne n'a rien vu de beau)", type: "expression" },
  { terme: "não chegar a lado nenhum", definition: "n'aboutir à rien (litt. n'arriver nulle part)", type: "expression" },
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
XLSX.writeFile(wb, join(__dirname, "pack-16-ville-orientation.xlsx"));
