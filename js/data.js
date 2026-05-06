// =====================================================
// DATOS DEL MENÚ - CASA BAMBÚ
// =====================================================
const RESTAURANT_INFO = {
  name: "Casa Bambú",
  handle: "Casa_bambu",
  description: "Somos un restaurante & Bar ubicado en el Cerro Bombolí, Santo Domingo, Ecuador. Especializados en cortes de carne al carbón y cócteles de autor. Primer restaurante con vista a la ciudad desde 2016.",
  schedule: {
    days: "Miércoles a Domingos",
    hours: "15h30 - 23h30"
  },
  location: {
    address: "Urb. Bombolí Sur, calle Víctor López",
    reference: "Ingreso por la Av. Chone",
    mapUrl: "https://maps.google.com/?q=Casa+Bambu+Bomboli+Santo+Domingo"
  },
  contact: {
    phone1: "0958750980",
    phone2: "0993493461",
    email: "cbamburest@gmail.com",
    instagram: "https://instagram.com/casa_bambu",
    facebook: "https://facebook.com/CasaBambu",
    tiktok: "https://tiktok.com/@casa_bambu",
    whatsapp: "https://wa.me/593958750980"
  },
  delivery: {
    app: "PedidosYa",
    url: "https://www.pedidosya.com.ec"
  },
  decorations: [
    { name: "Decoración Básica", price: 30 },
    { name: "Decoración Aniversario", price: 60 },
    { name: "Decoración Cumpleaños", price: 60 }
  ],
  payment: "Aceptamos todas las tarjetas de crédito. Pagos con tarjeta requieren un consumo mínimo de $15.00",
  hashtag: "#AtardeceresInolvidables"
};

const MENU_SECTIONS = [
  {
    id: "aperitivos", title: "Aperitivos", icon: "🥂",
    items: [
      { name: "Papitas en salsa de champignon", desc: "Cuadritos de papas fritas cubiertas con nuestra salsa de champignones, tocino ahumado y vino blanco.", price: 8.50 },
      { name: "Papitas buena jama", desc: "Cuadritos de papas fritas, cubierto de queso cheddar, salsa BBQ y chorizo asado.", price: 6.50 },
      { name: "Tablita de carnes", desc: "Mix de bife argentino, costillas y pollo acompañado de cuadritos de papas fritas.", price: 20.00 },
      { name: "La taquiza (5 personas)", desc: "Tablita para armar tus propios tacos: 10 tortillas, bife argentino, pechuga de pollo y chorizo asado, guacamole, frijoles refritos y salsa de gallo.", price: 25.00 },
      { name: "Papa asada", desc: "Papa entera asada con salsa de queso y crocante tocino.", price: 4.50, veggie: true },
      { name: "Tablita curados & quesos", desc: "Combinación curados: chorizo español, salami milán, jamón serrano con mezcla de quesos maduros, javierino y holandés con aceitunas y papitas.", price: 20.00 },
      { name: "Chilli con nachos", desc: "Una porción de crocantes nachos acompañados de chilli con carne de bife.", price: 6.50 }
    ]
  },
  {
    id: "hamburguesas", title: "Hamburguesas", icon: "🍔",
    items: [
      { name: "Hamburguesa Casa Bambú", desc: "200G de hamburguesa de bife asada en salsa teriyaki, con queso mozzarella, tocino, vegetales y pan.", price: 8.00 },
      { name: "Hamburguesa Argentina", desc: "200G de hamburguesa de bife asada en chimichurri argentino, con queso mozzarella, tocino, vegetales y pan.", price: 8.00 },
      { name: "Hamburguesa Champignon", desc: "200G de hamburguesa de bife asada con provenzal de ajo en salsa especial de champignones, vino blanco, tocino, vegetales y pan.", price: 10.00 }
    ]
  },
  {
    id: "costillas", title: "Costillas", icon: "🍖",
    items: [
      { name: "Costilla BBQ", desc: "350G de costilla asada a fuego lento bañada en salsa BBQ, con papas fritas y ensalada tradicional.", price: 10.00 },
      { name: "Costilla Teriyaki", desc: "350G de costilla asada a fuego lento bañada en salsa teriyaki, con papas asadas, salsa de queso, crocante de tocino y ensalada.", price: 14.00 },
      { name: "Costilla en salsa de maracuyá", desc: "350G de costilla asada a fuego lento bañada en salsa de maracuyá, con papas fritas y ensalada tradicional.", price: 11.00 }
    ]
  },
  {
    id: "cortes", title: "Cortes de la Casa", icon: "🥩",
    items: [
      { name: "Bife a la pimienta negra", desc: "PICANTE. 250G de bife rebozado con pimienta negra, papa asada con salsa de queso, crocante de tocino y ensalada.", price: 13.00, spicy: true },
      { name: "Bife Argentino", desc: "250G de bife argentino con chimichurri argentino, papas fritas y ensalada tradicional.", price: 12.00 },
      { name: "Bife Mediterráneo", desc: "250G de bife asado con salsa de aceto balsámico italiano, papa asada con salsa de queso, crocante de tocino y ensalada.", price: 13.00 },
      { name: "Hawaiana Steak", desc: "250G de bife rebozado con salsa Casa Bambú, papa asada con salsa de queso, crocante de tocino y ensalada.", price: 14.00 },
      { name: "Lomo a la piedra", desc: "Lomo fino flameado a la piedra con papa asada y ensalada.", price: 14.00, isNew: true },
      { name: "Picanha al chimichurri", desc: "250G de bife asado con chimichurri argentino, papas fritas y ensalada tradicional.", price: 13.00 },
      { name: "Lomo fino", desc: "250G de lomo fino asado con salsa chimichurri, papas fritas y ensalada tradicional.", price: 14.00 },
      { name: "Filet Mignon", desc: "Medallón de lomo fino envuelto en tocino bañado en salsa de champignones, puré de papas y ensalada.", price: 15.50 },
      { name: "Medallones de lomo con champignon", desc: "Medallón de lomo fino con mostaza dijon envuelto en tocino, salsa de aceto balsámico, puré de papas y ensalada.", price: 15.00 }
    ]
  },
  {
    id: "premium", title: "Cortes Premium", icon: "👑",
    subtitle: "Importados de Uruguay",
    items: [
      { name: "Picaña Angus", desc: "550G acompañado con papa asada de la casa, más ensalada.", price: 22.50, isNew: true, premium: true },
      { name: "Bife Angus", desc: "550G acompañado con papa asada de la casa, más ensalada.", price: 22.50, isNew: true, premium: true }
    ]
  },
  {
    id: "milanesas", title: "Milanesas de Pollo", icon: "🍗",
    items: [
      { name: "La Sencilla", desc: "Pechuga de pollo rebozada en apanadura crocante con arroz moro, ensalada y papas fritas.", price: 6.50 },
      { name: "Napolitana", desc: "Pechuga de pollo rebozada con pasta de tomate, queso mozzarella, tomate en rodajas y provenzal.", price: 8.50 },
      { name: "Capresse", desc: "Pechuga de pollo rebozada con albahaca, tomate y queso mozzarella.", price: 9.50 },
      { name: "Champiñones", desc: "Pechuga de pollo rebozada con champiñones, tocino y queso crema.", price: 8.50 },
      { name: "Jamón y queso", desc: "Pechuga de pollo rebozada con jamón, queso y orégano.", price: 8.50 },
      { name: "Americana", desc: "Pechuga de pollo rebozada con queso cheddar, BBQ y tocino.", price: 8.50, isNew: true }
    ]
  },
  {
    id: "quesadillas", title: "Quesadillas", icon: "🫓",
    items: [
      { name: "Vegetariana", desc: "Queso mozzarella, tomate, cebolla y zucchinis bañados en salsa mediterránea.", price: 5.50, veggie: true },
      { name: "Jamón y queso", desc: "Queso mozzarella, jamón de cerdo y orégano.", price: 5.50 },
      { name: "Pollo", desc: "Queso mozzarella, cebollas y tiritas de pollo.", price: 6.50 },
      { name: "Champiñones", desc: "Queso mozzarella, champiñones, tocino y queso crema.", price: 6.50 },
      { name: "Salmón", desc: "Queso mozzarella, salmón y rúcula.", price: 8.50, isNew: true }
    ]
  },
  {
    id: "especialidades", title: "Especialidades de la Casa", icon: "⭐",
    items: [
      { name: "Sánduche Buena Jama", desc: "Pan baguette con pechuga de pollo asado, queso mozzarella, tocino, huevo frito y vegetales.", price: 8.50 },
      { name: "Sánduche de Lomo", desc: "Pan baguette con lomo fino, queso mozzarella, tocino, huevo frito y vegetales.", price: 9.50 },
      { name: "Pechuga de Pollo Provenzal", desc: "Pechuga de pollo asada con salsa provenzal de perejil y ajo, papas fritas y ensalada.", price: 10.00 },
      { name: "Pollo con champignones", desc: "Pechuga de pollo asada con salsa especial de champignones, tocino y vino blanco, papas fritas y ensalada.", price: 12.00 },
      { name: "Salmón rebozado en ajonjolí", desc: "Salmón asado con mantequilla de ajo y semillas de ajonjolí, verduras grilladas y puré de papa.", price: 15.00 },
      { name: "6 alitas asadas", desc: "Deliciosas alitas asadas a la parrilla.", price: 6.00 },
      { name: "12 alitas asadas", desc: "Para compartir entre amigos.", price: 10.00 },
      { name: "30 alitas asadas", desc: "Perfecto para grupos grandes.", price: 20.00 }
    ]
  },
  {
    id: "ensaladas", title: "Ensaladas y Postres", icon: "🥗",
    items: [
      { name: "Ensalada de pollo", desc: "Lechugas con tomates cherry en salsa de ajo, panes tostados, queso parmesano, huevos duros, tocino y pollo provenzal.", price: 10.00 },
      { name: "Ensalada de salmón", desc: "Mix de lechugas, queso parmesano, salmón a la parrilla y tocino crocante.", price: 10.00 },
      { name: "Torta de chocolate", desc: "Postre clásico con cacao premium.", price: 5.00 },
      { name: "Copa de helado", desc: "Helado artesanal en presentación elegante.", price: 6.50 },
      { name: "Frutillas con crema", desc: "Frutillas frescas con crema batida.", price: 6.50 },
      { name: "Volcán de chocolate tibio con helado", desc: "Postre estrella: chocolate fundido con helado de vainilla.", price: 8.50, isNew: true }
    ]
  },
  {
    id: "cocteles", title: "Cócteles", icon: "🍸",
    items: [
      { name: "Saltamontes", desc: "Clásico cremoso de menta.", price: 6.00 },
      { name: "Crema Irlandesa", desc: "Suave y dulce.", price: 5.00 },
      { name: "El Padrino", desc: "Whisky con amaretto.", price: 8.00 },
      { name: "Tequila Sunrise", desc: "Tequila, naranja y granadina.", price: 5.00 },
      { name: "Daiquiri", desc: "Clásico, Maracuyá o Frutos Rojos.", price: 6.00 },
      { name: "Margarita", desc: "Tequila, lima y triple sec.", price: 6.00 },
      { name: "Martini", desc: "Clásico, Maracuyá o Frutos Rojos.", price: 6.00 },
      { name: "Vodka Tonic", desc: "Refrescante con limón.", price: 6.00 },
      { name: "Cosmopolitan", desc: "Vodka, arándano y lima.", price: 6.00 },
      { name: "Mimosa Rosa", desc: "Vino espumoso con jugo cítrico.", price: 6.00 },
      { name: "Mojito", desc: "Ron, hierbabuena y limón.", price: 6.00 },
      { name: "Cuba Libre", desc: "Ron y Coca Cola.", price: 6.00 },
      { name: "Piña Colada", desc: "Ron, piña y crema de coco.", price: 6.00 },
      { name: "Negroni", desc: "Gin, Campari y vermut rojo.", price: 8.00 },
      { name: "Mezcalito Pink", desc: "Mezcal con frutos rojos.", price: 8.00, isNew: true }
    ]
  },
  {
    id: "licores", title: "Licores y Cervezas", icon: "🥃",
    items: [
      { name: "Johnnie Walker Green", desc: "Botella $120 / Copa $12.", price: 12.00 },
      { name: "Johnnie Walker Black", desc: "Botella $90 / Copa $8.", price: 8.00 },
      { name: "Johnnie Walker Red", desc: "Botella $45 / Copa $5.", price: 5.00 },
      { name: "Double Black", desc: "Botella $100 / Copa $10.", price: 10.00 },
      { name: "Buchanan's", desc: "Botella $90 / Copa $8.", price: 8.00 },
      { name: "Absolut Vodka", desc: "Botella $45 / Copa $6.", price: 6.00 },
      { name: "Bombay Gin", desc: "Botella $60 / Copa $8.", price: 8.00 },
      { name: "Jägermeister", desc: "Botella $60 / Copa $5.", price: 5.00 },
      { name: "Tequila El Charro", desc: "Botella $35 / Copa $5.", price: 5.00 },
      { name: "Aguardiente Antioqueño", desc: "Botella $35.", price: 35.00 },
      { name: "Cerveza nacional", desc: "Pilsener, Club, Pilsener Light.", price: 2.50 },
      { name: "Cerveza importada", desc: "Heineken, Corona, Stella.", price: 4.00 },
      { name: "Cerveza artesanal", desc: "Selección rotativa local.", price: 4.00 },
      { name: "Michelada nacional", desc: "Clásica, Maracuyá o Mango.", price: 4.00 },
      { name: "Michelada importada", desc: "Clásica, Maracuyá o Mango.", price: 5.50 }
    ]
  },
  {
    id: "sinAlcohol", title: "Sin Alcohol", icon: "🍹",
    items: [
      { name: "Frozen / Jugo (vaso)", desc: "Frutilla, maracuyá, naranja, guanábana, mora o mango.", price: 3.50 },
      { name: "Jugo (jarra)", desc: "Para compartir.", price: 6.00 },
      { name: "Batido", desc: "Cremoso con leche.", price: 4.50 },
      { name: "Gaseosas", desc: "Inca, Fanta, Fioravanti, Sprite o Coca Cola.", price: 1.50 },
      { name: "Limonada", desc: "Coco, fresa o hierbabuena.", price: 3.50 },
      { name: "Friki Shake", desc: "Chocolate, fresa u Oreo.", price: 6.00 },
      { name: "Agua sin gas", desc: "Botella personal.", price: 1.00 },
      { name: "Agua con gas", desc: "Botella personal.", price: 1.50 },
      { name: "Café pasado", desc: "Café de altura.", price: 2.00 },
      { name: "Aguas aromáticas", desc: "Selección de hierbas.", price: 2.00 },
      { name: "Canelazo", desc: "Bebida tradicional caliente.", price: 6.00 },
      { name: "Vino hervido", desc: "Especiado y caliente.", price: 6.00 },
      { name: "Espresso", desc: "Café concentrado.", price: 2.00 },
      { name: "Capuchino", desc: "Espresso con espuma de leche.", price: 2.50 },
      { name: "Affogato", desc: "Helado con espresso.", price: 3.50, isNew: true },
      { name: "Croissant", desc: "Pan francés mantecoso.", price: 1.50 }
    ]
  },
  {
    id: "vinos", title: "Vinos", icon: "🍷",
    items: [
      { name: "Vino de la casa (copa)", desc: "Selección sugerida del sommelier.", price: 5.00 },
      { name: "Sangría", desc: "Vino con frutas frescas.", price: 6.00 },
      { name: "Vino hervido", desc: "Caliente y especiado.", price: 6.00 },
      { name: "Vino Gama Media", desc: "Botellas desde $15 hasta $18.", price: 15.00 },
      { name: "Vino Gama Alta", desc: "Botellas desde $25 hasta $55.", price: 25.00 }
    ]
  },
  {
    id: "promos", title: "Promos", icon: "🎉",
    items: [
      { name: "Gin Tonic Rocket", desc: "3 x $10.", price: 10.00, promo: true },
      { name: "Canelazo", desc: "3 x $10.", price: 10.00, promo: true },
      { name: "Balde de Beck's", desc: "5 x $10.", price: 10.00, promo: true },
      { name: "Balde de Heineken", desc: "5 x $15.", price: 15.00, promo: true },
      { name: "Balde de Corona", desc: "5 x $15.", price: 15.00, promo: true }
    ]
  }
];
