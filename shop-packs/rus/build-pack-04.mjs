/**
 * Pack 4 — Médias & réseaux sociaux (langue rus).
 * Noms : genre en fin de définition. Verbes à l'infinitif imperfectif.
 */
import * as XLSX from "xlsx";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = dirname(fileURLToPath(import.meta.url));

/** @type {{ terme: string; definition: string; type: string }[]} */
const rows = [
  // —— 65 mots du thème ——
  { terme: "пресса", definition: "ensemble des journaux et des journalistes (f.)", type: "" },
  { terme: "газета", definition: "journal imprimé qui relate l'actualité (f.)", type: "" },
  { terme: "журнал", definition: "revue illustrée, et non un quotidien (газета) (m.)", type: "" },
  { terme: "статья", definition: "texte publié dans un journal ou une revue (f.)", type: "" },
  { terme: "заголовок", definition: "titre placé en tête d'un article (m.)", type: "" },
  { terme: "трансляция", definition: "diffusion d'un événement au moment où il se produit (f.)", type: "" },
  { terme: "репортаж", definition: "reportage réalisé sur le terrain (m.)", type: "" },
  { terme: "журналист", definition: "personne qui cherche et publie des nouvelles (m.)", type: "" },
  { terme: "корреспондент", definition: "journaliste qui envoie ses textes depuis un lieu (m.)", type: "" },
  { terme: "редактор", definition: "personne qui relit un texte avant publication (m.)", type: "" },
  { terme: "редакция", definition: "siège et équipe d'un média (f.)", type: "" },
  { terme: "издание", definition: "numéro ou ouvrage mis en circulation (n.)", type: "" },
  { terme: "тираж", definition: "nombre d'exemplaires imprimés ou diffusés (m.)", type: "" },
  { terme: "подписка", definition: "abonnement à un journal ou à une chaîne (f.)", type: "" },
  { terme: "читатель", definition: "personne qui lit un journal ou une revue (m.)", type: "" },
  { terme: "телезритель", definition: "personne qui regarde la télévision (m.)", type: "" },
  { terme: "слушатель", definition: "personne qui écoute une émission (m.)", type: "" },
  { terme: "публика", definition: "ensemble des gens touchés par un média (f.)", type: "" },
  { terme: "новость", definition: "information qui vient d'être connue (f.)", type: "" },
  { terme: "лайк", definition: "marque d'approbation laissée sur une publication (m.)", type: "" },
  { terme: "источник", definition: "personne ou document d'où vient une information (m.)", type: "" },
  { terme: "сенсация", definition: "nouvelle faite pour frapper les esprits (f.)", type: "" },
  { terme: "молва", definition: "rumeur qui circule sans source claire (f.)", type: "" },
  { terme: "факт", definition: "élément présenté comme certain (m.)", type: "" },
  { terme: "точка зрения", definition: "façon personnelle de voir une question (f.)", type: "" },
  { terme: "комментарий", definition: "remarque écrite sous une publication (m.)", type: "" },
  { terme: "интервью", definition: "entretien publié avec quelqu'un (n.)", type: "" },
  { terme: "цитата", definition: "phrase reprise mot pour mot (f.)", type: "" },
  { terme: "эфир", definition: "antenne, créneau où un programme est diffusé (m.)", type: "" },
  { terme: "передача", definition: "émission de radio ou de télévision (f.)", type: "" },
  { terme: "канал", definition: "chaîne qui diffuse des programmes (m.)", type: "" },
  { terme: "телевидение", definition: "télévision, comme média (n.)", type: "" },
  { terme: "радио", definition: "radio, média que l'on écoute (n.)", type: "" },
  { terme: "ведущий", definition: "personne qui présente une émission (m.)", type: "" },
  { terme: "микрофон", definition: "appareil qui capte la voix (m.)", type: "" },
  { terme: "камера", definition: "appareil utilisé pour filmer (f.)", type: "" },
  { terme: "кадр", definition: "image isolée à l'intérieur d'une vidéo (m.)", type: "" },
  { terme: "сюжет", definition: "sujet développé dans un reportage (m.)", type: "" },
  { terme: "ролик", definition: "vidéo courte mise en ligne (m.)", type: "" },
  { terme: "запись", definition: "enregistrement d'un son ou d'une image (f.)", type: "" },
  { terme: "подкаст", definition: "émission audio que l'on écoute quand on veut (m.)", type: "" },
  { terme: "блог", definition: "journal personnel publié sur internet (m.)", type: "" },
  { terme: "пост", definition: "message affiché sur un réseau social (m.)", type: "" },
  { terme: "лента", definition: "fil où défilent les publications récentes (f.)", type: "" },
  { terme: "подписчик", definition: "personne qui suit un compte (m.)", type: "" },
  { terme: "репост", definition: "partage du message de quelqu'un d'autre (m.)", type: "" },
  { terme: "хештег", definition: "mot-clic qui regroupe des publications (m.)", type: "" },
  { terme: "аккаунт", definition: "compte ouvert sur un service en ligne (m.)", type: "" },
  { terme: "профиль", definition: "page publique qui présente un compte (m.)", type: "" },
  { terme: "ник", definition: "pseudonyme choisi sur internet (m.)", type: "" },
  { terme: "сообщение", definition: "message adressé à une personne (n.)", type: "" },
  { terme: "чат", definition: "conversation par messages instantanés (m.)", type: "" },
  { terme: "уведомление", definition: "alerte qui signale un nouveau message (n.)", type: "" },
  { terme: "реклама", definition: "publicité faite pour vendre, et non une réclamation (f.)", type: "" },
  { terme: "объявление", definition: "annonce brève destinée au public (n.)", type: "" },
  { terme: "фотография", definition: "image obtenue avec un appareil photo (f.)", type: "" },
  { terme: "фотограф", definition: "personne dont le métier est de prendre des photos (m.)", type: "" },
  { terme: "видео", definition: "séquence filmée (n.)", type: "" },
  { terme: "фальшивка", definition: "document ou nouvelle fabriqué de toutes pièces (f.)", type: "" },
  { terme: "переводчик", definition: "personne qui transpose un propos dans une autre langue (m.)", type: "" },
  { terme: "проверка", definition: "opération qui cherche à confirmer une information (f.)", type: "" },
  { terme: "отзыв", definition: "avis publié par un lecteur ou un spectateur (m.)", type: "" },
  { terme: "автор", definition: "personne qui a produit un texte ou une vidéo (m.)", type: "" },
  { terme: "опровержение", definition: "texte qui dément une information (n.)", type: "" },
  { terme: "дезинформация", definition: "fausses nouvelles répandues exprès (f.)", type: "" },
  // —— 15 verbes et locutions verbales ——
  { terme: "публиковать", definition: "rendre un contenu public (perf. : опубликовать)", type: "" },
  { terme: "транслировать", definition: "diffuser un programme à l'antenne (perf. : оттранслировать)", type: "" },
  { terme: "подписываться", definition: "s'abonner à un média ou à un compte (perf. : подписаться)", type: "" },
  { terme: "комментировать", definition: "écrire un commentaire (même forme au perfectif)", type: "" },
  { terme: "делиться", definition: "partager une publication avec d'autres (perf. : поделиться)", type: "" },
  { terme: "блокировать", definition: "bloquer un compte ou un contenu (perf. : заблокировать)", type: "" },
  { terme: "сообщать", definition: "faire savoir une information (perf. : сообщить)", type: "" },
  { terme: "объявлять", definition: "annoncer une chose publiquement (perf. : объявить)", type: "" },
  { terme: "опровергать", definition: "démentir une information (perf. : опровергнуть)", type: "" },
  { terme: "цитировать", definition: "reprendre les mots de quelqu'un (perf. : процитировать)", type: "" },
  { terme: "редактировать", definition: "reprendre un texte avant de le publier (perf. : отредактировать)", type: "" },
  { terme: "записывать", definition: "enregistrer un son ou une vidéo (perf. : записать)", type: "" },
  { terme: "распространять", definition: "faire circuler une information (perf. : распространить)", type: "" },
  { terme: "удалять", definition: "effacer une publication (perf. : удалить)", type: "" },
  { terme: "преувеличивать", definition: "grossir les faits en les racontant (perf. : преувеличить)", type: "" },
  // —— 20 expressions ——
  { terme: "слово не воробей, вылетит — не поймаешь", definition: "une parole lâchée ne se rattrape plus (litt. le mot n'est pas un moineau)", type: "expression" },
  { terme: "слухом земля полнится", definition: "les nouvelles finissent toujours par circuler", type: "expression" },
  { terme: "из уст в уста", definition: "en passant d'une personne à l'autre, sans média (litt. de bouche en bouche)", type: "expression" },
  { terme: "вешать лапшу на уши", definition: "raconter des histoires pour tromper (litt. accrocher des nouilles aux oreilles)", type: "expression" },
  { terme: "пускать пыль в глаза", definition: "impressionner pour cacher la réalité (litt. jeter de la poussière dans les yeux)", type: "expression" },
  { terme: "выносить сор из избы", definition: "étaler en public des affaires qui devaient rester privées (litt. sortir les balayures de l'isba)", type: "expression" },
  { terme: "шила в мешке не утаишь", definition: "un secret finit toujours par se voir (litt. on ne cache pas une alêne dans un sac)", type: "expression" },
  { terme: "правда глаза колет", definition: "la vérité fait mal à entendre", type: "expression" },
  { terme: "читать между строк", definition: "comprendre ce qui n'est pas écrit explicitement", type: "expression" },
  { terme: "называть вещи своими именами", definition: "dire les choses franchement, sans détour", type: "expression" },
  { terme: "бросать слова на ветер", definition: "parler sans que cela n'engage (litt. jeter les mots au vent)", type: "expression" },
  { terme: "держать язык за зубами", definition: "se taire et garder un secret (litt. tenir sa langue derrière ses dents)", type: "expression" },
  { terme: "язык без костей", definition: "parler sans mesurer ses mots (litt. une langue sans os)", type: "expression" },
  { terme: "обвести вокруг пальца", definition: "duper quelqu'un avec adresse (litt. lui faire le tour du doigt)", type: "expression" },
  { terme: "втирать очки", definition: "embobiner quelqu'un par de beaux discours (litt. lui frotter les lunettes)", type: "expression" },
  { terme: "морочить голову", definition: "embrouiller quelqu'un à force de paroles", type: "expression" },
  { terme: "водить за нос", definition: "mener quelqu'un en le trompant (litt. le mener par le nez)", type: "expression" },
  { terme: "вилами по воде писано", definition: "rien n'est encore sûr (litt. c'est écrit sur l'eau avec une fourche)", type: "expression" },
  { terme: "бабушка надвое сказала", definition: "l'issue peut tourner dans un sens comme dans l'autre", type: "expression" },
  { terme: "газетная утка", definition: "fausse nouvelle lancée dans la presse (litt. canard de journal)", type: "expression" },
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
XLSX.writeFile(wb, join(__dirname, "pack-04-medias-reseaux.xlsx"));
