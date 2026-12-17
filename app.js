const BRAND_NAME = "Luxxstasis";
const BRAND_LOGO_SRC = "./img/web2.0 (1).png";
const BRAND_FAVICON_SRC = "./img/web2.0%20(1).png?v=10";

function applyFaviconHref(href, mimeType = "image/png") {
  const targets = [
    { id: "dynamicFavicon", rel: "icon" },
    { id: "dynamicShortcutIcon", rel: "shortcut icon" }
  ];

  targets.forEach(({ id, rel }) => {
    const prev = document.getElementById(id);
    if (prev && prev.parentNode) {
      prev.parentNode.removeChild(prev);
    }
    const link = document.createElement("link");
    link.id = id;
    link.rel = rel;
    link.type = mimeType;
    link.href = href;
    document.head.appendChild(link);
  });
}

function syncBrandFavicon() {
  document.title = BRAND_NAME;

  const brandTextEl = document.querySelector(".header-brand-text");
  if (brandTextEl) {
    brandTextEl.textContent = BRAND_NAME;
  }

  const headerLogo = document.querySelector(".header-logo-img");
  if (headerLogo) {
    headerLogo.setAttribute("src", BRAND_LOGO_SRC);
    headerLogo.setAttribute("alt", BRAND_NAME);
  }

  const appleIcon = document.getElementById("dynamicAppleIcon");
  if (appleIcon) {
    appleIcon.setAttribute("href", BRAND_FAVICON_SRC);
  }

  const ogImg = document.getElementById("dynamicOgImage");
  if (ogImg) {
    ogImg.setAttribute("content", BRAND_FAVICON_SRC);
  }

  applyFaviconHref(BRAND_FAVICON_SRC, "image/png");
}

const mainSectionsMeta = [
  {
    key: "arabe",
    id: "sec-arabe",
    kicker: "PERFUMERÍA ÁRABE · EMIRATOS ÁRABES UNIDOS",
    titulo: "Perfumes Árabes",
    descripcion: "Casas orientales separadas por marca y línea."
  },
  {
    key: "disenador",
    id: "sec-disenador",
    kicker: "ALTA PERFUMERÍA DE DISEÑADOR",
    titulo: "Perfumes de Diseñador",
    descripcion: "Casas europeas icónicas y sus lanzamientos más buscados separados por marca."
  },
  {
    key: "nicho",
    id: "sec-nicho",
    kicker: "PERFUMERÍA DE AUTOR & EXCLUSIVA",
    titulo: "Perfumes Nicho",
    descripcion: "Colección Game of Spades de Jo Milano Paris y las casas nicho más codiciadas."
  }
];

const brandGroupsMeta = [
  { key: "hawas-men", categoria: "arabe", titulo: "Rasasi — Línea Hawas (Hombre & Unisex)", descripcion: "" },
  { key: "hawas-women", categoria: "arabe", titulo: "Rasasi — Línea Hawas Femenina", descripcion: "" },
  { key: "odyssey", categoria: "arabe", titulo: "Armaf — Colección Odyssey (Mandarin Sky & Más)", descripcion: "" },
  { key: "afnan", categoria: "arabe", titulo: "Afnan — Línea 9PM & Night Out", descripcion: "" },
  { key: "lattafa", categoria: "arabe", titulo: "Lattafa Perfumes — Línea Khamrah, Asad, Badee Al Oud & Yara", descripcion: "" },
  { key: "khadlaj", categoria: "arabe", titulo: "Khadlaj Perfumes — Colección Island", descripcion: "" },
  { key: "armaf", categoria: "arabe", titulo: "Armaf — Colección Club de Nuit", descripcion: "" },
  { key: "al-haramain", categoria: "arabe", titulo: "Al Haramain, French Avenue & Vulcan", descripcion: "" },
  { key: "armani", categoria: "disenador", titulo: "Giorgio Armani — Acqua di Giò Profondo, Elixir & Stronger With You", descripcion: "" },
  { key: "ysl", categoria: "disenador", titulo: "Yves Saint Laurent — MYSLF Absolu & Libre Intense", descripcion: "" },
  { key: "dior", categoria: "disenador", titulo: "Christian Dior — Sauvage Elixir, Sauvage EDP & Miss Dior", descripcion: "" },
  { key: "chanel", categoria: "disenador", titulo: "Chanel — Bleu de Chanel Parfum", descripcion: "" },
  { key: "populares-disenador", categoria: "disenador", titulo: "Valentino, Jean Paul Gaultier, Rabanne & Versace", descripcion: "" },
  { key: "game-of-spades", categoria: "nicho", titulo: "Jo Milano Paris — Colección Game of Spades", descripcion: "" },
  { key: "pdm", categoria: "nicho", titulo: "Parfums de Marly", descripcion: "" },
  { key: "xerjoff", categoria: "nicho", titulo: "Xerjoff — Erba Pura & XJ 1861 Naxos", descripcion: "" },
  { key: "creed-mfk-nishane", categoria: "nicho", titulo: "Creed, Maison Francis Kurkdjian & Nishane", descripcion: "" }
];

const occasionLabels = {
  diario: "Diario / Oficina",
  noche: "Noche / Fiesta",
  citas: "Citas / Especial",
  verano: "Clima Cálido / Verano"
};

const genderLabels = {
  hombre: "Hombre",
  mujer: "Mujer",
  unisex: "Unisex"
};

const perfumes = [
  {
    id: 1,
    nombre: "Hawas for Him",
    marca: "Rasasi",
    grupo: "hawas-men",
    categoria: "arabe",
    genero: "hombre",
    ocasiones: ["diario", "verano"],
    fotoLocal: "./img/hawas-for-him.jpg",
    imagenes: ["https://fimgs.net/mdimg/perfume/375x500.46890.jpg"],
    salida: "Manzana, bergamota, limón, canela",
    corazon: "Ciruela, flor de azahar del naranjo, cardamomo",
    fondo: "Ámbar gris, almizcle, madera flotante, pachulí",
    descripcion: "Clásico acuático frutal especiado de Rasasi con ciruela, canela fresca y ámbar gris."
  },
  {
    id: 2,
    nombre: "Hawas Ice",
    marca: "Rasasi",
    grupo: "hawas-men",
    categoria: "arabe",
    genero: "hombre",
    ocasiones: ["diario", "verano"],
    fotoLocal: "./img/hawas-ice.jpg",
    imagenes: ["https://fimgs.net/mdimg/perfume/375x500.89050.jpg"],
    salida: "Manzana congelada, limón italiano, bergamota de Sicilia, anís estrellado",
    corazon: "Ciruela, flor de azahar del naranjo, cardamomo",
    fondo: "Almizcle, ámbar, musgo, madera flotante",
    descripcion: "Edición fresca helada con manzana fría, cítricos brillantes y estela limpia."
  },
  {
    id: 3,
    nombre: "Hawas Black",
    marca: "Rasasi",
    grupo: "hawas-men",
    categoria: "arabe",
    genero: "hombre",
    ocasiones: ["noche", "diario"],
    fotoLocal: "./img/hawas-black.jpg",
    imagenes: ["https://fimgs.net/mdimg/perfume/375x500.96817.jpg"],
    salida: "Bergamota, piña, toronja (pomelo)",
    corazon: "Pachulí, cedro, jazmín",
    fondo: "Musgo de roble, madera seca, ámbar",
    descripcion: "Perfil chipre amaderado oscuro con piña, bergamota, pachulí y musgo de roble."
  },
  {
    id: 4,
    nombre: "Hawas Kobra",
    marca: "Rasasi",
    grupo: "hawas-men",
    categoria: "arabe",
    genero: "hombre",
    ocasiones: ["diario", "verano"],
    fotoLocal: "./img/hawas-kobra.jpg",
    imagenes: ["https://fimgs.net/mdimg/perfume/375x500.112706.jpg"],
    salida: "Jengibre, notas verdes, bergamota",
    corazon: "Té verde, canela, especias aromáticas",
    fondo: "Almizcle, ámbar, notas amaderadas",
    descripcion: "Frescura verde especiada con jengibre vibrante, té verde y fondo amaderado limpio."
  },
  {
    id: 5,
    nombre: "Hawas Fire",
    marca: "Rasasi",
    grupo: "hawas-men",
    categoria: "arabe",
    genero: "hombre",
    ocasiones: ["noche", "citas"],
    fotoLocal: "./img/hawas-fire.jpg",
    imagenes: ["https://fimgs.net/mdimg/perfume/375x500.101665.jpg"],
    salida: "Especias cálidas, salvia, cítricos",
    corazon: "Ámbar, acorde mineral, notas aromáticas",
    fondo: "Maderas ambaradas, almizcle, resina",
    descripcion: "Edición cálida y envolvente con carácter especiado-ambarado para salidas nocturnas."
  },
  {
    id: 6,
    nombre: "Hawas Malibu",
    marca: "Rasasi",
    grupo: "hawas-men",
    categoria: "arabe",
    genero: "hombre",
    ocasiones: ["verano", "diario"],
    fotoLocal: "./img/hawas-malibu.jpg",
    imagenes: ["https://fimgs.net/mdimg/perfume/375x500.112707.jpg"],
    salida: "Piña, naranja, toronja (pomelo)",
    corazon: "Lavanda, raíz de lirio, ámbar",
    fondo: "Haba tonka, almizcle, pachulí, cachemira",
    descripcion: "Aire playero y cítrico-frutal con piña jugosa, notas aromáticas y secado de haba tonka."
  },
  {
    id: 7,
    nombre: "Hawas Tropical",
    marca: "Rasasi",
    grupo: "hawas-men",
    categoria: "arabe",
    genero: "unisex",
    ocasiones: ["verano", "diario"],
    fotoLocal: "./img/hawas-tropical.jpg",
    imagenes: ["https://fimgs.net/mdimg/perfume/375x500.108054.jpg"],
    salida: "Agua de coco, jengibre, hoja de higuera",
    corazon: "Coco, higo, menta",
    fondo: "Sándalo, haba tonka, almizcle",
    descripcion: "Acorde tropical verde y fresco con agua de coco, hoja de higuera, menta y sándalo."
  },
  {
    id: 8,
    nombre: "Hawas Verde",
    marca: "Rasasi",
    grupo: "hawas-men",
    categoria: "arabe",
    genero: "hombre",
    ocasiones: ["diario", "verano"],
    fotoLocal: "./img/hawas verde.jpg",
    imagenes: [],
    salida: "Lima, manzana verde, bergamota",
    corazon: "Romero, menta, hojas verdes",
    fondo: "Pachulí, ámbar, vetiver",
    descripcion: "Frasco degradado amarillo-verde con tapa dorada. Cítrico aromático de lima, manzana verde y romero."
  },
  {
    id: 9,
    nombre: "Hawas for Her",
    marca: "Rasasi",
    grupo: "hawas-women",
    categoria: "arabe",
    genero: "mujer",
    ocasiones: ["diario", "verano"],
    fotoLocal: "./img/Rasasi-Hawas-For-Her.avif",
    imagenes: [],
    salida: "Manzana roja, granada, toronja",
    corazon: "Jazmín sambac, iris, cítricos",
    fondo: "Praliné, pachulí, vetiver",
    descripcion: "Floral frutal femenino con manzana roja, granada y fondo dulce de praliné y pachulí."
  },
  {
    id: 11,
    nombre: "Hawas Eclat",
    marca: "Rasasi",
    grupo: "hawas-women",
    categoria: "arabe",
    genero: "mujer",
    ocasiones: ["diario", "citas"],
    fotoLocal: "./img/hw eclatt.jpg",
    imagenes: [],
    salida: "Lichi, pera, bergamota, pistacho",
    corazon: "Rosa, incienso",
    fondo: "Vainilla, ámbar, almizcle, notas amaderadas",
    descripcion: "Floral oriental cremoso con lichi, pera, pistacho, rosa e incienso suave."
  },
  {
    id: 12,
    nombre: "Hawas Pink",
    marca: "Rasasi",
    grupo: "hawas-women",
    categoria: "arabe",
    genero: "mujer",
    ocasiones: ["diario", "verano"],
    fotoLocal: "./img/hawas pink.jpg",
    imagenes: [],
    salida: "Neroli egipcio, canela, nuez moscada",
    corazon: "Flor de naranjo, nardos, malvavisco dorado",
    fondo: "Algodón de azúcar, vainilla, haba tonka",
    descripcion: "Botella degradada rosa brillante con tapa blanca. Gourmand floral con neroli, malvavisco y vainilla."
  },
  {
    id: 13,
    nombre: "Hawas Rouge",
    marca: "Rasasi",
    grupo: "hawas-women",
    categoria: "arabe",
    genero: "mujer",
    ocasiones: ["noche", "citas"],
    fotoLocal: "./img/hawas rge.jpg",
    imagenes: [],
    salida: "Pera, bergamota, pimienta rosa",
    corazon: "Flor de azahar, jazmín, rosa",
    fondo: "Pachulí, vainilla, ámbar, almizcle",
    descripcion: "Frasco rojo rubí con tapa negra. Floral frutal dulce con pera, jazmín, rosa y vainilla ambarada."
  },
  {
    id: 43,
    nombre: "Odyssey Mandarin Sky",
    marca: "Armaf",
    grupo: "odyssey",
    categoria: "arabe",
    genero: "hombre",
    ocasiones: ["noche", "citas"],
    fotoLocal: "./img/odyssey-mandarin-sky.jpg",
    imagenes: ["https://fimgs.net/mdimg/perfume/375x500.83132.jpg"],
    salida: "Mandarina, naranja, azafrán, salvia",
    corazon: "Caramelo, haba tonka, tagetes (cempasúchil)",
    fondo: "Ambroxan, vetiver, cedro",
    descripcion: "Gourmand con mandarina jugosa, caramelo tostado y haba tonka sobre fondo de ambroxan."
  },
  {
    id: 44,
    nombre: "Odyssey Mandarin Sky Elixir",
    marca: "Armaf",
    grupo: "odyssey",
    categoria: "arabe",
    genero: "hombre",
    ocasiones: ["noche", "citas"],
    fotoLocal: "./img/mandaryn elixir.jpg",
    imagenes: [],
    salida: "Mandarina, naranja sanguina, lavanda, cardamomo",
    corazon: "Caramelo, incienso, haba tonka",
    fondo: "Vainilla, ambroxan, maderas ambaradas",
    descripcion: "Versión más intensa y profunda de Mandarin Sky con cardamomo, incienso y vainilla."
  },
  {
    id: 45,
    nombre: "Odyssey Mega",
    marca: "Armaf",
    grupo: "odyssey",
    categoria: "arabe",
    genero: "hombre",
    ocasiones: ["diario", "verano"],
    fotoLocal: "./img/odyssey-mega.jpg",
    imagenes: ["https://fimgs.net/mdimg/perfume/375x500.83133.jpg"],
    salida: "Naranja, bergamota, jengibre, limón, menta",
    corazon: "Piña, salvia, bayas de enebro, geranio",
    fondo: "Almizcle, cedro, haba tonka, vetiver",
    descripcion: "Aromático fresco y versátil con jengibre, piña, salvia y maderas limpias."
  },
  {
    id: 46,
    nombre: "Odyssey Aqua",
    marca: "Armaf",
    grupo: "odyssey",
    categoria: "arabe",
    genero: "hombre",
    ocasiones: ["diario", "verano"],
    fotoLocal: "./img/odyssey-aqua.jpg",
    imagenes: ["https://fimgs.net/mdimg/perfume/375x500.83134.jpg"],
    salida: "Naranja, toronja (pomelo), abrótano",
    corazon: "Menta, lavanda",
    fondo: "Ambroxan, pachulí, ciprés",
    descripcion: "Frescura acuática herbal con menta fría, cítricos y base moderna de ambroxan."
  },
  {
    id: 48,
    nombre: "9PM Night Out Extrait de Parfum",
    marca: "Afnan",
    grupo: "afnan",
    categoria: "arabe",
    genero: "unisex",
    ocasiones: ["noche", "citas"],
    fotoLocal: "./img/9PM Night Out Extrait de Parfum.jpg",
    imagenes: [],
    salida: "Pitahaya (fruta del dragón), coñac, manzana, lavanda, bergamota",
    corazon: "Toffee, gamuza, cardamomo, cedro, mahonial",
    fondo: "Haba tonka, akigalawood, ambrofix, pachulí",
    descripcion: "Apertura frutal-licorosa de pitahaya y coñac sobre corazón de toffee y gamuza."
  },
  {
    id: 25,
    nombre: "9PM",
    marca: "Afnan",
    grupo: "afnan",
    categoria: "arabe",
    genero: "hombre",
    ocasiones: ["noche", "citas"],
    fotoLocal: "./img/afnan-9pm.jpg",
    imagenes: ["https://fimgs.net/mdimg/perfume/375x500.65414.jpg"],
    salida: "Manzana, canela, lavanda silvestre, bergamota",
    corazon: "Flor de azahar del naranjo, lirio de los valles",
    fondo: "Vainilla, haba tonka, ámbar, pachulí",
    descripcion: "Manzana dulce, canela y vainilla cremosa de gran proyección nocturna."
  },
  {
    id: 49,
    nombre: "9PM Rebel",
    marca: "Afnan",
    grupo: "afnan",
    categoria: "arabe",
    genero: "unisex",
    ocasiones: ["diario", "verano"],
    fotoLocal: "./img/afnan-9pm-rebel.jpg",
    imagenes: ["https://fimgs.net/mdimg/perfume/375x500.99238.jpg"],
    salida: "Piña, manzana Granny Smith, mandarina",
    corazon: "Musgo de roble, cedro, vainilla",
    fondo: "Ámbar gris, madera seca, caramelo, almizcle",
    descripcion: "Frutal amaderado vibrante con piña jugosa, manzana verde y ámbar gris."
  },
  {
    id: 26,
    nombre: "9PM Pour Femme",
    marca: "Afnan",
    grupo: "afnan",
    categoria: "arabe",
    genero: "mujer",
    ocasiones: ["noche", "citas"],
    fotoLocal: "./img/afnan-9pm-femme.jpg",
    imagenes: ["https://fimgs.net/mdimg/perfume/375x500.78544.jpg"],
    salida: "Frambuesa, manzana, naranja, violeta",
    corazon: "Rosa, peonía, jazmín, iris",
    fondo: "Vainilla, almizcle, cedro, pino",
    descripcion: "Edición nocturna femenina con frambuesa, manzana y fondo avainillado."
  },
  {
    id: 27,
    nombre: "Supremacy Not Only Intense",
    marca: "Afnan",
    grupo: "afnan",
    categoria: "arabe",
    genero: "hombre",
    ocasiones: ["diario", "noche"],
    fotoLocal: "./img/supremacy-noi.jpg",
    imagenes: ["https://fimgs.net/mdimg/perfume/375x500.68271.jpg"],
    salida: "Grosellas negras, bergamota, manzana",
    corazon: "Musgo de roble, pachulí, lavanda",
    fondo: "Ámbar gris, almizcle, azafrán",
    descripcion: "Extracto frutal oscuro y musgoso con grosella negra, musgo de roble y ámbar gris."
  },
  {
    id: 28,
    nombre: "Turathi Blue",
    marca: "Afnan",
    grupo: "afnan",
    categoria: "arabe",
    genero: "hombre",
    ocasiones: ["diario", "verano"],
    fotoLocal: "./img/turathi-blue.jpg",
    imagenes: ["https://fimgs.net/mdimg/perfume/375x500.70839.jpg"],
    salida: "Cítricos, toronja (pomelo)",
    corazon: "Ámbar, notas amaderadas",
    fondo: "Almizcle, pachulí, especias",
    descripcion: "Cítrico ambarado luminoso con toronja jugosa ideal para clima cálido."
  },
  {
    id: 74,
    nombre: "Khamrah Waha",
    marca: "Lattafa Perfumes",
    grupo: "lattafa",
    categoria: "arabe",
    genero: "unisex",
    ocasiones: ["noche", "citas", "verano"],
    fotoLocal: "./img/kamrah waha.jpg",
    imagenes: ["./img/kamrah waha.jpg"],
    salida: "Especias cálidas, notas frescas",
    corazon: "Acorde oriental, maderas suaves",
    fondo: "Ámbar, vainilla, almizcle",
    descripcion: "Edición de la línea Khamrah en frasco turquesa con carácter especiado, cálido y envolvente."
  },
  {
    id: 50,
    nombre: "Khamrah Dukhan",
    marca: "Lattafa Perfumes",
    grupo: "lattafa",
    categoria: "arabe",
    genero: "unisex",
    ocasiones: ["noche", "citas"],
    fotoLocal: "./img/dukhan.jpg",
    imagenes: [],
    salida: "Especias cálidas, pimiento dulce, mandarina",
    corazon: "Incienso, ládano, flor de azahar, pachulí",
    fondo: "Praliné, tabaco, ámbar, haba tonka, benjuí",
    descripcion: "Versión ahumada de Khamrah con incienso místico, tabaco dulce, especias y praliné."
  },
  {
    id: 14,
    nombre: "Khamrah",
    marca: "Lattafa Perfumes",
    grupo: "lattafa",
    categoria: "arabe",
    genero: "unisex",
    ocasiones: ["noche", "citas"],
    fotoLocal: "./img/khamrah.jpg",
    imagenes: ["https://fimgs.net/mdimg/perfume/375x500.75805.jpg"],
    salida: "Canela, nuez moscada, bergamota",
    corazon: "Dátiles, praliné, nardos, mahonial",
    fondo: "Vainilla, haba tonka, benjuí, mirra, madera de ámbar",
    descripcion: "Gourmand especiado de dátiles, canela y praliné en decantador de cristal tallado."
  },
  {
    id: 15,
    nombre: "Khamrah Qahwa",
    marca: "Lattafa Perfumes",
    grupo: "lattafa",
    categoria: "arabe",
    genero: "unisex",
    ocasiones: ["noche", "citas"],
    fotoLocal: "./img/khamrah-qahwa.jpg",
    imagenes: ["https://fimgs.net/mdimg/perfume/375x500.88175.jpg"],
    salida: "Canela, cardamomo, jengibre",
    corazon: "Praliné, frutas confitadas, flores blancas",
    fondo: "Café arábica, vainilla, haba tonka, benjuí, almizcle",
    descripcion: "Café arábica tostado, cardamomo y praliné dulce con estela nocturna intensa."
  },
  {
    id: 16,
    nombre: "Asad",
    marca: "Lattafa Perfumes",
    grupo: "lattafa",
    categoria: "arabe",
    genero: "hombre",
    ocasiones: ["noche", "citas"],
    fotoLocal: "./img/asad.jpg",
    imagenes: ["https://fimgs.net/mdimg/perfume/375x500.72821.jpg"],
    salida: "Pimienta negra, tabaco, piña",
    corazon: "Pachulí, café, iris",
    fondo: "Vainilla, ámbar, madera seca, benjuí, ládano",
    descripcion: "Especiado cálido y avainillado con pimienta negra, tabaco y ámbar."
  },
  {
    id: 84,
    nombre: "Asad Bourbon",
    marca: "Lattafa Perfumes",
    grupo: "lattafa",
    categoria: "arabe",
    genero: "hombre",
    ocasiones: ["noche", "citas"],
    fotoLocal: "./img/lataffa asad bourbon.jpg",
    imagenes: ["./img/lataffa asad bourbon.jpg"],
    salida: "Lavanda, ciruela mirabel, pimienta rosa",
    corazon: "Cacao, nuez moscada, davana",
    fondo: "Vainilla Bourbon, ámbar, vetiver",
    descripcion: "Edición cálida y envolvente de Asad con vainilla Bourbon, cacao, especias y fondo ambarado."
  },
  {
    id: 85,
    nombre: "Badee Al Oud Sublime",
    marca: "Lattafa Perfumes",
    grupo: "lattafa",
    categoria: "arabe",
    genero: "unisex",
    ocasiones: ["diario", "citas", "verano"],
    fotoLocal: "./img/lataffa sublime.jpg",
    imagenes: ["./img/lataffa sublime.jpg"],
    salida: "Manzana roja, lichi, rosa",
    corazon: "Ciruela, jazmín",
    fondo: "Musgo, vainilla, pachulí",
    descripcion: "Frasco rojo intenso de Badee Al Oud con salida frutal de manzana roja y lichi sobre fondo de vainilla y pachulí."
  },
  {
    id: 17,
    nombre: "Yara Eau de Parfum",
    marca: "Lattafa Perfumes",
    grupo: "lattafa",
    categoria: "arabe",
    genero: "mujer",
    ocasiones: ["diario", "citas"],
    fotoLocal: "./img/yara.jpg",
    imagenes: ["https://fimgs.net/mdimg/perfume/375x500.76880.jpg"],
    salida: "Orquídea, heliotropo, naranja tangerina",
    corazon: "Acorde goloso, frutas tropicales",
    fondo: "Vainilla, almizcle, sándalo",
    descripcion: "Aroma cremoso, atalcado y tropical de vainilla suave y orquídea."
  },
  {
    id: 18,
    nombre: "Fakhar Black",
    marca: "Lattafa Perfumes",
    grupo: "lattafa",
    categoria: "arabe",
    genero: "hombre",
    ocasiones: ["diario", "verano"],
    fotoLocal: "./img/fakhar-black.jpg",
    imagenes: ["https://fimgs.net/mdimg/perfume/375x500.70465.jpg"],
    salida: "Manzana, bergamota, jengibre",
    corazon: "Lavanda, salvia, bayas de enebro, geranio",
    fondo: "Haba tonka, ámbar, cedro, vetiver",
    descripcion: "Fresco y aromático con manzana verde, lavanda y haba tonka."
  },
  {
    id: 51,
    nombre: "Island Extrait de Parfum",
    marca: "Khadlaj Perfumes",
    grupo: "khadlaj",
    categoria: "arabe",
    genero: "unisex",
    ocasiones: ["verano", "diario"],
    fotoLocal: "./img/island khadlaj.jpeg",
    imagenes: ["./img/island khadlaj.jpeg"],
    salida: "Piña, iris, jengibre, ciprés",
    corazon: "Coco, notas amaderadas",
    fondo: "Haba tonka, sándalo, ámbar, ámbar gris",
    descripcion: "Escape tropical de coco cremoso, piña dulce, sándalo y haba tonka."
  },
  {
    id: 64,
    nombre: "Island Dreams",
    marca: "Khadlaj Perfumes",
    grupo: "khadlaj",
    categoria: "arabe",
    genero: "unisex",
    ocasiones: ["diario", "verano"],
    fotoLocal: "./img/island dreams.jpeg",
    imagenes: ["./img/island dreams.jpeg"],
    salida: "Bergamota, jengibre",
    corazon: "Acorde de toronja (pomelo)",
    fondo: "Ambroxan, almizcle",
    descripcion: "Extrait de Parfum cítrico-almizclado luminoso con bergamota, jengibre y toronja fresca."
  },
  {
    id: 65,
    nombre: "Island Sun",
    marca: "Khadlaj Perfumes",
    grupo: "khadlaj",
    categoria: "arabe",
    genero: "unisex",
    ocasiones: ["verano", "diario"],
    fotoLocal: "./img/island sun.jpeg",
    imagenes: ["./img/island sun.jpeg"],
    salida: "Mango, coco, lima, limón",
    corazon: "Pimienta rosa, jazmín, flor de azahar del naranjo",
    fondo: "Almizcle, haba tonka, maderas preciosas",
    descripcion: "Extrait de Parfum frutal tropical con mango maduro, coco, cítricos y fondo de tonka y maderas."
  },
  {
    id: 75,
    nombre: "Club de Nuit Intense Man",
    marca: "Armaf",
    grupo: "armaf",
    categoria: "arabe",
    genero: "hombre",
    ocasiones: ["diario", "noche"],
    fotoLocal: "./img/club de nuit.webp",
    imagenes: ["./img/club de nuit.webp", "https://fimgs.net/mdimg/perfume/375x500.34696.jpg"],
    salida: "Limón, piña, bergamota, grosellas negras, manzana",
    corazon: "Abedul, jazmín, rosa",
    fondo: "Almizcle, ámbar gris, pachulí, vainilla",
    descripcion: "Clásico cítrico-amaderado ahumado de Armaf con piña, limón y abedul de larga duración."
  },
  {
    id: 20,
    nombre: "Club de Nuit Intense Man Limited Edition",
    marca: "Armaf",
    grupo: "armaf",
    categoria: "arabe",
    genero: "hombre",
    ocasiones: ["diario", "noche"],
    fotoLocal: "./img/cdnim-limited.jpg",
    imagenes: ["https://fimgs.net/mdimg/perfume/375x500.77861.jpg"],
    salida: "Piña, lima, bergamota, pimienta negra, pimienta rosa",
    corazon: "Jazmín, rosa, fresia, lirio de los valles",
    fondo: "Ámbar gris, almizcle blanco, cuero, cedro, pachulí",
    descripcion: "Salida cítrica pulida de piña y lima sobre secado ahumado y amaderado duradero."
  },
  {
    id: 21,
    nombre: "Club de Nuit Urban Man Elixir",
    marca: "Armaf",
    grupo: "armaf",
    categoria: "arabe",
    genero: "hombre",
    ocasiones: ["diario", "noche"],
    fotoLocal: "./img/cdn-urban-elixir.jpg",
    imagenes: ["https://fimgs.net/mdimg/perfume/375x500.77860.jpg"],
    salida: "Bergamota, pimienta rosa, jazmín, flor de azahar",
    corazon: "Lavanda, elemí, geranio, azafrán, vetiver",
    fondo: "Ambroxan, ámbar, cedro, pachulí, ládano",
    descripcion: "Frescura cítrica-especiada con base potente de ambroxan."
  },
  {
    id: 22,
    nombre: "Club de Nuit Untold",
    marca: "Armaf",
    grupo: "armaf",
    categoria: "arabe",
    genero: "unisex",
    ocasiones: ["noche", "citas"],
    fotoLocal: "./img/cdn-untold.jpg",
    imagenes: ["https://fimgs.net/mdimg/perfume/375x500.78476.jpg"],
    salida: "Azafrán, jazmín",
    corazon: "Amberwood, ámbar gris",
    fondo: "Resina de abeto, cedro",
    descripcion: "Estela cristalina de azafrán, jazmín y maderas ambaradas."
  },
  {
    id: 23,
    nombre: "Club de Nuit Woman",
    marca: "Armaf",
    grupo: "armaf",
    categoria: "arabe",
    genero: "mujer",
    ocasiones: ["diario", "citas"],
    fotoLocal: "./img/cdn-woman.jpg",
    imagenes: ["https://fimgs.net/mdimg/perfume/375x500.27655.jpg"],
    salida: "Naranja, bergamota, toronja, durazno",
    corazon: "Rosa, jazmín, geranio, lichi",
    fondo: "Pachulí, vainilla, almizcle, vetiver",
    descripcion: "Chipre floral elegante con rosa, cítricos y pachulí limpio."
  },
  {
    id: 24,
    nombre: "Club de Nuit Imperiale",
    marca: "Armaf",
    grupo: "armaf",
    categoria: "arabe",
    genero: "mujer",
    ocasiones: ["citas", "noche"],
    fotoLocal: "./img/cdn-imperiale.jpg",
    imagenes: ["https://fimgs.net/mdimg/perfume/375x500.78474.jpg"],
    salida: "Lichi, bergamota, nuez moscada",
    corazon: "Rosa turca, peonía, almizcle, vainilla",
    fondo: "Vainilla, cachemira, incienso, cedro",
    descripcion: "Rosa turca frutal con lichi, vainilla e incienso suave."
  },
  {
    id: 29,
    nombre: "Amber Oud Gold Edition",
    marca: "Al Haramain",
    grupo: "al-haramain",
    categoria: "arabe",
    genero: "unisex",
    ocasiones: ["verano", "noche"],
    fotoLocal: "./img/amber-oud-gold.jpg",
    imagenes: ["https://fimgs.net/mdimg/perfume/375x500.51816.jpg"],
    salida: "Bergamota, notas verdes",
    corazon: "Melón, piña, notas dulces, ámbar",
    fondo: "Almizcle, vainilla, notas amaderadas",
    descripcion: "Explosión frutal tropical de melón y piña envuelta en ámbar y almizcle limpio."
  },
  {
    id: 30,
    nombre: "Amber Oud Aqua Dubai",
    marca: "Al Haramain",
    grupo: "al-haramain",
    categoria: "arabe",
    genero: "unisex",
    ocasiones: ["diario", "verano"],
    fotoLocal: "./img/amber-oud-aqua-dubai.jpg",
    imagenes: ["https://fimgs.net/mdimg/perfume/375x500.96482.jpg"],
    salida: "Bergamota, notas verdes, mandarina",
    corazon: "Ámbar, melón, grosellas negras, piña",
    fondo: "Almizcle, petit grain, gálbano, vainilla",
    descripcion: "Frescura acuática sofisticada con cítricos limpios y almizcle."
  },
  {
    id: 52,
    nombre: "Liquid Brun",
    marca: "French Avenue",
    grupo: "al-haramain",
    categoria: "arabe",
    genero: "hombre",
    ocasiones: ["citas", "noche"],
    fotoLocal: "./img/liquid-brun.jpg",
    imagenes: ["https://fimgs.net/mdimg/perfume/375x500.94713.jpg"],
    salida: "Canela, flor de azahar del naranjo, cardamomo, bergamota",
    corazon: "Vainilla Bourbon, elemí",
    fondo: "Praliné, ambroxan, madera de gaiac, almizcle",
    descripcion: "Vainilla Bourbon cremosa con canela, cardamomo y praliné."
  },
  {
    id: 67,
    nombre: "Vulcan",
    marca: "Vulcan",
    grupo: "al-haramain",
    categoria: "arabe",
    genero: "unisex",
    ocasiones: ["noche", "citas"],
    fotoLocal: "./img/vulcan.jpg",
    imagenes: ["./img/vulcan.jpg"],
    salida: "Especias cálidas, azafrán, cítricos",
    corazon: "Ámbar, resinas, maderas oscuras",
    fondo: "Almizcle, vainilla, madera ahumada",
    descripcion: "Fragancia árabe intensa y magnética con especias cálidas, resinas ambaradas y fondo profundo."
  },
  {
    id: 68,
    nombre: "Acqua di Giò Profondo",
    marca: "Giorgio Armani",
    grupo: "armani",
    categoria: "disenador",
    genero: "hombre",
    ocasiones: ["diario", "verano"],
    fotoLocal: "./img/acqua-di-gio-profondo.jpg",
    imagenes: ["https://fimgs.net/mdimg/perfume/375x500.59532.jpg"],
    salida: "Notas marinas, bergamota, mandarina verde",
    corazon: "Romero, lavanda, ciprés, lentisco",
    fondo: "Ámbar mineral, pachulí, almizcle",
    descripcion: "Acuático marino profundo con cítricos frescos, romero aromático y fondo mineral ambarado."
  },
  {
    id: 53,
    nombre: "Acqua di Giò Elixir",
    marca: "Giorgio Armani",
    grupo: "armani",
    categoria: "disenador",
    genero: "hombre",
    ocasiones: ["noche", "citas"],
    fotoLocal: "./img/Acqua di Giò Elixir.jpg",
    imagenes: [],
    salida: "Bergamota de Calabria, mandarina verde, nuez moscada",
    corazon: "Acorde marino profundo, absoluto de hoja de violeta",
    fondo: "Cuero ahumado, pachulí, vetiver, ládano",
    descripcion: "Frescura marina intensa con hoja de violeta y cuero ahumado."
  },
  {
    id: 36,
    nombre: "Acqua di Giò Parfum",
    marca: "Giorgio Armani",
    grupo: "armani",
    categoria: "disenador",
    genero: "hombre",
    ocasiones: ["diario", "verano"],
    fotoLocal: "./img/acqua-di-gio-parfum.jpg",
    imagenes: ["https://fimgs.net/mdimg/perfume/375x500.81508.jpg"],
    salida: "Notas marinas, bergamota",
    corazon: "Romero, esclarea, geranio",
    fondo: "Incienso, pachulí",
    descripcion: "Frescura acuática mineral equilibrada con incienso y hierbas aromáticas."
  },
  {
    id: 54,
    nombre: "Emporio Armani Stronger With You Parfum",
    marca: "Giorgio Armani",
    grupo: "armani",
    categoria: "disenador",
    genero: "hombre",
    ocasiones: ["noche", "citas"],
    fotoLocal: "./img/swy-parfum.jpg",
    imagenes: ["https://fimgs.net/mdimg/perfume/375x500.84049.jpg"],
    salida: "Pimienta rosa, mandarina",
    corazon: "Lavanda, salvia",
    fondo: "Castaña glaseada, vainilla, cuero",
    descripcion: "Edición Parfum más rica y adictiva con castaña tostada, vainilla y matiz de cuero."
  },
  {
    id: 78,
    nombre: "Stronger With You Intensely",
    marca: "Giorgio Armani",
    grupo: "armani",
    categoria: "disenador",
    genero: "hombre",
    ocasiones: ["noche", "citas"],
    fotoLocal: "./img/stronger with you intensely.jpg",
    imagenes: ["./img/stronger with you intensely.jpg"],
    salida: "Pimienta rosa, bayas de enebro, violeta",
    corazon: "Canela, lavanda, salvia, caramelo",
    fondo: "Vainilla, ámbar, haba tonka, gamuza",
    descripcion: "Ambarado especiado cálido con canela, caramelo, vainilla y gamuza envolvente."
  },
  {
    id: 55,
    nombre: "MYSLF Absolu",
    marca: "Yves Saint Laurent",
    grupo: "ysl",
    categoria: "disenador",
    genero: "hombre",
    ocasiones: ["diario", "citas"],
    fotoLocal: "./img/MYSLF Absolu.jpg",
    imagenes: [],
    salida: "Bergamota, jengibre, cardamomo",
    corazon: "Flor de azahar del naranjo de Túnez",
    fondo: "Pachulí de Indonesia, maderas ambaradas",
    descripcion: "Flor de azahar luminosa con especias frescas y maderas."
  },
  {
    id: 35,
    nombre: "Libre Eau de Parfum Intense",
    marca: "Yves Saint Laurent",
    grupo: "ysl",
    categoria: "disenador",
    genero: "mujer",
    ocasiones: ["noche", "citas"],
    fotoLocal: "./img/libre-intense.jpg",
    imagenes: ["https://fimgs.net/mdimg/perfume/375x500.62318.jpg"],
    salida: "Lavanda, mandarina, bergamota",
    corazon: "Lavanda, flor de azahar, orquídea",
    fondo: "Vainilla de Madagascar, haba tonka, ámbar gris",
    descripcion: "Lavanda fresca, flor de azahar y vainilla envolvente."
  },
  {
    id: 34,
    nombre: "Sauvage Elixir",
    marca: "Christian Dior",
    grupo: "dior",
    categoria: "disenador",
    genero: "hombre",
    ocasiones: ["noche", "citas"],
    fotoLocal: "./img/sauvage-elixir.jpg",
    imagenes: ["https://fimgs.net/mdimg/perfume/375x500.68415.jpg"],
    salida: "Nuez moscada, canela, cardamomo, toronja",
    corazon: "Lavanda francesa",
    fondo: "Regaliz, sándalo, ámbar, pachulí, vetiver",
    descripcion: "Concentración extrema de especias cálidas, lavanda francesa y maderas."
  },
  {
    id: 69,
    nombre: "Sauvage Eau de Parfum",
    marca: "Christian Dior",
    grupo: "dior",
    categoria: "disenador",
    genero: "hombre",
    ocasiones: ["diario", "noche"],
    fotoLocal: "./img/sauvage-edp.jpg",
    imagenes: ["https://fimgs.net/mdimg/perfume/375x500.48100.jpg"],
    salida: "Bergamota de Calabria",
    corazon: "Lavanda, pimienta de Sichuan, anís estrellado, nuez moscada",
    fondo: "Ambroxan, vainilla",
    descripcion: "Cítrico especiado magnético con lavanda, ambroxan y toque avainillado."
  },
  {
    id: 37,
    nombre: "Miss Dior Blooming Bouquet",
    marca: "Christian Dior",
    grupo: "dior",
    categoria: "disenador",
    genero: "mujer",
    ocasiones: ["diario", "verano"],
    fotoLocal: "./img/miss-dior-blooming.jpg",
    imagenes: ["https://fimgs.net/mdimg/perfume/375x500.23280.jpg"],
    salida: "Guisante de olor, bergamota",
    corazon: "Peonía, rosa de Damasco",
    fondo: "Almizcle blanco",
    descripcion: "Ramo floral fresco y delicado de peonía y rosa de Damasco."
  },
  {
    id: 33,
    nombre: "Bleu de Chanel Parfum",
    marca: "Chanel",
    grupo: "chanel",
    categoria: "disenador",
    genero: "hombre",
    ocasiones: ["diario", "citas"],
    fotoLocal: "./img/bleu-de-chanel-parfum.jpg",
    imagenes: ["https://fimgs.net/mdimg/perfume/375x500.49912.jpg"],
    salida: "Piel de limón, bergamota, menta",
    corazon: "Lavanda, geranio, notas verdes",
    fondo: "Cedro, sándalo, haba tonka",
    descripcion: "Sofisticación amaderada con sándalo cremoso y cítricos aromáticos."
  },
  {
    id: 56,
    nombre: "Born in Roma Donna Extradose",
    marca: "Valentino",
    grupo: "populares-disenador",
    categoria: "disenador",
    genero: "mujer",
    ocasiones: ["noche", "citas"],
    fotoLocal: "./img/Born in Roma Donna Extradose.jpg",
    imagenes: [],
    salida: "Grosella negra, acorde licoroso",
    corazon: "Jazmín sambac",
    fondo: "Vainilla de Madagascar, benjuí",
    descripcion: "Versión intensa y adictiva de Born in Roma con grosella negra y vainilla."
  },
  {
    id: 70,
    nombre: "Born in Roma Coral Fantasy Uomo",
    marca: "Valentino",
    grupo: "populares-disenador",
    categoria: "disenador",
    genero: "hombre",
    ocasiones: ["diario", "citas"],
    fotoLocal: "./img/Valentino Born in Roma Coral Fantasy Uomo Hombre EDT.webp",
    imagenes: ["./img/Valentino Born in Roma Coral Fantasy Uomo Hombre EDT.webp"],
    salida: "Manzana roja, cardamomo, bergamota",
    corazon: "Salvia, lavanda, geranio borbón",
    fondo: "Hoja de tabaco, pachulí, haba tonka",
    descripcion: "Frutal aromático moderno con manzana roja, cardamomo, salvia y hoja de tabaco."
  },
  {
    id: 79,
    nombre: "Born in Roma Uomo Intense",
    marca: "Valentino",
    grupo: "populares-disenador",
    categoria: "disenador",
    genero: "hombre",
    ocasiones: ["noche", "citas"],
    fotoLocal: "./img/Valentino Born in Roma Uomo Intense EDP.webp",
    imagenes: ["./img/Valentino Born in Roma Uomo Intense EDP.webp"],
    salida: "Vainilla",
    corazon: "Lavanda",
    fondo: "Vetiver",
    descripcion: "Eau de Parfum intenso de carácter ambarado avainillado con lavanda y vetiver ahumado."
  },
  {
    id: 57,
    nombre: "Le Male Elixir",
    marca: "Jean Paul Gaultier",
    grupo: "populares-disenador",
    categoria: "disenador",
    genero: "hombre",
    ocasiones: ["noche", "citas"],
    fotoLocal: "./img/jpg-le-male-elixir.jpg",
    imagenes: ["https://fimgs.net/mdimg/perfume/375x500.81642.jpg"],
    salida: "Lavanda, menta",
    corazon: "Vainilla, benjuí",
    fondo: "Miel, haba tonka, tabaco",
    descripcion: "Miel dorada, vainilla cálida, lavanda y hoja de tabaco."
  },
  {
    id: 80,
    nombre: "Le Male Le Parfum",
    marca: "Jean Paul Gaultier",
    grupo: "populares-disenador",
    categoria: "disenador",
    genero: "hombre",
    ocasiones: ["noche", "citas"],
    fotoLocal: "./img/Le male Le parfum jean paul gaultier.jpg",
    imagenes: ["./img/Le male Le parfum jean paul gaultier.jpg"],
    salida: "Cardamomo",
    corazon: "Lavanda, iris",
    fondo: "Vainilla, notas orientales, notas amaderadas",
    descripcion: "Oriental amaderado elegante con cardamomo, lavanda, iris y vainilla oscura."
  },
  {
    id: 71,
    nombre: "Le Beau Le Parfum",
    marca: "Jean Paul Gaultier",
    grupo: "populares-disenador",
    categoria: "disenador",
    genero: "hombre",
    ocasiones: ["citas", "noche"],
    fotoLocal: "./img/jpg-le-beau-le-parfum.jpg",
    imagenes: ["https://fimgs.net/mdimg/perfume/375x500.72158.jpg"],
    salida: "Piña, iris, jengibre, ciprés",
    corazon: "Coco, notas amaderadas",
    fondo: "Haba tonka, sándalo, ámbar, ámbar gris",
    descripcion: "Amaderado tropical seductor con piña, coco cremoso, sándalo y haba tonka."
  },
  {
    id: 86,
    nombre: "Scandal",
    marca: "Jean Paul Gaultier",
    grupo: "populares-disenador",
    categoria: "disenador",
    genero: "hombre",
    ocasiones: ["noche", "citas"],
    fotoLocal: "./img/scandal.jpg",
    imagenes: ["./img/scandal.jpg"],
    salida: "Mandarina, esclarea",
    corazon: "Caramelo, haba tonka",
    fondo: "Vetiver",
    descripcion: "Frasco con corona dorada y carácter oriental amaderado dulce con caramelo, haba tonka, mandarina y vetiver."
  },
  {
    id: 81,
    nombre: "Invictus Elixir",
    marca: "Rabanne",
    grupo: "populares-disenador",
    categoria: "disenador",
    genero: "hombre",
    ocasiones: ["noche", "citas"],
    fotoLocal: "./img/Invictus elixir.webp",
    imagenes: ["./img/Invictus elixir.webp"],
    salida: "Cardamomo, lavanda, pimienta negra",
    corazon: "Incienso, nuez moscada",
    fondo: "Haba tonka, vainilla de Madagascar, pachulí",
    descripcion: "Ámbar amaderado aromático intenso con cardamomo, lavanda, incienso y vainilla."
  },
  {
    id: 82,
    nombre: "Eros Flame",
    marca: "Versace",
    grupo: "populares-disenador",
    categoria: "disenador",
    genero: "hombre",
    ocasiones: ["noche", "citas"],
    fotoLocal: "./img/Versace Eros flame.jpg",
    imagenes: ["./img/Versace Eros flame.jpg"],
    salida: "Mandarina, pimienta negra, limón, naranja amarga, romero",
    corazon: "Pimienta, geranio, rosa",
    fondo: "Vainilla, haba tonka, sándalo, cedro de Texas, pachulí, musgo de roble",
    descripcion: "Cítrico especiado cálido con mandarina, pimienta negra, romero y base de vainilla y haba tonka."
  },
  {
    id: 83,
    nombre: "Eros Eau de Parfum",
    marca: "Versace",
    grupo: "populares-disenador",
    categoria: "disenador",
    genero: "hombre",
    ocasiones: ["diario", "noche"],
    fotoLocal: "./img/Versace Eros.avif",
    imagenes: ["./img/Versace Eros.avif"],
    salida: "Menta, manzana acaramelada, limón, mandarina",
    corazon: "Haba tonka, ambroxan, geranio",
    fondo: "Vainilla de Madagascar, cedro del Atlas, cedro de Virginia, vetiver, musgo de roble",
    descripcion: "Fresco aromático avainillado con menta, manzana, haba tonka y maderas de cedro."
  },
  {
    id: 76,
    nombre: "Game of Spades Rouge",
    marca: "Jo Milano Paris",
    grupo: "game-of-spades",
    categoria: "nicho",
    genero: "unisex",
    ocasiones: ["noche", "citas"],
    fotoLocal: "./img/game of sapde rouge}.jpg",
    imagenes: ["./img/game of sapde rouge}.jpg"],
    salida: "Azafrán, jazmín",
    corazon: "Amberwood, ámbar gris",
    fondo: "Resina de abeto, cedro",
    descripcion: "Frasco rojo intenso con tapa dorada. Estela cálida ambarada y especiada de gran presencia."
  },
  {
    id: 58,
    nombre: "Game of Spades Wildcard",
    marca: "Jo Milano Paris",
    grupo: "game-of-spades",
    categoria: "nicho",
    genero: "unisex",
    ocasiones: ["diario", "citas"],
    fotoLocal: "./img/Game of Spades Wildcard.jpg",
    imagenes: ["https://fimgs.net/mdimg/perfume/375x500.91632.jpg"],
    salida: "Bergamota, cilantro, almendra amarga",
    corazon: "Manzana, jazmín egipcio, ambroxan, vainilla",
    fondo: "Haba tonka, ámbar gris, notas amaderadas, almizcle",
    descripcion: "Fragancia frutal-ambarada versátil de la colección Game of Spades."
  },
  {
    id: 59,
    nombre: "Game of Spades Full House",
    marca: "Jo Milano Paris",
    grupo: "game-of-spades",
    categoria: "nicho",
    genero: "unisex",
    ocasiones: ["diario", "verano"],
    fotoLocal: "./img/Game of Spades Full House.jpg",
    imagenes: ["https://fimgs.net/mdimg/perfume/375x500.91631.jpg"],
    salida: "Cidra, bergamota de Calabria, naranja de Sicilia",
    corazon: "Neroli de Túnez, jengibre nigeriano, canela de Ceilán",
    fondo: "Té negro chino, ambroxan, madera de gaiac, olíbano",
    descripcion: "Frescura cítrica con jengibre, neroli y fondo limpio de té negro y ambroxan."
  },
  {
    id: 60,
    nombre: "Game of Spades Royale",
    marca: "Jo Milano Paris",
    grupo: "game-of-spades",
    categoria: "nicho",
    genero: "unisex",
    ocasiones: ["noche", "citas"],
    fotoLocal: "./img/Game of Spades Royale.avif",
    imagenes: ["https://fimgs.net/mdimg/perfume/375x500.91633.jpg"],
    salida: "Avellana, cacao",
    corazon: "Jazmín sambac, cedro",
    fondo: "Caramelo, ambroxan, musgo",
    descripcion: "Gourmand amaderado envolvente de avellana tostada, cacao y caramelo."
  },
  {
    id: 72,
    nombre: "Game of Spades Boston",
    marca: "Jo Milano Paris",
    grupo: "game-of-spades",
    categoria: "nicho",
    genero: "unisex",
    ocasiones: ["diario", "citas"],
    fotoLocal: "./img/game of spade boston.jpg",
    imagenes: ["./img/game of spade boston.jpg", "https://fimgs.net/mdimg/perfume/375x500.91629.jpg"],
    salida: "Pimienta negra, bergamota, mandarina",
    corazon: "Lavanda, cardamomo, salvia",
    fondo: "Haba tonka, sándalo, cedro",
    descripcion: "Aromático especiado elegante con pimienta negra, lavanda, cardamomo y haba tonka."
  },
  {
    id: 77,
    nombre: "Game of Spades Diamond",
    marca: "Jo Milano Paris",
    grupo: "game-of-spades",
    categoria: "nicho",
    genero: "unisex",
    ocasiones: ["citas", "noche"],
    fotoLocal: "./img/game of spade diamond.jpg",
    imagenes: ["./img/game of spade diamond.jpg"],
    salida: "Cítricos luminosos, especias finas",
    corazon: "Acorde floral amaderado, ámbar",
    fondo: "Almizcle, maderas nobles, resinas",
    descripcion: "Frasco negro brillante con emblema de picas plateado y carácter sofisticado de la línea Game of Spades."
  },
  {
    id: 40,
    nombre: "Layton",
    marca: "Parfums de Marly",
    grupo: "pdm",
    categoria: "nicho",
    genero: "unisex",
    ocasiones: ["citas", "noche"],
    fotoLocal: "./img/pdm-layton.jpg",
    imagenes: ["https://fimgs.net/mdimg/perfume/375x500.39314.jpg"],
    salida: "Manzana, lavanda, bergamota, mandarina",
    corazon: "Geranio, violeta, jazmín",
    fondo: "Vainilla, cardamomo, sándalo, pimienta, madera de gaiac",
    descripcion: "Manzana especiada con cardamomo, lavanda y vainilla cremosa."
  },
  {
    id: 61,
    nombre: "Delina",
    marca: "Parfums de Marly",
    grupo: "pdm",
    categoria: "nicho",
    genero: "mujer",
    ocasiones: ["diario", "citas"],
    fotoLocal: "./img/pdm-delina.jpg",
    imagenes: ["https://fimgs.net/mdimg/perfume/375x500.43871.jpg"],
    salida: "Lichi, ruibarbo, bergamota, nuez moscada",
    corazon: "Rosa turca, peonía, almizcle, petalia, vainilla",
    fondo: "Cachemira, cedro, vetiver de Haití, incienso",
    descripcion: "Rosa floral frutal con lichi, ruibarbo y vainilla."
  },
  {
    id: 42,
    nombre: "Delina Exclusif",
    marca: "Parfums de Marly",
    grupo: "pdm",
    categoria: "nicho",
    genero: "mujer",
    ocasiones: ["citas", "noche"],
    fotoLocal: "./img/delina-exclusif.jpg",
    imagenes: ["https://fimgs.net/mdimg/perfume/375x500.50370.jpg"],
    salida: "Lichi, pera, bergamota",
    corazon: "Rosa turca, madera de oud, incienso",
    fondo: "Vainilla, ámbar, notas amaderadas",
    descripcion: "Rosa turca aterciopelada con lichi, vainilla e incienso."
  },
  {
    id: 62,
    nombre: "Erba Pura",
    marca: "Xerjoff",
    grupo: "xerjoff",
    categoria: "nicho",
    genero: "unisex",
    ocasiones: ["verano", "noche"],
    fotoLocal: "./img/xerjoff-erba-pura.jpg",
    imagenes: ["https://fimgs.net/mdimg/perfume/375x500.55157.jpg"],
    salida: "Naranja siciliana, bergamota de Calabria, limón siciliano",
    corazon: "Cesta de frutas mediterráneas",
    fondo: "Almizcle blanco, vainilla de Madagascar, ámbar",
    descripcion: "Composición frutal y almizclada de estela intensa."
  },
  {
    id: 41,
    nombre: "XJ 1861 Naxos",
    marca: "Xerjoff",
    grupo: "xerjoff",
    categoria: "nicho",
    genero: "unisex",
    ocasiones: ["citas", "noche"],
    fotoLocal: "./img/xerjoff-naxos.jpg",
    imagenes: ["https://fimgs.net/mdimg/perfume/375x500.30529.jpg"],
    salida: "Lavanda, bergamota, limón",
    corazon: "Miel, canela, cachemira, jazmín sambac",
    fondo: "Hoja de tabaco, haba tonka, vainilla",
    descripcion: "Miel dorada, lavanda fresca, canela y hoja de tabaco."
  },
  {
    id: 38,
    nombre: "Aventus",
    marca: "Creed",
    grupo: "creed-mfk-nishane",
    categoria: "nicho",
    genero: "hombre",
    ocasiones: ["diario", "citas"],
    fotoLocal: "./img/creed-aventus.jpg",
    imagenes: ["https://fimgs.net/mdimg/perfume/375x500.9828.jpg"],
    salida: "Piña, bergamota, grosellas negras, manzana",
    corazon: "Abedul, pachulí, jazmín de Marruecos",
    fondo: "Almizcle, musgo de roble, ámbar gris, vainilla",
    descripcion: "Piña fresca sobre corazón ahumado de abedul, musgo de roble y ámbar gris."
  },
  {
    id: 39,
    nombre: "Baccarat Rouge 540 Extrait",
    marca: "Maison Francis Kurkdjian",
    grupo: "creed-mfk-nishane",
    categoria: "nicho",
    genero: "unisex",
    ocasiones: ["noche", "citas"],
    fotoLocal: "./img/br540-extrait.jpg",
    imagenes: ["https://fimgs.net/mdimg/perfume/375x500.46066.jpg"],
    salida: "Almendra amarga, azafrán",
    corazon: "Jazmín egipcio, cedro",
    fondo: "Ámbar gris, notas amaderadas, almizcle",
    descripcion: "Azafrán, almendra amarga y maderas ambaradas de estela inconfundible."
  },
  {
    id: 63,
    nombre: "Hacivat",
    marca: "Nishane",
    grupo: "creed-mfk-nishane",
    categoria: "nicho",
    genero: "unisex",
    ocasiones: ["diario", "verano"],
    fotoLocal: "./img/nishane-hacivat.jpg",
    imagenes: ["https://fimgs.net/mdimg/perfume/375x500.44174.jpg"],
    salida: "Piña, toronja (pomelo), bergamota",
    corazon: "Cedro, pachulí, jazmín",
    fondo: "Musgo de roble, notas amaderadas",
    descripcion: "Extrait de Parfum fresco y amaderado de piña vibrante y musgo de roble."
  }
];

let currentCategory = "todos";
let currentBrand = "todas";
let currentGender = "todos";
let currentOccasion = "todas";
let searchQuery = "";
let sortOrder = "default";
let cart = [];

const sectionsContainer = document.getElementById("sectionsContainer");
const emptyStateEl = document.getElementById("emptyState");
const searchInput = document.getElementById("searchInput");
const sortSelect = document.getElementById("sortSelect");
const brandSelect = document.getElementById("brandSelect");
const genderSelect = document.getElementById("genderSelect");
const occasionSelect = document.getElementById("occasionSelect");
const filterTabs = document.getElementById("filterTabs");
const resetFiltersBtn = document.getElementById("resetFiltersBtn");

function attachImageSource(imgEl, perfume) {
  const sources = [];
  if (perfume.fotoLocal) sources.push(perfume.fotoLocal);
  if (Array.isArray(perfume.imagenes)) sources.push(...perfume.imagenes);

  if (sources.length === 0) {
    imgEl.removeAttribute("src");
    return;
  }

  let idx = 0;
  imgEl.src = sources[idx];

  imgEl.onerror = () => {
    idx += 1;
    if (idx < sources.length) {
      imgEl.src = sources[idx];
    } else {
      imgEl.onerror = null;
      imgEl.removeAttribute("src");
    }
  };
}

function renderNoteChips(notesText) {
  return notesText
    .split(",")
    .map((n) => n.trim())
    .filter(Boolean)
    .map((note) => `<span class="note-chip">${note}</span>`)
    .join("");
}

function sortItems(list) {
  const copy = [...list];
  if (sortOrder === "name-asc") copy.sort((a, b) => a.nombre.localeCompare(b.nombre));
  if (sortOrder === "brand-asc") copy.sort((a, b) => a.marca.localeCompare(b.marca));
  return copy;
}

function createCardElement(perfume) {
  const labelMap = { arabe: "Árabe", disenador: "Diseñador", nicho: "Nicho" };
  const card = document.createElement("article");
  card.className = "card";
  card.dataset.category = perfume.categoria;

  const occasionPills = perfume.ocasiones
    .map((oc) => `<span class="tag-pill">${occasionLabels[oc]}</span>`)
    .join("");

  card.innerHTML = `
    <div class="card-img-wrap">
      <span class="badge-cat badge-${perfume.categoria}">${labelMap[perfume.categoria]}</span>
      <span class="badge-gender">${genderLabels[perfume.genero]}</span>
      <img alt="${perfume.nombre} de ${perfume.marca}" referrerpolicy="no-referrer" />
    </div>
    <div class="card-body">
      <span class="card-brand">${perfume.marca}</span>
      <h3 class="card-title">${perfume.nombre}</h3>
      <div class="occasion-tags">${occasionPills}</div>
      <p class="card-notes">${perfume.salida} • ${perfume.fondo}</p>
      <div class="card-footer">
        <div class="card-actions">
          <button class="btn-detail" data-id="${perfume.id}">Ver Notas</button>
          <button class="btn-add" data-id="${perfume.id}">+ Bolsa</button>
        </div>
      </div>
    </div>
  `;

  attachImageSource(card.querySelector("img"), perfume);
  return card;
}

function renderSections() {
  sectionsContainer.innerHTML = "";
  let totalVisible = 0;

  const visibleMainSections = mainSectionsMeta.filter(
    (sec) => currentCategory === "todos" || sec.key === currentCategory
  );

  visibleMainSections.forEach((sec) => {
    const groupsInSection = brandGroupsMeta.filter((grp) => grp.categoria === sec.key);

    let sectionCount = 0;
    const subgroupsFragment = document.createDocumentFragment();

    groupsInSection.forEach((grp) => {
      const items = sortItems(
        perfumes.filter((p) => {
          if (p.grupo !== grp.key) return false;
          if (currentBrand !== "todas" && p.marca !== currentBrand) return false;
          if (currentGender !== "todos" && p.genero !== currentGender) return false;
          if (currentOccasion !== "todas" && !p.ocasiones.includes(currentOccasion)) return false;

          const text = `${p.nombre} ${p.marca} ${p.salida} ${p.corazon} ${p.fondo}`.toLowerCase();
          return text.includes(searchQuery.toLowerCase());
        })
      );

      if (items.length === 0) return;
      sectionCount += items.length;
      totalVisible += items.length;

      const subEl = document.createElement("div");
      subEl.className = "brand-subgroup";
      subEl.innerHTML = `
        <div class="subgroup-header">
          <div>
            <h3 class="subgroup-title">${grp.titulo}</h3>
          </div>
          <span class="subgroup-badge">${items.length} fragancia(s)</span>
        </div>
        <div class="perfume-grid"></div>
      `;

      const grid = subEl.querySelector(".perfume-grid");
      items.forEach((perfume) => grid.appendChild(createCardElement(perfume)));
      subgroupsFragment.appendChild(subEl);
    });

    if (sectionCount === 0) return;

    const sectionEl = document.createElement("section");
    sectionEl.className = `category-section section-${sec.key}`;
    sectionEl.id = sec.id;
    sectionEl.dataset.section = sec.key;

    sectionEl.innerHTML = `
      <div class="section-header">
        <div>
          <span class="section-kicker">${sec.kicker}</span>
          <h2 class="section-title">${sec.titulo}</h2>
          <p class="section-desc">${sec.descripcion}</p>
        </div>
        <span class="section-count">${sectionCount} fragancia(s)</span>
      </div>
    `;

    sectionEl.appendChild(subgroupsFragment);
    sectionsContainer.appendChild(sectionEl);
  });

  emptyStateEl.classList.toggle("hidden", totalVisible > 0);
}

function openModal(id) {
  const p = perfumes.find((item) => item.id === id);
  if (!p) return;

  const occasionBadges = p.ocasiones
    .map((oc) => `<span class="tag-pill">${occasionLabels[oc]}</span>`)
    .join("");

  document.getElementById("modalContent").innerHTML = `
    <div class="modal-grid">
      <div id="modalImgWrap">
        <img id="modalPerfumeImg" alt="${p.nombre}" referrerpolicy="no-referrer" />
      </div>
      <div>
        <span class="card-brand">${p.marca} · ${genderLabels[p.genero]}</span>
        <h2 style="font-family:var(--font-display); font-size:2.2rem; font-weight:600; margin:2px 0 6px;">${p.nombre}</h2>
        <p class="modal-subtitle">${p.descripcion}</p>

        <div class="modal-occasion-line">
          <span class="modal-occasion-label">Ocasión ideal:</span>
          ${occasionBadges}
        </div>

        <div class="pyramid-box">
          <div class="pyramid-tier">
            <span class="pyramid-stage">✦ Notas de Salida</span>
            <div class="note-chips">${renderNoteChips(p.salida)}</div>
          </div>
          <div class="pyramid-tier">
            <span class="pyramid-stage">◈ Notas de Corazón</span>
            <div class="note-chips">${renderNoteChips(p.corazon)}</div>
          </div>
          <div class="pyramid-tier">
            <span class="pyramid-stage">◆ Notas de Fondo</span>
            <div class="note-chips">${renderNoteChips(p.fondo)}</div>
          </div>
        </div>

        <div class="modal-footer-bar">
          <button class="btn-add" onclick="addToCart(${p.id}); closeModal();">Añadir a Bolsa</button>
        </div>
      </div>
    </div>
  `;

  attachImageSource(document.getElementById("modalPerfumeImg"), p);
  document.getElementById("detailModal").classList.remove("hidden");
}

function closeModal() {
  document.getElementById("detailModal").classList.add("hidden");
}

function addToCart(id) {
  const item = perfumes.find((p) => p.id === id);
  if (!item) return;
  cart.push(item);
  updateCartUI();
}

function removeFromCart(index) {
  cart.splice(index, 1);
  updateCartUI();
}

function updateCartUI() {
  document.getElementById("cartCount").textContent = cart.length;
  const cartItemsEl = document.getElementById("cartItems");

  if (cart.length === 0) {
    cartItemsEl.innerHTML = `<p style="color:var(--text-secondary); text-align:center; margin-top:30px;">Tu bolsa en Luxxstasis está vacía.</p>`;
    return;
  }

  cartItemsEl.innerHTML = cart
    .map((item, idx) => `
      <div class="cart-item">
        <div>
          <strong>${item.nombre}</strong>
          <div style="color:var(--text-secondary); font-size:0.92rem;">${item.marca}</div>
        </div>
        <button class="remove-item" onclick="removeFromCart(${idx})">Quitar</button>
      </div>
    `)
    .join("");
}

filterTabs.addEventListener("click", (e) => {
  if (!e.target.classList.contains("tab-btn")) return;
  document.querySelectorAll(".tab-btn").forEach((btn) => btn.classList.remove("active"));
  e.target.classList.add("active");
  currentCategory = e.target.dataset.category;
  renderSections();
});

brandSelect.addEventListener("change", (e) => {
  currentBrand = e.target.value;
  renderSections();
});

genderSelect.addEventListener("change", (e) => {
  currentGender = e.target.value;
  renderSections();
});

occasionSelect.addEventListener("change", (e) => {
  currentOccasion = e.target.value;
  renderSections();
});

searchInput.addEventListener("input", (e) => {
  searchQuery = e.target.value;
  renderSections();
});

sortSelect.addEventListener("change", (e) => {
  sortOrder = e.target.value;
  renderSections();
});

resetFiltersBtn.addEventListener("click", () => {
  currentCategory = "todos";
  currentBrand = "todas";
  currentGender = "todos";
  currentOccasion = "todas";
  searchQuery = "";
  sortOrder = "default";

  document.querySelectorAll(".tab-btn").forEach((btn) => btn.classList.remove("active"));
  document.querySelector('.tab-btn[data-category="todos"]').classList.add("active");
  brandSelect.value = "todas";
  genderSelect.value = "todos";
  occasionSelect.value = "todas";
  searchInput.value = "";
  sortSelect.value = "default";

  renderSections();
});

sectionsContainer.addEventListener("click", (e) => {
  const id = Number(e.target.dataset.id);
  if (e.target.classList.contains("btn-detail")) openModal(id);
  if (e.target.classList.contains("btn-add")) addToCart(id);
});

document.getElementById("closeModalBtn").addEventListener("click", closeModal);
document.getElementById("detailModal").addEventListener("click", (e) => {
  if (e.target.id === "detailModal") closeModal();
});

document.getElementById("openCartBtn").addEventListener("click", () => {
  document.getElementById("cartDrawer").classList.remove("hidden");
});
document.getElementById("closeCartBtn").addEventListener("click", () => {
  document.getElementById("cartDrawer").classList.add("hidden");
});

document.getElementById("checkoutBtn").addEventListener("click", () => {
  if (cart.length === 0) return;
  alert(`Selección confirmada en Luxxstasis con ${cart.length} fragancia(s).`);
  cart = [];
  updateCartUI();
  document.getElementById("cartDrawer").classList.add("hidden");
});

syncBrandFavicon();
renderSections();
updateCartUI();