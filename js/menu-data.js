/* ==========================================================================
   NOLA CAFÉ & COCINA — Menu & Schedule Configuration
   ========================================================================== */

window.NOLA_DATA = {
  business: {
    name: "Nola Café & Cocina",
    handle: "@nola.bga",
    instagramUrl: "https://www.instagram.com/nola.bga/",
    phoneDisplay: "+57 315 063 9054",
    whatsappNumber: "573150639054",
    address: "Cra. 35A #46-73, Cabecera del Llano, Bucaramanga, Santander",
    mapsUrl: "https://www.google.com/maps/search/?api=1&query=Cra.+35A+%2346-73,+Cabecera+del+Llano,+Bucaramanga"
  },

  // 0 = Domingo, 1 = Lunes ... 6 = Sabado
  schedule: {
    0: { day: "Domingo", open: "09:00", close: "19:00", label: "9:00 a.m. - 7:00 p.m." },
    1: { day: "Lunes", open: "09:00", close: "19:00", label: "9:00 a.m. - 7:00 p.m." },
    2: { day: "Martes", open: "09:00", close: "19:00", label: "9:00 a.m. - 7:00 p.m." },
    3: { day: "Miércoles", open: "09:00", close: "20:00", label: "9:00 a.m. - 8:00 p.m." },
    4: { day: "Jueves", open: "09:00", close: "20:00", label: "9:00 a.m. - 8:00 p.m." },
    5: { day: "Viernes", open: "09:00", close: "20:00", label: "9:00 a.m. - 8:00 p.m." },
    6: { day: "Sábado", open: "09:00", close: "20:00", label: "9:00 a.m. - 8:00 p.m." }
  },

  categories: [
    { id: "all", label: "Toda la carta" },
    { id: "brunch", label: "Brunch & Salados" },
    { id: "pizzas", label: "Pizzas & Tardeo" },
    { id: "bakery", label: "Panadería & Dulce" },
    { id: "coffee", label: "Café de Especialidad" }
  ],

  menuItems: [
    // Brunch & Salados
    {
      id: "tostada-aguacate",
      category: "brunch",
      name: "Tostada de aguacate",
      price: 39600,
      tag: "Masa madre",
      description: "Pan artesanal de masa madre, aguacate macerado, semillas tostadas y terminación fresca de la casa."
    },
    {
      id: "tostada-francesa-sal",
      category: "brunch",
      name: "Tostada francesa de sal",
      price: 42000,
      tag: "De la casa",
      description: "Brioche dorado en sartén con perfil salado equilibrado, textura suave por dentro y borde crujiente."
    },
    {
      id: "croissant-huevo-tocineta",
      category: "brunch",
      name: "Croissant de huevo y tocineta",
      price: 32000,
      tag: "Brunch",
      description: "Hojaldre de mantequilla horneado en casa relleno de huevo cremoso y tocineta ahumada."
    },
    {
      id: "arepa-omelette",
      category: "brunch",
      name: "Arepa y omelette",
      price: 29500,
      tag: "Clásico local",
      description: "Arepa artesanal acompañada de omelette suave con queso fundido y hierbas frescas."
    },
    {
      id: "hashbrown-pollo-queso",
      category: "brunch",
      name: "Hashbrown con pollo y queso",
      price: 37500,
      tag: "Favorito",
      description: "Base crujiente de papa rallada dorada con pollo desmechado jugoso y gratinado de queso."
    },
    {
      id: "sopa-nola",
      category: "brunch",
      name: "Sopa Nola",
      price: 26500,
      tag: "Reconfortante",
      description: "Receta de la casa servida caliente con tostada de masa madre para acompañar."
    },
    {
      id: "ensalada-casa",
      category: "brunch",
      name: "Ensalada de la casa",
      price: 38500,
      tag: "Fresco",
      description: "Mix de hojas verdes de temporada, vegetales asados, semillas y vinagreta cítrica."
    },
    {
      id: "sanduche-pollo-atun",
      category: "brunch",
      name: "Sánduche artesanal (Pollo o Atún)",
      price: 34000,
      tag: "Masa madre",
      description: "Servido en pan de fermentación lenta con aderezo de la casa y vegetales frescos."
    },

    // Pizzas & Tardeo
    {
      id: "pizza-tocineta-champinon",
      category: "pizzas",
      name: "Pizza de tocineta y champiñón",
      price: 44000,
      tag: "Masa artesanal",
      description: "Base delgada de larga fermentación, salsa pomodoro de la casa, champiñones salteados y tocineta."
    },
    {
      id: "pizza-cherry-pomodoro",
      category: "pizzas",
      name: "Pizza cherry pomodoro",
      price: 41000,
      tag: "Vegetariano",
      description: "Tomates cherry confitados, mozzarella fresca, albahaca y aceite de oliva extra virgen."
    },
    {
      id: "pizza-mix-curada",
      category: "pizzas",
      name: "Pizza mix curada y aceitunas",
      price: 45500,
      tag: "Tardeo",
      description: "Selección de carnes curadas, aceitunas negras y queso fundido sobre masa madre horneada."
    },
    {
      id: "nolas-fries",
      category: "pizzas",
      name: "Nola's Fries",
      price: 24000,
      tag: "Para compartir",
      description: "Papas crocantes sazonadas con especias de la casa, ideales para el tardeo en Cabecera."
    },

    // Panadería & Dulce
    {
      id: "cinnamon-miso-naranja",
      category: "bakery",
      name: "Cinnamon roll de miso y naranja",
      price: 18500,
      tag: "Firma Nola",
      description: "Rollo laminado con canela, glaseado sutil de miso blanco y ralladura de naranja fresca."
    },
    {
      id: "salty-roll",
      category: "bakery",
      name: "Salty roll",
      price: 16500,
      tag: "Horneado diario",
      description: "Bollo tierno con mantequilla dorada y escamas de sal marina."
    },
    {
      id: "pan-chocolate",
      category: "bakery",
      name: "Pan de chocolate",
      price: 15500,
      tag: "Laminado",
      description: "Hojaldre crujiente relleno de barras de chocolate semiamargo."
    },
    {
      id: "brownie-tiramisu",
      category: "bakery",
      name: "Brownie tiramisú",
      price: 21000,
      tag: "Repostería",
      description: "Base húmeda de cacao coronada con crema de mascarpone y espresso de especialidad."
    },
    {
      id: "pavlova",
      category: "bakery",
      name: "Pavlova de temporada",
      price: 22500,
      tag: "Sin gluten",
      description: "Merengue crujiente por fuera y suave por dentro con crema batida y fruta fresca."
    },
    {
      id: "muffin-vegano",
      category: "bakery",
      name: "Muffin vegano de arándanos",
      price: 15000,
      tag: "Vegano",
      description: "Horneado a base de plantas con arándanos enteros y miga esponjosa."
    },
    {
      id: "galleta-avena-pistacho",
      category: "bakery",
      name: "Galleta de avena, pistacho y chocolate",
      price: 14500,
      tag: "Artesanal",
      description: "Centro suave, bordes dorados, trozos de chocolate oscuro y pistacho tostado."
    },

    // Café de Especialidad
    {
      id: "filtrados-origen",
      category: "coffee",
      name: "Métodos filtrados de especialidad",
      price: 14000,
      tag: "Origen Santander",
      description: "Extracción en V60 o Chemex con microlotes colombianos de tueste medio."
    },
    {
      id: "flat-white",
      category: "coffee",
      name: "Flat white / Latte de la casa",
      price: 11500,
      tag: "Espresso bar",
      description: "Doble espresso calibrado con leche texturizada o bebida vegetal de almendras o avena."
    },
    {
      id: "cold-brew-citrico",
      category: "coffee",
      name: "Cold brew tónico o cítrico",
      price: 14500,
      tag: "Frío",
      description: "Extracción en frío de 18 horas servida sobre hielo cristalino con nota cítrica."
    },
    {
      id: "matcha-chai-latte",
      category: "coffee",
      name: "Matcha ceremonial & Chai artesanal",
      price: 15500,
      tag: "Sin café",
      description: "Preparados al momento en versión caliente o fría con especias naturales."
    }
  ]
};
