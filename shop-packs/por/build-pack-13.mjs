/**
 * Pack 13 — Argent & économie (langue por).
 * Portugais européen, Acordo Ortográfico. Noms avec l'article défini. Verbes à l'infinitif.
 */
import * as XLSX from "xlsx";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = dirname(fileURLToPath(import.meta.url));

/** @type {{ terme: string; definition: string; type: string }[]} */
const rows = [
  // —— 65 mots du thème ——
  { terme: "o dinheiro", definition: "argent, au sens de monnaie ; le métal se dit prata", type: "" },
  { terme: "o dinheiro vivo", definition: "argent liquide, espèces", type: "" },
  { terme: "a moeda", definition: "pièce de monnaie ; aussi monnaie d'un pays", type: "" },
  { terme: "a nota de banco", definition: "billet de banque ; on dit souvent a nota tout court", type: "" },
  { terme: "o cêntimo", definition: "centime d'euro", type: "" },
  { terme: "o banco", definition: "banque ; aussi banc pour s'asseoir", type: "" },
  { terme: "a conta bancária", definition: "compte en banque", type: "" },
  { terme: "o saldo", definition: "solde d'un compte bancaire, somme disponible", type: "" },
  { terme: "os saldos", definition: "soldes en magasin, au pluriel ; au singulier, o saldo est le solde d'un compte", type: "" },
  { terme: "o extrato bancário", definition: "relevé de compte", type: "" },
  { terme: "o multibanco", definition: "distributeur automatique de billets ; aussi le réseau de paiement par carte au Portugal", type: "" },
  { terme: "o cartão de crédito", definition: "carte de crédit", type: "" },
  { terme: "o IBAN", definition: "numéro international qui identifie un compte bancaire", type: "" },
  { terme: "a transferência bancária", definition: "virement bancaire", type: "" },
  { terme: "o levantamento", definition: "retrait d'argent à la banque ou au distributeur", type: "" },
  { terme: "o depósito", definition: "versement d'argent sur un compte ; aussi réservoir", type: "" },
  { terme: "o empréstimo", definition: "prêt d'argent, emprunt", type: "" },
  { terme: "o crédito à habitação", definition: "prêt immobilier pour acheter un logement", type: "" },
  { terme: "a prestação", definition: "mensualité, versement d'un paiement échelonné", type: "" },
  { terme: "os juros", definition: "intérêts payés sur un prêt ou reçus sur une épargne", type: "" },
  { terme: "a dívida", definition: "dette", type: "" },
  { terme: "a poupança", definition: "épargne, argent mis de côté", type: "" },
  { terme: "o mealheiro", definition: "tirelire", type: "" },
  { terme: "o porta-moedas", definition: "porte-monnaie", type: "" },
  { terme: "o orçamento", definition: "budget ; aussi devis d'un artisan", type: "" },
  { terme: "a despesa", definition: "dépense", type: "" },
  { terme: "o rendimento", definition: "revenu ; aussi rendement", type: "" },
  { terme: "o lucro", definition: "bénéfice, profit", type: "" },
  { terme: "o prejuízo", definition: "perte d'argent, dommage financier", type: "" },
  { terme: "a falência", definition: "faillite d'une entreprise", type: "" },
  { terme: "a crise económica", definition: "crise économique", type: "" },
  { terme: "a inflação", definition: "hausse générale et durable des prix", type: "" },
  { terme: "o custo de vida", definition: "coût de la vie", type: "" },
  { terme: "o preço", definition: "prix d'un produit ou d'un service", type: "" },
  { terme: "a etiqueta", definition: "étiquette qui affiche le prix ; aussi savoir-vivre", type: "" },
  { terme: "o desconto", definition: "réduction, remise sur un prix", type: "" },
  { terme: "a fatura", definition: "facture", type: "" },
  { terme: "o recibo", definition: "reçu, preuve de paiement", type: "" },
  { terme: "o IVA", definition: "TVA, taxe sur la valeur ajoutée", type: "" },
  { terme: "o NIF", definition: "numéro fiscal ; le caissier demande « contribuinte? » pour l'inscrire sur la facture", type: "" },
  { terme: "as Finanças", definition: "le fisc, l'administration des impôts (langage courant)", type: "" },
  { terme: "o IRS", definition: "impôt sur le revenu des particuliers", type: "" },
  { terme: "o seguro", definition: "assurance ; aussi sûr, adjectif", type: "" },
  { terme: "a economia", definition: "économie d'un pays, science économique ; au pluriel, as economias : les économies mises de côté", type: "" },
  { terme: "o mercado", definition: "marché, lieu de vente ou ensemble des échanges économiques", type: "" },
  { terme: "a oferta", definition: "offre, en économie ; aussi cadeau offert", type: "" },
  { terme: "a procura", definition: "demande des consommateurs, en économie", type: "" },
  { terme: "a concorrência", definition: "concurrence entre entreprises", type: "" },
  { terme: "o consumidor", definition: "consommateur", type: "" },
  { terme: "o comércio", definition: "commerce ; le petit commerce se dit comércio tradicional", type: "" },
  { terme: "a loja", definition: "magasin, boutique", type: "" },
  { terme: "o cliente", definition: "client", type: "" },
  { terme: "o vendedor", definition: "vendeur", type: "" },
  { terme: "a bolsa de valores", definition: "Bourse ; seul, a bolsa désigne aussi un sac à main", type: "" },
  { terme: "a ação", definition: "action en Bourse, part d'une société ; aussi action, acte", type: "" },
  { terme: "o investimento", definition: "investissement, placement", type: "" },
  { terme: "a herança", definition: "héritage", type: "" },
  { terme: "a riqueza", definition: "richesse", type: "" },
  { terme: "o câmbio", definition: "change de devises ; aussi taux de change", type: "" },
  { terme: "a mesada", definition: "argent de poche versé chaque mois", type: "" },
  { terme: "rico", definition: "riche", type: "" },
  { terme: "pobre", definition: "pauvre", type: "" },
  { terme: "barato", definition: "bon marché, pas cher", type: "" },
  { terme: "caro", definition: "cher, d'un prix élevé ; aussi cher au cœur", type: "" },
  { terme: "gratuito", definition: "gratuit ; on dit aussi de borla, en langage familier", type: "" },
  // —— 15 verbes et locutions verbales ——
  { terme: "pagar", definition: "payer", type: "" },
  { terme: "gastar", definition: "dépenser ; aussi user, abîmer", type: "" },
  { terme: "custar", definition: "coûter ; aussi être difficile (custa-me : j'ai du mal)", type: "" },
  { terme: "comprar", definition: "acheter", type: "" },
  { terme: "vender", definition: "vendre", type: "" },
  { terme: "levantar dinheiro", definition: "retirer de l'argent", type: "" },
  { terme: "depositar", definition: "déposer de l'argent sur un compte", type: "" },
  { terme: "transferir", definition: "virer de l'argent d'un compte à un autre", type: "" },
  { terme: "emprestar", definition: "prêter ; faux ami : emprunter se dit pedir emprestado", type: "" },
  { terme: "pedir emprestado", definition: "emprunter (litt. demander prêté)", type: "" },
  { terme: "dever", definition: "devoir de l'argent à quelqu'un ; aussi devoir faire quelque chose", type: "" },
  { terme: "investir", definition: "investir, placer de l'argent", type: "" },
  { terme: "endividar-se", definition: "s'endetter", type: "" },
  { terme: "cobrar", definition: "faire payer, encaisser ; aussi réclamer une somme due", type: "" },
  { terme: "regatear", definition: "marchander", type: "" },
  // —— 20 expressions ——
  { terme: "estar teso", definition: "être fauché, sans un sou (litt. être raide)", type: "expression" },
  { terme: "não ter onde cair morto", definition: "être dans la misère (litt. ne pas avoir où tomber mort)", type: "expression" },
  { terme: "nadar em dinheiro", definition: "rouler sur l'or (litt. nager dans l'argent)", type: "expression" },
  { terme: "deitar dinheiro à rua", definition: "jeter l'argent par les fenêtres (litt. jeter l'argent à la rue)", type: "expression" },
  { terme: "custar uma pipa de massa", definition: "coûter une fortune (litt. coûter un tonneau de pâte ; massa veut dire argent en langage familier)", type: "expression" },
  { terme: "o barato sai caro", definition: "acheter trop bon marché finit par coûter plus cher (litt. le bon marché revient cher)", type: "expression" },
  { terme: "tempo é dinheiro", definition: "le temps, c'est de l'argent", type: "expression" },
  { terme: "o dinheiro não traz felicidade", definition: "l'argent ne fait pas le bonheur", type: "expression" },
  { terme: "ser um unhas de fome", definition: "être radin (litt. être un ongles de faim)", type: "expression" },
  { terme: "viver à grande e à francesa", definition: "mener grand train, vivre dans le luxe (litt. vivre en grand et à la française)", type: "expression" },
  { terme: "apertar o cinto", definition: "se serrer la ceinture, réduire ses dépenses", type: "expression" },
  { terme: "ser um negócio da China", definition: "être une affaire en or (litt. être une affaire de Chine)", type: "expression" },
  { terme: "dinheiro chama dinheiro", definition: "l'argent attire l'argent, on ne prête qu'aux riches", type: "expression" },
  { terme: "a cavalo dado não se olha o dente", definition: "à cheval donné, on ne regarde pas la bride : on ne critique pas un cadeau", type: "expression" },
  { terme: "de grão a grão enche a galinha o papo", definition: "petit à petit, l'oiseau fait son nid (litt. grain après grain, la poule remplit son jabot)", type: "expression" },
  { terme: "vender gato por lebre", definition: "tromper sur la marchandise (litt. vendre un chat pour un lièvre)", type: "expression" },
  { terme: "ao preço da chuva", definition: "à prix cassé, pour une bouchée de pain (litt. au prix de la pluie)", type: "expression" },
  { terme: "contas à moda do Porto", definition: "chacun paie sa part de l'addition (litt. comptes à la mode de Porto)", type: "expression" },
  { terme: "abrir os cordões à bolsa", definition: "délier les cordons de la bourse, se décider à payer", type: "expression" },
  { terme: "fazer pela vida", definition: "se démener pour gagner sa vie (litt. faire pour la vie)", type: "expression" },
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
XLSX.writeFile(wb, join(__dirname, "pack-13-argent-economie.xlsx"));
