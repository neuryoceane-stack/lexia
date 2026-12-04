/**
 * Pack 7 — Vie quotidienne (langue rus).
 * Noms : genre en fin de définition. Verbes à l'infinitif imperfectif.
 */
import * as XLSX from "xlsx";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = dirname(fileURLToPath(import.meta.url));

/** @type {{ terme: string; definition: string; type: string }[]} */
const rows = [
  // —— 65 mots du thème ——
  { terme: "дом", definition: "maison où l'on vit (m.)", type: "" },
  { terme: "квартира", definition: "appartement, et non un quartier (район) (f.)", type: "" },
  { terme: "комната", definition: "pièce d'un logement (f.)", type: "" },
  { terme: "кухня", definition: "pièce où l'on prépare à manger (f.)", type: "" },
  { terme: "ванная", definition: "salle de bains (f.)", type: "" },
  { terme: "туалет", definition: "toilettes (m.)", type: "" },
  { terme: "коридор", definition: "couloir (m.)", type: "" },
  { terme: "балкон", definition: "balcon (m.)", type: "" },
  { terme: "этаж", definition: "niveau d'un immeuble (m.)", type: "" },
  { terme: "лифт", definition: "ascenseur (m.)", type: "" },
  { terme: "лестница", definition: "escalier (f.)", type: "" },
  { terme: "дверь", definition: "porte (f.)", type: "" },
  { terme: "окно", definition: "fenêtre (n.)", type: "" },
  { terme: "стена", definition: "mur (f.)", type: "" },
  { terme: "пол", definition: "sol d'une pièce (m.)", type: "" },
  { terme: "душ", definition: "douche (m.)", type: "" },
  { terme: "будильник", definition: "réveil, appareil qui sonne le matin (m.)", type: "" },
  { terme: "мебель", definition: "ensemble des meubles (f.)", type: "" },
  { terme: "шкаф", definition: "armoire (m.)", type: "" },
  { terme: "полка", definition: "étagère (f.)", type: "" },
  { terme: "кровать", definition: "lit (f.)", type: "" },
  { terme: "подушка", definition: "oreiller (f.)", type: "" },
  { terme: "часы", definition: "montre ou pendule ; une heure se dit час (m., au pluriel)", type: "" },
  { terme: "стул", definition: "chaise (m.)", type: "" },
  { terme: "диван", definition: "canapé (m.)", type: "" },
  { terme: "стол", definition: "table (m.)", type: "" },
  { terme: "лампа", definition: "lampe (f.)", type: "" },
  { terme: "зеркало", definition: "miroir (n.)", type: "" },
  { terme: "полотенце", definition: "serviette de toilette (n.)", type: "" },
  { terme: "мыло", definition: "savon (n.)", type: "" },
  { terme: "холодильник", definition: "réfrigérateur (m.)", type: "" },
  { terme: "плита", definition: "cuisinière, appareil pour faire chauffer (f.)", type: "" },
  { terme: "пылесос", definition: "aspirateur (m.)", type: "" },
  { terme: "уборка", definition: "ménage fait dans le logement (f.)", type: "" },
  { terme: "привычка", definition: "habitude (f.)", type: "" },
  { terme: "одежда", definition: "vêtements (f.)", type: "" },
  { terme: "обувь", definition: "chaussures, prises comme un ensemble (f.)", type: "" },
  { terme: "пальто", definition: "manteau (n.)", type: "" },
  { terme: "рубашка", definition: "chemise (f.)", type: "" },
  { terme: "платье", definition: "robe (n.)", type: "" },
  { terme: "магазин", definition: "boutique, et non un magazine (журнал) (m.)", type: "" },
  { terme: "покупка", definition: "chose que l'on vient d'acheter (f.)", type: "" },
  { terme: "продавец", definition: "personne qui vend dans un magasin (m.)", type: "" },
  { terme: "касса", definition: "caisse où l'on paie ses courses (f.)", type: "" },
  { terme: "чек", definition: "reçu de caisse ; le même mot désigne un chèque (m.)", type: "" },
  { terme: "пакет", definition: "sac ou sachet (m.)", type: "" },
  { terme: "очередь", definition: "file de gens qui attendent leur tour (f.)", type: "" },
  { terme: "сдача", definition: "monnaie rendue après un paiement (f.)", type: "" },
  { terme: "ремонт", definition: "travaux pour remettre un logement en état (m.)", type: "" },
  { terme: "батарея", definition: "radiateur de chauffage, et non une pile (батарейка) (f.)", type: "" },
  { terme: "ключ", definition: "clé qui ouvre une porte (m.)", type: "" },
  { terme: "замок", definition: "serrure ; écrit de la même façon, le mot désigne aussi un château (m.)", type: "" },
  { terme: "сосед", definition: "voisin ; au féminin, соседка (m.)", type: "" },
  { terme: "квартплата", definition: "loyer et charges d'un logement (f.)", type: "" },
  { terme: "подъезд", definition: "entrée d'un immeuble (m.)", type: "" },
  { terme: "почта", definition: "courrier, et le bureau qui le distribue (f.)", type: "" },
  { terme: "адрес", definition: "adresse d'un logement (m.)", type: "" },
  { terme: "утро", definition: "matin (n.)", type: "" },
  { terme: "день", definition: "jour, ou la journée entière (m.)", type: "" },
  { terme: "вечер", definition: "soir (m.)", type: "" },
  { terme: "ночь", definition: "nuit (f.)", type: "" },
  { terme: "завтрак", definition: "premier repas de la journée (m.)", type: "" },
  { terme: "обед", definition: "repas du milieu de la journée (m.)", type: "" },
  { terme: "ужин", definition: "repas du soir (m.)", type: "" },
  { terme: "посуда", definition: "vaisselle (f.)", type: "" },
  // —— 15 verbes et locutions verbales ——
  { terme: "жить", definition: "habiter, mener sa vie quelque part (durée : пожить)", type: "" },
  { terme: "убирать", definition: "ranger et nettoyer un lieu (perf. : убрать)", type: "" },
  { terme: "стирать", definition: "laver le linge (perf. : постирать)", type: "" },
  { terme: "мыть", definition: "laver un objet ou la vaisselle (perf. : помыть)", type: "" },
  { terme: "покупать", definition: "acheter (perf. : купить)", type: "" },
  { terme: "одеваться", definition: "s'habiller (perf. : одеться)", type: "" },
  { terme: "надевать", definition: "mettre un vêtement (perf. : надеть)", type: "" },
  { terme: "снимать", definition: "retirer un vêtement, louer un logement, ou filmer (perf. : снять)", type: "" },
  { terme: "ложиться", definition: "se coucher (perf. : лечь)", type: "" },
  { terme: "вставать", definition: "se lever (perf. : встать)", type: "" },
  { terme: "садиться", definition: "s'asseoir (perf. : сесть) ; pour un avion, le même verbe veut dire atterrir", type: "" },
  { terme: "открывать", definition: "ouvrir (perf. : открыть)", type: "" },
  { terme: "включать", definition: "allumer un appareil (perf. : включить)", type: "" },
  { terme: "звонить", definition: "téléphoner (perf. : позвонить)", type: "" },
  { terme: "умываться", definition: "faire sa toilette, se laver le visage (perf. : умыться)", type: "" },
  // —— 20 expressions ——
  { terme: "дома и стены помогают", definition: "on se sent plus fort chez soi", type: "expression" },
  { terme: "в гостях хорошо, а дома лучше", definition: "on est mieux chez soi que chez les autres", type: "expression" },
  { terme: "мой дом — моя крепость", definition: "chez soi, on se sent à l'abri (litt. ma maison est ma forteresse)", type: "expression" },
  { terme: "жить на широкую ногу", definition: "mener un train de vie très dépensier", type: "expression" },
  { terme: "на скорую руку", definition: "fait vite, sans soin", type: "expression" },
  { terme: "ни свет ни заря", definition: "au tout petit matin, avant le jour", type: "expression" },
  { terme: "в два счета", definition: "en un rien de temps", type: "expression" },
  { terme: "тянуть резину", definition: "faire traîner une affaire sans raison", type: "expression" },
  { terme: "не пришей кобыле хвост", definition: "parfaitement inutile (litt. une queue cousue à une jument)", type: "expression" },
  { terme: "ни к селу ни к городу", definition: "sans aucun rapport avec le sujet", type: "expression" },
  { terme: "пятое колесо", definition: "personne ou objet de trop (litt. une cinquième roue)", type: "expression" },
  { terme: "как сельди в бочке", definition: "serrés au point de ne plus pouvoir bouger (litt. comme des harengs dans un tonneau)", type: "expression" },
  { terme: "яблоку негде упасть", definition: "il ne reste plus la moindre place libre", type: "expression" },
  { terme: "курам на смех", definition: "d'un ridicule complet (litt. à faire rire les poules)", type: "expression" },
  { terme: "на живую нитку", definition: "arrangé de façon provisoire et fragile (litt. cousu avec un fil vivant)", type: "expression" },
  { terme: "вверх тормашками", definition: "sens dessus dessous (litt. les jambes en l'air)", type: "expression" },
  { terme: "руки чешутся", definition: "avoir très envie de s'y mettre (litt. les mains démangent)", type: "expression" },
  { terme: "без году неделя", definition: "depuis très peu de temps", type: "expression" },
  { terme: "как за каменной стеной", definition: "protégé de façon sûre (litt. comme derrière un mur de pierre)", type: "expression" },
  { terme: "середь бела дня", definition: "en plein jour, au vu de tout le monde", type: "expression" },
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
