/**
 * Pack 12 — Nourriture & cuisine (langue rus).
 * Noms : genre en fin de définition. Verbes à l'infinitif imperfectif.
 */
import * as XLSX from "xlsx";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = dirname(fileURLToPath(import.meta.url));

/** @type {{ terme: string; definition: string; type: string }[]} */
const rows = [
  // —— 65 mots du thème ——
  { terme: "еда", definition: "nourriture (f.)", type: "" },
  { terme: "блюдо", definition: "plat servi à table (n.)", type: "" },
  { terme: "рецепт", definition: "recette de cuisine ; chez le médecin, le même mot est l'ordonnance (m.)", type: "" },
  { terme: "вкус", definition: "goût d'un aliment (m.)", type: "" },
  { terme: "вкусный", definition: "bon au goût", type: "" },
  { terme: "голод", definition: "faim (m.)", type: "" },
  { terme: "жажда", definition: "soif (f.)", type: "" },
  { terme: "аппетит", definition: "envie de manger (m.)", type: "" },
  { terme: "порция", definition: "part servie à une personne (f.)", type: "" },
  { terme: "ресторан", definition: "restaurant (m.)", type: "" },
  { terme: "кафе", definition: "café, établissement où l'on mange léger (n.)", type: "" },
  { terme: "меню", definition: "liste des plats proposés (n.)", type: "" },
  { terme: "официант", definition: "personne qui sert à table (m.)", type: "" },
  { terme: "заказ", definition: "commande passée au restaurant (m.)", type: "" },
  { terme: "чаевые", definition: "pourboire laissé au serveur (m., au pluriel)", type: "" },
  { terme: "вилка", definition: "fourchette (f.)", type: "" },
  { terme: "ложка", definition: "cuillère (f.)", type: "" },
  { terme: "нож", definition: "couteau (m.)", type: "" },
  { terme: "тарелка", definition: "assiette (f.)", type: "" },
  { terme: "чашка", definition: "tasse (f.)", type: "" },
  { terme: "стакан", definition: "verre droit, sans pied (m.)", type: "" },
  { terme: "чай", definition: "thé (m.)", type: "" },
  { terme: "кофе", definition: "café, la boisson (m.)", type: "" },
  { terme: "сок", definition: "jus de fruit (m.)", type: "" },
  { terme: "вода", definition: "eau (f.)", type: "" },
  { terme: "молоко", definition: "lait (n.)", type: "" },
  { terme: "хлеб", definition: "pain (m.)", type: "" },
  { terme: "масло", definition: "beurre ; une huile alimentaire se dit aussi масло (n.)", type: "" },
  { terme: "сыр", definition: "fromage (m.)", type: "" },
  { terme: "яйцо", definition: "œuf (n.)", type: "" },
  { terme: "мясо", definition: "viande (n.)", type: "" },
  { terme: "рыба", definition: "poisson que l'on mange (f.)", type: "" },
  { terme: "суп", definition: "soupe (m.)", type: "" },
  { terme: "каша", definition: "bouillie de céréales (f.)", type: "" },
  { terme: "рис", definition: "riz (m.)", type: "" },
  { terme: "макароны", definition: "pâtes (m., au pluriel)", type: "" },
  { terme: "картофель", definition: "pomme de terre (m.)", type: "" },
  { terme: "овощ", definition: "légume (m.)", type: "" },
  { terme: "фрукт", definition: "fruit (m.)", type: "" },
  { terme: "яблоко", definition: "pomme (n.)", type: "" },
  { terme: "сахар", definition: "sucre (m.)", type: "" },
  { terme: "соль", definition: "sel (f.)", type: "" },
  { terme: "перец", definition: "poivre ; le poivron se dit aussi перец (m.)", type: "" },
  { terme: "мука", definition: "farine ; avec un autre accent, le mot veut dire tourment (f.)", type: "" },
  { terme: "пирог", definition: "tourte sucrée ou salée (m.)", type: "" },
  { terme: "торт", definition: "gâteau de fête (m.)", type: "" },
  { terme: "шоколад", definition: "chocolat (m.)", type: "" },
  { terme: "мороженое", definition: "crème glacée (n.)", type: "" },
  { terme: "варенье", definition: "confiture (n.)", type: "" },
  { terme: "сметана", definition: "crème fraîche épaisse et acidulée (f.)", type: "" },
  { terme: "колбаса", definition: "saucisson (f.)", type: "" },
  { terme: "салат", definition: "salade (m.)", type: "" },
  { terme: "соус", definition: "sauce (m.)", type: "" },
  { terme: "десерт", definition: "dessert (m.)", type: "" },
  { terme: "чеснок", definition: "ail (m.)", type: "" },
  { terme: "лук", definition: "oignon ; un arc se dit aussi лук (m.)", type: "" },
  { terme: "морковь", definition: "carotte (f.)", type: "" },
  { terme: "капуста", definition: "chou (f.)", type: "" },
  { terme: "помидор", definition: "tomate (m.)", type: "" },
  { terme: "огурец", definition: "concombre (m.)", type: "" },
  { terme: "гриб", definition: "champignon (m.)", type: "" },
  { terme: "мед", definition: "miel (m.)", type: "" },
  { terme: "вино", definition: "vin (n.)", type: "" },
  { terme: "духовка", definition: "four (f.)", type: "" },
  { terme: "сковорода", definition: "poêle à frire (f.)", type: "" },
  // —— 15 verbes et locutions verbales ——
  { terme: "готовить", definition: "cuisiner (perf. : приготовить)", type: "" },
  { terme: "варить", definition: "faire bouillir (perf. : сварить)", type: "" },
  { terme: "жарить", definition: "faire frire ou rôtir à la poêle (perf. : пожарить)", type: "" },
  { terme: "печь", definition: "cuire au four (perf. : испечь)", type: "" },
  { terme: "резать", definition: "couper un aliment (perf. : нарезать)", type: "" },
  { terme: "пробовать", definition: "goûter (perf. : попробовать)", type: "" },
  { terme: "есть", definition: "manger (perf. : съесть)", type: "" },
  { terme: "пить", definition: "boire (perf. : выпить)", type: "" },
  { terme: "кормить", definition: "donner à manger à quelqu'un (perf. : накормить)", type: "" },
  { terme: "заказывать", definition: "commander un plat (perf. : заказать)", type: "" },
  { terme: "кипятить", definition: "porter un liquide à ébullition (perf. : вскипятить)", type: "" },
  { terme: "солить", definition: "saler (perf. : посолить)", type: "" },
  { terme: "чистить", definition: "éplucher ou nettoyer un aliment (perf. : почистить)", type: "" },
  { terme: "наливать", definition: "verser à boire (perf. : налить)", type: "" },
  { terme: "добавлять", definition: "ajouter un ingrédient (perf. : добавить)", type: "" },
  // —— 20 expressions ——
  { terme: "кашу маслом не испортишь", definition: "un surplus de bon ne gâte pas l'ensemble (litt. le beurre ne gâte pas la bouillie)", type: "expression" },
  { terme: "заварить кашу", definition: "créer un pétrin dont on ne sort pas facilement", type: "expression" },
  { terme: "расхлебывать кашу", definition: "devoir réparer les conséquences d'une affaire embrouillée", type: "expression" },
  { terme: "мало каши ел", definition: "être encore trop inexpérimenté pour cette affaire", type: "expression" },
  { terme: "как сыр в масле кататься", definition: "vivre dans l'aisance (litt. rouler dans le beurre comme un fromage)", type: "expression" },
  { terme: "не в своей тарелке", definition: "ne pas se sentir à l'aise (litt. ne pas être dans son assiette)", type: "expression" },
  { terme: "аппетит приходит во время еды", definition: "l'envie grandit à mesure que l'on commence", type: "expression" },
  { terme: "дорога ложка к обеду", definition: "une aide n'a de prix que si elle arrive au bon moment", type: "expression" },
  { terme: "голод не тетка", definition: "la faim fait accepter ce que l'on aurait refusé", type: "expression" },
  { terme: "сытый голодного не разумеет", definition: "qui est rassasié ne comprend pas celui qui a faim", type: "expression" },
  { terme: "не до жиру, быть бы живу", definition: "on cherche déjà à s'en sortir, pas à avoir du confort", type: "expression" },
  { terme: "пальчики оближешь", definition: "c'est si bon qu'on en lèche ses doigts", type: "expression" },
  { terme: "слюнки текут", definition: "l'eau vient à la bouche devant quelque chose de bon", type: "expression" },
  { terme: "язык проглотишь", definition: "c'est délicieux au point d'en rester sans voix (litt. tu avalerais ta langue)", type: "expression" },
  { terme: "дешево и сердито", definition: "simple, peu coûteux, et suffisant", type: "expression" },
  { terme: "хлеб насущный", definition: "le nécessaire pour vivre (litt. le pain de chaque jour)", type: "expression" },
  { terme: "отбивать хлеб", definition: "prendre à quelqu'un son moyen de gagner sa vie", type: "expression" },
  { terme: "лакомый кусок", definition: "une part particulièrement tentante", type: "expression" },
  { terme: "делить шкуру неубитого медведя", definition: "compter sur un gain que l'on n'a pas encore (litt. partager la peau d'un ours non tué)", type: "expression" },
  { terme: "ни рыба ни мясо", definition: "sans caractère net, ni l'un ni l'autre", type: "expression" },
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
XLSX.writeFile(wb, join(__dirname, "pack-12-nourriture-cuisine.xlsx"));
