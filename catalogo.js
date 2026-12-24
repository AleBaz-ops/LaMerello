// Fichas iniciales. Completar precio, stock, medidas y estado antes de publicar ventas.
window.CATALOGO = [
  {
    id: "LM-01",
    slug: "lampara-colgante-amarilla",
    name: "Lámpara colgante amarilla",
    category: "Iluminación",
    description: "Pantalla redondeada de acabado brillante, en amarillo intenso y con estética retro.",
    image: "assets/productos/01_colgante-amarilla.jpg",
    price: null,
    stock: null,
    saleFormat: null
  },
  {
    id: "LM-02",
    slug: "arana-cuentas-transparentes",
    name: "Araña con cuentas transparentes",
    category: "Iluminación",
    description: "Luminaria colgante con hileras de cuentas transparentes que reflejan la luz.",
    image: "assets/productos/02_arana-colgante.jpg",
    price: null,
    stock: null,
    saleFormat: null
  },
  {
    id: "LM-03",
    slug: "lampara-hongo-naranja-blanca",
    name: "Lámpara hongo naranja y blanca",
    category: "Iluminación",
    description: "Lámpara de mesa con pantalla semiesférica naranja y base blanca acampanada.",
    image: "assets/productos/03_lampara-hongo.jpg",
    price: null,
    stock: null,
    saleFormat: null
  },
  {
    id: "LM-04",
    slug: "lamparas-amarillas-base-cromada",
    name: "Lámparas amarillas con base cromada",
    category: "Iluminación",
    description: "Dos lámparas de mesa del mismo diseño, con pantallas amarillas perforadas y bases de acabado cromado.",
    image: "assets/productos/04_lamparas-amarillas.jpg",
    price: null,
    stock: null,
    saleFormat: null
  },
  {
    id: "LM-05",
    slug: "lampara-naranja-cabezal-esferico",
    name: "Lámpara de mesa naranja con cabezal esférico",
    category: "Iluminación",
    description: "Cabezal redondo con abertura frontal y base acampanada en naranja brillante.",
    image: "assets/productos/05_lampara-esferica.jpg",
    price: null,
    stock: null,
    saleFormat: null
  },
  {
    id: "LM-06",
    slug: "lampara-roja-estructura-metalica",
    name: "Lámpara de mesa roja con estructura metálica",
    category: "Iluminación",
    description: "Pantalla roja de diseño curvo sobre un soporte metálico de líneas abiertas.",
    image: "assets/productos/06_lampara-roja.jpg",
    price: null,
    stock: null,
    saleFormat: null
  },
  {
    id: "LM-07",
    slug: "florero-ahumado-cintura-estrecha",
    name: "Florero ahumado de cintura estrecha",
    category: "Floreros y vasos",
    description: "Pieza de vidrio oscuro con silueta ondulada y cintura marcada.",
    image: "assets/productos/07_florero-ahumado.jpg",
    price: null,
    stock: null,
    saleFormat: null
  },
  {
    id: "LM-08",
    slug: "florero-acanalado-relieve",
    name: "Florero acanalado con relieve",
    category: "Floreros y vasos",
    description: "Florero de vidrio oscuro con canales verticales y relieve cuadriculado en la parte inferior.",
    image: "assets/productos/08_florero-acanalado.jpg",
    price: null,
    stock: null,
    saleFormat: null
  },
  {
    id: "LM-09",
    slug: "florero-transparente-detalles-azules",
    name: "Florero transparente con detalles azules",
    category: "Floreros y vasos",
    description: "Florero alto de vidrio texturado con detalles cuadrados en azul.",
    image: "assets/productos/09_florero-azul.jpg",
    price: null,
    stock: null,
    saleFormat: null
  },
  {
    id: "LM-10",
    slug: "vasos-color-ambar",
    name: "Vasos color ámbar",
    category: "Floreros y vasos",
    description: "Dos vasos de tono ámbar, con cuerpo recto y bandas horizontales.",
    image: "assets/productos/10_vasos-ambar.jpg",
    price: null,
    stock: null,
    saleFormat: null
  },
  {
    id: "LM-11",
    slug: "vasos-altos-azul-verdoso",
    name: "Vasos altos azul verdoso",
    category: "Floreros y vasos",
    description: "Dos vasos de acabado translúcido en tonos azul verdoso.",
    image: "assets/productos/11_vasos-azul-verdoso.jpg",
    price: null,
    stock: null,
    saleFormat: null
  },
  {
    id: "LM-12",
    slug: "vaso-bajo-transparente-relieve",
    name: "Vaso bajo transparente con relieve",
    category: "Floreros y vasos",
    description: "Vaso pequeño y redondeado con detalles en relieve.",
    image: "assets/productos/12_vaso-transparente.jpg",
    price: null,
    stock: null,
    saleFormat: null
  },
  {
    id: "LM-13",
    slug: "lata-decorativa-lolea",
    name: "Lata decorativa LOLEA",
    category: "Decoración y macetas",
    description: "Lata roja con lunares blancos de gran tamaño y el nombre LOLEA al frente.",
    image: "assets/productos/13_lata-lolea.jpg",
    price: null,
    stock: null,
    saleFormat: null
  },
  {
    id: "LM-14",
    slug: "maceta-amarilla-cactus",
    name: "Maceta amarilla con cactus",
    category: "Decoración y macetas",
    description: "Maceta amarilla con dos ojitos decorativos, fotografiada con un cactus.",
    image: "assets/productos/14_maceta-cactus.jpg",
    price: null,
    stock: null,
    saleFormat: null
  },
  {
    id: "LM-15",
    slug: "figura-decorativa-panda",
    name: "Figura decorativa de panda",
    category: "Decoración y macetas",
    description: "Figura pequeña de un panda sentado, en blanco y negro.",
    image: "assets/productos/15_figura-panda.jpg",
    price: null,
    stock: null,
    saleFormat: null
  },
  {
    id: "LM-16",
    slug: "macetas-blancas-forma-animal",
    name: "Macetas blancas con forma de animal",
    category: "Decoración y macetas",
    description: "Dos macetas blancas con siluetas de animales de cuello largo, fotografiadas con plantas.",
    image: "assets/productos/16_macetas-animales.jpg",
    price: null,
    stock: null,
    saleFormat: null
  },
  {
    id: "LM-17",
    slug: "espejo-decorativo-bar",
    name: "Espejo decorativo «BAR»",
    category: "Decoración y macetas",
    description: "Espejo rectangular con marco negro, borde ornamentado y la palabra «BAR» al centro.",
    image: "assets/productos/17_espejo-bar.jpg",
    price: null,
    stock: null,
    saleFormat: null
  }
];
