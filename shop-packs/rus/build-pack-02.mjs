/**
 * Pack 2 — Voyage & transports (langue rus).
 * Noms : genre en fin de définition. Verbes à l'infinitif imperfectif.
 */
import * as XLSX from "xlsx";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = dirname(fileURLToPath(import.meta.url));

/** @type {{ terme: string; definition: string; type: string }[]} */
const rows = [
  // —— 65 mots du thème ——
  { terme: "аэропорт", definition: "lieu où les avions décollent et atterrissent (m.)", type: "" },
  { terme: "самолет", definition: "avion (m.)", type: "" },
  { terme: "рейс", definition: "trajet commercial identifié par un numéro (m.)", type: "" },
  { terme: "взлет", definition: "décollage d'un avion (m.)", type: "" },
  { terme: "посадка", definition: "atterrissage ; le même mot désigne aussi l'embarquement (f.)", type: "" },
  { terme: "полоса", definition: "piste où l'avion roule au sol (f.)", type: "" },
  { terme: "трап", definition: "passerelle pour entrer dans l'avion (m.)", type: "" },
  { terme: "багаж", definition: "ensemble des bagages d'un voyageur (m.)", type: "" },
  { terme: "чемодан", definition: "valise (m.)", type: "" },
  { terme: "рюкзак", definition: "sac à dos (m.)", type: "" },
  { terme: "ручная кладь", definition: "bagage que l'on garde avec soi en cabine (f.)", type: "" },
  { terme: "тележка", definition: "chariot pour porter les valises (f.)", type: "" },
  { terme: "регистрация", definition: "enregistrement du passager avant le départ (f.)", type: "" },
  { terme: "посадочный талон", definition: "carte qui autorise à monter à bord (m.)", type: "" },
  { terme: "билет", definition: "titre de transport (m.)", type: "" },
  { terme: "бронь", definition: "réservation déjà confirmée (f.)", type: "" },
  { terme: "стойка", definition: "comptoir où le passager s'enregistre (f.)", type: "" },
  { terme: "паспорт", definition: "passeport (m.)", type: "" },
  { terme: "загранпаспорт", definition: "passeport demandé pour sortir du pays (m.)", type: "" },
  { terme: "виза", definition: "visa qui autorise à entrer sur un territoire (f.)", type: "" },
  { terme: "таможня", definition: "service des douanes (f.)", type: "" },
  { terme: "граница", definition: "frontière entre deux pays (f.)", type: "" },
  { terme: "досмотр", definition: "contrôle de sécurité des sacs (m.)", type: "" },
  { terme: "декларация", definition: "formulaire remis à la douane (f.)", type: "" },
  { terme: "пассажир", definition: "passager (m.)", type: "" },
  { terme: "пилот", definition: "personne qui pilote un avion (m.)", type: "" },
  { terme: "бортпроводник", definition: "agent de bord ; au féminin, бортпроводница (m.)", type: "" },
  { terme: "экипаж", definition: "équipage d'un avion ou d'un navire (m.)", type: "" },
  { terme: "место", definition: "siège réservé dans un transport (n.)", type: "" },
  { terme: "паром", definition: "bateau qui fait la navette entre deux rives (m.)", type: "" },
  { terme: "пересадка", definition: "correspondance d'un transport à un autre (f.)", type: "" },
  { terme: "маршрут", definition: "itinéraire prévu d'un bout à l'autre (m.)", type: "" },
  { terme: "расписание", definition: "tableau des horaires de départ (n.)", type: "" },
  { terme: "отправление", definition: "départ d'un train ou d'un autocar (n.)", type: "" },
  { terme: "прибытие", definition: "arrivée d'un train ou d'un avion (n.)", type: "" },
  { terme: "задержка", definition: "retard d'un avion ou d'un train (f.)", type: "" },
  { terme: "отмена", definition: "annulation d'un départ (f.)", type: "" },
  { terme: "вокзал", definition: "gare ferroviaire (m.)", type: "" },
  { terme: "платформа", definition: "quai numéroté où l'on attend le train (f.)", type: "" },
  { terme: "поезд", definition: "train (m.)", type: "" },
  { terme: "вагон", definition: "voiture qui compose un train (m.)", type: "" },
  { terme: "купе", definition: "compartiment fermé dans un wagon (n.)", type: "" },
  { terme: "плацкарт", definition: "wagon-couchettes ouvert, sans compartiments (m.)", type: "" },
  { terme: "электричка", definition: "train qui relie une ville à sa banlieue (f.)", type: "" },
  { terme: "проводник", definition: "agent qui contrôle les billets dans le train (m.)", type: "" },
  { terme: "трасса", definition: "grand axe routier hors de la ville (f.)", type: "" },
  { terme: "бензин", definition: "essence pour un moteur (m.)", type: "" },
  { terme: "заправка", definition: "station où l'on prend du carburant (f.)", type: "" },
  { terme: "аренда", definition: "location d'un véhicule (f.)", type: "" },
  { terme: "водитель", definition: "personne qui conduit un véhicule (m.)", type: "" },
  { terme: "водительские права", definition: "permis de conduire (n., au pluriel)", type: "" },
  { terme: "страховка", definition: "assurance souscrite pour un voyage ou un véhicule (f.)", type: "" },
  { terme: "бюро находок", definition: "service où l'on réclame un objet égaré (n.)", type: "" },
  { terme: "турист", definition: "personne qui voyage pour visiter (m.)", type: "" },
  { terme: "путеводитель", definition: "guide imprimé d'une ville ou d'une région (m.)", type: "" },
  { terme: "карта", definition: "carte géographique ; le même mot désigne une carte bancaire (f.)", type: "" },
  { terme: "гостиница", definition: "hôtel (f.)", type: "" },
  { terme: "номер", definition: "chambre d'hôtel ; le même mot désigne un numéro (m.)", type: "" },
  { terme: "рецепция", definition: "banque d'accueil d'un hôtel (f.)", type: "" },
  { terme: "командировка", definition: "déplacement fait pour le travail (f.)", type: "" },
  { terme: "путевка", definition: "bon pour un séjour ou un voyage organisé (f.)", type: "" },
  { terme: "гид", definition: "personne qui accompagne un groupe de visiteurs (m.)", type: "" },
  { terme: "экскурсия", definition: "visite guidée d'un lieu (f.)", type: "" },
  { terme: "сувенир", definition: "objet rapporté d'un voyage (m.)", type: "" },
  { terme: "заграница", definition: "l'étranger, au-delà de la frontière du pays (f.)", type: "" },
  // —— 15 verbes et locutions verbales ——
  { terme: "бронировать", definition: "réserver une place ou une chambre (perf. : забронировать)", type: "" },
  { terme: "регистрироваться", definition: "s'enregistrer avant un départ (perf. : зарегистрироваться)", type: "" },
  { terme: "опаздывать", definition: "arriver après l'heure prévue (perf. : опоздать)", type: "" },
  { terme: "отменять", definition: "annuler un départ ou une réservation (perf. : отменить)", type: "" },
  { terme: "перевозить", definition: "transporter des gens ou des marchandises (perf. : перевезти)", type: "" },
  { terme: "пересаживаться", definition: "changer de train ou d'avion en cours de trajet (perf. : пересесть)", type: "" },
  { terme: "ехать", definition: "aller en véhicule dans une direction (perf. : поехать) ; l'habitude se dit ездить", type: "" },
  { terme: "лететь", definition: "aller dans les airs dans une direction (perf. : полететь) ; l'habitude se dit летать", type: "" },
  { terme: "путешествовать", definition: "parcourir d'autres lieux pour un séjour (durée : попутешествовать)", type: "" },
  { terme: "пересекать", definition: "franchir une frontière ou une ligne (perf. : пересечь)", type: "" },
  { terme: "пристегиваться", definition: "attacher sa ceinture de sécurité (perf. : пристегнуться)", type: "" },
  { terme: "терять", definition: "égarer un objet en route (perf. : потерять)", type: "" },
  { terme: "плутать", definition: "ne plus savoir par où continuer (perf. : заблудиться)", type: "" },
  { terme: "приземляться", definition: "toucher terre, pour un avion (perf. : приземлиться)", type: "" },
  { terme: "взлетать", definition: "quitter le sol, pour un avion (perf. : взлететь)", type: "" },
  // —— 20 expressions ——
  { terme: "тише едешь — дальше будешь", definition: "on gagne à avancer sans se presser", type: "expression" },
  { terme: "скатертью дорога", definition: "bon débarras à celui qui s'en va (litt. que la route soit comme une nappe)", type: "expression" },
  { terme: "семь верст киселя хлебать", definition: "se déplacer loin pour un résultat dérisoire (litt. aller à sept verstes manger du kissel)", type: "expression" },
  { terme: "не зная броду, не суйся в воду", definition: "ne pas s'engager tant qu'on ne sait pas par où passer", type: "expression" },
  { terme: "куда кривая вывезет", definition: "laisser le hasard décider de la suite du chemin", type: "expression" },
  { terme: "на всех парах", definition: "filer à toute allure (litt. toutes vapeurs dehors)", type: "expression" },
  { terme: "ехать зайцем", definition: "voyager sans payer son titre (litt. voyager en lièvre)", type: "expression" },
  { terme: "сесть не в свои сани", definition: "occuper une place qui ne convient pas (litt. monter dans le traîneau d'un autre)", type: "expression" },
  { terme: "ставить телегу впереди лошади", definition: "faire les choses dans le mauvais ordre (litt. mettre la charrette devant le cheval)", type: "expression" },
  { terme: "ни тпру ни ну", definition: "rien ne fait avancer l'affaire (litt. ni hue ni dia)", type: "expression" },
  { terme: "сломя голову", definition: "en se jetant en avant sans réfléchir", type: "expression" },
  { terme: "со всех ног", definition: "en courant aussi vite que possible", type: "expression" },
  { terme: "унести ноги", definition: "s'enfuir de justesse d'un danger (litt. emporter ses jambes)", type: "expression" },
  { terme: "след простыл", definition: "la personne est déjà trop loin pour être rattrapée (litt. la trace a refroidi)", type: "expression" },
  { terme: "ищи ветра в поле", definition: "inutile d'essayer de le retrouver (litt. cherche le vent dans le champ)", type: "expression" },
  { terme: "как по маслу", definition: "se dérouler sans le moindre accroc (litt. comme sur du beurre)", type: "expression" },
  { terme: "через пень-колоду", definition: "avancer de façon gauche, en butant sans cesse", type: "expression" },
  { terme: "одна нога здесь, другая там", definition: "faire l'aller-retour sans perdre une minute", type: "expression" },
  { terme: "дать зеленый свет", definition: "autoriser un projet à démarrer (litt. donner le feu vert)", type: "expression" },
  { terme: "от ворот поворот", definition: "refus net dès le premier contact (litt. demi-tour au portail)", type: "expression" },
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
XLSX.writeFile(wb, join(__dirname, "pack-02-voyage-transports.xlsx"));
