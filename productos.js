// CATALOGO DE PRODUCTOS (datos de ejemplo, cambialos por los tuyos)
// Campos: id (unico), nombre, categoria, precio, descripcion, emoji, imagen (URL opcional),
// variantes (sabores o tamanos, opcional), etiqueta (opcional, ej: "Nuevo", "Oferta")

const PRODUCTOS = [
  {
    id: "whey1",
    nombre: "Whey Protein 2 lb",
    categoria: "Proteinas",
    precio: 899,
    descripcion: "24 g de proteina por servicio. Recuperacion muscular rapida.",
    emoji: "🥛",
    imagen: "",
    variantes: ["Vainilla", "Chocolate", "Fresa"],
    etiqueta: "Mas vendido"
  },
  {
    id: "crea1",
    nombre: "Creatina Monohidratada 300 g",
    categoria: "Rendimiento",
    precio: 449,
    descripcion: "Mas fuerza y potencia en cada entrenamiento.",
    emoji: "💪",
    imagen: "",
    variantes: [],
    etiqueta: ""
  },
  {
    id: "pre1",
    nombre: "Pre Entreno Explosive",
    categoria: "Rendimiento",
    precio: 599,
    descripcion: "Energia y enfoque desde la primera serie.",
    emoji: "⚡",
    imagen: "",
    variantes: ["Frutas tropicales", "Limon", "Sandia"],
    etiqueta: "Nuevo"
  },
  {
    id: "bcaa1",
    nombre: "BCAA 2:1:1",
    categoria: "Recuperacion",
    precio: 399,
    descripcion: "Aminoacidos para recuperar y cuidar el musculo.",
    emoji: "🧪",
    imagen: "",
    variantes: ["Naranja", "Uva"],
    etiqueta: ""
  },
  {
    id: "mult1",
    nombre: "Multivitaminico Sport",
    categoria: "Salud",
    precio: 299,
    descripcion: "Vitaminas y minerales para deportistas. 60 capsulas.",
    emoji: "💊",
    imagen: "",
    variantes: [],
    etiqueta: ""
  },
  {
    id: "omega1",
    nombre: "Omega 3",
    categoria: "Salud",
    precio: 349,
    descripcion: "Apoyo cardiovascular y articular. 90 capsulas.",
    emoji: "🐟",
    imagen: "",
    variantes: [],
    etiqueta: ""
  },
  {
    id: "colag1",
    nombre: "Colageno Hidrolizado",
    categoria: "Salud",
    precio: 429,
    descripcion: "Cuida articulaciones, piel y tendones.",
    emoji: "✨",
    imagen: "",
    variantes: ["Natural", "Frutos rojos"],
    etiqueta: "Oferta"
  },
  {
    id: "mass1",
    nombre: "Ganador de Peso 5 lb",
    categoria: "Proteinas",
    precio: 749,
    descripcion: "Calorias de calidad para ganar masa muscular.",
    emoji: "🏋️",
    imagen: "",
    variantes: ["Chocolate", "Vainilla"],
    etiqueta: ""
  },
  {
    id: "bar1",
    nombre: "Barras Proteicas x12",
    categoria: "Snacks",
    precio: 520,
    descripcion: "20 g de proteina por barra. Listas para llevar.",
    emoji: "🍫",
    imagen: "",
    variantes: ["Chocolate", "Cookies", "Mani"],
    etiqueta: ""
  }
];
