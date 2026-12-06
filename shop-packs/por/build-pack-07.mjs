/**
 * Pack 7 — Vie quotidienne (langue por).
 * Portugais européen, Acordo Ortográfico. Noms avec l'article défini. Verbes à l'infinitif.
 */
import * as XLSX from "xlsx";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = dirname(fileURLToPath(import.meta.url));

/** @type {{ terme: string; definition: string; type: string }[]} */
const rows = [
  // —— 65 mots du thème ——
  { terme: "a casa", definition: "maison, logement où l'on vit ; estar em casa : être chez soi", type: "" },
  { terme: "o apartamento", definition: "appartement dans un immeuble", type: "" },
  { terme: "o T2", definition: "appartement à deux chambres, selon la typologie portugaise des logements", type: "" },
  { terme: "o prédio", definition: "immeuble d'habitation à plusieurs étages", type: "" },
  { terme: "o rés-do-chão", definition: "rez-de-chaussée d'un immeuble", type: "" },
  { terme: "o andar", definition: "étage d'un immeuble ; au Portugal, désigne aussi un appartement", type: "" },
  { terme: "a renda", definition: "loyer payé chaque mois ; faux ami : pas une rente", type: "" },
  { terme: "o senhorio", definition: "propriétaire qui loue un logement", type: "" },
  { terme: "o inquilino", definition: "locataire d'un logement", type: "" },
  { terme: "o vizinho", definition: "personne qui habite à côté de chez soi", type: "" },
  { terme: "a sala de estar", definition: "salon, pièce où l'on se détend", type: "" },
  { terme: "a cozinha", definition: "pièce où l'on prépare les repas ; désigne aussi l'art culinaire", type: "" },
  { terme: "o quarto", definition: "chambre à coucher ; le mot veut aussi dire quart", type: "" },
  { terme: "a casa de banho", definition: "salle de bains, et aussi les toilettes", type: "" },
  { terme: "o corredor", definition: "couloir d'un logement ; le mot désigne aussi un coureur", type: "" },
  { terme: "a varanda", definition: "balcon d'un appartement", type: "" },
  { terme: "a despensa", definition: "garde-manger, cellier ; faux ami : une dépense se dit despesa", type: "" },
  { terme: "o elevador", definition: "ascenseur", type: "" },
  { terme: "as escadas", definition: "escalier, marches entre deux étages", type: "" },
  { terme: "a chave", definition: "clé qui ouvre une porte", type: "" },
  { terme: "a fechadura", definition: "serrure d'une porte", type: "" },
  { terme: "a campainha", definition: "sonnette à l'entrée d'un logement", type: "" },
  { terme: "a mobília", definition: "ensemble des meubles d'un logement", type: "" },
  { terme: "o armário", definition: "placard ou armoire de rangement", type: "" },
  { terme: "o sofá", definition: "canapé du salon", type: "" },
  { terme: "a cama", definition: "lit où l'on dort", type: "" },
  { terme: "a almofada", definition: "oreiller, ou coussin de canapé", type: "" },
  { terme: "o lençol", definition: "drap de lit", type: "" },
  { terme: "o cobertor", definition: "couverture chaude posée sur le lit", type: "" },
  { terme: "o candeeiro", definition: "lampe d'intérieur (terme usuel au Portugal)", type: "" },
  { terme: "o frigorífico", definition: "réfrigérateur (terme usuel au Portugal)", type: "" },
  { terme: "o fogão", definition: "cuisinière, plaques de cuisson", type: "" },
  { terme: "o forno", definition: "four de la cuisine", type: "" },
  { terme: "o micro-ondas", definition: "four à micro-ondes", type: "" },
  { terme: "a máquina de lavar a roupa", definition: "lave-linge", type: "" },
  { terme: "a máquina de lavar a loiça", definition: "lave-vaisselle", type: "" },
  { terme: "a loiça", definition: "vaisselle : assiettes, verres, couverts", type: "" },
  { terme: "o aspirador", definition: "aspirateur", type: "" },
  { terme: "a vassoura", definition: "balai", type: "" },
  { terme: "a esfregona", definition: "balai à franges pour laver le sol", type: "" },
  { terme: "as tarefas domésticas", definition: "tâches ménagères", type: "" },
  { terme: "a roupa", definition: "vêtements ; désigne aussi le linge à laver", type: "" },
  { terme: "o estendal", definition: "étendoir à linge, souvent sous la fenêtre", type: "" },
  { terme: "o ferro de engomar", definition: "fer à repasser", type: "" },
  { terme: "a toalha", definition: "serviette de toilette ; toalha de mesa : nappe", type: "" },
  { terme: "o sabonete", definition: "savonnette pour se laver les mains", type: "" },
  { terme: "o despertador", definition: "réveil qui sonne le matin", type: "" },
  { terme: "a rotina", definition: "suite d'habitudes répétées chaque jour", type: "" },
  { terme: "o pequeno-almoço", definition: "petit-déjeuner (terme usuel au Portugal)", type: "" },
  { terme: "o almoço", definition: "repas de midi", type: "" },
  { terme: "o lanche", definition: "goûter de l'après-midi", type: "" },
  { terme: "o jantar", definition: "repas du soir ; aussi verbe : dîner", type: "" },
  { terme: "as compras", definition: "courses, achats du quotidien", type: "" },
  { terme: "o supermercado", definition: "supermarché", type: "" },
  { terme: "a mercearia", definition: "épicerie de quartier", type: "" },
  { terme: "o talho", definition: "boucherie (terme usuel au Portugal)", type: "" },
  { terme: "a padaria", definition: "boulangerie", type: "" },
  { terme: "o carrinho de compras", definition: "chariot du supermarché", type: "" },
  { terme: "a caixa", definition: "caisse où l'on paie ; le mot veut aussi dire boîte", type: "" },
  { terme: "o talão", definition: "ticket de caisse", type: "" },
  { terme: "o troco", definition: "monnaie rendue après un paiement", type: "" },
  { terme: "a fila", definition: "file d'attente", type: "" },
  { terme: "a lista de compras", definition: "liste de courses", type: "" },
  { terme: "o correio", definition: "courrier reçu, et le service postal", type: "" },
  { terme: "a conta da luz", definition: "facture d'électricité", type: "" },
  // —— 15 verbes et locutions verbales ——
  { terme: "arrumar", definition: "ranger, mettre de l'ordre", type: "" },
  { terme: "limpar", definition: "nettoyer", type: "" },
  { terme: "lavar a loiça", definition: "faire la vaisselle", type: "" },
  { terme: "estender a roupa", definition: "étendre le linge", type: "" },
  { terme: "passar a ferro", definition: "repasser le linge", type: "" },
  { terme: "aspirar", definition: "passer l'aspirateur ; veut aussi dire aspirer à", type: "" },
  { terme: "fazer a cama", definition: "faire son lit", type: "" },
  { terme: "pôr a mesa", definition: "mettre la table", type: "" },
  { terme: "acordar", definition: "se réveiller, ou réveiller quelqu'un", type: "" },
  { terme: "levantar-se", definition: "se lever le matin", type: "" },
  { terme: "deitar-se", definition: "se coucher, aller au lit", type: "" },
  { terme: "vestir-se", definition: "s'habiller", type: "" },
  { terme: "tomar banho", definition: "prendre une douche ou un bain", type: "" },
  { terme: "ir às compras", definition: "aller faire les courses ou du shopping", type: "" },
  { terme: "mudar de casa", definition: "déménager", type: "" },
  // —— 20 expressions ——
  { terme: "casa roubada, trancas à porta", definition: "on prend des précautions une fois le mal fait (litt. maison cambriolée, verrous à la porte)", type: "expression" },
  { terme: "em casa de ferreiro, espeto de pau", definition: "les cordonniers sont les plus mal chaussés (litt. chez le forgeron, broche en bois)", type: "expression" },
  { terme: "quem casa quer casa", definition: "un couple marié veut son propre foyer (litt. qui se marie veut une maison)", type: "expression" },
  { terme: "santos da casa não fazem milagres", definition: "nul n'est prophète en son pays (litt. les saints de la maison ne font pas de miracles)", type: "expression" },
  { terme: "isto não é a casa da Joana", definition: "ici, on ne fait pas n'importe quoi (litt. ce n'est pas la maison de Joana)", type: "expression" },
  { terme: "pôr a casa em ordem", definition: "remettre de l'ordre dans ses affaires", type: "expression" },
  { terme: "deitar-se com as galinhas", definition: "se coucher très tôt (litt. se coucher avec les poules)", type: "expression" },
  { terme: "levantar-se com os pés de fora", definition: "se lever de mauvaise humeur (litt. se lever les pieds dehors)", type: "expression" },
  { terme: "em casa onde não há pão, todos ralham e ninguém tem razão", definition: "quand l'argent manque au foyer, tout le monde se dispute (litt. dans une maison sans pain, tous grondent et nul n'a raison)", type: "expression" },
  { terme: "fechar com chave de ouro", definition: "terminer en beauté (litt. fermer avec une clé d'or)", type: "expression" },
  { terme: "varrer para debaixo do tapete", definition: "cacher un problème au lieu de le régler (litt. balayer sous le tapis)", type: "expression" },
  { terme: "fazer sala", definition: "tenir compagnie à des invités, faire la conversation", type: "expression" },
  { terme: "chegar de mãos a abanar", definition: "arriver chez quelqu'un les mains vides (litt. les mains qui se balancent)", type: "expression" },
  { terme: "o hábito não faz o monge", definition: "il ne faut pas juger sur l'apparence (litt. l'habit ne fait pas le moine)", type: "expression" },
  { terme: "pôr em pratos limpos", definition: "tirer une affaire au clair (litt. mettre dans des assiettes propres)", type: "expression" },
  { terme: "estar às moscas", definition: "être désert, sans aucun client (litt. être aux mouches)", type: "expression" },
  { terme: "bater com a porta", definition: "partir fâché en claquant la porte, rompre", type: "expression" },
  { terme: "dar com o nariz na porta", definition: "trouver porte close (litt. se cogner le nez contre la porte)", type: "expression" },
  { terme: "o pão nosso de cada dia", definition: "chose qui arrive tous les jours, routine (litt. notre pain quotidien)", type: "expression" },
  { terme: "dia sim, dia não", definition: "un jour sur deux (litt. jour oui, jour non)", type: "expression" },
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
XLSX.writeFile(wb, join(__dirname, "pack-07-vie-quotidienne.xlsx"));
