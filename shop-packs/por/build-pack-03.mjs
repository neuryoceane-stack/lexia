/**
 * Pack 3 — Travail & carrière (langue por).
 * Portugais européen, Acordo Ortográfico. Noms avec l'article défini. Verbes à l'infinitif.
 */
import * as XLSX from "xlsx";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = dirname(fileURLToPath(import.meta.url));

/** @type {{ terme: string; definition: string; type: string }[]} */
const rows = [
  // —— 65 mots du thème ——
  { terme: "o emprego", definition: "emploi, poste que l'on occupe", type: "" },
  { terme: "a profissão", definition: "métier exercé, profession", type: "" },
  { terme: "a carreira", definition: "parcours professionnel, carrière", type: "" },
  { terme: "o cargo", definition: "fonction, poste occupé ; pas une cargaison, qui se dit carga", type: "" },
  { terme: "o currículo", definition: "curriculum vitæ, CV", type: "" },
  { terme: "a carta de motivação", definition: "lettre de motivation ; carta veut dire lettre, pas carte", type: "" },
  { terme: "a candidatura espontânea", definition: "candidature spontanée envoyée sans offre publiée", type: "" },
  { terme: "a entrevista de emprego", definition: "entretien d'embauche", type: "" },
  { terme: "o recrutamento", definition: "recrutement de nouveaux salariés", type: "" },
  { terme: "a vaga", definition: "poste vacant à pourvoir ; une vague se dit a onda", type: "" },
  { terme: "o anúncio de emprego", definition: "offre d'emploi publiée", type: "" },
  { terme: "o salário", definition: "salaire", type: "" },
  { terme: "o ordenado", definition: "salaire fixe versé chaque mois", type: "" },
  { terme: "o recibo de vencimento", definition: "bulletin de paie", type: "" },
  { terme: "o subsídio de férias", definition: "prime équivalant à un mois de salaire, versée avant l'été", type: "" },
  { terme: "o subsídio de Natal", definition: "treizième mois versé en fin d'année", type: "" },
  { terme: "o subsídio de desemprego", definition: "allocation chômage", type: "" },
  { terme: "o desemprego", definition: "chômage", type: "" },
  { terme: "o patrão", definition: "patron, propriétaire de l'entreprise", type: "" },
  { terme: "o chefe", definition: "supérieur hiérarchique direct", type: "" },
  { terme: "o colega de trabalho", definition: "collègue", type: "" },
  { terme: "a equipa", definition: "équipe de travail (au Portugal ; equipe au Brésil)", type: "" },
  { terme: "o diretor", definition: "directeur d'un service ou d'une entreprise", type: "" },
  { terme: "o estagiário", definition: "stagiaire", type: "" },
  { terme: "o estágio", definition: "stage en entreprise", type: "" },
  { terme: "o aprendiz", definition: "apprenti qui se forme auprès d'un professionnel", type: "" },
  { terme: "o trabalhador independente", definition: "travailleur indépendant, à son compte", type: "" },
  { terme: "os recibos verdes", definition: "régime de l'indépendant qui facture chaque prestation (litt. reçus verts)", type: "" },
  { terme: "o funcionário público", definition: "fonctionnaire", type: "" },
  { terme: "a empresa", definition: "entreprise", type: "" },
  { terme: "a sede", definition: "siège social ; le même mot veut aussi dire soif", type: "" },
  { terme: "a filial", definition: "filiale d'un groupe", type: "" },
  { terme: "o escritório", definition: "bureau, lieu où l'on travaille", type: "" },
  { terme: "a secretária", definition: "bureau (le meuble) ; désigne aussi la secrétaire", type: "" },
  { terme: "a oficina", definition: "atelier, garage de réparation ; pas une officine", type: "" },
  { terme: "a fábrica", definition: "usine de production", type: "" },
  { terme: "o turno", definition: "tranche horaire d'un travail posté", type: "" },
  { terme: "o horário de trabalho", definition: "horaires de travail", type: "" },
  { terme: "as horas extraordinárias", definition: "heures supplémentaires", type: "" },
  { terme: "o teletrabalho", definition: "télétravail", type: "" },
  { terme: "o tempo parcial", definition: "temps partiel", type: "" },
  { terme: "o contrato a termo", definition: "contrat à durée déterminée, CDD", type: "" },
  { terme: "o contrato sem termo", definition: "contrat à durée indéterminée, CDI", type: "" },
  { terme: "o período experimental", definition: "période d'essai", type: "" },
  { terme: "a promoção", definition: "promotion à un poste plus élevé", type: "" },
  { terme: "o aumento", definition: "augmentation de salaire", type: "" },
  { terme: "a demissão", definition: "démission ; demitir alguém veut dire au contraire le renvoyer", type: "" },
  { terme: "o despedimento", definition: "licenciement", type: "" },
  { terme: "a indemnização", definition: "indemnité versée au salarié", type: "" },
  { terme: "a reforma", definition: "retraite ; le mot veut aussi dire réforme", type: "" },
  { terme: "a licença de maternidade", definition: "congé maternité ; licença veut dire congé ou permission, pas licence", type: "" },
  { terme: "o dia de folga", definition: "jour de repos dans la semaine de travail", type: "" },
  { terme: "a baixa médica", definition: "arrêt maladie", type: "" },
  { terme: "o sindicato", definition: "syndicat", type: "" },
  { terme: "a greve", definition: "grève", type: "" },
  { terme: "o salário mínimo", definition: "salaire minimum légal", type: "" },
  { terme: "a reunião", definition: "réunion de travail", type: "" },
  { terme: "o prazo", definition: "délai, date limite", type: "" },
  { terme: "a tarefa", definition: "tâche à accomplir", type: "" },
  { terme: "a formação profissional", definition: "formation professionnelle", type: "" },
  { terme: "o mercado de trabalho", definition: "marché du travail", type: "" },
  { terme: "o esgotamento", definition: "épuisement professionnel, burn-out", type: "" },
  { terme: "os recursos humanos", definition: "ressources humaines, service du personnel", type: "" },
  { terme: "o empregador", definition: "employeur", type: "" },
  { terme: "a pasta", definition: "porte-documents, dossier ; les pâtes se disent massa", type: "" },
  // —— 15 verbes et locutions verbales ——
  { terme: "candidatar-se", definition: "postuler à un emploi", type: "" },
  { terme: "contratar", definition: "embaucher", type: "" },
  { terme: "despedir", definition: "licencier ; despedir-se veut dire faire ses adieux", type: "" },
  { terme: "demitir-se", definition: "démissionner", type: "" },
  { terme: "pretender", definition: "avoir l'intention de, souhaiter ; pas prétendre", type: "" },
  { terme: "negociar", definition: "négocier", type: "" },
  { terme: "cumprir um prazo", definition: "respecter un délai", type: "" },
  { terme: "reformar-se", definition: "prendre sa retraite", type: "" },
  { terme: "assinar um contrato", definition: "signer un contrat", type: "" },
  { terme: "tirar férias", definition: "prendre des congés", type: "" },
  { terme: "fazer greve", definition: "faire grève", type: "" },
  { terme: "meter baixa", definition: "se mettre en arrêt maladie (familier)", type: "" },
  { terme: "ser promovido", definition: "être promu", type: "" },
  { terme: "picar o ponto", definition: "pointer à l'arrivée ou au départ", type: "" },
  { terme: "chefiar", definition: "diriger une équipe", type: "" },
  // —— 20 expressions ——
  { terme: "arregaçar as mangas", definition: "se mettre sérieusement au travail (litt. retrousser les manches)", type: "expression" },
  { terme: "deitar mãos à obra", definition: "commencer un travail sans attendre (litt. jeter les mains à l'ouvrage)", type: "expression" },
  { terme: "pôr no olho da rua", definition: "mettre quelqu'un à la porte (litt. mettre dans l'œil de la rue)", type: "expression" },
  { terme: "dar o litro", definition: "se donner à fond (litt. donner le litre)", type: "expression" },
  { terme: "trabalhar para o boneco", definition: "travailler pour rien, sans résultat (litt. travailler pour la poupée)", type: "expression" },
  { terme: "ser pau para toda a obra", definition: "être bon à tout faire (litt. être le bois de tous les chantiers)", type: "expression" },
  { terme: "vestir a camisola", definition: "s'investir à fond pour son entreprise (litt. enfiler le maillot)", type: "expression" },
  { terme: "dar graxa", definition: "flatter un supérieur, lécher les bottes (litt. donner du cirage)", type: "expression" },
  { terme: "ter uma cunha", definition: "avoir du piston (litt. avoir un coin)", type: "expression" },
  { terme: "suar as estopinhas", definition: "se donner un mal fou (litt. suer les étoupes)", type: "expression" },
  { terme: "não ter mãos a medir", definition: "être débordé de travail", type: "expression" },
  { terme: "matar dois coelhos de uma cajadada", definition: "faire d'une pierre deux coups (litt. tuer deux lapins d'un coup de bâton)", type: "expression" },
  { terme: "quem não arrisca não petisca", definition: "il faut oser pour obtenir quelque chose (litt. qui ne risque pas ne grignote pas)", type: "expression" },
  { terme: "Deus ajuda quem cedo madruga", definition: "l'avenir appartient à ceux qui se lèvent tôt", type: "expression" },
  { terme: "ter a faca e o queijo na mão", definition: "avoir toutes les cartes en main (litt. avoir le couteau et le fromage en main)", type: "expression" },
  { terme: "dar com os burros na água", definition: "échouer, se planter (litt. mener les ânes dans l'eau)", type: "expression" },
  { terme: "fazer das tripas coração", definition: "se faire violence pour y arriver (litt. faire des tripes un cœur)", type: "expression" },
  { terme: "subir na vida", definition: "s'élever dans la société, réussir", type: "expression" },
  { terme: "a toque de caixa", definition: "à marche forcée, dans la précipitation (litt. au son du tambour)", type: "expression" },
  { terme: "estar com a corda na garganta", definition: "être pris à la gorge, sous forte pression (litt. avoir la corde au cou)", type: "expression" },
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
