/**
 * Pack 1 — Environnement & climat (langue por).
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
  { terme: "o ambiente", definition: "environnement naturel ; signifie aussi l'ambiance d'un lieu", type: "" },
  { terme: "o clima", definition: "climat d'une région sur une longue durée", type: "" },
  { terme: "as alterações climáticas", definition: "changement climatique (terme usuel au Portugal)", type: "" },
  { terme: "o aquecimento global", definition: "réchauffement de la planète", type: "" },
  { terme: "o efeito de estufa", definition: "effet de serre qui retient la chaleur", type: "" },
  { terme: "os gases com efeito de estufa", definition: "gaz qui renforcent l'effet de serre", type: "" },
  { terme: "o dióxido de carbono", definition: "dioxyde de carbone, CO2", type: "" },
  { terme: "a pegada de carbono", definition: "empreinte carbone d'une activité", type: "" },
  { terme: "a poluição", definition: "pollution d'un air, d'une eau ou d'un sol", type: "" },
  { terme: "a qualidade do ar", definition: "qualité de l'air que l'on respire", type: "" },
  { terme: "o fumo", definition: "fumée qui se dégage d'un feu", type: "" },
  { terme: "o lixo", definition: "ordures ménagères", type: "" },
  { terme: "os resíduos", definition: "déchets, dans la langue administrative", type: "" },
  { terme: "o caixote do lixo", definition: "poubelle de la maison", type: "" },
  { terme: "o ecoponto", definition: "ensemble de conteneurs de tri sélectif dans la rue", type: "" },
  { terme: "a reciclagem", definition: "recyclage d'une matière usagée", type: "" },
  { terme: "a triagem", definition: "tri des déchets par matière", type: "" },
  { terme: "a embalagem", definition: "emballage d'un produit", type: "" },
  { terme: "o plástico", definition: "matière plastique", type: "" },
  { terme: "o saco de plástico", definition: "sac en plastique", type: "" },
  { terme: "o aterro sanitário", definition: "décharge contrôlée ; faux ami : aterro n'a rien d'un atterrissage", type: "" },
  { terme: "o desperdício", definition: "gaspillage d'une ressource", type: "" },
  { terme: "a sustentabilidade", definition: "durabilité, développement durable", type: "" },
  { terme: "sustentável", definition: "durable, qui préserve les ressources", type: "" },
  { terme: "biodegradável", definition: "qui se décompose naturellement", type: "" },
  { terme: "descartável", definition: "jetable, à usage unique", type: "" },
  { terme: "reutilizável", definition: "qu'on peut utiliser plusieurs fois", type: "" },
  { terme: "ecológico", definition: "qui respecte l'environnement", type: "" },
  { terme: "poluente", definition: "qui pollue", type: "" },
  { terme: "a energia renovável", definition: "énergie renouvelable", type: "" },
  { terme: "a energia solar", definition: "énergie tirée du soleil", type: "" },
  { terme: "a energia eólica", definition: "énergie tirée du vent", type: "" },
  { terme: "o aerogerador", definition: "éolienne qui produit de l'électricité", type: "" },
  { terme: "o painel solar", definition: "panneau solaire", type: "" },
  { terme: "a barragem", definition: "barrage qui retient l'eau d'un fleuve", type: "" },
  { terme: "a central nuclear", definition: "centrale nucléaire", type: "" },
  { terme: "o combustível fóssil", definition: "combustible fossile : charbon, pétrole, gaz", type: "" },
  { terme: "o petróleo", definition: "pétrole brut", type: "" },
  { terme: "o carvão", definition: "charbon", type: "" },
  { terme: "a transição energética", definition: "passage à des énergies moins polluantes", type: "" },
  { terme: "a maré negra", definition: "marée noire", type: "" },
  { terme: "a seca", definition: "sécheresse ; nom, à ne pas confondre avec l'adjectif seco", type: "" },
  { terme: "a cheia", definition: "crue d'un cours d'eau qui déborde", type: "" },
  { terme: "o incêndio florestal", definition: "feu de forêt", type: "" },
  { terme: "a onda de calor", definition: "canicule (litt. vague de chaleur)", type: "" },
  { terme: "a tempestade", definition: "tempête", type: "" },
  { terme: "o furacão", definition: "ouragan", type: "" },
  { terme: "a trovoada", definition: "orage avec tonnerre", type: "" },
  { terme: "o relâmpago", definition: "éclair dans le ciel", type: "" },
  { terme: "o granizo", definition: "grêle", type: "" },
  { terme: "o nevoeiro", definition: "brouillard épais", type: "" },
  { terme: "a chuva ácida", definition: "pluie acide", type: "" },
  { terme: "a camada de ozono", definition: "couche d'ozone", type: "" },
  { terme: "a desflorestação", definition: "déforestation", type: "" },
  { terme: "a reflorestação", definition: "reboisement", type: "" },
  { terme: "a biodiversidade", definition: "biodiversité", type: "" },
  { terme: "a extinção", definition: "disparition définitive d'une espèce", type: "" },
  { terme: "o ecossistema", definition: "écosystème", type: "" },
  { terme: "a erosão", definition: "usure d'un sol ou d'une côte", type: "" },
  { terme: "a subida do nível do mar", definition: "montée du niveau des océans", type: "" },
  { terme: "o degelo", definition: "fonte des glaces", type: "" },
  { terme: "o glaciar", definition: "glacier", type: "" },
  { terme: "a escassez de água", definition: "pénurie d'eau", type: "" },
  { terme: "o ambientalista", definition: "militant écologiste", type: "" },
  { terme: "a agricultura biológica", definition: "agriculture bio", type: "" },
  // —— 15 verbes et locutions verbales ——
  { terme: "poluir", definition: "polluer un milieu", type: "" },
  { terme: "reciclar", definition: "recycler", type: "" },
  { terme: "separar o lixo", definition: "trier ses déchets", type: "" },
  { terme: "deitar fora", definition: "jeter à la poubelle ; deitar seul veut dire coucher", type: "" },
  { terme: "poupar", definition: "économiser l'eau ou l'énergie", type: "" },
  { terme: "desperdiçar", definition: "gaspiller", type: "" },
  { terme: "reutilizar", definition: "réutiliser", type: "" },
  { terme: "proteger", definition: "protéger un milieu ou une espèce", type: "" },
  { terme: "aquecer", definition: "chauffer, se réchauffer", type: "" },
  { terme: "derreter", definition: "fondre, pour la glace ou la neige", type: "" },
  { terme: "desligar", definition: "éteindre un appareil, couper le courant", type: "" },
  { terme: "plantar árvores", definition: "planter des arbres", type: "" },
  { terme: "apagar um incêndio", definition: "éteindre un incendie ; apagar veut aussi dire effacer", type: "" },
  { terme: "reduzir as emissões", definition: "diminuer les rejets polluants", type: "" },
  { terme: "esgotar-se", definition: "s'épuiser, pour une ressource ou un stock", type: "" },
  // —— 20 expressions ——
  { terme: "chover a cântaros", definition: "pleuvoir à verse (litt. pleuvoir à cruches)", type: "expression" },
  { terme: "chover no molhado", definition: "répéter l'évidence, faire un effort inutile (litt. pleuvoir sur le mouillé)", type: "expression" },
  { terme: "depois da tempestade vem a bonança", definition: "après les ennuis revient le calme (litt. après la tempête vient l'accalmie)", type: "expression" },
  { terme: "uma tempestade num copo de água", definition: "grosse agitation pour un motif minuscule (litt. une tempête dans un verre d'eau)", type: "expression" },
  { terme: "água mole em pedra dura tanto bate até que fura", definition: "la persévérance vient à bout de tout (litt. l'eau molle sur la pierre dure frappe tant qu'elle la perce)", type: "expression" },
  { terme: "andar com a cabeça nas nuvens", definition: "être distrait, rêveur (litt. avoir la tête dans les nuages)", type: "expression" },
  { terme: "não há fumo sem fogo", definition: "toute rumeur a un fond de vérité (litt. pas de fumée sans feu)", type: "expression" },
  { terme: "deitar achas na fogueira", definition: "envenimer une dispute (litt. jeter des bûches dans le feu)", type: "expression" },
  { terme: "brincar com o fogo", definition: "prendre un risque en connaissant le danger", type: "expression" },
  { terme: "pôr as mãos no fogo por alguém", definition: "se porter garant de quelqu'un (litt. mettre les mains au feu)", type: "expression" },
  { terme: "tirar o cavalinho da chuva", definition: "renoncer à un espoir, laisser tomber (litt. retirer le petit cheval de la pluie)", type: "expression" },
  { terme: "a gota de água que fez transbordar o copo", definition: "petit incident qui fait éclater une colère contenue (litt. la goutte qui a fait déborder le verre)", type: "expression" },
  { terme: "quem semeia ventos colhe tempestades", definition: "qui provoque des conflits en subit les conséquences (litt. qui sème le vent récolte la tempête)", type: "expression" },
  { terme: "ir por água abaixo", definition: "échouer, tomber à l'eau (litt. partir au fil de l'eau)", type: "expression" },
  { terme: "águas passadas não movem moinhos", definition: "inutile de revenir sur le passé (litt. l'eau passée ne fait pas tourner les moulins)", type: "expression" },
  { terme: "nem tanto ao mar nem tanto à terra", definition: "ni trop ni trop peu, garder la juste mesure", type: "expression" },
  { terme: "ficar em águas de bacalhau", definition: "rester en suspens, ne jamais aboutir (litt. rester dans les eaux de la morue)", type: "expression" },
  { terme: "está um tempo de cão", definition: "il fait un temps exécrable (litt. il fait un temps de chien)", type: "expression" },
  { terme: "contra ventos e marés", definition: "malgré tous les obstacles (litt. contre vents et marées)", type: "expression" },
  { terme: "sol de pouca dura", definition: "bonheur ou succès éphémère (litt. soleil de courte durée)", type: "expression" },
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
XLSX.writeFile(wb, join(__dirname, "pack-01-environnement.xlsx"));
