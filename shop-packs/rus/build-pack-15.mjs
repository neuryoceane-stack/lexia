/**
 * Pack 15 — Nature & animaux (langue rus).
 * Noms : genre en fin de définition. Verbes à l'infinitif imperfectif.
 */
import * as XLSX from "xlsx";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = dirname(fileURLToPath(import.meta.url));

/** @type {{ terme: string; definition: string; type: string }[]} */
const rows = [
  // —— 65 mots du thème ——
  { terme: "природа", definition: "nature (f.)", type: "" },
  { terme: "пейзаж", definition: "paysage (m.)", type: "" },
  { terme: "лес", definition: "forêt (m.)", type: "" },
  { terme: "дерево", definition: "arbre (n.)", type: "" },
  { terme: "лист", definition: "feuille d'un arbre ; une feuille de papier se dit aussi лист (m.)", type: "" },
  { terme: "ветка", definition: "branche (f.)", type: "" },
  { terme: "корень", definition: "racine (m.)", type: "" },
  { terme: "трава", definition: "herbe (f.)", type: "" },
  { terme: "цветок", definition: "fleur (m.)", type: "" },
  { terme: "куст", definition: "buisson (m.)", type: "" },
  { terme: "береза", definition: "bouleau (f.)", type: "" },
  { terme: "дуб", definition: "chêne (m.)", type: "" },
  { terme: "река", definition: "cours d'eau (f.)", type: "" },
  { terme: "озеро", definition: "lac (n.)", type: "" },
  { terme: "море", definition: "mer (n.)", type: "" },
  { terme: "берег", definition: "bord d'une rivière ou de la mer (m.)", type: "" },
  { terme: "волна", definition: "vague (f.)", type: "" },
  { terme: "остров", definition: "île (m.)", type: "" },
  { terme: "водопад", definition: "cascade (m.)", type: "" },
  { terme: "гора", definition: "montagne (f.)", type: "" },
  { terme: "холм", definition: "colline (m.)", type: "" },
  { terme: "пещера", definition: "grotte (f.)", type: "" },
  { terme: "песок", definition: "sable (m.)", type: "" },
  { terme: "камень", definition: "pierre (m.)", type: "" },
  { terme: "земля", definition: "sol sous les pieds ; le mot désigne aussi la planète (f.)", type: "" },
  { terme: "тропа", definition: "sentier (f.)", type: "" },
  { terme: "луг", definition: "pré (m.)", type: "" },
  { terme: "небо", definition: "ciel (n.)", type: "" },
  { terme: "горизонт", definition: "horizon (m.)", type: "" },
  { terme: "закат", definition: "coucher du soleil (m.)", type: "" },
  { terme: "тень", definition: "zone à l'abri de la lumière (f.)", type: "" },
  { terme: "лед", definition: "eau gelée (m.)", type: "" },
  { terme: "животное", definition: "animal (n.)", type: "" },
  { terme: "зверь", definition: "bête sauvage (m.)", type: "" },
  { terme: "птица", definition: "oiseau (f.)", type: "" },
  { terme: "насекомое", definition: "insecte (n.)", type: "" },
  { terme: "бабочка", definition: "papillon (f.)", type: "" },
  { terme: "пчела", definition: "abeille (f.)", type: "" },
  { terme: "муравей", definition: "fourmi (m.)", type: "" },
  { terme: "комар", definition: "moustique (m.)", type: "" },
  { terme: "паук", definition: "araignée (m.)", type: "" },
  { terme: "змея", definition: "serpent (f.)", type: "" },
  { terme: "лягушка", definition: "grenouille (f.)", type: "" },
  { terme: "медведь", definition: "ours (m.)", type: "" },
  { terme: "волк", definition: "loup (m.)", type: "" },
  { terme: "лиса", definition: "renard (f.)", type: "" },
  { terme: "заяц", definition: "lièvre (m.)", type: "" },
  { terme: "белка", definition: "écureuil (f.)", type: "" },
  { terme: "еж", definition: "hérisson (m.)", type: "" },
  { terme: "мышь", definition: "souris, l'animal (f.)", type: "" },
  { terme: "кошка", definition: "chat (f.)", type: "" },
  { terme: "собака", definition: "chien ; le mot reste féminin même pour un mâle (f.)", type: "" },
  { terme: "лошадь", definition: "cheval (f.)", type: "" },
  { terme: "корова", definition: "vache (f.)", type: "" },
  { terme: "свинья", definition: "cochon (f.)", type: "" },
  { terme: "курица", definition: "poule (f.)", type: "" },
  { terme: "утка", definition: "canard, l'oiseau (f.)", type: "" },
  { terme: "крыло", definition: "aile (n.)", type: "" },
  { terme: "хвост", definition: "queue d'un animal (m.)", type: "" },
  { terme: "гнездо", definition: "nid (n.)", type: "" },
  { terme: "след", definition: "empreinte laissée sur le sol (m.)", type: "" },
  { terme: "растение", definition: "plante (n.)", type: "" },
  { terme: "сад", definition: "jardin (m.)", type: "" },
  { terme: "урожай", definition: "récolte (m.)", type: "" },
  { terme: "родник", definition: "source où l'eau sort de terre (m.)", type: "" },
  // —— 15 verbes et locutions verbales ——
  { terme: "расти", definition: "pousser, pour une plante ou un être (perf. : вырасти)", type: "" },
  { terme: "цвести", definition: "fleurir (perf. : зацвести)", type: "" },
  { terme: "сажать", definition: "planter (perf. : посадить)", type: "" },
  { terme: "поливать", definition: "arroser (perf. : полить)", type: "" },
  { terme: "собирать", definition: "cueillir ou ramasser (perf. : собрать)", type: "" },
  { terme: "летать", definition: "voler de façon habituelle, pour un oiseau (durée : полетать)", type: "" },
  { terme: "ползать", definition: "ramper (durée : поползать) ; dans une direction, ползти", type: "" },
  { terme: "охотиться", definition: "chasser (durée : поохотиться)", type: "" },
  { terme: "прятаться", definition: "se cacher (perf. : спрятаться)", type: "" },
  { terme: "кусать", definition: "mordre (perf. : укусить)", type: "" },
  { terme: "жалить", definition: "piquer, pour une abeille ou une guêpe (perf. : ужалить)", type: "" },
  { terme: "пахнуть", definition: "dégager une odeur", type: "" },
  { terme: "течь", definition: "couler, pour un liquide (perf. : потечь)", type: "" },
  { terme: "замерзать", definition: "geler (perf. : замерзнуть)", type: "" },
  { terme: "увядать", definition: "se faner (perf. : увянуть)", type: "" },
  // —— 20 expressions ——
  { terme: "волков бояться — в лес не ходить", definition: "qui a trop peur n'entreprend rien", type: "expression" },
  { terme: "как белка в колесе", definition: "s'agiter beaucoup sans avancer (litt. comme un écureuil dans une roue)", type: "expression" },
  { terme: "волк в овечьей шкуре", definition: "une personne dangereuse sous une apparence douce", type: "expression" },
  { terme: "кот наплакал", definition: "une quantité infime (litt. de quoi le chat a pleuré)", type: "expression" },
  { terme: "делать из мухи слона", definition: "grossir démesurément une petite chose", type: "expression" },
  { terme: "слон в посудной лавке", definition: "quelqu'un de très maladroit dans un lieu fragile", type: "expression" },
  { terme: "крокодиловы слезы", definition: "une peine que l'on affiche sans la ressentir", type: "expression" },
  { terme: "как рыба в воде", definition: "être parfaitement à l'aise dans un milieu", type: "expression" },
  { terme: "нем как рыба", definition: "ne pas dire un seul mot", type: "expression" },
  { terme: "биться как рыба об лед", definition: "se débattre sans aucun résultat", type: "expression" },
  { terme: "когда рак на горе свистнет", definition: "à une date imaginaire (litt. quand l'écrevisse sifflera sur la montagne)", type: "expression" },
  { terme: "белая ворона", definition: "quelqu'un qui détonne dans son groupe", type: "expression" },
  { terme: "птица высокого полета", definition: "une personne d'une tout autre envergure", type: "expression" },
  { terme: "в ежовых рукавицах", definition: "avec une poigne très sévère (litt. dans des moufles de hérisson)", type: "expression" },
  { terme: "пригреть змею на груди", definition: "aider quelqu'un qui finira par vous trahir", type: "expression" },
  { terme: "хоть трава не расти", definition: "s'en moquer complètement", type: "expression" },
  { terme: "в трех соснах заблудиться", definition: "se perdre dans une situation pourtant simple", type: "expression" },
  { terme: "лес рубят — щепки летят", definition: "une grande entreprise casse forcément quelque chose au passage", type: "expression" },
  { terme: "яблоко раздора", definition: "le sujet qui déclenche une dispute", type: "expression" },
  { terme: "считать ворон", definition: "rêvasser au lieu d'être attentif (litt. compter les corbeaux)", type: "expression" },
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
XLSX.writeFile(wb, join(__dirname, "pack-15-nature-animaux.xlsx"));
