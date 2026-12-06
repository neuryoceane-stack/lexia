/**
 * Pack 6 — Société & débats (langue pol).
 * Noms : genre en fin de définition. Verbes à l'infinitif imperfectif.
 */
import * as XLSX from "xlsx";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = dirname(fileURLToPath(import.meta.url));

/** @type {{ terme: string; definition: string; type: string }[]} */
const rows = [
  // —— 65 mots du thème ——
  { terme: "społeczeństwo", definition: "ensemble des personnes qui vivent ensemble dans un pays (n.)", type: "" },
  { terme: "obywatel", definition: "personne qui a la nationalité d'un État et ses droits (m.)", type: "" },
  { terme: "obywatelstwo", definition: "lien juridique qui rattache une personne à un État (n.)", type: "" },
  { terme: "naród", definition: "communauté liée par une histoire, une langue et une culture (m.)", type: "" },
  { terme: "państwo", definition: "pays organisé avec un gouvernement et des lois (n.)", type: "" },
  { terme: "rząd", definition: "équipe qui dirige les affaires du pays (m.)", type: "" },
  { terme: "parlament", definition: "assemblée qui vote les lois (m.)", type: "" },
  { terme: "sejm", definition: "chambre basse du parlement polonais (m.)", type: "" },
  { terme: "senat", definition: "chambre haute du parlement polonais (m.)", type: "" },
  { terme: "poseł", definition: "élu qui siège à la chambre basse, député (m.)", type: "" },
  { terme: "minister", definition: "membre du gouvernement chargé d'un domaine (m.)", type: "" },
  { terme: "prezydent", definition: "chef de l'État élu par les citoyens (m.)", type: "" },
  { terme: "premier", definition: "chef du gouvernement, Premier ministre (m.)", type: "" },
  { terme: "konstytucja", definition: "loi suprême qui organise les pouvoirs de l'État (ż.)", type: "" },
  { terme: "ustawa", definition: "texte de loi voté par le parlement (ż.)", type: "" },
  { terme: "prawo", definition: "ensemble des règles légales, ou droit dont on dispose (n.)", type: "" },
  { terme: "sąd", definition: "institution qui juge les litiges et les délits (m.)", type: "" },
  { terme: "sędzia", definition: "magistrat qui rend la justice (m.)", type: "" },
  { terme: "wyrok", definition: "décision finale d'un tribunal (m.)", type: "" },
  { terme: "policja", definition: "force publique qui maintient l'ordre (ż.)", type: "" },
  { terme: "przestępstwo", definition: "acte puni par la loi (n.)", type: "" },
  { terme: "kara", definition: "sanction infligée à celui qui a enfreint une règle (ż.)", type: "" },
  { terme: "więzienie", definition: "lieu où l'on enferme les condamnés (n.)", type: "" },
  { terme: "wybory", definition: "scrutin par lequel les citoyens désignent leurs représentants (pl.)", type: "" },
  { terme: "głosowanie", definition: "vote d'une assemblée ou des électeurs (n.)", type: "" },
  { terme: "kampania wyborcza", definition: "période où les candidats cherchent à convaincre les électeurs (ż.)", type: "" },
  { terme: "partia", definition: "organisation politique qui présente des candidats, et aussi une manche de jeu (ż.)", type: "" },
  { terme: "koalicja", definition: "alliance de plusieurs partis pour gouverner (ż.)", type: "" },
  { terme: "opozycja", definition: "partis qui s'opposent à la majorité au pouvoir (ż.)", type: "" },
  { terme: "większość", definition: "le plus grand nombre des voix ou des personnes (ż.)", type: "" },
  { terme: "mniejszość", definition: "groupe le moins nombreux dans un vote ou une population (ż.)", type: "" },
  { terme: "referendum", definition: "vote où tous les citoyens répondent à une question précise (n.)", type: "" },
  { terme: "demokracja", definition: "régime où le peuple choisit ses dirigeants (ż.)", type: "" },
  { terme: "dyktatura", definition: "régime où un seul pouvoir impose sa volonté sans contrôle (ż.)", type: "" },
  { terme: "wolność", definition: "possibilité d'agir et de s'exprimer sans contrainte (ż.)", type: "" },
  { terme: "równość", definition: "égalité de droits entre tous les citoyens (ż.)", type: "" },
  { terme: "sprawiedliwość", definition: "respect du droit de chacun, équité (ż.)", type: "" },
  { terme: "solidarność", definition: "entraide entre personnes qui partagent un sort commun (ż.)", type: "" },
  { terme: "tolerancja", definition: "respect des opinions et des modes de vie différents (ż.)", type: "" },
  { terme: "dyskryminacja", definition: "traitement injuste réservé à un groupe (ż.)", type: "" },
  { terme: "imigrant", definition: "personne venue s'installer dans un autre pays (m.)", type: "" },
  { terme: "uchodźca", definition: "personne qui fuit la guerre ou les persécutions (m.)", type: "" },
  { terme: "granica", definition: "ligne qui sépare deux pays, frontière (ż.)", type: "" },
  { terme: "ubóstwo", definition: "manque grave de moyens pour vivre, misère (n.)", type: "" },
  { terme: "nierówność", definition: "écart injuste entre des personnes ou des groupes (ż.)", type: "" },
  { terme: "podatek", definition: "somme que les citoyens versent à l'État (m.)", type: "" },
  { terme: "zasiłek", definition: "aide financière versée par l'État à ceux qui en ont besoin (m.)", type: "" },
  { terme: "debata", definition: "discussion publique où l'on confronte des idées (ż.)", type: "" },
  { terme: "dyskusja", definition: "échange de points de vue entre plusieurs personnes (ż.)", type: "" },
  { terme: "argument", definition: "raison avancée pour défendre une idée (m.)", type: "" },
  { terme: "pogląd", definition: "idée personnelle que l'on défend sur un sujet (m.)", type: "" },
  { terme: "kompromis", definition: "accord où chacun cède un peu (m.)", type: "" },
  { terme: "spór", definition: "désaccord entre des personnes ou des camps (m.)", type: "" },
  { terme: "konflikt", definition: "opposition violente ou durable entre des parties (m.)", type: "" },
  { terme: "protest", definition: "manifestation publique de désaccord (m.)", type: "" },
  { terme: "demonstracja", definition: "défilé de personnes qui réclament quelque chose dans la rue (ż.)", type: "" },
  { terme: "petycja", definition: "texte signé par de nombreuses personnes pour demander un changement (ż.)", type: "" },
  { terme: "wolontariusz", definition: "personne qui aide sans être payée, bénévole (m.)", type: "" },
  { terme: "prawa człowieka", definition: "droits fondamentaux de chaque être humain (pl.)", type: "" },
  { terme: "korupcja", definition: "abus de pouvoir contre de l'argent ou des faveurs (ż.)", type: "" },
  { terme: "reforma", definition: "changement profond d'une loi ou d'un système (ż.)", type: "" },
  { terme: "wojna", definition: "lutte armée entre des États ou des camps (ż.)", type: "" },
  { terme: "bezpieczeństwo", definition: "situation où l'on est à l'abri du danger (n.)", type: "" },
  { terme: "młodzież", definition: "ensemble des jeunes d'une société (ż.)", type: "" },
  { terme: "pokolenie", definition: "ensemble des personnes nées à la même époque (n.)", type: "" },
  // —— 15 verbes et locutions verbales ——
  { terme: "głosować", definition: "exprimer son choix lors d'un scrutin (dokonany : zagłosować)", type: "" },
  { terme: "wybierać", definition: "désigner une personne ou une option par un vote (dokonany : wybrać)", type: "" },
  { terme: "rządzić", definition: "diriger un pays ou une région", type: "" },
  { terme: "protestować", definition: "manifester son désaccord devant l'opinion (dokonany : zaprotestować)", type: "" },
  { terme: "dyskutować", definition: "échanger des arguments sur un sujet (dokonany : podyskutować)", type: "" },
  { terme: "popierać", definition: "soutenir une idée ou un candidat (dokonany : poprzeć)", type: "" },
  { terme: "sprzeciwiać się", definition: "s'opposer à une décision ou à une personne (dokonany : sprzeciwić się)", type: "" },
  { terme: "zgadzać się", definition: "être du même avis que quelqu'un (dokonany : zgodzić się)", type: "" },
  { terme: "przekonywać", definition: "amener quelqu'un à changer d'avis par des arguments (dokonany : przekonać)", type: "" },
  { terme: "bronić", definition: "protéger une personne ou une cause contre une attaque (dokonany : obronić)", type: "" },
  { terme: "żądać", definition: "exiger fermement quelque chose (dokonany : zażądać)", type: "" },
  { terme: "uchwalać", definition: "voter un texte de loi (dokonany : uchwalić)", type: "" },
  { terme: "skazywać", definition: "condamner un accusé à une peine (dokonany : skazać)", type: "" },
  { terme: "oskarżać", definition: "accuser quelqu'un d'une faute ou d'un délit (dokonany : oskarżyć)", type: "" },
  { terme: "angażować się", definition: "s'investir pour une cause (dokonany : zaangażować się)", type: "" },
  // —— 20 expressions ——
  { terme: "oko za oko, ząb za ząb", definition: "rendre exactement le mal que l'on a subi (litt. œil pour œil, dent pour dent)", type: "expression" },
  { terme: "gdzie drwa rąbią, tam wióry lecą", definition: "une grande action fait forcément des victimes (litt. là où l'on fend du bois, les copeaux volent)", type: "expression" },
  { terme: "ręka rękę myje", definition: "on se rend des services entre complices (litt. une main lave l'autre)", type: "expression" },
  { terme: "w jedności siła", definition: "l'union rend plus fort (litt. dans l'unité, la force)", type: "expression" },
  { terme: "co kraj, to obyczaj", definition: "chaque pays a ses usages (litt. autant de pays, autant de coutumes)", type: "expression" },
  { terme: "nikt nie jest prorokiem we własnym kraju", definition: "on est rarement reconnu par les siens (litt. nul n'est prophète dans son pays)", type: "expression" },
  { terme: "zakopać topór wojenny", definition: "faire la paix après une dispute (litt. enterrer la hache de guerre)", type: "expression" },
  { terme: "wyciągnąć rękę do zgody", definition: "proposer de se réconcilier (litt. tendre la main pour s'entendre)", type: "expression" },
  { terme: "rzucać grochem o ścianę", definition: "parler à quelqu'un qui n'écoute pas (litt. lancer des pois contre un mur)", type: "expression" },
  { terme: "przeciągać strunę", definition: "aller trop loin dans ses exigences (litt. tendre trop la corde)", type: "expression" },
  { terme: "bić pianę", definition: "faire beaucoup de bruit sans résultat (litt. battre la mousse)", type: "expression" },
  { terme: "chować głowę w piasek", definition: "refuser de voir un danger (litt. cacher sa tête dans le sable)", type: "expression" },
  { terme: "wyważać otwarte drzwi", definition: "s'acharner à démontrer une évidence (litt. forcer une porte ouverte)", type: "expression" },
  { terme: "przeważyć szalę", definition: "faire pencher une décision d'un côté (litt. faire basculer le plateau)", type: "expression" },
  { terme: "uderzyć się w piersi", definition: "reconnaître publiquement sa faute (litt. se frapper la poitrine)", type: "expression" },
  { terme: "umywać ręce", definition: "refuser toute responsabilité dans une affaire (litt. se laver les mains)", type: "expression" },
  { terme: "wkładać kij w mrowisko", definition: "provoquer un grand remue-ménage en abordant un sujet sensible (litt. enfoncer un bâton dans la fourmilière)", type: "expression" },
  { terme: "gdzie dwóch się bije, tam trzeci korzysta", definition: "dans un conflit, un tiers en profite (litt. où deux se battent, le troisième gagne)", type: "expression" },
  { terme: "postawić kropkę nad i", definition: "préciser clairement la dernière chose à dire (litt. mettre le point sur le i)", type: "expression" },
  { terme: "dzielić włos na czworo", definition: "chercher des différences minuscules, être pointilleux (litt. fendre un cheveu en quatre)", type: "expression" },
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
XLSX.writeFile(wb, join(__dirname, "pack-06-societe-debats.xlsx"));
