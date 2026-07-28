import type { CampsiteConfig } from "../types";

const IMG = "/campsites/riegersburg-camping";

const riegersburgCamping: CampsiteConfig = {
  name: "Camping Resort Riegersburg",
  shortName: "Riegersburg",
  slug: "riegersburg-camping",
  ort: "Riegersburg",
  region: "Steiermark",
  brandKind: "Camping Resort",
  regionLong: "Vulkanland · Südsteiermark · Österreich",

  heroVariant: "center",

  claim: "Dein Urlaub am Fuß der Riegersburg",
  claimEmphasis: "am Fuß der Riegersburg",
  emailDetail: "der Badesee mit Sprungturm direkt gegenüber",
  intro:
    "Am Fuß der Riegersburg, mitten im steirischen Vulkanland: großzügige Stellplätze, moderne Mobilheime und gemütliche Campingfässer — der Badesee liegt gleich gegenüber, und Genuss wartet in jeder Richtung.",

  statement: {
    text: "Direkt vor dem Vorzelt erhebt sich die Riegersburg — und der Badesee liegt gleich gegenüber.",
    emphasis: "die Riegersburg",
  },

  pillars: [
    {
      title: "Mitten im Vulkanland",
      text: "Sanfte Hügel, Weinberge und über dem Ort die Riegersburg — du campst mitten in der Genussregion Südsteiermark.",
      image: { src: `${IMG}/gallery-d975936ba4.webp`, alt: "Die Riegersburg mit ihrer Bergstadt — umgeben von grünen Hügeln und Weinbergen der Südsteiermark" },
    },
    {
      title: "Komfortabel wohnen",
      text: "Moderne Mobilheime mit Klimaanlage, Luxus-Wohnwagen und Campingfässer — hochwertig ausgestattet, gepflegt und sauber.",
      image: { src: `${IMG}/accommodation-ed9f336daa.webp`, alt: "Familie auf der Terrasse eines modernen Mobilheims am Camping Resort Riegersburg" },
    },
    {
      title: "GenussCard inklusive",
      text: "Mit der GenussCard nutzt du als Gast über 280 Ausflugsziele in der Region kostenlos oder vergünstigt — vom Anreise- bis zum Abreisetag.",
      image: { src: `${IMG}/gallery-6b39f81d85.webp`, alt: "Rezeption mit GenussWege-Karte rund um die Riegersburg" },
    },
  ],

  usps: [
    "Am Fuß der Riegersburg",
    "GenussCard inklusive",
    "Badesee gegenüber",
    "Hunde willkommen",
    "Kostenloses WLAN",
    "Bauernladen 24 h",
  ],

  trust: {
    heading: "Warum Gäste an die Riegersburg zurückkommen",
    headingEmphasis: "zurückkommen",
    intro:
      "Ausgezeichnet beim ÖCC-Publikumsaward 2025, modern ausgestattet und persönlich geführt — hier verbinden sich Burgblick, Genussregion und kurze Wege zu rundum entspannten Campingtagen.",
  },

  awards: [{ label: "ÖCC-Publikumsaward 2025 — 2. Platz" }],

  saison: { von: "März", bis: "November" },

  hero: {
    aerial: { src: `${IMG}/gallery-251c309dc6.webp`, alt: "Luftbild: Badesee und die Riegersburg über dem Hügelland der Südsteiermark" },
  },

  breather: {
    image: { src: `${IMG}/gallery-e9aed61369.webp`, alt: "Die beleuchtete Riegersburg bei Vollmond" },
    line: "Vollmondnächte über der Riegersburg.",
  },

  camping: {
    heading: "Alles, was du brauchst — direkt am Platz",
    intro:
      "Von der Stellplatzreihe bis zum Gemeinschaftsraum: modern, gepflegt und durchdacht — mit Bauernladen rund um die Uhr und dem Restaurant gleich am Badesee.",
    features: [
      { title: "Stellplätze mit Burgblick", text: "Standard, Premium und Superior von 70 bis 150 m² — mit Strom-, Wasser- und Kanalanschluss, je nach Kategorie.", image: { src: `${IMG}/amenity-3861ac4bee.webp`, alt: "Großzügige Stellplätze mit Blick zur Riegersburg" } },
      { title: "Moderne Sanitäranlagen", text: "Helle, saubere Sanitärräume in einem modernen Sanitärgebäude — und Waschmaschinen sowie Wäschetrockner am Platz.", image: { src: `${IMG}/gallery-2193dbc0c6.webp`, alt: "Moderner Sanitärraum am Camping Resort Riegersburg" } },
      { title: "Gemütlicher Gemeinschaftsraum", text: "Ein einladender Aufenthaltsraum mit Sitzgelegenheiten und Kaffeebar — für gesellige Stunden bei jedem Wetter.", image: { src: `${IMG}/gallery-1c92da82db.webp`, alt: "Gemeinschaftsraum mit Kaffeebar am Camping Resort Riegersburg" } },
      { title: "Restaurant am Badesee", text: "Gleich neben dem Platz lädt das Seehaus mit Terrasse über dem Wasser zu regionalen Spezialitäten ein.", image: { src: `${IMG}/gallery-fdbeaeecf1.webp`, alt: "Restaurant mit Terrasse direkt am Badesee gegenüber dem Resort" } },
      { title: "Spielplatz mitten im Resort", text: "Schaukeln, Rutsche und Klettergerüst zwischen den Mobilheimen — die Kinder sind den ganzen Tag draußen.", image: { src: `${IMG}/gallery-427028f67d.webp`, alt: "Kinder am Spielplatz zwischen den Mobilheimen am Camping Resort Riegersburg" } },
      { title: "Persönlicher Service", text: "Ein eingespieltes Team kümmert sich vor Ort um deinen Aufenthalt — und außerhalb der Rezeptionszeiten hilft ein Check-in-Automat.", image: { src: `${IMG}/gallery-318b1711c1.webp`, alt: "Mitarbeiterin und Gast am Camping Resort Riegersburg" } },
    ],
  },

  mobilheime: {
    heading: "Mobilheim, Wohnwagen oder Fass",
    intro:
      "Ob mit der Familie, zu zweit oder ganz ursprünglich — vom geräumigen Mobilheim über den Luxus-Wohnwagen bis zum Campingfass findest du genau die Unterkunft, die zu dir passt.",
    items: [
      { name: "Mobilheim Family I", kind: "Mobilheim · bis 6 Personen", text: "32 m² mit drei Schlafzimmern, kompletter Küche mit Geschirrspüler, Bad mit Dusche und überdachter Holzterrasse. Bettwäsche und Handtücher inklusive.", image: { src: `${IMG}/gallery-6d70b0c2ed.webp`, alt: "Modernes Mobilheim Family I mit Terrasse am Camping Resort Riegersburg" }, features: ["3 Schlafzimmer", "Klimaanlage", "Geschirrspüler", "Überdachte Terrasse"] },
      { name: "Luxus-Wohnwagen Astella", kind: "Wohnwagen mit großer Terrasse", text: "Komfortabler Wohnwagen mit überdachter Terrasse und modernem Wohnraum — ideal für alle, die das echte Campinggefühl mit viel Komfort verbinden möchten.", image: { src: `${IMG}/accommodation-e43e197386.webp`, alt: "Luxus-Wohnwagen Astella mit großer Terrasse am Camping Resort Riegersburg" }, features: ["Große Terrasse", "Moderner Wohnraum"] },
      { name: "Campingfass", kind: "Übernachten im Holzfass", text: "Schlafen im gemütlichen Holzfass mit eigener Terrasse — die charmante Alternative für ein, zwei unkomplizierte Nächte an der Riegersburg.", image: { src: `${IMG}/amenity-42da8940e7.webp`, alt: "Campingfass aus Holz mit kleiner Terrasse am Camping Resort Riegersburg" }, features: ["Eigene Terrasse", "Gemütlich aus Holz"] },
    ],
  },

  kinder: {
    heading: "Wasserspaß gleich gegenüber",
    intro:
      "Direkt vor dem Resort liegt der Badesee mit Rutsche und Sprungturm — für unsere Gäste mit der GenussCard sogar gratis. Am Platz selbst warten Spielplatz, Hundewiese und eine zentrale Lagerfeuerstelle.",
    features: [
      { title: "Sprungturm am Badesee", text: "Mutige springen vom Turm direkt in den See — der Badeplatz liegt gleich gegenüber dem Resort.", image: { src: `${IMG}/gallery-194ec1bb9c.webp`, alt: "Sprungturm am Badesee gegenüber dem Camping Resort Riegersburg" } },
      { title: "Wasserrutsche", text: "Die Rutsche am Seebad sorgt für kreischende Freude — Badespaß für Groß und Klein.", image: { src: `${IMG}/gallery-6e3101e08d.webp`, alt: "Wasserrutsche am Seebad in Riegersburg" } },
      { title: "Schwimmendes Spielgerät", text: "Im Badesee wartet ein schwimmendes Aufblasgerät — klettern, rutschen, ins Wasser fallen und wieder rauf.", image: { src: `${IMG}/gallery-7a9ef50fdc.webp`, alt: "Schwimmendes Aufblas-Spielgerät im Badesee gegenüber dem Camping Resort Riegersburg" } },
    ],
  },

  aktivitaeten: {
    heading: "Raus ins Vulkanland",
    intro:
      "Radwege durch die Weinberge, Sport direkt am Platz und die Manufakturen der Region — Zotter, die Vulcano Schinkenwelt und traditionelle Buschenschänken liegen gleich um die Ecke.",
    items: [
      { title: "Radeln durch die Weinberge", text: "Radtouren durch Weinberge und Wälder starten direkt am Resort — E-Bikes gibt es beim BauerBikes ServicePoint nebenan.", image: { src: `${IMG}/gallery-9901de758d.webp`, alt: "Radfahrerin auf einem Weg durch die Weinberge bei Riegersburg" } },
      { title: "Sport am Platz", text: "Beachvolleyball, Tennis und mehr — rund um das Resort findest du beste Bedingungen für aktive Urlaubstage.", image: { src: `${IMG}/gallery-89168c7d6c.webp`, alt: "Junge Leute beim Beachvolleyball nahe dem Camping Resort Riegersburg" } },
      { title: "Genuss-Manufakturen", text: "Edelbrände, Schokolade und Schinken: Die Genussmanufakturen rund um die Riegersburg laden zum Verkosten ein.", image: { src: `${IMG}/gallery-1bd3e9b071.webp`, alt: "Regionale Edelbrände in einer Manufaktur im Vulkanland" } },
    ],
  },

  anreise: {
    heading: "Dein Weg an die Riegersburg",
    modes: [
      { title: "Mit dem Auto", text: "Über die A2 Südautobahn bis Abfahrt Ilz, dann via B65 und B66 durch Riegersburg — kurz nach dem Ortsschild rechts Richtung Camping/Seebad abbiegen." },
      { title: "Mit der Bahn", text: "Mit dem Zug nach Feldbach und weiter mit dem RegioBus Linie 406 bis zur Haltestelle Riegersburg." },
    ],
  },

  galerie: {
    heading: "Sommer an der Riegersburg",
    headingEmphasis: "Sommer",
    intro: "Ein paar Eindrücke vom Platz und aus der Region — vom Campingfass bis zum Grillabend mit der Familie.",
    tag: "Ende März bis Anfang November",
    moreCount: 20,
    images: [
      { src: `${IMG}/kids-8878fbcbc5.webp`, alt: "Zwei Jungen spazieren durch das Camping Resort Riegersburg" },
      { src: `${IMG}/kids-16978583eb.webp`, alt: "Familie grillt gemütlich am Camping Resort Riegersburg" },
      { src: `${IMG}/accommodation-104afb4494.webp`, alt: "Moderner Wohnraum im Luxus-Wohnwagen Astella am Camping Resort Riegersburg" },
      { src: `${IMG}/amenity-0dc5d30177.webp`, alt: "Reihe gemütlicher Campingfässer am Camping Resort Riegersburg" },
    ],
  },

  booking: {
    heading: "Sichere dir deinen Platz an der Riegersburg",
    headingEmphasis: "an der Riegersburg",
    intro: "Wähle Zeitraum und Unterkunft — das Team vom Camping Resort meldet sich persönlich mit deiner Verfügbarkeit.",
    pricesArePlaceholder: false,
    priceNote:
      "ab-Preise pro Nacht · Stellplatz inkl. Strom (je nach Kategorie auch Wasser/Kanal) · zzgl. Kurtaxe € 2 pro Person/Nacht ab 16 Jahren · Hund € 4,50/Nacht",
    highlight: { title: "–20 % auf die Burg", text: "Als Campinggast bekommst du 20 % Rabatt auf den Eintritt zur Riegersburg." },
    categories: [
      { id: "zeltplatz", label: "Zeltplatz", perNight: 12.8 },
      { id: "stellplatz-standard", label: "Stellplatz Standard", perNight: 15.2 },
      { id: "stellplatz-premium", label: "Stellplatz Premium", perNight: 18.4 },
      { id: "stellplatz-superior", label: "Stellplatz Superior", perNight: 21.6 },
      { id: "mobilheim", label: "Mobilheim (ab)", perNight: 84.8 },
    ],
  },

  kontakt: {
    tel: "+43 3153 72020",
    telHref: "tel:+43315372020",
    mail: "info@riegersburg-camping.com",
    adresse: "Riegersburg 249 · 8333 Riegersburg · Steiermark",
    coords: { lat: 46.9964366, lng: 15.9395602 },
  },

  languages: ["DE", "EN"],

  nav: [
    { label: "Unterkünfte", href: "#mobilheime", children: [
      { label: "Mobilheime", href: "#mobilheime" },
      { label: "Stellplätze", href: "#camping" },
    ]},
    { label: "Familie", href: "#kinder" },
    { label: "Region", href: "#aktivitaeten" },
    { label: "Preise & Lage", href: "#booking", children: [
      { label: "Preise", href: "#booking" },
      { label: "Anreise", href: "#anreise" },
    ]},
  ],
};

export default riegersburgCamping;
