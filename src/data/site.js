/**
 * ─────────────────────────────────────────────────────────────
 *  GALIA · CONFIGURACIÓN CENTRAL
 *  Toda la información comercial pendiente vive aquí.
 *  Reemplaza los valores vacíos cuando el cliente los proporcione.
 * ─────────────────────────────────────────────────────────────
 */

import { asset } from "../lib/assets";

const unsplash = (id, width = 1000, height = 1200, quality = 75) =>
  `https://images.unsplash.com/${id}?auto=format&fit=crop&w=${width}&h=${height}&q=${quality}`;

export const site = {
  name: "GALIA",
  descriptor: "Cafetería",
  tagline: "Donde hay café, hay Galia.",
  description:
    "Descubre GALIA, una cafetería de especialidad con granos seleccionados y un espacio para trabajar, reunirse y disfrutar.",

  /**
   * DATOS OFICIALES PENDIENTES
   * Dejar vacío ("") mientras no exista información verificada.
   * whatsappNumber: formato internacional, sin "+", espacios ni guiones.
   * mapsUrl: enlace de Google Maps para "Cómo llegar".
   * mapsEmbedUrl: URL del iframe "Compartir > Insertar un mapa" de Google Maps.
   */
  contact: {
    whatsappNumber: "",
    instagramUrl: "https://www.instagram.com/galiacafeteria/",
    mapsUrl: "",
    mapsEmbedUrl: "",
    address: "",
    district: "",
    hours: "",
    email: "",
    phone: "",
  },

  nav: [
    { label: "Inicio", href: "#inicio" },
    { label: "Nosotros", href: "#nosotros" },
    { label: "Menú", href: "#carta" },
    { label: "Experiencia", href: "#experiencia" },
    { label: "Ubicación", href: "#visitanos" },
  ],

  experience: [
    {
      number: "01",
      title: "Café de especialidad",
      description: "Una experiencia alrededor del buen café.",
      image: unsplash("photo-1509042239860-f550ce710b93", 1000, 900),
      alt: "Tazas de café con plantas en una mesa de madera",
      icon: "coffee",
    },
    {
      number: "02",
      title: "Productos seleccionados",
      description: "Una selección pensada para acompañar cada momento.",
      image: unsplash("photo-1555507036-ab1f4038808a", 1000, 900),
      alt: "Croissant artesanal sobre una superficie oscura",
      icon: "croissant",
    },
    {
      number: "03",
      title: "Un espacio para disfrutar",
      description: "Un lugar para trabajar, reunirse y compartir.",
      image: asset("/images/galia-booth.webp"),
      alt: "Zona de estar conceptual de GALIA junto a la ventana",
      icon: "armchair",
      tag: "Render conceptual",
    },
  ],

  discovery: [
    {
      key: "especialidad",
      label: "Especialidad",
      short: "El café, en primer plano.",
      copy: "Una experiencia alrededor del buen café y los granos seleccionados.",
    },
    {
      key: "seleccion",
      label: "Selección",
      short: "Cada producto cuenta.",
      copy: "Una selección pensada para acompañar cada momento del día.",
    },
    {
      key: "experiencia",
      label: "Experiencia",
      short: "El espacio también se saborea.",
      copy: "Un lugar para trabajar, reunirse y disfrutar sin prisa.",
    },
  ],

  process: [
    {
      number: "01",
      title: "Descubre",
      description: "Explora nuestra selección de café y productos.",
      icon: "compass",
    },
    {
      number: "02",
      title: "Elige",
      description: "Encuentra aquello que acompaña tu momento.",
      icon: "coffee",
    },
    {
      number: "03",
      title: "Disfruta",
      description: "Relájate, comparte y disfruta de la experiencia GALIA.",
      icon: "sparkles",
    },
  ],

  pillars: [
    { number: "01", title: "Café de especialidad" },
    { number: "02", title: "Granos seleccionados" },
    { number: "03", title: "Productos seleccionados" },
    { number: "04", title: "Un espacio para disfrutar" },
  ],

  /**
   * Imágenes del proyecto de interior.
   * Son renders conceptuales: se identifican como tales en la interfaz
   * hasta recibir fotografía oficial del establecimiento.
   */
  gallery: [
    {
      src: asset("/images/galia-interior-wide.webp"),
      alt: "Vista amplia del salón conceptual de GALIA con sillones burdeos y mesas de mármol",
      caption: "El salón desde la entrada",
      ratio: "16 / 10",
    },
    {
      src: asset("/images/galia-salon-logo.webp"),
      alt: "Muro de rayas verde crema con el letrero GALIA y mobiliario burdeos",
      caption: "El letrero sobre las rayas",
      ratio: "4 / 5",
    },
    {
      src: asset("/images/galia-mirror.webp"),
      alt: "Espejo orgánico, planta de interior y sillas a rayas en el rincón de GALIA",
      caption: "El rincón del espejo",
      ratio: "1 / 1",
    },
    {
      src: asset("/images/galia-bar-front.webp"),
      alt: "Barra de mármol y madera con lámparas esféricas en GALIA",
      caption: "La barra de mármol",
      ratio: "3 / 4",
    },
    {
      src: asset("/images/galia-salon-wall.webp"),
      alt: "Muro orgánico chocolate con iluminación y asientos burdeos",
      caption: "La pared que abraza",
      ratio: "4 / 3",
    },
    {
      src: asset("/images/galia-corner.webp"),
      alt: "Detalle del mobiliario, la vegetación y el espejo de GALIA",
      caption: "Detalles del espacio",
      ratio: "3 / 4",
    },
    {
      src: asset("/images/galia-coffee-bar.webp"),
      alt: "La barra de café vista desde el salón, con máquina de espresso",
      caption: "La barra de café",
      ratio: "16 / 10",
    },
    {
      src: asset("/images/galia-booth.webp"),
      alt: "Zona de estar tapizada junto a la ventana de GALIA",
      caption: "La mesa junto a la ventana",
      ratio: "4 / 5",
    },
  ],
};

/**
 * ─────────────────────────────────────────────────────────────
 *  CARTA
 *  Nombres oficiales entregados por GALIA. Los precios quedan en
 *  null a propósito: la interfaz muestra "Por confirmar".
 *  Cada producto es [nombre, foto, precio?]. Para publicar un precio,
 *  agrega un tercer valor con su moneda, por ejemplo "$3.50".
 *  Las fotografías son ilustrativas y se reutilizan por tipo de
 *  producto; no representan necesariamente el plato exacto.
 * ─────────────────────────────────────────────────────────────
 */

const menuUnsplash = (id, size = 480) =>
  `https://images.unsplash.com/${id}?auto=format&fit=crop&w=${size}&h=${size}&q=75`;

const slugify = (value) =>
  value
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .replace(/×/g, "x")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");

const menuPhotos = {
  espresso: "photo-1514432324607-a09d9b4aefdd",
  latte: "photo-1541167760496-1628856ab772",
  coffee: "photo-1509042239860-f550ce710b93",
  hotChocolate: "photo-1542990253-0d0f5be5f0ed",
  tea: "photo-1544787219-7f47ccb76574",
  matcha: "photo-1515823064-d6e0c04616a7",
  icedCoffee: "photo-1517701550927-30cf4ba1dba5",
  coldBrew: "photo-1504753793650-d4a2b783c15e",
  milkshake: "photo-1572490122747-3968b75cc699",
  shakeTrio: "photo-1505252585461-04db1eb84625",
  berry: "photo-1553530666-ba11a7da3888",
  lemonade: "photo-1621263764928-df1444c5e859",
  orangeJuice: "photo-1600271886742-f049cd451bba",
  pancakes: "photo-1528207776546-365bb710ee93",
  waffle: "photo-1562376552-0d160a2f238d",
  cinnamonRoll: "photo-1509365465985-25d11c17e812",
  donut: "photo-1527904324834-3bda86da6771",
  cookies: "photo-1499636136210-6f4ee915583e",
  brownie: "photo-1606313564200-e75d5e30476c",
  dessert: "photo-1551024506-0bccd828d307",
  oatmeal: "photo-1571748982800-fa51082c2224",
  croissant: "photo-1555507036-ab1f4038808a",
  cake: "photo-1578985545062-69928b1d9587",
  salad: "photo-1512621776951-a57141f2eefd",
  fries: "photo-1573080496219-bb080dd4f877",
  burger: "photo-1568901346375-23c9450c58cd",
  pasta: "photo-1621996346565-e3dbc646d9a9",
  wings: "photo-1527477396000-e27163b481c2",
  sandwich: "photo-1528735602780-2552fd46c7af",
  beer: "photo-1608270586620-248524c67de9",
  cocktails: "photo-1551024709-8f23befc6f87",
  cocktailAlt: "photo-1536935338788-846bb9981813",
};

const menuCategoryData = [
  {
    id: "bebidas-calientes",
    label: "Bebidas calientes",
    short: "Café, matcha y tés",
    icon: "coffee",
    index: "01",
    items: [
      ["Espresso", "espresso"],
      ["Americano", "coffee"],
      ["Macchiato", "latte"],
      ["Cappuccino", "coffee"],
      ["Flat White", "latte"],
      ["Chocolate Caliente", "hotChocolate"],
      ["Mocaccino", "coffee"],
      ["Latte Saborizado", "latte"],
      ["Latte", "latte"],
      ["Matcha Latte", "matcha"],
      ["Chai Latte", "tea"],
      ["Té de Frutos Rojos", "tea"],
      ["Pistacho Latte", "latte"],
    ],
  },
  {
    id: "bebidas-frias",
    label: "Bebidas frías",
    short: "Frappés, jugos y limonadas",
    icon: "cup",
    index: "02",
    items: [
      ["Affogato", "espresso"],
      ["Caramel Iced Latte", "icedCoffee"],
      ["Moca Iced Latte", "icedCoffee"],
      ["Iced Latte", "coldBrew"],
      ["Matcha Ice Latte", "matcha"],
      ["Salted Caramel Iced Latte", "icedCoffee"],
      ["Pistacho Iced Latte", "icedCoffee"],
      ["Tiramisu Latte", "icedCoffee"],
      ["Frappé Clásico", "milkshake"],
      ["Frappé Caramelo", "shakeTrio"],
      ["Frappé Oreo", "milkshake"],
      ["Frappé Mocca", "milkshake"],
      ["Milk shake Café", "shakeTrio"],
      ["Milk shake Vainilla", "milkshake"],
      ["Milk shake Fresa", "shakeTrio"],
      ["Milk shake Oreo", "milkshake"],
      ["Milk shake Chocolate", "shakeTrio"],
      ["Frappé Matcha", "milkshake"],
      ["Jugo de Naranja y fresa", "orangeJuice"],
      ["Jugo de Maracuyá", "orangeJuice"],
      ["Jugo de Mora", "berry"],
      ["Jugo de Naranja", "orangeJuice"],
      ["Jugo de Fresa", "berry"],
      ["Batidos", "shakeTrio"],
      ["Limonada rosa", "lemonade"],
      ["Limonada azul", "lemonade"],
      ["Limonada de Frutos rojos", "lemonade"],
      ["Frozen", "shakeTrio"],
      ["Frozen doble", "shakeTrio"],
      ["Té de Frutos rojos Frío", "tea"],
      ["Té Negro Frío", "tea"],
      ["Té Negro con menta Frío", "tea"],
      ["Té de Durazno Frío", "tea"],
    ],
  },
  {
    id: "desayunos-postres",
    label: "Desayunos y postres",
    short: "Dulces, horneados y frutas",
    icon: "croissant",
    index: "03",
    items: [
      ["Creppé de Nutella y Fresas", "pancakes"],
      ["Tostada Francesa con Nutella y Helado", "pancakes"],
      ["Pancakes con Frutas y Miel", "pancakes"],
      ["Pancakes con Frutas, Nutella y Crema", "pancakes"],
      ["Bowl de Avena con Frutas y Yogurt", "oatmeal"],
      ["Waffle Sencillo", "waffle"],
      ["Waffle de Nutella y Frutas con Helado", "waffle"],
      ["Waffle de Frutos Rojos", "waffle"],
      ["Roll de Canela", "cinnamonRoll"],
      ["Donas de Chocolate", "donut"],
      ["Galleta Chocolate Kinder", "cookies"],
      ["Galleta Kinder con Helado", "cookies"],
      ["Mojada de Chocolate", "cake"],
      ["Tres Leches", "cake"],
      ["Tiramisú", "dessert"],
      ["Croissant de Nutella con Helado", "croissant"],
      ["Croissant de Nutella y Fresas", "croissant"],
      ["Croissant de Nutella", "croissant"],
      ["Brownie con Helado", "brownie"],
    ],
  },
  {
    id: "platos-sal",
    label: "Platos de sal",
    short: "Antojos y platos fuertes",
    icon: "utensils",
    index: "04",
    items: [
      ["Croissant", "croissant"],
      ["Pan de ajo (×2 u.)", "sandwich"],
      ["Croissant de Jamón y Queso", "sandwich"],
      ["Shawarma de Pollo", "sandwich"],
      ["Papas Fritas", "fries"],
      ["Bacon Cheese Fries", "fries"],
      ["Sánduche de Pernil", "sandwich"],
      ["Creppé de Pollo", "pancakes"],
      ["Ensalada César con Pollo", "salad"],
      ["Hamburguesa Cheese Bacon", "burger"],
      ["Hamburguesa Doble", "burger"],
      ["Lasaña de Pollo", "pasta"],
      ["Lasaña de Carne", "pasta"],
      ["Alitas", "wings"],
      ["Fetuccini Alfredo", "pasta"],
    ],
  },
  {
    id: "cervezas-cocteleria",
    label: "Cervezas y coctelería",
    short: "Para brindar",
    icon: "martini",
    index: "05",
    items: [
      ["Chelada", "beer"],
      ["Chelada de Maracuyá", "beer"],
      ["Cerveza Corona", "beer"],
      ["Cerveza Club", "beer"],
      ["Tinto de Verano", "cocktailAlt"],
      ["Margarita", "cocktails"],
      ["Mojito Clásico", "cocktailAlt"],
      ["Mojito Frutos rojos", "cocktails"],
      ["Daiquiri", "cocktailAlt"],
    ],
  },
];

/**
 * Tipo visible en cada tarjeta de la carta. Se apoya en el tipo de foto
 * y sólo se corrige con etiquetas puntuales cuando el nombre lo pide.
 * Son descriptores de categoría, no ingredientes inventados.
 */
const menuKindByPhoto = {
  espresso: "Café espresso",
  latte: "Café con leche",
  coffee: "Café",
  hotChocolate: "Chocolate caliente",
  tea: "Té e infusiones",
  matcha: "Matcha",
  icedCoffee: "Café frío",
  coldBrew: "Café frío",
  milkshake: "Bebida fría",
  shakeTrio: "Bebida fría",
  berry: "Jugo",
  lemonade: "Limonada",
  orangeJuice: "Jugo",
  pancakes: "Dulce",
  waffle: "Waffle",
  cinnamonRoll: "Rollo de canela",
  donut: "Dona",
  cookies: "Galleta",
  brownie: "Brownie",
  dessert: "Postre",
  oatmeal: "Bowl de avena",
  croissant: "Croissant",
  cake: "Postre",
  salad: "Ensalada",
  fries: "Papas",
  burger: "Hamburguesa",
  pasta: "Pasta",
  wings: "Alitas",
  sandwich: "Sándwich",
  beer: "Cerveza",
  cocktails: "Coctel",
  cocktailAlt: "Coctel",
};

const menuKindOverrides = {
  "Affogato": "Café con helado",
  "Pancakes con Frutas y Miel": "Pancakes",
  "Pancakes con Frutas, Nutella y Crema": "Pancakes",
  "Creppé de Nutella y Fresas": "Crepe dulce",
  "Creppé de Pollo": "Crepe salado",
  "Tostada Francesa con Nutella y Helado": "Tostada francesa",
  "Frappé Clásico": "Frappé",
  "Frappé Caramelo": "Frappé",
  "Frappé Oreo": "Frappé",
  "Frappé Mocca": "Frappé",
  "Frappé Matcha": "Frappé",
  "Milk shake Café": "Milkshake",
  "Milk shake Vainilla": "Milkshake",
  "Milk shake Fresa": "Milkshake",
  "Milk shake Oreo": "Milkshake",
  "Milk shake Chocolate": "Milkshake",
  "Batidos": "Batido",
  "Frozen": "Frozen",
  "Frozen doble": "Frozen",
  "Pan de ajo (×2 u.)": "Pan",
  "Shawarma de Pollo": "Shawarma",
  "Croissant de Jamón y Queso": "Croissant relleno",
  "Chelada": "Cerveza preparada",
  "Chelada de Maracuyá": "Cerveza preparada",
};

export const menuCategories = menuCategoryData.map(
  ({ items, ...category }) => ({ ...category, count: items.length })
);

export const menuCatalog = menuCategoryData.flatMap((category) =>
  category.items.map(([name, photo, price = null]) => ({
    id: `${category.id}-${slugify(name)}`,
    name,
    kind: menuKindOverrides[name] || menuKindByPhoto[photo] || category.short,
    category: category.id,
    image: menuUnsplash(menuPhotos[photo]),
    alt: `Imagen ilustrativa de ${name}`,
    price,
  }))
);

export const menuCategoryLabel = (id) =>
  menuCategories.find((category) => category.id === id)?.label || "La carta";

/**
 * Precio listo para mostrar. Mientras no exista un precio oficial,
 * devuelve "Por confirmar". Para publicar uno, escribe el valor con su
 * moneda en el campo `price`, por ejemplo "$3.50".
 */
export const menuPriceLabel = (price) =>
  price === null || price === undefined || price === ""
    ? "Por confirmar"
    : String(price);

/** Selección breve para la portada; no es un ranking de ventas. */
export const quickMenu = [
  "bebidas-calientes-espresso",
  "bebidas-calientes-flat-white",
  "bebidas-frias-iced-latte",
  "bebidas-frias-frappe-oreo",
  "desayunos-postres-croissant-de-nutella",
  "platos-sal-papas-fritas",
]
  .map((id) => menuCatalog.find((item) => item.id === id))
  .filter(Boolean);

/** Construye un enlace de WhatsApp sólo cuando existe el número oficial. */
export function whatsappUrl(message = "Hola GALIA, me gustaría más información.") {
  const number = site.contact.whatsappNumber.replace(/\D/g, "");
  if (!number) return null;
  return `https://wa.me/${number}?text=${encodeURIComponent(message)}`;
}

export const unsplashImages = {
  beans: unsplash("photo-1447933601403-0c6688de566e", 1000, 625, 60),
  coffeeTable: unsplash("photo-1541167760496-1628856ab772", 1000, 1200),
  cups: unsplash("photo-1509042239860-f550ce710b93", 800, 960, 70),
  croissant: unsplash("photo-1555507036-ab1f4038808a", 800, 960, 70),
  darkCoffee: unsplash("photo-1514432324607-a09d9b4aefdd", 900, 1100),
  latte: unsplash("photo-1541167760496-1628856ab772", 1200, 1500),
  toast: unsplash("photo-1528735602780-2552fd46c7af", 1600, 1100),
  dessert: unsplash("photo-1578985545062-69928b1d9587", 1600, 1100),
};
