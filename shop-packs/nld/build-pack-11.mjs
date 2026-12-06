/**
 * Pack 11 — Sport & loisirs (langue nld).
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
  { terme: "de sport", definition: "sport, activité physique pratiquée seule ou en équipe", type: "" },
  { terme: "de atleet", definition: "athlète, sportif de haut niveau", type: "" },
  { terme: "de club", definition: "club sportif auquel on adhère", type: "" },
  { terme: "de speler", definition: "joueur d'un sport collectif", type: "" },
  { terme: "de trainer", definition: "entraîneur d'un sportif ou d'une équipe", type: "" },
  { terme: "de scheidsrechter", definition: "arbitre qui fait respecter les règles du match", type: "" },
  { terme: "de supporter", definition: "supporter d'un club", type: "" },
  { terme: "het stadion", definition: "stade", type: "" },
  { terme: "de sporthal", definition: "salle omnisports couverte", type: "" },
  { terme: "het veld", definition: "terrain de sport, pelouse", type: "" },
  { terme: "de tribune", definition: "gradins où s'assoient les spectateurs", type: "" },
  { terme: "het voetbal", definition: "football", type: "" },
  { terme: "de bal", definition: "ballon ou balle de jeu", type: "" },
  { terme: "het doel", definition: "cage de but au football", type: "" },
  { terme: "de keeper", definition: "gardien de but", type: "" },
  { terme: "het doelpunt", definition: "but marqué", type: "" },
  { terme: "de penalty", definition: "penalty, tir au but après une faute", type: "" },
  { terme: "het buitenspel", definition: "hors-jeu", type: "" },
  { terme: "de vrije trap", definition: "coup franc", type: "" },
  { terme: "de gele kaart", definition: "carton jaune, avertissement", type: "" },
  { terme: "de rode kaart", definition: "carton rouge, exclusion du terrain", type: "" },
  { terme: "de gelijke stand", definition: "match nul, égalité au score", type: "" },
  { terme: "de overwinning", definition: "victoire", type: "" },
  { terme: "de nederlaag", definition: "défaite", type: "" },
  { terme: "de uitslag", definition: "score final d'une rencontre", type: "" },
  { terme: "het kampioenschap", definition: "championnat", type: "" },
  { terme: "de beker", definition: "coupe, trophée ou compétition à élimination", type: "" },
  { terme: "het toernooi", definition: "tournoi", type: "" },
  { terme: "de finale", definition: "finale d'une compétition", type: "" },
  { terme: "de halve finale", definition: "demi-finale", type: "" },
  { terme: "de wedstrijd", definition: "match sportif", type: "" },
  { terme: "de tegenstander", definition: "adversaire, équipe ou joueur d'en face", type: "" },
  { terme: "het record", definition: "record, meilleure performance jamais réalisée", type: "" },
  { terme: "de medaille", definition: "médaille", type: "" },
  { terme: "het erepodium", definition: "estrade où montent les trois premiers", type: "" },
  { terme: "de kampioen", definition: "champion, vainqueur d'une compétition", type: "" },
  { terme: "de Olympische Spelen", definition: "Jeux olympiques", type: "" },
  { terme: "de hardloopsessie", definition: "course à pied, séance de running", type: "" },
  { terme: "de marathon", definition: "marathon", type: "" },
  { terme: "het wielrennen", definition: "cyclisme sur route ou piste", type: "" },
  { terme: "het zwemmen", definition: "natation", type: "" },
  { terme: "het zwembad", definition: "piscine", type: "" },
  { terme: "het surfen", definition: "surf, sport de glisse sur les vagues", type: "" },
  { terme: "het surfboard", definition: "planche de surf", type: "" },
  { terme: "het tennis", definition: "tennis", type: "" },
  { terme: "de tennisracket", definition: "raquette de tennis", type: "" },
  { terme: "de atletiek", definition: "athlétisme", type: "" },
  { terme: "het handbal", definition: "handball", type: "" },
  { terme: "de training", definition: "séance d'entraînement", type: "" },
  { terme: "de kleedkamer", definition: "vestiaire d'un club ou d'un stade", type: "" },
  { terme: "de sportschoen", definition: "chaussure de sport", type: "" },
  { terme: "de voetbalschoen", definition: "chaussure de football à crampons", type: "" },
  { terme: "het tenue", definition: "tenue d'équipe : maillot, short et chaussettes", type: "" },
  { terme: "de blessure", definition: "blessure d'un sportif", type: "" },
  { terme: "de verlenging", definition: "prolongation après un match nul", type: "" },
  { terme: "de vrije tijd", definition: "temps libre, loisirs", type: "" },
  { terme: "de hobby", definition: "passe-temps, loisir régulier", type: "" },
  { terme: "de wandeling", definition: "randonnée, longue marche", type: "" },
  { terme: "het vissen", definition: "pêche", type: "" },
  { terme: "het tuinieren", definition: "jardinage", type: "" },
  { terme: "het schaken", definition: "échecs, le jeu", type: "" },
  { terme: "het bordspel", definition: "jeu de société sur plateau", type: "" },
  { terme: "het kaartspel", definition: "jeu de cartes, le paquet", type: "" },
  { terme: "het pretpark", definition: "parc d'attractions", type: "" },
  { terme: "het schaatsen", definition: "patinage sur glace, sport typiquement néerlandais", type: "" },
  // —— 15 verbes et locutions verbales ——
  { terme: "trainen", definition: "s'entraîner ; aussi entraîner une équipe", type: "" },
  { terme: "meedoen aan een wedstrijd", definition: "participer à une compétition sportive", type: "" },
  { terme: "winnen", definition: "gagner un match ; aussi gagner de l'argent", type: "" },
  { terme: "verliezen", definition: "perdre un match ; aussi égarer un objet", type: "" },
  { terme: "gelijk spelen", definition: "faire match nul", type: "" },
  { terme: "een doelpunt maken", definition: "marquer un but", type: "" },
  { terme: "schieten", definition: "tirer au but ; aussi photographier au sens familier", type: "" },
  { terme: "zwemmen", definition: "nager", type: "" },
  { terme: "fietsen", definition: "faire du vélo", type: "" },
  { terme: "rekken en strekken", definition: "faire des étirements", type: "" },
  { terme: "zich blesseren", definition: "se blesser en faisant du sport", type: "" },
  { terme: "een record verbreken", definition: "battre le record", type: "" },
  { terme: "fluiten", definition: "siffler, pour un arbitre", type: "" },
  { terme: "valsspelen", definition: "tricher à un jeu ou dans une partie", type: "" },
  { terme: "zich vermaken", definition: "s'amuser", type: "" },
  // —— 20 expressions ——
  { terme: "de schoenen aan de wilgen hangen", definition: "prendre sa retraite sportive (litt. accrocher ses chaussures au saule)", type: "expression" },
  { terme: "de aftrap geven", definition: "lancer un projet, donner le coup d'envoi", type: "expression" },
  { terme: "de handdoek in de ring gooien", definition: "abandonner, jeter l'éponge (litt. jeter la serviette dans le ring)", type: "expression" },
  { terme: "op het spel staan", definition: "être en jeu, être l'enjeu d'une situation", type: "expression" },
  { terme: "niet met iemand kunnen opschieten", definition: "ne pas s'entendre avec quelqu'un (litt. ne pas pouvoir avancer avec lui)", type: "expression" },
  { terme: "vuil spelen", definition: "employer des moyens déloyaux", type: "expression" },
  { terme: "met de juiste voet uit het bed stappen", definition: "commencer du bon pied (litt. sortir du lit du bon pied)", type: "expression" },
  { terme: "de armen laten hangen", definition: "renoncer, se décourager (litt. laisser pendre les bras)", type: "expression" },
  { terme: "zich uit de naad werken", definition: "se donner à fond, fournir un effort maximal (litt. se travailler hors des coutures)", type: "expression" },
  { terme: "meedoen is belangrijker dan winnen", definition: "l'essentiel n'est pas de gagner mais de participer", type: "expression" },
  { terme: "op de bank zitten", definition: "rester remplaçant, ne pas être titulaire (litt. être sur le banc)", type: "expression" },
  { terme: "een troef in de mouw hebben", definition: "garder un atout en réserve (litt. avoir un atout dans la manche)", type: "expression" },
  { terme: "open kaart spelen", definition: "jouer cartes sur table, parler sans rien cacher", type: "expression" },
  { terme: "op safe spelen", definition: "ne prendre aucun risque", type: "expression" },
  { terme: "wie niet scoort, moet incasseren", definition: "qui laisse passer sa chance le paie ensuite", type: "expression" },
  { terme: "de bal is rond", definition: "tout peut arriver jusqu'à la fin (litt. le ballon est rond)", type: "expression" },
  { terme: "voor eigen doel scoren", definition: "marquer contre son camp (litt. marquer dans son propre but)", type: "expression" },
  { terme: "tot het gaatje gaan", definition: "aller jusqu'au bout, ne rien ménager (litt. aller jusqu'à la limite)", type: "expression" },
  { terme: "in de clinch gaan", definition: "en venir aux mains, se battre avec acharnement (litt. entrer en corps à corps)", type: "expression" },
  { terme: "bij de bal zijn", definition: "être dans le jeu, proche de l'action (litt. être près du ballon)", type: "expression" },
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
XLSX.writeFile(wb, join(__dirname, "pack-11-sport-loisirs.xlsx"));