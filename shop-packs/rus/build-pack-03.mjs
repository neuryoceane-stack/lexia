/**
 * Pack 3 — Travail & carrière (langue rus).
 * Noms : genre en fin de définition. Verbes à l'infinitif imperfectif.
 */
import * as XLSX from "xlsx";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = dirname(fileURLToPath(import.meta.url));

/** @type {{ terme: string; definition: string; type: string }[]} */
const rows = [
  // —— 65 mots du thème ——
  { terme: "работа", definition: "activité professionnelle rémunérée (f.)", type: "" },
  { terme: "должность", definition: "poste précis occupé dans une organisation (f.)", type: "" },
  { terme: "профессия", definition: "métier pour lequel on a été formé (f.)", type: "" },
  { terme: "карьера", definition: "déroulement d'une vie professionnelle (f.)", type: "" },
  { terme: "работодатель", definition: "personne ou société qui emploie (m.)", type: "" },
  { terme: "сотрудник", definition: "personne qui travaille dans la même équipe (m.)", type: "" },
  { terme: "коллега", definition: "personne avec qui l'on travaille au quotidien (m. ou f.)", type: "" },
  { terme: "начальник", definition: "supérieur direct (m.)", type: "" },
  { terme: "руководитель", definition: "personne qui dirige un service ou un projet (m.)", type: "" },
  { terme: "директор", definition: "directeur d'une organisation (m.)", type: "" },
  { terme: "подчиненный", definition: "personne placée sous les ordres d'une autre (m.)", type: "" },
  { terme: "офис", definition: "locaux où l'on travaille en bureau (m.)", type: "" },
  { terme: "кабинет", definition: "pièce de travail fermée, et non un meuble de rangement (m.)", type: "" },
  { terme: "совещание", definition: "réunion pour décider du travail en cours (n.)", type: "" },
  { terme: "переговоры", definition: "négociations entre deux parties (m., au pluriel)", type: "" },
  { terme: "договор", definition: "accord écrit qui engage les parties (m.)", type: "" },
  { terme: "контракт", definition: "contrat de travail (m.)", type: "" },
  { terme: "условие", definition: "condition posée dans un accord (n.)", type: "" },
  { terme: "зарплата", definition: "salaire versé pour le travail (f.)", type: "" },
  { terme: "оклад", definition: "partie fixe du salaire (m.)", type: "" },
  { terme: "премия", definition: "prime versée en plus du salaire (f.)", type: "" },
  { terme: "аванс", definition: "somme versée avant le salaire complet (m.)", type: "" },
  { terme: "расчет", definition: "décompte de ce qui est dû au salarié (m.)", type: "" },
  { terme: "повышение", definition: "promotion, ou hausse de salaire (n.)", type: "" },
  { terme: "отпуск", definition: "congé, période où l'on cesse le travail (m.)", type: "" },
  { terme: "больничный", definition: "arrêt de travail pour maladie (m.)", type: "" },
  { terme: "увольнение", definition: "fin du contrat décidée par l'employeur ou par le salarié (n.)", type: "" },
  { terme: "заявление", definition: "demande écrite adressée à l'employeur (n.)", type: "" },
  { terme: "резюме", definition: "curriculum vitae, et non le résumé d'un texte (n.)", type: "" },
  { terme: "собеседование", definition: "entretien mené pour obtenir un poste (n.)", type: "" },
  { terme: "вакансия", definition: "poste qui n'est pas encore pourvu (f.)", type: "" },
  { terme: "соискатель", definition: "personne qui postule à un emploi (m.)", type: "" },
  { terme: "анкета", definition: "formulaire à remplir, et non une enquête (f.)", type: "" },
  { terme: "стаж", definition: "durée d'expérience déjà accumulée (m.)", type: "" },
  { terme: "стажер", definition: "personne qui fait un stage (m.)", type: "" },
  { terme: "стажировка", definition: "période de stage dans une entreprise (f.)", type: "" },
  { terme: "испытание", definition: "mise à l'essai d'une personne ou d'une méthode (n.)", type: "" },
  { terme: "навык", definition: "savoir-faire concret (m.)", type: "" },
  { terme: "опыт", definition: "expérience acquise par la pratique (m.)", type: "" },
  { terme: "квалификация", definition: "niveau de compétence reconnu (f.)", type: "" },
  { terme: "отдел", definition: "service à l'intérieur d'une entreprise (m.)", type: "" },
  { terme: "фирма", definition: "société commerciale (f.)", type: "" },
  { terme: "компания", definition: "entreprise ; le mot désigne aussi un groupe d'amis (f.)", type: "" },
  { terme: "удаленка", definition: "télétravail, travail fait hors du bureau (f.)", type: "" },
  { terme: "завод", definition: "usine (m.)", type: "" },
  { terme: "смена", definition: "tranche horaire de travail dans une journée (f.)", type: "" },
  { terme: "график", definition: "horaires fixés pour le travail (m.)", type: "" },
  { terme: "срок", definition: "date limite pour finir un travail (m.)", type: "" },
  { terme: "задача", definition: "tâche précise à accomplir (f.)", type: "" },
  { terme: "проект", definition: "ensemble de tâches menées vers un but (m.)", type: "" },
  { terme: "отчет", definition: "compte rendu écrit d'une activité (m.)", type: "" },
  { terme: "документ", definition: "papier ou fichier à valeur officielle (m.)", type: "" },
  { terme: "подпись", definition: "signature apposée sur un document (f.)", type: "" },
  { terme: "печать", definition: "tampon encreur ; le mot désigne aussi la presse écrite (f.)", type: "" },
  { terme: "услуга", definition: "prestation fournie à un client (f.)", type: "" },
  { terme: "клиент", definition: "personne qui achète une prestation (m.)", type: "" },
  { terme: "заказчик", definition: "personne qui commande un travail (m.)", type: "" },
  { terme: "качество", definition: "degré de soin d'un travail rendu (n.)", type: "" },
  { terme: "нагрузка", definition: "volume de travail à absorber (f.)", type: "" },
  { terme: "ответственность", definition: "devoir de répondre de ses actes professionnels (f.)", type: "" },
  { terme: "обязанность", definition: "tâche qui fait partie du poste (f.)", type: "" },
  { terme: "правило", definition: "règle interne à respecter (n.)", type: "" },
  { terme: "инструкция", definition: "consigne écrite, mode d'emploi d'une tâche (f.)", type: "" },
  { terme: "безработица", definition: "situation de ceux qui n'ont pas d'emploi (f.)", type: "" },
  { terme: "забастовка", definition: "grève, arrêt collectif du travail (f.)", type: "" },
  // —— 15 verbes et locutions verbales ——
  { terme: "работать", definition: "travailler (поработать marque seulement une durée)", type: "" },
  { terme: "нанимать", definition: "embaucher quelqu'un (perf. : нанять)", type: "" },
  { terme: "увольнять", definition: "licencier un salarié (perf. : уволить)", type: "" },
  { terme: "увольняться", definition: "quitter son poste de sa propre initiative (perf. : уволиться)", type: "" },
  { terme: "зарабатывать", definition: "gagner de l'argent par son travail (perf. : заработать)", type: "" },
  { terme: "повышать", definition: "augmenter un salaire ou promouvoir quelqu'un (perf. : повысить)", type: "" },
  { terme: "договариваться", definition: "se mettre d'accord après discussion (perf. : договориться)", type: "" },
  { terme: "выполнять", definition: "mener une tâche jusqu'au bout (perf. : выполнить)", type: "" },
  { terme: "подписывать", definition: "signer un document (perf. : подписать)", type: "" },
  { terme: "откладывать", definition: "remettre une tâche à plus tard (perf. : отложить)", type: "" },
  { terme: "устраиваться", definition: "trouver un emploi (perf. : устроиться)", type: "" },
  { terme: "предлагать", definition: "proposer une solution ou un poste (perf. : предложить)", type: "" },
  { terme: "соглашаться", definition: "accepter une proposition (perf. : согласиться)", type: "" },
  { terme: "отказывать", definition: "refuser une demande (perf. : отказать)", type: "" },
  { terme: "задерживаться", definition: "rester plus tard que l'heure prévue (perf. : задержаться)", type: "" },
  // —— 20 expressions ——
  { terme: "дело в шляпе", definition: "l'affaire est déjà réglée", type: "expression" },
  { terme: "засучив рукава", definition: "en s'y mettant avec énergie (litt. manches retroussées)", type: "expression" },
  { terme: "спустя рукава", definition: "en bâclant le travail, sans soin (litt. les manches baissées)", type: "expression" },
  { terme: "бить баклуши", definition: "ne rien faire alors qu'il y a du travail", type: "expression" },
  { terme: "палец о палец не ударить", definition: "ne fournir aucun effort", type: "expression" },
  { terme: "сидеть сложа руки", definition: "rester inactif devant ce qu'il y a à faire", type: "expression" },
  { terme: "не покладая рук", definition: "sans s'interrompre de travailler", type: "expression" },
  { terme: "тянуть лямку", definition: "peiner longtemps dans une tâche ingrate", type: "expression" },
  { terme: "мастер на все руки", definition: "personne habile dans toutes sortes de tâches", type: "expression" },
  { terme: "золотые руки", definition: "un talent manuel remarquable (litt. des mains en or)", type: "expression" },
  { terme: "руки не доходят", definition: "ne pas trouver le moment de s'y mettre", type: "expression" },
  { terme: "откладывать в долгий ящик", definition: "repousser une affaire sans vraie date (litt. la mettre dans le long tiroir)", type: "expression" },
  { terme: "куй железо, пока горячо", definition: "agir tout de suite, pendant que l'occasion est là (litt. forge le fer tant qu'il est chaud)", type: "expression" },
  { terme: "первый блин комом", definition: "le premier essai rate souvent (litt. la première crêpe fait un pâté)", type: "expression" },
  { terme: "лиха беда начало", definition: "le plus difficile est de commencer", type: "expression" },
  { terme: "конец делу венец", definition: "c'est le résultat final qui juge le travail", type: "expression" },
  { terme: "игра не стоит свеч", definition: "le résultat ne vaut pas l'effort demandé (litt. le jeu ne vaut pas les chandelles)", type: "expression" },
  { terme: "овчинка выделки не стоит", definition: "la peine dépasse largement le bénéfice", type: "expression" },
  { terme: "толочь воду в ступе", definition: "s'agiter sans produire aucun résultat (litt. piler de l'eau dans un mortier)", type: "expression" },
  { terme: "валить с больной головы на здоровую", definition: "rejeter sa propre faute sur quelqu'un d'autre", type: "expression" },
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
