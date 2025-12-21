const supabase = require('./supabaseClient');

const restaurants = [
    {
        name: "Amar Restaurante - Pizzeria",
        description: "Cocina de autor inspirada en nuestro amor por el mar y exquisitas pizzerías.",
        address: "Urb. Ilo",
        category: "Parrillas y Carnes",
        rating: 4.8,
        image: "/IMG ILO CONECTA/IMG RESTAURANTES/AMAR RESTAURANTE - PIZZERIA.jpg",
        opening_hours: "12:00 PM - 10:00 PM"
    },
    {
        name: "Aura Cafeteria",
        description: "Café de especialidad y acompañamientos deliciosos en un ambiente acogedor.",
        address: "Ilo, Moquegua",
        category: "Pollerías y Cafeterías",
        rating: 4.4,
        image: "/IMG ILO CONECTA/IMG RESTAURANTES/AURA CAFETERIA.png",
        opening_hours: "8:00 AM - 9:00 PM"
    },
    {
        name: "El Corsario - Restaurante Cevichería",
        description: "Especialidad en comida marina y ceviches frescos frente al mar.",
        address: "Ilo, Moquegua",
        category: "Marinos y Pescados",
        rating: 4.5,
        image: "/IMG ILO CONECTA/IMG RESTAURANTES/EL CORSARIO - RESTAURANTE CEVICHERÍA.png",
        opening_hours: "10:00 AM - 5:00 PM"
    },
    {
        name: "El Cracken - Cevicheria",
        description: "Sabores del mar intensos y frescos en el puerto de Ilo.",
        address: "Ilo, Moquegua",
        category: "Marinos y Pescados",
        rating: 4.6,
        image: "/IMG ILO CONECTA/IMG RESTAURANTES/EL CRACKEN RESTUANT CEVICHERIA.png",
        opening_hours: "11:00 AM - 6:00 PM"
    },
    {
        name: "Cevicheria El Manglar",
        description: "Ceviches y mariscos con el toque secreto del norte.",
        address: "Ilo, Moquegua",
        category: "Marinos y Pescados",
        rating: 4.4,
        image: "/IMG ILO CONECTA/IMG RESTAURANTES/EL MANGLAR.jpg",
        opening_hours: "10:30 AM - 5:30 PM"
    },
    {
        name: "El Tablon - Ilo",
        description: "Parrillas y pollos a la brasa de calidad reconocida.",
        address: "Callao 322, Ilo",
        category: "Parrillas y Carnes",
        rating: 4.1,
        image: "/IMG ILO CONECTA/IMG RESTAURANTES/EL TABLON.png",
        opening_hours: "12:00 PM - 11:30 PM"
    },
    {
        name: "La Chiribaya Cafeteria",
        description: "Tradición y sabor en cada taza, postres típicos de la región.",
        address: "Ilo, Centro",
        category: "Pollerías y Cafeterías",
        rating: 4.3,
        image: "/IMG ILO CONECTA/IMG RESTAURANTES/LA CHIRIBAYA CAFETERIA.png",
        opening_hours: "9:00 AM - 8:00 PM"
    },
    {
        name: "La Lecheria Cafeteria",
        description: "Productos lácteos frescos y desayunos inolvidables.",
        address: "Ilo, Moquegua",
        category: "Pollerías y Cafeterías",
        rating: 4.2,
        image: "/IMG ILO CONECTA/IMG RESTAURANTES/LA LECHERIA CAFETERIA.png",
        opening_hours: "7:00 AM - 12:00 PM"
    },
    {
        name: "Los Norteñitos - Restaurante",
        description: "El sabor del norte peruano llega a Ilo con platos tradicionales.",
        address: "Ilo, Moquegua",
        category: "Comida Criolla",
        rating: 4.4,
        image: "/IMG ILO CONECTA/IMG RESTAURANTES/LOS NORTEÑITOS - RESTAURANTE.png",
        opening_hours: "11:00 AM - 9:00 PM"
    },
    {
        name: "M33 Masas, Grill & Bar",
        description: "Experiencia gastronómica moderna con las mejores carnes y cócteles.",
        address: "Ilo, Moquegua",
        category: "Parrillas y Carnes",
        rating: 4.6,
        image: "/IMG ILO CONECTA/IMG RESTAURANTES/M33 Masas, Grill & Bar.png",
        opening_hours: "12:00 PM - 12:00 AM"
    },
    {
        name: "Nayar Restaurante",
        description: "Fina selección de platos regionales con una vista espectacular del malecón.",
        address: "Malecón Costanero, Ilo",
        category: "Comida Criolla",
        rating: 4.5,
        image: "/IMG ILO CONECTA/IMG RESTAURANTES/NAYAR RESTAURANTE.jpg",
        opening_hours: "11:00 AM - 10:00 PM"
    },
    {
        name: "Panchito's",
        description: "Tradicional restaurante con excelente ambiente y variedad de platos.",
        address: "Av. La Costanera, Ilo",
        category: "Comida Criolla",
        rating: 4.2,
        image: "/IMG ILO CONECTA/IMG RESTAURANTES/PANCHITO'S.jpg",
        opening_hours: "12:00 PM - 10:00 PM"
    },
    {
        name: "Polleria El Gustazo",
        description: "El mejor sabor en pollos a la brasa y complementos tradicionales.",
        address: "Ilo, Moquegua",
        category: "Pollerías y Cafeterías",
        rating: 4.0,
        image: "/IMG ILO CONECTA/IMG RESTAURANTES/POLLERIA EL GUSTAZO.png",
        opening_hours: "5:00 PM - 11:00 PM"
    },
    {
        name: "Polleria El Pollon",
        description: "Clásico sabor ileño en pollos a la brasa y parrilladas.",
        address: "Ilo, Moquegua",
        category: "Pollerías y Cafeterías",
        rating: 4.1,
        image: "/IMG ILO CONECTA/IMG RESTAURANTES/POLLERIA EL POLLON.jpg",
        opening_hours: "12:00 PM - 11:00 PM"
    },
    {
        name: "Tsunami Sushi Fusión Ilo",
        description: "Fusión nikkei creativa con los mejores productos marinos de Ilo.",
        address: "Ilo, Moquegua",
        category: "Marinos y Pescados",
        rating: 4.7,
        image: "/IMG ILO CONECTA/IMG RESTAURANTES/TSUNAMI SUSHI FUSION ILO.jpg",
        opening_hours: "12:30 PM - 10:30 PM"
    },
    {
        name: "Toro Mocho Restaurante",
        description: "Especialista en carnes y sabores tradicionales de la sierra y costa.",
        address: "Ilo, Moquegua",
        category: "Parrillas y Carnes",
        rating: 4.5,
        image: "/IMG ILO CONECTA/IMG RESTAURANTES/Toro Mocho Restaurante.png",
        opening_hours: "11:00 AM - 10:00 PM"
    }
];

const attractions = [
    {
        name: "Anfiteatro De Ilo",
        category: "Espacios Culturales y Urbanos",
        description: "Espacio cultural y recreativo para eventos locales frente al mar.",
        location: "Malecón Costero",
        image: "/IMG ILO CONECTA/IMG LUGARES/ANFITEATRO.jpg",
        is_free: true,
        opening_hours: "Variable"
    },
    {
        name: "Playa Boca del Río",
        category: "Playas",
        description: "La más popular, con paseo costero y servicios para el turista.",
        location: "Ilo, Cercado",
        image: "/IMG ILO CONECTA/IMG LUGARES/BOCA DEL RÍO.jpg",
        is_free: true,
        opening_hours: "24/7",
        wave_status: "tranquilo"
    },
    {
        name: "La Glorieta José Gálvez",
        category: "Espacios Culturales y Urbanos",
        description: "Ícono histórico frente al muelle artesanal, símbolo de Ilo.",
        location: "Malecón Costero",
        image: "/IMG ILO CONECTA/IMG LUGARES/GLORIETA JOSE GALVEZ.jpg",
        is_free: true,
        opening_hours: "24/7"
    },
    {
        name: "Malecón Costero",
        category: "Zonas Emblemáticas",
        description: "Extenso espacio costero con ambiente turístico y recreativo.",
        location: "Borde costero de Ilo",
        image: "/IMG ILO CONECTA/IMG LUGARES/MALECON COSTERO.jpg",
        is_free: true,
        opening_hours: "24/7"
    },
    {
        name: "Mirador de lobos y pelícanos",
        category: "Naturaleza y Fauna",
        description: "Punto estratégico para la observación de fauna marina en su estado natural.",
        location: "Malecón Sur",
        image: "/IMG ILO CONECTA/IMG LUGARES/MIRADOR DE LOBOS MARINOS Y PELÍCANOS.png",
        is_free: true,
        opening_hours: "24/7"
    },
    {
        name: "Muelle Fiscal",
        category: "Zonas Emblemáticas",
        description: "Muelle tradicional, abierto para caminatas y contemplación del puerto.",
        location: "Frente a Plaza de Armas",
        image: "/IMG ILO CONECTA/IMG LUGARES/MUELLE FISCAL.jpg",
        is_free: true,
        opening_hours: "24/7"
    },
    {
        name: "Museo Chiribaya",
        category: "Espacios Culturales y Urbanos",
        description: "Descubre la milenaria cultura Chiribaya y sus tesoros arqueológicos.",
        location: "Ilo, Moquegua",
        image: "/IMG ILO CONECTA/IMG LUGARES/MUSEO CHIRIBAYA - HISTORICO.jpg",
        is_free: true,
        opening_hours: "9:00 AM - 4:00 PM"
    },
    {
        name: "Parque El Minero",
        category: "Espacios Culturales y Urbanos",
        description: "Homenaje a la actividad minera en un espacio de recreación para la familia.",
        location: "Ciudad Nueva, Ilo",
        image: "/IMG ILO CONECTA/IMG LUGARES/PARQUE EL MINERO - CUIDAD NUEVA.jpg",
        is_free: true,
        opening_hours: "24/7"
    },
    {
        name: "Playa Wawakiki",
        category: "Playas",
        description: "Menos conocida, ambiente relajado y natural, perfecta para desconectar.",
        location: "Pampa de Coles",
        image: "/IMG ILO CONECTA/IMG LUGARES/PLAYA WAWAKIKI.jpg",
        is_free: true,
        opening_hours: "24/7",
        wave_status: "precaución"
    },
    {
        name: "Plaza Bolognesi",
        category: "Espacios Culturales y Urbanos",
        description: "Plaza tradicional con monumentos históricos y áreas verdes.",
        location: "Ilo, Centro",
        image: "/IMG ILO CONECTA/IMG LUGARES/PLAZA BOLOGNESI.jpg",
        is_free: true,
        opening_hours: "24/7"
    },
    {
        name: "Plaza de Armas de Ilo",
        category: "Espacios Culturales y Urbanos",
        description: "Centro principal de la ciudad, punto de encuentro social y cultural.",
        location: "Centro de llo",
        image: "/IMG ILO CONECTA/IMG LUGARES/PLAZA DE ARMAS.png",
        is_free: true,
        opening_hours: "24/7"
    },
    {
        name: "Plaza Miguel Grau",
        category: "Espacios Culturales y Urbanos",
        description: "Honor al Caballero de los Mares frente al puerto de Ilo.",
        location: "Ilo, Moquegua",
        image: "/IMG ILO CONECTA/IMG LUGARES/PLAZA MIGUEL GRAU.jpg",
        is_free: true,
        opening_hours: "24/7"
    },
    {
        name: "Playa Pozo Lisas",
        category: "Playas",
        description: "Arena fina y aguas tranquilas, la preferida de las familias ileñas.",
        location: "Costanera Sur",
        image: "/IMG ILO CONECTA/IMG LUGARES/POZO DE LISAS.jpg",
        is_free: true,
        opening_hours: "24/7",
        wave_status: "tranquilo"
    },
    {
        name: "Puerto Inglés",
        category: "Playas",
        description: "Muy concurrida, excelente vista y formaciones rocosas únicas para saltos.",
        location: "Sur de Ilo",
        image: "/IMG ILO CONECTA/IMG LUGARES/PUERTO INGLES.jpg",
        is_free: true,
        opening_hours: "24/7",
        wave_status: "peligroso"
    },
    {
        name: "Reserva Nacional Punta Coles",
        category: "Naturaleza y Fauna",
        description: "Área protegida con gran diversidad de fauna marina, lobos y pelícanos.",
        location: "Punta de Coles",
        image: "/IMG ILO CONECTA/IMG LUGARES/PUNTA COLES.png",
        is_free: false,
        opening_hours: "9:00 AM - 3:00 PM"
    },
    {
        name: "Playa Las Tres Hermanas",
        category: "Playas",
        description: "Pequeña, tranquila y perfecta para el relax total y la pesca artesanal.",
        location: "Circuito de playas",
        image: "/IMG ILO CONECTA/IMG LUGARES/Playa-Las-Tres-Hermanas.jpg",
        is_free: true,
        opening_hours: "24/7",
        wave_status: "tranquilo"
    },
    {
        name: "Templo San Gerónimo",
        category: "Espacios Culturales y Urbanos",
        description: "Histórico templo religioso en el corazón de la ciudad.",
        location: "Plaza de Armas, Ilo",
        image: "/IMG ILO CONECTA/IMG LUGARES/TEMPLO SAN GERONIMO - RELIGIOSO.JPG",
        is_free: true,
        opening_hours: "Variable"
    }
];

const hotels = [
    {
        name: "Hostal Atenea Ilo",
        category: "Hospedaje",
        description: "Hospedaje acogedor con atención personalizada en el centro de Ilo.",
        address: "Ilo, Centro",
        phone: "+51 953 001 002",
        image: "/IMG ILO CONECTA/IMG HOSPEDAJE/HOSTAL ATENEA ILO.jpg",
        rating: 4.0,
        price_range: "$$",
        amenities: ["WiFi gratis", "TV Cable", "Cerca a la playa"]
    },
    {
        name: "Hotel Reymar Ilo",
        category: "Hotel",
        description: "Hotel moderno con todas las comodidades para viajeros y turistas.",
        address: "Ilo, Moquegua",
        phone: "+51 953 001 003",
        image: "/IMG ILO CONECTA/IMG HOSPEDAJE/HOTEL REYMAR ILO.png",
        rating: 4.3,
        price_range: "$$$",
        amenities: ["WiFi gratis", "Piscina", "Restaurante", "Estacionamiento"]
    },
    {
        name: "Le Grand Hotel Ilo",
        category: "Hotel",
        description: "Elegancia y confort con la mejor vista de la ciudad puerto.",
        address: "Ilo, Malecón",
        phone: "+51 953 001 004",
        image: "/IMG ILO CONECTA/IMG HOSPEDAJE/LE GRAND HOTEL ILO.jpg",
        rating: 4.5,
        price_range: "$$$",
        amenities: ["WiFi gratis", "Suite", "Gimnasio", "Bar"]
    },
    {
        name: "Sunrise Hotel",
        category: "Hotel",
        description: "Disfruta de los mejores amaneceres frente al mar de Ilo.",
        address: "Costanera, Ilo",
        phone: "+51 953 001 005",
        image: "/IMG ILO CONECTA/IMG HOSPEDAJE/SUNRISE HOTEL.png",
        rating: 4.4,
        price_range: "$$$",
        amenities: ["WiFi gratis", "Desayuno buffet", "Vista al mar"]
    },
    {
        name: "VIP Hotel Ilo",
        category: "Hotel",
        description: "Servicio exclusivo para quienes buscan lo mejor en su estadía.",
        address: "Ilo, Moquegua",
        phone: "+51 953 001 006",
        image: "/IMG ILO CONECTA/IMG HOSPEDAJE/VIP HOTEL ILO.png",
        rating: 4.7,
        price_range: "$$$",
        amenities: ["WiFi gratis", "Spa", "Servicio a la habitación", "Transporte"]
    }
];

const events = [
    {
        title: "Aniversario de Ilo",
        date: "2025-05-26",
        category: "Celebración",
        description: "Conciertos, deporte y eventos comunitarios por los 55 años de Ilo.",
        location: "Toda la ciudad",
        image: "https://images.unsplash.com/photo-1493225255756-d9584f8606e9?w=800",
        organizer: "Municipalidad de Ilo",
        is_free: true
    },
    {
        title: "Semana Turística de Ilo",
        date: "2025-05-20",
        category: "Turismo",
        description: "Actividades culturales y gastronómicas variadas.",
        location: "Puntos clave de Ilo",
        image: "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=800",
        organizer: "Dircetur Moquegua",
        is_free: true
    },
    {
        title: "Festival de San Pedro",
        date: "2025-06-29",
        category: "Tradición",
        description: "Celebración del patrón de los pescadores con procesión marítima.",
        location: "Muelle artesanal",
        image: "https://images.unsplash.com/photo-1516939884455-1445c8652f83?w=800",
        organizer: "Gremio de pescadores",
        is_free: true
    }
];

const routes = [
    {
        name: "Malecón Costero",
        duration: "2 horas",
        difficulty: "Baja",
        interests: ["Vistas", "Gastronomía"],
        description: "Paseo con vistas impresionantes al mar y acceso a los mejores restaurantes.",
        image: "/IMG ILO CONECTA/IMG LUGARES/MALECON COSTERO.jpg",
        stops: [{ name: "Malecón Costero", type: "Paseo" }],
        total_distance: "2.5 km"
    },
    {
        name: "Circuito de Playas",
        duration: "5 horas",
        difficulty: "Media",
        interests: ["Playa", "Naturaleza"],
        description: "Recorrido por las mejores playas desde Boca del Río hasta Pozo Lisas.",
        image: "/IMG ILO CONECTA/IMG LUGARES/BOCA DEL RÍO.jpg",
        stops: [
            { name: "Boca del Río", type: "Playa" },
            { name: "Pozo Lisas", type: "Playa" }
        ],
        total_distance: "15 km"
    }
];

async function updateContent() {
    console.log('🔄 Iniciando actualización masiva de contenido...');

    try {
        // 1. Limpiar datos antiguos
        console.log('🗑️  Limpiando tablas...');
        await supabase.from('events').delete().neq('id', 0);
        await supabase.from('attractions').delete().neq('id', 0);
        await supabase.from('restaurants').delete().neq('id', 0);
        await supabase.from('hotels').delete().neq('id', 0);
        await supabase.from('routes').delete().neq('id', 0);

        // 2. Insertar Restaurantes
        console.log('🍽️  Insertando restaurantes...');
        const { error: errRest } = await supabase.from('restaurants').insert(restaurants.map(r => ({
            name: r.name,
            description: r.description,
            address: r.address,
            cuisine: r.category,
            rating: r.rating,
            image: r.image,
            openinghours: r.opening_hours,
            pricerange: '$$'
        })));
        if (errRest) throw errRest;

        // 3. Insertar Atractivos
        console.log('⭐  Insertando atractivos...');
        const { error: errAttr } = await supabase.from('attractions').insert(attractions.map(a => ({
            name: a.name,
            category: a.category,
            description: a.description,
            location: a.location,
            image: a.image,
            isfree: a.is_free,
            openinghours: a.opening_hours
        })));
        if (errAttr) throw errAttr;

        // 4. Insertar Hoteles
        console.log('🏨  Insertando hoteles...');
        const { error: errHot } = await supabase.from('hotels').insert(hotels.map(h => ({
            name: h.name,
            description: h.description,
            address: h.address,
            phone: h.phone,
            rating: h.rating,
            image: h.image,
            pricerange: h.price_range,
            amenities: h.amenities,
            category: h.category
        })));
        if (errHot) throw errHot;

        // 5. Insertar Eventos
        console.log('📅  Insertando eventos...');
        const { error: errEv } = await supabase.from('events').insert(events.map(e => ({
            title: e.title,
            date: e.date,
            category: e.category,
            description: e.description,
            location: e.location,
            image: e.image,
            organizer: e.organizer,
            isfree: e.is_free
        })));
        if (errEv) throw errEv;

        // 6. Insertar Rutas
        console.log('🏁  Insertando rutas...');
        const { error: errRoute } = await supabase.from('routes').insert(routes.map(r => ({
            name: r.name,
            duration: r.duration,
            difficulty: r.difficulty,
            interests: r.interests,
            description: r.description,
            image: r.image,
            stops: r.stops,
            totaldistance: r.total_distance
        })));
        if (errRoute) throw errRoute;

        console.log('🎉 Actualización exitosa.');
    } catch (error) {
        console.error('❌ Error actualizando:', error.message);
    }
}

updateContent();
