/**
 * Pack 13 — Argent & économie (langue nld).
 * Néerlandais NL, articles de/het, verbes séparables signalés.
 * Orthographe officielle (Woordenlijst), pas de belgicismes.
 */
import * as XLSX from "xlsx";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = dirname(fileURLToPath(import.meta.url));

/** @type {{ terme: string; definition: string; type: string }[]} */
const rows = [
  // —— 65 mots du thème ——
  { terme: "het bankkantoor", definition: "agence bancaire", type: "" },
  { terme: "de bankrekening", definition: "compte en banque", type: "" },
  { terme: "het bankbiljet", definition: "billet de banque", type: "" },
  { terme: "het muntstuk", definition: "pièce de monnaie", type: "" },
  { terme: "het contant geld", definition: "espèces", type: "" },
  { terme: "de creditcard", definition: "carte de crédit", type: "" },
  { terme: "de pinpas", definition: "carte de paiement par code", type: "" },
  { terme: "de pincode", definition: "code secret de carte", type: "" },
  { terme: "de geldautomaat", definition: "distributeur de billets", type: "" },
  { terme: "het IBAN-nummer", definition: "identifiant international d'un compte", type: "" },
  { terme: "de overschrijving", definition: "virement bancaire", type: "" },
  { terme: "de cheque", definition: "chèque", type: "" },
  { terme: "de valuta", definition: "devise", type: "" },
  { terme: "de wisselkoers", definition: "taux de change", type: "" },
  { terme: "de prijs", definition: "prix", type: "" },
  { terme: "de kosten", definition: "coûts, frais à payer", type: "" },
  { terme: "de kwitantie", definition: "reçu de paiement", type: "" },
  { terme: "de btw", definition: "TVA, taxe sur la valeur ajoutée", type: "" },
  { terme: "de belasting", definition: "impôt", type: "" },
  { terme: "de aangifte", definition: "déclaration fiscale", type: "" },
  { terme: "het huishoudbudget", definition: "budget du foyer", type: "" },
  { terme: "de termijn", definition: "mensualité d'un crédit", type: "" },
  { terme: "de spaarrekening", definition: "compte d'épargne", type: "" },
  { terme: "het spaargeld", definition: "argent mis de côté", type: "" },
  { terme: "de lening", definition: "prêt", type: "" },
  { terme: "de hypotheek", definition: "crédit immobilier", type: "" },
  { terme: "de rente", definition: "taux d'intérêt", type: "" },
  { terme: "de inflatie", definition: "inflation", type: "" },
  { terme: "het bbp", definition: "produit intérieur brut", type: "" },
  { terme: "de recessie", definition: "récession économique", type: "" },
  { terme: "de economie", definition: "économie", type: "" },
  { terme: "de effectenbeurs", definition: "bourse, marché des actions", type: "" },
  { terme: "het aandeel", definition: "action, titre en bourse", type: "" },
  { terme: "de investering", definition: "investissement", type: "" },
  { terme: "de winst", definition: "profit, bénéfice", type: "" },
  { terme: "het verlies", definition: "perte financière", type: "" },
  { terme: "de schuld", definition: "dette", type: "" },
  { terme: "de schuldeiser", definition: "créancier", type: "" },
  { terme: "de schuldenaar", definition: "débiteur", type: "" },
  { terme: "de factuur", definition: "facture entre professionnels", type: "" },
  { terme: "de betaling", definition: "paiement", type: "" },
  { terme: "de terugbetaling", definition: "remboursement", type: "" },
  { terme: "de borgsom", definition: "caution, dépôt de garantie", type: "" },
  { terme: "het voorschot", definition: "acompte", type: "" },
  { terme: "het saldo", definition: "solde d'un compte", type: "" },
  { terme: "gratis", definition: "gratuit", type: "" },
  { terme: "duur", definition: "cher, pour un prix", type: "" },
  { terme: "voordelig", definition: "avantageux, bon marché", type: "" },
  { terme: "het inkomen", definition: "revenu", type: "" },
  { terme: "het netto", definition: "montant net après impôts", type: "" },
  { terme: "het bruto", definition: "montant brut", type: "" },
  { terme: "de inhouding", definition: "retenue sur salaire", type: "" },
  { terme: "de consument", definition: "consommateur", type: "" },
  { terme: "het aanbod", definition: "offre sur un marché", type: "" },
  { terme: "de vraag", definition: "demande sur un marché ; faux ami : une question se dit vraag in interviewzinnen, vraagstuk", type: "" },
  { terme: "de concurrentie", definition: "concurrence", type: "" },
  { terme: "het monopolie", definition: "monopole", type: "" },
  { terme: "de economische crisis", definition: "crise économique", type: "" },
  { terme: "de groei", definition: "croissance économique", type: "" },
  { terme: "de handel", definition: "commerce", type: "" },
  { terme: "de winkel", definition: "magasin", type: "" },
  { terme: "de kassa", definition: "caisse d'un magasin", type: "" },
  { terme: "het wisselgeld", definition: "monnaie rendue au client", type: "" },
  { terme: "de koopjes", definition: "bonnes affaires", type: "" },
  { terme: "de offerte", definition: "devis", type: "" },
  // —— 15 verbes et locutions verbales ——
  { terme: "betalen", definition: "payer", type: "" },
  { terme: "sparen", definition: "épargner, mettre de l'argent de côté", type: "" },
  { terme: "uitgeven", definition: "dépenser ; verbe séparable : uit + geven", type: "" },
  { terme: "lenen", definition: "prêter ou emprunter selon le contexte", type: "" },
  { terme: "investeren", definition: "investir", type: "" },
  { terme: "storten op rekening", definition: "verser de l'argent sur un compte", type: "" },
  { terme: "afhalen bij de geldautomaat", definition: "retirer de l'argent au distributeur", type: "" },
  { terme: "in termijnen betalen", definition: "payer en plusieurs fois", type: "" },
  { terme: "schulden maken", definition: "s'endetter", type: "" },
  { terme: "terugbetalen", definition: "rembourser ; verbe séparable : terug + betalen", type: "" },
  { terme: "prijzen vergelijken", definition: "comparer les prix", type: "" },
  { terme: "het zich permitteren", definition: "se permettre financièrement", type: "" },
  { terme: "verdienen", definition: "gagner de l'argent", type: "" },
  { terme: "incasseren", definition: "encaisser une somme", type: "" },
  { terme: "afschrijven", definition: "déduire fiscalement ou passer une perte en comptabilité", type: "" },
  // —— 20 expressions ——
  { terme: "blut zijn", definition: "ne plus avoir un centime", type: "expression" },
  { terme: "de riem aanhalen", definition: "se serrer la ceinture, réduire ses dépenses", type: "expression" },
  { terme: "gaten in de handen hebben", definition: "être incapable de garder son argent (litt. avoir des trous dans les mains)", type: "expression" },
  { terme: "in het geld zwemmen", definition: "être très riche (litt. nager dans l'argent)", type: "expression" },
  { terme: "niet alles wat glimt is goud", definition: "une belle apparence peut tromper", type: "expression" },
  { terme: "zijn brood verdienen", definition: "gagner de quoi vivre", type: "expression" },
  { terme: "rekenen zonder de waard", definition: "décider sans tenir compte des autres (litt. compter sans l'aubergiste)", type: "expression" },
  { terme: "geen cent op zak hebben", definition: "ne pas avoir le sou", type: "expression" },
  { terme: "in het rood staan", definition: "être à découvert bancaire", type: "expression" },
  { terme: "Dutch gaan", definition: "partager l'addition en parts égales, chacun paie sa part", type: "expression" },
  { terme: "de portemonnee trekken", definition: "sortir l'argent, payer (litt. tirer le porte-monnaie)", type: "expression" },
  { terme: "van de hand in de tand leven", definition: "vivre de la main à la bouche", type: "expression" },
  { terme: "over de brug komen", definition: "enfin payer, sortir l'argent (litt. passer le pont)", type: "expression" },
  { terme: "het geld ophoesten", definition: "débourser une somme, souvent à contrecœur", type: "expression" },
  { terme: "met geld gooien", definition: "dépenser sans compter (litt. jeter l'argent)", type: "expression" },
  { terme: "op de centen letten", definition: "surveiller chaque dépense, être économe", type: "expression" },
  { terme: "voor een dubbeltje op de eerste rang willen zitten", definition: "vouloir le luxe pour pas cher (litt. pour un sou au premier rang)", type: "expression" },
  { terme: "voor een habbekrats", definition: "pour une somme dérisoire", type: "expression" },
  { terme: "tijd is geld", definition: "le temps a une valeur qu'on peut compter", type: "expression" },
  { terme: "geld stinkt niet", definition: "l'argent n'a pas d'odeur, quelle qu'en soit l'origine", type: "expression" },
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