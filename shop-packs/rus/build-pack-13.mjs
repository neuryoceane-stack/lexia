/**
 * Pack 13 — Argent & économie (langue rus).
 * Noms : genre en fin de définition. Verbes à l'infinitif imperfectif.
 */
import * as XLSX from "xlsx";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = dirname(fileURLToPath(import.meta.url));

/** @type {{ terme: string; definition: string; type: string }[]} */
const rows = [
  // —— 65 mots du thème ——
  { terme: "деньги", definition: "argent (plur.)", type: "" },
  { terme: "цена", definition: "prix demandé pour un bien (f.)", type: "" },
  { terme: "стоимость", definition: "coût ou valeur en argent (f.)", type: "" },
  { terme: "скидка", definition: "réduction accordée sur un prix (f.)", type: "" },
  { terme: "акция", definition: "offre promotionnelle, et non un acte ; en Bourse, une part de société (f.)", type: "" },
  { terme: "бюджет", definition: "budget, répartition prévue des sommes (m.)", type: "" },
  { terme: "расход", definition: "dépense (m.)", type: "" },
  { terme: "доход", definition: "revenu (m.)", type: "" },
  { terme: "налог", definition: "impôt (m.)", type: "" },
  { terme: "платеж", definition: "paiement (m.)", type: "" },
  { terme: "перевод", definition: "virement ; le même mot désigne une traduction (m.)", type: "" },
  { terme: "банк", definition: "banque (m.)", type: "" },
  { terme: "вклад", definition: "somme placée sur un compte (m.)", type: "" },
  { terme: "карточка", definition: "carte bancaire (f.)", type: "" },
  { terme: "монета", definition: "pièce de monnaie (f.)", type: "" },
  { terme: "купюра", definition: "billet de banque (f.)", type: "" },
  { terme: "рубль", definition: "rouble, unité monétaire (m.)", type: "" },
  { terme: "копейка", definition: "kopeck, centième du rouble (f.)", type: "" },
  { terme: "евро", definition: "euro (m.)", type: "" },
  { terme: "валюта", definition: "devise d'un pays (f.)", type: "" },
  { terme: "кредит", definition: "somme prêtée, à rembourser (m.)", type: "" },
  { terme: "долг", definition: "dette ; un devoir moral se dit aussi долг (m.)", type: "" },
  { terme: "процент", definition: "intérêt d'un prêt, ou pourcentage (m.)", type: "" },
  { terme: "инфляция", definition: "hausse générale des prix (f.)", type: "" },
  { terme: "экономика", definition: "science économique, et non le fait d'économiser (f.)", type: "" },
  { terme: "рынок", definition: "marché, au sens des échanges ; aussi un marché en plein air (m.)", type: "" },
  { terme: "торговля", definition: "commerce (f.)", type: "" },
  { terme: "спрос", definition: "demande des acheteurs (m.)", type: "" },
  { terme: "предложение", definition: "offre de biens ou de services (n.)", type: "" },
  { terme: "конкуренция", definition: "concurrence entre vendeurs (f.)", type: "" },
  { terme: "прибыль", definition: "bénéfice (f.)", type: "" },
  { terme: "убыток", definition: "perte d'argent (m.)", type: "" },
  { terme: "банкротство", definition: "faillite (n.)", type: "" },
  { terme: "пособие", definition: "allocation versée par la collectivité (n.)", type: "" },
  { terme: "банкомат", definition: "distributeur de billets (m.)", type: "" },
  { terme: "кошелек", definition: "porte-monnaie (m.)", type: "" },
  { terme: "копилка", definition: "tirelire (f.)", type: "" },
  { terme: "баланс", definition: "solde d'un compte (m.)", type: "" },
  { terme: "комиссия", definition: "frais prélevés pour un service bancaire (f.)", type: "" },
  { terme: "ипотека", definition: "prêt destiné à acheter un logement (f.)", type: "" },
  { terme: "рассрочка", definition: "paiement échelonné en plusieurs fois (f.)", type: "" },
  { terme: "залог", definition: "caution versée en garantie (m.)", type: "" },
  { terme: "квитанция", definition: "reçu qui prouve un paiement (f.)", type: "" },
  { terme: "такса", definition: "tarif officiel, et non une taxe ; le même mot désigne le teckel (f.)", type: "" },
  { terme: "ценник", definition: "étiquette qui affiche le prix (m.)", type: "" },
  { terme: "богатство", definition: "richesse (n.)", type: "" },
  { terme: "бедность", definition: "pauvreté (f.)", type: "" },
  { terme: "роскошь", definition: "luxe (f.)", type: "" },
  { terme: "кризис", definition: "crise économique (m.)", type: "" },
  { terme: "рост", definition: "hausse ; le mot désigne aussi la taille d'une personne (m.)", type: "" },
  { terme: "потребитель", definition: "consommateur (m.)", type: "" },
  { terme: "бренд", definition: "marque commerciale (m.)", type: "" },
  { terme: "гарантия", definition: "garantie après un achat (f.)", type: "" },
  { terme: "возврат", definition: "remboursement (m.)", type: "" },
  { terme: "мелочь", definition: "petite monnaie (f.)", type: "" },
  { terme: "наличные", definition: "argent en espèces (plur.)", type: "" },
  { terme: "полис", definition: "contrat d'assurance (m.)", type: "" },
  { terme: "льгота", definition: "tarif réduit accordé à certaines personnes (f.)", type: "" },
  { terme: "наследство", definition: "héritage (n.)", type: "" },
  { terme: "бонус", definition: "somme versée en plus de ce qui était prévu (m.)", type: "" },
  { terme: "задаток", definition: "arrhes versées pour réserver un achat (m.)", type: "" },
  { terme: "выписка", definition: "relevé de compte (f.)", type: "" },
  { terme: "обмен", definition: "échange de devises (m.)", type: "" },
  { terme: "дешевый", definition: "d'un prix bas", type: "" },
  { terme: "дорогой", definition: "d'un prix élevé", type: "" },
  // —— 15 verbes et locutions verbales ——
  { terme: "платить", definition: "payer (perf. : заплатить)", type: "" },
  { terme: "тратить", definition: "dépenser (perf. : потратить)", type: "" },
  { terme: "копить", definition: "mettre de l'argent de côté (perf. : накопить)", type: "" },
  { terme: "продавать", definition: "vendre (perf. : продать)", type: "" },
  { terme: "стоить", definition: "coûter", type: "" },
  { terme: "одалживать", definition: "prêter une somme ou un objet (perf. : одолжить)", type: "" },
  { terme: "занимать", definition: "emprunter de l'argent (perf. : занять) ; le verbe veut aussi dire occuper une place", type: "" },
  { terme: "возвращать", definition: "rendre une somme empruntée (perf. : вернуть)", type: "" },
  { terme: "переводить", definition: "virer de l'argent (perf. : перевести) ; le même verbe veut dire traduire", type: "" },
  { terme: "дорожать", definition: "augmenter de prix (perf. : подорожать)", type: "" },
  { terme: "дешеветь", definition: "baisser de prix (perf. : подешеветь)", type: "" },
  { terme: "сберегать", definition: "garder une somme pour plus tard (perf. : сберечь)", type: "" },
  { terme: "инвестировать", definition: "placer de l'argent dans un projet (même forme au perfectif)", type: "" },
  { terme: "обменивать", definition: "changer une devise contre une autre (perf. : обменять)", type: "" },
  { terme: "обналичивать", definition: "retirer des espèces (perf. : обналичить)", type: "" },
  // —— 20 expressions ——
  { terme: "копейка рубль бережет", definition: "les petites économies finissent par faire une grosse somme", type: "expression" },
  { terme: "деньги счет любят", definition: "l'argent demande d'être compté avec soin", type: "expression" },
  { terme: "не в деньгах счастье", definition: "l'argent ne suffit pas à rendre heureux", type: "expression" },
  { terme: "деньги не пахнут", definition: "on ferme les yeux sur l'origine d'une somme (litt. l'argent n'a pas d'odeur)", type: "expression" },
  { terme: "бросать деньги на ветер", definition: "gaspiller sans compter (litt. jeter l'argent au vent)", type: "expression" },
  { terme: "денег куры не клюют", definition: "crouler sous l'argent (litt. les poules n'arrivent pas à le picorer)", type: "expression" },
  { terme: "беден как церковная мышь", definition: "ne posséder presque rien (litt. pauvre comme la souris d'une église)", type: "expression" },
  { terme: "влететь в копеечку", definition: "coûter bien plus cher que prévu", type: "expression" },
  { terme: "ни гроша за душой", definition: "ne pas avoir le moindre sou", type: "expression" },
  { terme: "сводить концы с концами", definition: "réussir tout juste à couvrir ses dépenses", type: "expression" },
  { terme: "жить не по средствам", definition: "dépenser plus que ce que l'on gagne", type: "expression" },
  { terme: "пустить по миру", definition: "ruiner quelqu'un (litt. le jeter sur les routes)", type: "expression" },
  { terme: "остаться у разбитого корыта", definition: "tout perdre après avoir trop espéré", type: "expression" },
  { terme: "скупой платит дважды", definition: "vouloir économiser à tort fait payer une seconde fois", type: "expression" },
  { terme: "бесплатный сыр только в мышеловке", definition: "un avantage soi-disant gratuit cache un piège", type: "expression" },
  { terme: "время — деньги", definition: "le temps perdu a un coût", type: "expression" },
  { terme: "золотые горы обещать", definition: "promettre des richesses que l'on ne tiendra pas", type: "expression" },
  { terme: "вылететь в трубу", definition: "perdre son argent jusqu'à la ruine (litt. s'envoler dans le tuyau)", type: "expression" },
  { terme: "долг платежом красен", definition: "une dette n'est honorable que lorsqu'elle est payée", type: "expression" },
  { terme: "ни за какие деньги", definition: "pas même en échange d'une très grosse somme", type: "expression" },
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
