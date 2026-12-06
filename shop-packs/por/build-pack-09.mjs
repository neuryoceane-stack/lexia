/**
 * Pack 9 — Technologie & sciences (langue por).
 * Portugais européen, Acordo Ortográfico. Noms avec l'article défini. Verbes à l'infinitif.
 */
import * as XLSX from "xlsx";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = dirname(fileURLToPath(import.meta.url));

/** @type {{ terme: string; definition: string; type: string }[]} */
const rows = [
  // —— 65 mots du thème ——
  { terme: "a tecnologia", definition: "technologie, ensemble des techniques modernes", type: "" },
  { terme: "a informática", definition: "informatique", type: "" },
  { terme: "o computador", definition: "ordinateur", type: "" },
  { terme: "o computador portátil", definition: "ordinateur portable ; on dit souvent o portátil", type: "" },
  { terme: "o tablet", definition: "tablette tactile", type: "" },
  { terme: "o teclado", definition: "clavier d'ordinateur ou de téléphone", type: "" },
  { terme: "o rato", definition: "souris d'ordinateur ; désigne aussi l'animal", type: "" },
  { terme: "a impressora", definition: "imprimante", type: "" },
  { terme: "o ficheiro", definition: "fichier informatique", type: "" },
  { terme: "a pen", definition: "clé USB (on dit aussi pen drive)", type: "" },
  { terme: "o disco rígido", definition: "disque dur", type: "" },
  { terme: "a memória", definition: "mémoire d'un appareil ou d'une personne", type: "" },
  { terme: "o processador", definition: "processeur, puce qui fait les calculs", type: "" },
  { terme: "o programa", definition: "logiciel ; désigne aussi une émission de télévision", type: "" },
  { terme: "o sistema operativo", definition: "système d'exploitation (terme du Portugal)", type: "" },
  { terme: "a internet", definition: "internet, réseau mondial", type: "" },
  { terme: "a rede", definition: "réseau qui relie des appareils ; aussi un filet", type: "" },
  { terme: "a rede sem fios", definition: "réseau sans fil, wifi", type: "" },
  { terme: "o servidor", definition: "serveur informatique", type: "" },
  { terme: "o site", definition: "site internet ; la forme recommandée est o sítio", type: "" },
  { terme: "o navegador", definition: "navigateur web ; désigne aussi un marin explorateur", type: "" },
  { terme: "o correio eletrónico", definition: "courrier électronique, e-mail", type: "" },
  { terme: "o anexo", definition: "pièce jointe d'un message", type: "" },
  { terme: "os dados", definition: "données numériques ; o dado est aussi un dé à jouer", type: "" },
  { terme: "a base de dados", definition: "base de données", type: "" },
  { terme: "a nuvem", definition: "cloud, stockage en ligne ; au sens propre, un nuage", type: "" },
  { terme: "a atualização", definition: "mise à jour d'un logiciel ou d'une appli", type: "" },
  { terme: "a avaria", definition: "panne d'une machine", type: "" },
  { terme: "o vírus informático", definition: "virus informatique", type: "" },
  { terme: "o pirata informático", definition: "pirate informatique, hacker", type: "" },
  { terme: "a cibersegurança", definition: "cybersécurité, protection des systèmes numériques", type: "" },
  { terme: "a inteligência artificial", definition: "intelligence artificielle", type: "" },
  { terme: "o robô", definition: "robot", type: "" },
  { terme: "o programador", definition: "programmeur, développeur", type: "" },
  { terme: "o código", definition: "code informatique ; aussi un code secret ou de loi", type: "" },
  { terme: "a bateria", definition: "batterie d'un appareil ; aussi l'instrument de musique", type: "" },
  { terme: "o carregador", definition: "chargeur", type: "" },
  { terme: "a tomada", definition: "prise électrique", type: "" },
  { terme: "o cabo", definition: "câble ; o cabo désigne aussi un cap en géographie", type: "" },
  { terme: "os auscultadores", definition: "casque audio ou écouteurs (terme du Portugal)", type: "" },
  { terme: "a fibra ótica", definition: "fibre optique", type: "" },
  { terme: "o ecrã tátil", definition: "écran tactile", type: "" },
  { terme: "o engenheiro", definition: "ingénieur", type: "" },
  { terme: "a ciência", definition: "science", type: "" },
  { terme: "o cientista", definition: "scientifique, savant", type: "" },
  { terme: "o investigador", definition: "chercheur ; faux ami : pas un enquêteur de police", type: "" },
  { terme: "a investigação", definition: "recherche scientifique ; aussi une enquête", type: "" },
  { terme: "o laboratório", definition: "laboratoire", type: "" },
  { terme: "a experiência", definition: "expérience scientifique ; aussi le vécu", type: "" },
  { terme: "a hipótese", definition: "hypothèse", type: "" },
  { terme: "a descoberta", definition: "découverte", type: "" },
  { terme: "a invenção", definition: "invention", type: "" },
  { terme: "a teoria", definition: "théorie", type: "" },
  { terme: "a física", definition: "physique, science de la matière et de l'énergie", type: "" },
  { terme: "a química", definition: "chimie", type: "" },
  { terme: "a biologia", definition: "biologie, science du vivant", type: "" },
  { terme: "o microscópio", definition: "microscope", type: "" },
  { terme: "o telescópio", definition: "télescope", type: "" },
  { terme: "o átomo", definition: "atome", type: "" },
  { terme: "a molécula", definition: "molécule", type: "" },
  { terme: "a célula", definition: "cellule d'un être vivant", type: "" },
  { terme: "o ADN", definition: "ADN (sigle portugais, comme en français)", type: "" },
  { terme: "a gravidade", definition: "gravité, pesanteur ; aussi le sérieux d'une situation", type: "" },
  { terme: "o satélite", definition: "satellite", type: "" },
  { terme: "o foguetão", definition: "fusée spatiale (terme du Portugal) ; o foguete est une fusée de feu d'artifice", type: "" },

  // —— 15 verbes ——
  { terme: "ligar", definition: "allumer un appareil ; aussi appeler au téléphone", type: "" },
  { terme: "instalar", definition: "installer un logiciel ou un appareil", type: "" },
  { terme: "atualizar", definition: "mettre à jour", type: "" },
  { terme: "guardar", definition: "enregistrer un fichier ; aussi ranger, garder", type: "" },
  { terme: "imprimir", definition: "imprimer", type: "" },
  { terme: "digitalizar", definition: "numériser, scanner un document", type: "" },
  { terme: "clicar", definition: "cliquer", type: "" },
  { terme: "navegar na internet", definition: "naviguer sur internet", type: "" },
  { terme: "pesquisar", definition: "rechercher une information", type: "" },
  { terme: "programar", definition: "écrire un programme ; aussi planifier", type: "" },
  { terme: "inventar", definition: "inventer", type: "" },
  { terme: "descobrir", definition: "découvrir", type: "" },
  { terme: "investigar", definition: "faire des recherches, mener une étude ou une enquête", type: "" },
  { terme: "medir", definition: "mesurer", type: "" },
  { terme: "avariar", definition: "tomber en panne", type: "" },

  // —— 20 expressions ——
  { terme: "a necessidade aguça o engenho", definition: "le besoin rend inventif (litt. la nécessité aiguise l'esprit)", type: "expression" },
  { terme: "ter um parafuso a menos", definition: "être un peu fou (litt. avoir une vis en moins)", type: "expression" },
  { terme: "fez-se luz", definition: "j'ai enfin compris, tout s'éclaire (litt. la lumière s'est faite)", type: "expression" },
  { terme: "carregar baterias", definition: "se reposer pour reprendre des forces (litt. recharger les batteries)", type: "expression" },
  { terme: "ir abaixo", definition: "lâcher, s'arrêter d'un coup (appareil, réseau) ; au figuré, craquer moralement", type: "expression" },
  { terme: "funcionar como um relógio", definition: "marcher parfaitement, sans accroc (litt. fonctionner comme une horloge)", type: "expression" },
  { terme: "por tentativa e erro", definition: "par essais successifs, en tâtonnant", type: "expression" },
  { terme: "tirar a prova dos nove", definition: "vérifier une bonne fois pour toutes (litt. faire la preuve par neuf)", type: "expression" },
  { terme: "fazer contas à vida", definition: "faire le point sur sa situation, surtout financière", type: "expression" },
  { terme: "descobrir a pólvora", definition: "présenter comme neuf ce que tout le monde sait (litt. découvrir la poudre)", type: "expression" },
  { terme: "o ovo de Colombo", definition: "solution évidente à laquelle personne n'avait pensé (litt. l'œuf de Colomb)", type: "expression" },
  { terme: "estar na mesma onda", definition: "être sur la même longueur d'onde", type: "expression" },
  { terme: "à velocidade da luz", definition: "extrêmement vite (litt. à la vitesse de la lumière)", type: "expression" },
  { terme: "pôr à prova", definition: "mettre à l'épreuve", type: "expression" },
  { terme: "nada se perde, tudo se transforma", definition: "rien ne se perd, tout se transforme (formule de Lavoisier)", type: "expression" },
  { terme: "estar a anos-luz", definition: "être très loin de quelque chose (litt. être à des années-lumière)", type: "expression" },
  { terme: "ser uma máquina", definition: "être infatigable et très efficace (litt. être une machine)", type: "expression" },
  { terme: "não é nenhum bicho de sete cabeças", definition: "ce n'est pas si compliqué (litt. ce n'est pas une bête à sept têtes)", type: "expression" },
  { terme: "ser um zero à esquerda", definition: "ne compter pour rien, être nul (litt. être un zéro à gauche)", type: "expression" },
  { terme: "trocar por miúdos", definition: "expliquer simplement, en détail (litt. échanger contre de la petite monnaie)", type: "expression" },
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
