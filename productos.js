// CATALOGO DE PRODUCTOS
// Precios en Bolivianos (Bs), precio de venta final al publico.
// Origen: catalogo Ovoprot, lista Pronabol (precio sugerido) y creatinas publicadas en nutrexplosion.com.
// Campos: id (unico), nombre, categoria, marca, precio, descripcion, emoji, imagen (ruta o URL opcional), imagenes (foto por variante, opcional),
// variantes (sabores, opcional), etiqueta (opcional)

const PRODUCTOS = [
  {
    "id": "ovo960",
    "nombre": "Ovoprotein 960 g",
    "categoria": "Proteinas",
    "marca": "Ovoprot",
    "precio": 320,
    "descripcion": "Proteina de albumina de huevo. 32 servicios de 30 g, libre de lactosa y de gluten, con los 9 aminoacidos esenciales.",
    "emoji": "🥚",
    "imagen": "img/productos/ovoproteinfrutilla960.webp",
    "variantes": [
      "Frutilla",
      "Chocolate",
      "Vainilla",
      "Neutra"
    ],
    "etiqueta": "Industria boliviana",
    "imagenes": {
      "Frutilla": "img/productos/ovoproteinfrutilla960.webp",
      "Chocolate": "img/productos/ovoproteinchocolate960.webp",
      "Vainilla": "img/productos/ovoproteinvainilla960.webp",
      "Neutra": "img/productos/ovoproteinneutra960.webp"
    }
  },
  {
    "id": "ovo480",
    "nombre": "Ovoprotein 480 g",
    "categoria": "Proteinas",
    "marca": "Ovoprot",
    "precio": 170,
    "descripcion": "Proteina de albumina de huevo con 60% albumina, 20% colageno hidrolizado y 20% whey. Libre de lactosa y de gluten.",
    "emoji": "🥚",
    "imagen": "img/productos/ovoproteinchocolate480.webp",
    "variantes": [
      "Chocolate",
      "Frutilla"
    ],
    "etiqueta": "Industria boliviana",
    "imagenes": {
      "Chocolate": "img/productos/ovoproteinchocolate480.webp",
      "Frutilla": "img/productos/ovoproteinfrutilla480.webp"
    }
  },
  {
    "id": "ovobar",
    "nombre": "Barra Ovoprotein 30 g",
    "categoria": "Barras",
    "marca": "Ovoprot",
    "precio": 15,
    "descripcion": "Barra proteica con 10.1 g de proteina por unidad. Ideal para llevar.",
    "emoji": "🍫",
    "imagen": "img/productos/ovobarrachocolate.webp",
    "variantes": [
      "Chocolate",
      "Frutilla"
    ],
    "etiqueta": "",
    "imagenes": {
      "Chocolate": "img/productos/ovobarrachocolate.webp",
      "Frutilla": "img/productos/ovobarrafrutilla.webp"
    }
  },
  {
    "id": "ovocrea",
    "nombre": "Creatina Monohidratada Ultramicronizada 300 g",
    "categoria": "Creatinas",
    "marca": "Ovoprot",
    "precio": 280,
    "descripcion": "Pureza farmaceutica mayor o igual a 99.5%. Dosis de 5 g diarios.",
    "emoji": "💪",
    "imagen": "img/productos/ovocreatina300.webp",
    "variantes": [],
    "etiqueta": ""
  },
  {
    "id": "pro-crea150",
    "nombre": "Creatina 100% Monohidratada 150 g",
    "categoria": "Creatinas",
    "marca": "Pronabol",
    "precio": 180,
    "descripcion": "Creatina monohidratada pura de la linea Pronabol Sports Nutrition.",
    "emoji": "💪",
    "imagen": "",
    "variantes": [],
    "etiqueta": ""
  },
  {
    "id": "pro-crea300",
    "nombre": "Creatina 100% Monohidratada 300 g",
    "categoria": "Creatinas",
    "marca": "Pronabol",
    "precio": 280,
    "descripcion": "Creatina monohidratada pura de la linea Pronabol Sports Nutrition.",
    "emoji": "💪",
    "imagen": "",
    "variantes": [],
    "etiqueta": ""
  },
  {
    "id": "pro-crealim",
    "nombre": "Creatina Power sabor Limon 300 g",
    "categoria": "Creatinas",
    "marca": "Pronabol",
    "precio": 280,
    "descripcion": "Creatina monohidratada con sabor a limon.",
    "emoji": "🍋",
    "imagen": "",
    "variantes": [],
    "etiqueta": ""
  },
  {
    "id": "pro-gluta",
    "nombre": "L-Glutamina 300 g",
    "categoria": "Aminoacidos",
    "marca": "Pronabol",
    "precio": 195,
    "descripcion": "Glutamina para apoyar la recuperacion despues del entrenamiento.",
    "emoji": "🧪",
    "imagen": "",
    "variantes": [],
    "etiqueta": ""
  },
  {
    "id": "pro-mass",
    "nombre": "Mass Protein 3 kg",
    "categoria": "Ganadores de peso",
    "marca": "Pronabol",
    "precio": 280,
    "descripcion": "Ganador de peso en bolsa de 3 kg.",
    "emoji": "🏋️",
    "imagen": "",
    "variantes": [
      "Chocolate con avellana",
      "Cookies",
      "Crema",
      "Fresa"
    ],
    "etiqueta": ""
  },
  {
    "id": "pro-whey-pote",
    "nombre": "Whey 100% Concentrado 900 g (pote)",
    "categoria": "Proteinas",
    "marca": "Pronabol",
    "precio": 410,
    "descripcion": "Whey protein concentrado en pote de 900 g.",
    "emoji": "🥛",
    "imagen": "",
    "variantes": [
      "Chocolate Ice Cream",
      "Strawberry Ice Cream",
      "Vanilla Ice Cream"
    ],
    "etiqueta": ""
  },
  {
    "id": "pro-whey-iso",
    "nombre": "Whey 100% Isolado 900 g (pote)",
    "categoria": "Proteinas",
    "marca": "Pronabol",
    "precio": 540,
    "descripcion": "Whey protein isolado en pote de 900 g.",
    "emoji": "🥛",
    "imagen": "",
    "variantes": [
      "Vainilla",
      "Chocolate",
      "Fresa"
    ],
    "etiqueta": ""
  },
  {
    "id": "pro-whey-pouch",
    "nombre": "Whey 100% 900 g (bolsa)",
    "categoria": "Proteinas",
    "marca": "Pronabol",
    "precio": 220,
    "descripcion": "Whey protein en bolsa de 900 g.",
    "emoji": "🥛",
    "imagen": "",
    "variantes": [
      "Banoffe",
      "Chocolate con avellana",
      "Cookies and Cream",
      "Fresa"
    ],
    "etiqueta": ""
  },
  {
    "id": "pro-pre-caf",
    "nombre": "Pre Workout con Cafeina 240 g",
    "categoria": "Pre entreno",
    "marca": "Pronabol",
    "precio": 220,
    "descripcion": "Pre entreno con cafeina, sabor Lemon Ginger.",
    "emoji": "⚡",
    "imagen": "",
    "variantes": [],
    "etiqueta": ""
  },
  {
    "id": "pro-pre-sin",
    "nombre": "Pre Workout sin Cafeina 240 g",
    "categoria": "Pre entreno",
    "marca": "Pronabol",
    "precio": 220,
    "descripcion": "Pre entreno sin cafeina, sabor Fruit Tube.",
    "emoji": "⚡",
    "imagen": "",
    "variantes": [],
    "etiqueta": ""
  },
  {
    "id": "pro-steel240",
    "nombre": "Steel Pump Pre Workout 240 g",
    "categoria": "Pre entreno",
    "marca": "Pronabol",
    "precio": 250,
    "descripcion": "Pre entreno Steel Pump en pote de 240 g.",
    "emoji": "⚡",
    "imagen": "",
    "variantes": [
      "Angry Berries",
      "Crazy Mango"
    ],
    "etiqueta": ""
  },
  {
    "id": "pro-steelstick",
    "nombre": "Steel Pump Pre Workout Stick 15 x 8 g",
    "categoria": "Pre entreno",
    "marca": "Pronabol",
    "precio": 160,
    "descripcion": "Pre entreno Steel Pump en sobres individuales, caja de 15.",
    "emoji": "⚡",
    "imagen": "",
    "variantes": [
      "Angry Berries",
      "Crazy Mango"
    ],
    "etiqueta": ""
  },
  {
    "id": "pro-testu",
    "nombre": "Testuron Pre Hormonal 120 caps",
    "categoria": "Precursores",
    "marca": "Pronabol",
    "precio": 285,
    "descripcion": "Suplemento en capsulas, frasco de 120.",
    "emoji": "💊",
    "imagen": "",
    "variantes": [],
    "etiqueta": ""
  },
  {
    "id": "pro-thermo",
    "nombre": "Thermodrine 120 caps",
    "categoria": "Termogenicos",
    "marca": "Pronabol",
    "precio": 240,
    "descripcion": "Termogenico en capsulas, frasco de 120.",
    "emoji": "🔥",
    "imagen": "",
    "variantes": [],
    "etiqueta": ""
  },
  {
    "id": "nx-integral-1kg",
    "nombre": "Creatina Integralmedica 1 kg",
    "categoria": "Creatinas",
    "marca": "Integralmedica",
    "precio": 720,
    "descripcion": "Creatina de la marca Integralmedica.",
    "emoji": "💪",
    "imagen": "",
    "variantes": [],
    "etiqueta": ""
  },
  {
    "id": "nx-integral-300",
    "nombre": "Creatina Integralmedica 300 g",
    "categoria": "Creatinas",
    "marca": "Integralmedica",
    "precio": 330,
    "descripcion": "Creatina de la marca Integralmedica.",
    "emoji": "💪",
    "imagen": "",
    "variantes": [],
    "etiqueta": ""
  },
  {
    "id": "nx-hardcore-350",
    "nombre": "Creatina Hardcore con sabor 350 g",
    "categoria": "Creatinas",
    "marca": "Integralmedica",
    "precio": 350,
    "descripcion": "Creatina de la marca Integralmedica.",
    "emoji": "💪",
    "imagen": "",
    "variantes": [],
    "etiqueta": ""
  },
  {
    "id": "nx-integral-150",
    "nombre": "Creatina Integralmedica 150 g",
    "categoria": "Creatinas",
    "marca": "Integralmedica",
    "precio": 220,
    "descripcion": "Creatina de la marca Integralmedica.",
    "emoji": "💪",
    "imagen": "",
    "variantes": [],
    "etiqueta": ""
  },
  {
    "id": "nx-hardcore-sachet",
    "nombre": "Creatina Hardcore sachet 3.5 g",
    "categoria": "Creatinas",
    "marca": "Integralmedica",
    "precio": 10,
    "descripcion": "Creatina de la marca Integralmedica.",
    "emoji": "💪",
    "imagen": "",
    "variantes": [],
    "etiqueta": ""
  },
  {
    "id": "nx-bigger-1kg",
    "nombre": "Creatina Micronizada 1 kg",
    "categoria": "Creatinas",
    "marca": "Bigger Nutrition",
    "precio": 720,
    "descripcion": "Creatina de la marca Bigger Nutrition.",
    "emoji": "💪",
    "imagen": "",
    "variantes": [],
    "etiqueta": ""
  },
  {
    "id": "nx-bigger-500",
    "nombre": "Creatina Micronizada 500 g",
    "categoria": "Creatinas",
    "marca": "Bigger Nutrition",
    "precio": 450,
    "descripcion": "Creatina de la marca Bigger Nutrition.",
    "emoji": "💪",
    "imagen": "",
    "variantes": [],
    "etiqueta": ""
  },
  {
    "id": "nx-bigger-400",
    "nombre": "Creatina Micronizada 400 g",
    "categoria": "Creatinas",
    "marca": "Bigger Nutrition",
    "precio": 390,
    "descripcion": "Creatina de la marca Bigger Nutrition.",
    "emoji": "💪",
    "imagen": "",
    "variantes": [],
    "etiqueta": ""
  },
  {
    "id": "nx-scitec-500",
    "nombre": "Creatina Scitec 500 g",
    "categoria": "Creatinas",
    "marca": "Scitec Nutrition",
    "precio": 490,
    "descripcion": "Creatina de la marca Scitec Nutrition.",
    "emoji": "💪",
    "imagen": "",
    "variantes": [],
    "etiqueta": ""
  },
  {
    "id": "nx-scitec-300",
    "nombre": "Creatina Scitec 300 g",
    "categoria": "Creatinas",
    "marca": "Scitec Nutrition",
    "precio": 390,
    "descripcion": "Creatina de la marca Scitec Nutrition.",
    "emoji": "💪",
    "imagen": "",
    "variantes": [],
    "etiqueta": ""
  },
  {
    "id": "nx-crea-bomb",
    "nombre": "Crea-Bomb 660 g",
    "categoria": "Creatinas",
    "marca": "Scitec Nutrition",
    "precio": 420,
    "descripcion": "Creatina de la marca Scitec Nutrition.",
    "emoji": "💪",
    "imagen": "",
    "variantes": [],
    "etiqueta": ""
  },
  {
    "id": "nx-dark-200",
    "nombre": "Creatine Darkness 200 g",
    "categoria": "Creatinas",
    "marca": "Integralmedica",
    "precio": 330,
    "descripcion": "Creatina de la marca Integralmedica.",
    "emoji": "💪",
    "imagen": "",
    "variantes": [],
    "etiqueta": ""
  },
  {
    "id": "nx-cf-900",
    "nombre": "Creatine 100% Monohydrate 900 g",
    "categoria": "Creatinas",
    "marca": "Clean Fit USA",
    "precio": 600,
    "descripcion": "Creatina de la marca Clean Fit USA.",
    "emoji": "💪",
    "imagen": "",
    "variantes": [],
    "etiqueta": ""
  },
  {
    "id": "nx-cf-300",
    "nombre": "Creatine 100% Monohydrate 300 g (pote)",
    "categoria": "Creatinas",
    "marca": "Clean Fit USA",
    "precio": 340,
    "descripcion": "Creatina de la marca Clean Fit USA.",
    "emoji": "💪",
    "imagen": "",
    "variantes": [],
    "etiqueta": ""
  },
  {
    "id": "nx-cf-300b",
    "nombre": "Creatine 100% Monohydrate 300 g (bolsa)",
    "categoria": "Creatinas",
    "marca": "Clean Fit USA",
    "precio": 295,
    "descripcion": "Creatina de la marca Clean Fit USA.",
    "emoji": "💪",
    "imagen": "",
    "variantes": [],
    "etiqueta": ""
  },
  {
    "id": "nx-cf-150",
    "nombre": "Creatine 100% Monohydrate 150 g",
    "categoria": "Creatinas",
    "marca": "Clean Fit USA",
    "precio": 230,
    "descripcion": "Creatina de la marca Clean Fit USA.",
    "emoji": "💪",
    "imagen": "",
    "variantes": [],
    "etiqueta": ""
  },
  {
    "id": "nx-cf-beta",
    "nombre": "Creatina + Beta Alanina 150 g",
    "categoria": "Creatinas",
    "marca": "Clean Fit USA",
    "precio": 220,
    "descripcion": "Creatina de la marca Clean Fit USA.",
    "emoji": "💪",
    "imagen": "",
    "variantes": [],
    "etiqueta": ""
  },
  {
    "id": "nx-nutri-300a",
    "nombre": "100% Creatina Nutrify 300 g",
    "categoria": "Creatinas",
    "marca": "Nutrify",
    "precio": 390,
    "descripcion": "Creatina de la marca Nutrify.",
    "emoji": "💪",
    "imagen": "",
    "variantes": [],
    "etiqueta": ""
  },
  {
    "id": "nx-nutri-300b",
    "nombre": "Creatina Nutrify 300 g",
    "categoria": "Creatinas",
    "marca": "Nutrify",
    "precio": 490,
    "descripcion": "Creatina de la marca Nutrify.",
    "emoji": "💪",
    "imagen": "",
    "variantes": [],
    "etiqueta": ""
  },
  {
    "id": "nx-nutri-tasty",
    "nombre": "Creatina Tasty 210 g",
    "categoria": "Creatinas",
    "marca": "Nutrify",
    "precio": 350,
    "descripcion": "Creatina de la marca Nutrify.",
    "emoji": "💪",
    "imagen": "",
    "variantes": [],
    "etiqueta": ""
  }
];
