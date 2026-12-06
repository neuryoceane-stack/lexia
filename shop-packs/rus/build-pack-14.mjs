/**
 * Pack 14 — Relations & émotions (langue rus).
 * Noms : genre en fin de définition. Verbes à l'infinitif imperfectif.
 */
import * as XLSX from "xlsx";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = dirname(fileURLToPath(import.meta.url));

/** @type {{ terme: string; definition: string; type: string }[]} */
const rows = [
  // —— 65 mots du thème ——
  { terme: "семья", definition: "famille (f.)", type: "" },
  { terme: "фамилия", definition: "nom de famille, et non la famille (семья) (f.)", type: "" },
  { terme: "имя", definition: "prénom (n.)", type: "" },
  { terme: "родитель", definition: "père ou mère (m.)", type: "" },
  { terme: "мама", definition: "maman (f.)", type: "" },
  { terme: "папа", definition: "papa (m.)", type: "" },
  { terme: "сын", definition: "fils (m.)", type: "" },
  { terme: "дочь", definition: "fille, l'enfant (f.)", type: "" },
  { terme: "брат", definition: "frère (m.)", type: "" },
  { terme: "сестра", definition: "sœur (f.)", type: "" },
  { terme: "дедушка", definition: "grand-père (m.)", type: "" },
  { terme: "бабушка", definition: "grand-mère (f.)", type: "" },
  { terme: "дядя", definition: "oncle (m.)", type: "" },
  { terme: "тетя", definition: "tante (f.)", type: "" },
  { terme: "муж", definition: "mari (m.)", type: "" },
  { terme: "жена", definition: "épouse (f.)", type: "" },
  { terme: "ребенок", definition: "enfant (m.)", type: "" },
  { terme: "родственник", definition: "membre de la famille élargie (m.)", type: "" },
  { terme: "брак", definition: "mariage, l'union ; un défaut de fabrication se dit aussi брак (m.)", type: "" },
  { terme: "свадьба", definition: "fête du mariage (f.)", type: "" },
  { terme: "развод", definition: "divorce (m.)", type: "" },
  { terme: "любовь", definition: "amour (f.)", type: "" },
  { terme: "дружба", definition: "amitié (f.)", type: "" },
  { terme: "друг", definition: "ami (m.)", type: "" },
  { terme: "подруга", definition: "amie (f.)", type: "" },
  { terme: "гость", definition: "personne invitée (m.)", type: "" },
  { terme: "подарок", definition: "cadeau (m.)", type: "" },
  { terme: "свидание", definition: "rendez-vous amoureux (n.)", type: "" },
  { terme: "чувство", definition: "sentiment (n.)", type: "" },
  { terme: "радость", definition: "joie (f.)", type: "" },
  { terme: "счастье", definition: "bonheur (n.)", type: "" },
  { terme: "горе", definition: "grand chagrin (n.)", type: "" },
  { terme: "печаль", definition: "tristesse (f.)", type: "" },
  { terme: "страх", definition: "peur (m.)", type: "" },
  { terme: "гнев", definition: "colère (m.)", type: "" },
  { terme: "обида", definition: "peine d'avoir été blessé (f.)", type: "" },
  { terme: "вина", definition: "sentiment d'avoir mal agi (f.)", type: "" },
  { terme: "стыд", definition: "honte (m.)", type: "" },
  { terme: "гордость", definition: "fierté (f.)", type: "" },
  { terme: "зависть", definition: "envie devant ce qu'un autre possède (f.)", type: "" },
  { terme: "ревность", definition: "jalousie dans un couple (f.)", type: "" },
  { terme: "надежда", definition: "espoir (f.)", type: "" },
  { terme: "мечта", definition: "rêve que l'on espère vivre (f.)", type: "" },
  { terme: "скука", definition: "ennui (f.)", type: "" },
  { terme: "тревога", definition: "inquiétude (f.)", type: "" },
  { terme: "одиночество", definition: "solitude (n.)", type: "" },
  { terme: "доверие", definition: "confiance (n.)", type: "" },
  { terme: "верность", definition: "fidélité (f.)", type: "" },
  { terme: "измена", definition: "trahison (f.)", type: "" },
  { terme: "забота", definition: "attention portée au bien-être de quelqu'un (f.)", type: "" },
  { terme: "душа", definition: "âme, vie intérieure (f.)", type: "" },
  { terme: "характер", definition: "tempérament, et non un caractère d'imprimerie (m.)", type: "" },
  { terme: "настроение", definition: "humeur du moment (n.)", type: "" },
  { terme: "слеза", definition: "larme (f.)", type: "" },
  { terme: "улыбка", definition: "sourire (f.)", type: "" },
  { terme: "смех", definition: "rire (m.)", type: "" },
  { terme: "ссора", definition: "querelle (f.)", type: "" },
  { terme: "прощение", definition: "pardon (n.)", type: "" },
  { terme: "благодарность", definition: "gratitude (f.)", type: "" },
  { terme: "симпатичный", definition: "joli à regarder, et non seulement « sympathique » (приятный)", type: "" },
  { terme: "интеллигентный", definition: "cultivé et poli, et non seulement « intelligent » (умный)", type: "" },
  { terme: "возраст", definition: "âge d'une personne (m.)", type: "" },
  { terme: "знакомство", definition: "fait de faire connaissance (n.)", type: "" },
  { terme: "поддержка", definition: "aide morale apportée à quelqu'un (f.)", type: "" },
  { terme: "совесть", definition: "conscience morale (f.)", type: "" },
  // —— 15 verbes et locutions verbales ——
  { terme: "любить", definition: "aimer (début : полюбить)", type: "" },
  { terme: "нравиться", definition: "plaire (perf. : понравиться)", type: "" },
  { terme: "дружить", definition: "être ami avec quelqu'un (durée : подружить)", type: "" },
  { terme: "знакомиться", definition: "faire connaissance (perf. : познакомиться)", type: "" },
  { terme: "встречаться", definition: "se voir, se fréquenter (perf. : встретиться)", type: "" },
  { terme: "ссориться", definition: "se disputer (perf. : поссориться)", type: "" },
  { terme: "мириться", definition: "se réconcilier (perf. : помириться)", type: "" },
  { terme: "прощать", definition: "pardonner (perf. : простить)", type: "" },
  { terme: "радоваться", definition: "se réjouir (perf. : обрадоваться)", type: "" },
  { terme: "бояться", definition: "avoir peur (durée : побояться)", type: "" },
  { terme: "плакать", definition: "pleurer (début : заплакать)", type: "" },
  { terme: "смеяться", definition: "rire (début : засмеяться)", type: "" },
  { terme: "благодарить", definition: "remercier (perf. : поблагодарить)", type: "" },
  { terme: "заботиться", definition: "prendre soin de quelqu'un (perf. : позаботиться)", type: "" },
  { terme: "влюбляться", definition: "tomber amoureux (perf. : влюбиться)", type: "" },
  // —— 20 expressions ——
  { terme: "водой не разольешь", definition: "être inséparables (litt. même l'eau ne les séparerait pas)", type: "expression" },
  { terme: "жить душа в душу", definition: "vivre dans une entente parfaite", type: "expression" },
  { terme: "медвежья услуга", definition: "un service qui fait plus de mal que de bien", type: "expression" },
  { terme: "чужая душа — потемки", definition: "on ne sait pas ce que l'autre ressent vraiment", type: "expression" },
  { terme: "положа руку на сердце", definition: "en parlant avec une entière sincérité", type: "expression" },
  { terme: "скрепя сердце", definition: "en acceptant à contrecœur", type: "expression" },
  { terme: "с глаз долой — из сердца вон", definition: "l'absence finit par effacer l'attachement", type: "expression" },
  { terme: "любовь слепа", definition: "l'amour empêche de voir les défauts", type: "expression" },
  { terme: "милые бранятся — только тешатся", definition: "une querelle d'amoureux ne dure pas", type: "expression" },
  { terme: "стерпится — слюбится", definition: "l'habitude finit par créer de l'attachement", type: "expression" },
  { terme: "кусать локти", definition: "regretter amèrement une occasion manquée (litt. se mordre les coudes)", type: "expression" },
  { terme: "как на иголках", definition: "être inquiet et incapable d'attendre (litt. comme sur des aiguilles)", type: "expression" },
  { terme: "не вешать нос", definition: "garder le moral (litt. ne pas laisser pendre son nez)", type: "expression" },
  { terme: "себе на уме", definition: "cacher ses vraies intentions", type: "expression" },
  { terme: "на короткой ноге", definition: "être sur un pied très familier avec quelqu'un", type: "expression" },
  { terme: "иметь зуб", definition: "garder rancune (litt. avoir une dent contre quelqu'un)", type: "expression" },
  { terme: "души не чаять", definition: "aimer quelqu'un à la folie", type: "expression" },
  { terme: "в ногах правды нет", definition: "autant s'asseoir : rester debout n'avance à rien", type: "expression" },
  { terme: "и смех и грех", definition: "c'est à la fois drôle et triste", type: "expression" },
  { terme: "принять близко к сердцу", definition: "prendre une remarque trop à cœur", type: "expression" },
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
XLSX.writeFile(wb, join(__dirname, "pack-14-relations-emotions.xlsx"));
