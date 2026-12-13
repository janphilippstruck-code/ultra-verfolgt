/**
 * Zentrale Inhalts- und Konfigurationsdatei.
 * Alle veränderbaren Texte, Daten und Kontaktangaben werden hier gepflegt.
 */

export const EVENT_DATE_ISO = "2026-09-20";
export const EVENT_DATE_LONG = "20. SEPTEMBER 2026";
export const EVENT_REGION = "SAUERLAND";

export const SITE_URL = "https://ultraverfolgt.xn--ballonlufer-r8a.de";
export const OG_IMAGE = `${SITE_URL}/social/ultra-verfolgt-folge-1.jpg`;
export const OG_IMAGE_ALT =
  "Standbild aus Folge 1: Zwei Teilnehmer mit Tarnkopftüchern ducken sich im Wald hinter einem gefällten Baumstamm.";

export const BALLONLAEUFER = {
  label: "Ein Projekt von Ballonläufer",
  href: "https://xn--ballonlufer-r8a.de/",
  logoAlt: "Ballonläufer",
};

export const SITE = {
  name: "Ultra Verfolgt",
  claim: "Gejagt bis ins Ziel",
  fullName: "ULTRA VERFOLGT – GEJAGT BIS INS ZIEL",
  title: "Ultra Verfolgt | Folge 1",
  description:
    "Drei Laufteams, ein Suchteam und kein vorgeschriebener Weg. Die erste Folge kommt demnächst auf YouTube.",
  ogTitle: "Ultra Verfolgt | Folge 1",
  ogDescription:
    "Drei Laufteams, ein Suchteam und kein vorgeschriebener Weg. Die erste Folge kommt demnächst auf YouTube.",
  logoAlt: "Ultra Verfolgt – Gejagt bis ins Ziel",
};

export const NAV_LINKS = [
  { label: "Konzept", href: "#konzept" },
  { label: "Der Weg", href: "#der-weg" },
  { label: "Season 2", href: "#season-2" },
];

export const NAV_HIGHLIGHT = { label: "FOLGE 1", href: "#season-1" };

export const HERO = {
  kicker: "SEASON 1 · PILOTFILM",
  headline: "DIE ERSTE JAGD IST GELAUFEN.",
  lead: "Folge 1 kommt demnächst auf YouTube.",
  cta: "ZUR ERSTEN FOLGE",
  ctaHref: "#season-1",
};

export const EPISODE = {
  eyebrow: "SEASON 1 // FOLGE 1",
  heading: "DER PILOTFILM.",
  status: "DEMNÄCHST AUF YOUTUBE",
  text: "Drei Laufteams, ein Suchteam, kein vorgeschriebener Weg. Folge 1 zeigt den Start und die ersten Pings aus beiden Perspektiven.",
  closing: ["Keine zweite Chance.", "Keine nachgestellten Entscheidungen."],
  image: "/social/ultra-verfolgt-folge-1.jpg",
  imageAlt: OG_IMAGE_ALT,
  imageCaption: "Standbild aus Folge 1",
};

export const SEASON2 = {
  eyebrow: "SEASON 2 // INTERESSE",
  heading: "DIE ERSTE JAGD WAR ERST DER ANFANG.",
  paragraphs: [
    "Ein Termin steht noch nicht fest. Wenn du als Läufer oder Sucher dabei sein möchtest, kannst du unverbindlich dein Interesse anmelden.",
  ],
  cta: "UNVERBINDLICH INTERESSE ANMELDEN",
  consent:
    "Ich bin damit einverstanden, dass meine Angaben zur Bearbeitung meiner Interessenbekundung für Ultra Verfolgt Season 2 gespeichert und zur Kontaktaufnahme verwendet werden.",
  consentLink: "Weitere Informationen finde ich in der",
  submit: "INTERESSE SENDEN",
  disclaimer:
    "Die Interessenbekundung ist unverbindlich und stellt weder eine Anmeldung noch eine Startplatzzusage dar.",
  successHeading: "DU BIST AUF DEM RADAR.",
  successText: [
    "Deine Interessenbekundung ist eingegangen.",
    "Dies ist noch keine Anmeldung oder Startplatzzusage.",
    "Wir melden uns, sobald Season 2 konkreter wird.",
  ],
};


export type KonzeptBlock = { text: string; emphasis?: boolean };

export const KONZEPT: { heading: string; blocks: KonzeptBlock[] } = {
  heading: "DAS KONZEPT",
  blocks: [
    { text: "Drei Zweier-Teams machen sich auf den Weg zu einem gemeinsamen Ziel." },
    {
      text: "Es gibt keine vorgegebene Laufstrecke. Jedes Team entscheidet selbst, welchen Weg es nimmt, wo es Tempo macht und wann es versucht, von der Bildfläche zu verschwinden.",
    },
    { text: "DENN DIE LÄUFER SIND NICHT ALLEIN UNTERWEGS.", emphasis: true },
    {
      text: "Ein mobiles Sucher-Team setzt alles daran, die Teams aufzuspüren und zu stellen, bevor sie ihr Ziel erreichen.",
    },
    {
      text: "Die Entfernung ist so gewählt, dass erfahrene Marathonläufer das Ziel innerhalb von acht Stunden realistisch erreichen können.",
    },
    { text: "DER KÜRZESTE WEG IST NICHT ZWANGSLÄUFIG DER SICHERSTE.", emphasis: true },
    { text: "Die Läufer gewinnen, wenn ein nicht gestelltes Team das Ziel erreicht." },
    {
      text: "Das Sucher-Team gewinnt vollständig, wenn es alle Läufer-Teams rechtzeitig aufspürt.",
    },
  ],
};

export type TimelineStation = {
  date: string;
  title: string;
  paragraphs: string[];
  marker: "past" | "current" | "upcoming" | "finish";
  badge?: string;
};

export const TIMELINE: {
  eyebrow: string;
  heading: string;
  intro: string;
  stations: TimelineStation[];
} = {
  eyebrow: "02 — Rückblick",
  heading: "DER WEG ZUR ERSTEN JAGD",
  intro: "So nahm das Projekt Schritt für Schritt Gestalt an.",
  stations: [
    {
      date: "JULI 2026",
      title: "DIE IDEE NAHM FORM AN",
      paragraphs: [
        "Das Spielkonzept stand. Laufteams und Sucher wurden zusammengestellt, erste Rollen verteilt und der Ablauf der Jagd weiterentwickelt.",
      ],
      marker: "past",
    },
    {
      date: "AUGUST 2026",
      title: "STRECKEN, TAKTIK UND TESTS",
      paragraphs: [
        "Startpunkte, Zielgebiet und mögliche Routen wurden überprüft. Gleichzeitig wurden Standort-Pings, Checkpoints, Joker und die Spielmechanik unter realistischen Bedingungen getestet.",
      ],
      marker: "past",
    },
    {
      date: "SEPTEMBER 2026",
      title: "DIE TEAMS STANDEN BEREIT",
      paragraphs: [
        "Die letzten Details wurden festgelegt. Laufteams und Sucher erhielten ihre Briefings, die Technik wurde vorbereitet und alles für den ersten Pilotlauf zusammengeführt.",
      ],
      marker: "past",
    },
    {
      date: EVENT_DATE_LONG,
      title: "DIE ERSTE JAGD",
      paragraphs: [
        "Drei Laufteams machten sich auf den Weg.",
        "Das Sucher-Team nahm die Verfolgung auf.",
        "Wie die Jagd ausging, wird hier nicht verraten.",
      ],
      marker: "finish",
    },
  ],
};

export const FEATURES_SECTION = {
  eyebrow: "DAS SPIELPRINZIP",
  heading: "TEMPO ALLEIN REICHT NICHT.",
  teams: {
    figure: "3",
    label: "TEAMS",
    text: "Drei Zweierteams starten getrennt und suchen ihren eigenen Weg zum selben Ziel.",
  },
  sucher: {
    figure: "1",
    label: "SUCHER-TEAM",
    text: "Mobil, taktisch und immer auf der Suche nach dem nächsten Hinweis.",
  },
  stunden: {
    figure: "8:00:00",
    label: "ACHT STUNDEN",
    text: "Genug Zeit, um das Ziel zu erreichen. Zu wenig Zeit, um sich sicher zu fühlen.",
  },
  weg: {
    label: "KEIN SICHERER WEG",
    text: "Kurz, schnell oder unauffällig: Jede Route verändert das Risiko.",
  },
};



export const OUTRO = {
  eyebrow: `PILOTLAUF · ${EVENT_DATE_LONG} · ${EVENT_REGION}`,
  heading: "DIE ERSTE JAGD IST GELAUFEN.",
  note: "Folge 1 kommt demnächst auf YouTube.",
  cta: "ZUR ERSTEN FOLGE",
  ctaHref: "#season-1",
};

export const CONTACT = {
  name: "Jan-Philipp Struck",
  street: "Brüggenkampstraße 10",
  city: "59077 Hamm",
  country: "Deutschland",
  email: "janphilippstruck@gmx.de",
};
