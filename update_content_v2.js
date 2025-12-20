const supabase = require('./supabaseClient');

const restaurants = [
    {
        name: "El Corsario Cevicheria Restaurant",
        description: "Especialidad en comida marina y ceviches frescos frente al mar.",
        address: "Ilo, Moquegua",
        category: "Mariscos",
        rating: 4.5,
        image: "https://images.unsplash.com/photo-1559339352-11d035aa65de?w=800",
        opening_hours: "10:00 AM - 5:00 PM"
    },
    {
        name: "Panchito's",
        description: "Tradicional restaurante con excelente ambiente y variedad de platos.",
        address: "Av. La Costanera, Ilo",
        category: "Gastronomía",
        rating: 4.2,
        image: "https://images.unsplash.com/photo-1555939594-58d7cb561ad1?w=800",
        opening_hours: "12:00 PM - 10:00 PM"
    },
    {
        name: "Cevichería El Cracken",
        description: "Sabores del mar intensos y frescos en el puerto de Ilo.",
        address: "Ilo, Moquegua",
        category: "Mariscos",
        rating: 4.6,
        image: "https://images.unsplash.com/photo-1563379091339-03b21bc4a6f8?w=800",
        opening_hours: "11:00 AM - 6:00 PM"
    },
    {
        name: "El Dorado Restaurante",
        description: "Cocina variada con platos típicos y atención personalizada.",
        address: "Ilo, Centro",
        category: "Gastronomía",
        rating: 4.3,
        image: "https://images.unsplash.com/photo-1514362545857-3bc16c4c7d1b?w=800",
        opening_hours: "11:30 AM - 9:00 PM"
    },
    {
        name: "Cevicheria el manglar",
        description: "Ceviches y mariscos con el toque secreto del norte.",
        address: "Ilo, Moquegua",
        category: "Mariscos",
        rating: 4.4,
        image: "https://images.unsplash.com/photo-1512132411229-c30391241dd8?w=800",
        opening_hours: "10:30 AM - 5:30 PM"
    },
    {
        name: "El Tablón - Ilo",
        description: "Parrillas y pollos a la brasa de calidad reconocida.",
        address: "Callao 322, Ilo",
        category: "Parrilla",
        rating: 4.1,
        image: "https://images.unsplash.com/photo-1544025162-d76694265947?w=800",
        opening_hours: "12:00 PM - 11:30 PM"
    },
    {
        name: "Tsunami Sushi Fusión Ilo",
        description: "Fusión nikkei creativa con los mejores productos marinos de Ilo.",
        address: "Ilo, Moquegua",
        category: "Nikkei",
        rating: 4.7,
        image: "https://images.unsplash.com/photo-1579584425555-c3ce17fd4351?w=800",
        opening_hours: "12:30 PM - 10:30 PM"
    },
    {
        name: "Restaurante Amar",
        description: "Cocina de autor inspirada en nuestro amor por el mar.",
        address: "Urb. Ilo",
        category: "Gourmet",
        rating: 4.8,
        image: "https://images.unsplash.com/photo-1551218808-94e220e03496?w=800",
        opening_hours: "12:00 PM - 10:00 PM"
    },
    {
        name: "Polleria El Gustazo",
        description: "El mejor sabor en pollos a la brasa y complementos tradicionales.",
        address: "Ilo, Moquegua",
        category: "Pollería",
        rating: 4.0,
        image: "https://images.unsplash.com/photo-1567622646622-4a089b09659b?w=800",
        opening_hours: "5:00 PM - 11:00 PM"
    }
];

const attractions = [
    {
        name: "Playa Boca del Río",
        category: "Playa",
        description: "La más popular, con paseo costero y servicios para el turista.",
        location: "Ilo, Cercado",
        image: "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=800",
        is_free: true,
        opening_hours: "24/7"
    },
    {
        name: "Playa Pozo Lizas",
        category: "Playa",
        description: "Arena fina y aguas tranquilas, ideal para familias.",
        location: "Costanera Sur",
        image: "https://images.unsplash.com/photo-1519046904884-53103b34b206?w=800",
        is_free: true,
        opening_hours: "24/7"
    },
    {
        name: "Puerto Inglés",
        category: "Playa",
        description: "Muy concurrida, excelente vista y formaciones rocosas únicas.",
        location: "Sur de Ilo",
        image: "https://images.unsplash.com/photo-1578070181910-f1e514afdd08?w=800",
        is_free: true,
        opening_hours: "24/7"
    },
    {
        name: "Tres Hermanas",
        category: "Playa",
        description: "Pequeña, tranquila y perfecta para el relax total.",
        location: "Circuito de playas",
        image: "https://images.unsplash.com/photo-1502680390469-be75c86b636f?w=800",
        is_free: true,
        opening_hours: "24/7"
    },
    {
        name: "Playa Wawakiki",
        category: "Playa",
        description: "Menos conocida, ambiente relajado y natural.",
        location: "Pampa de Coles",
        image: "https://images.unsplash.com/photo-1520942702018-0862200e6873?w=800",
        is_free: true,
        opening_hours: "24/7"
    },
    {
        name: "La Glorieta José Gálvez",
        category: "Arquitectura",
        description: "Ícono histórico frente al muelle artesanal, símbolo de Ilo.",
        location: "Malecón Costero",
        image: "https://images.unsplash.com/photo-1533093818801-90dd2b6e0a00?w=800",
        is_free: true,
        opening_hours: "24/7"
    },
    {
        name: "Muelle Fiscal",
        category: "Cultural",
        description: "Muelle tradicional, abierto las 24 horas para caminatas.",
        location: "Frente a Plaza de Armas",
        image: "https://images.unsplash.com/photo-1534073737927-85f1df904594?w=800",
        is_free: true,
        opening_hours: "24/7"
    },
    {
        name: "Mirador de lobos y pelícanos",
        category: "Natural",
        description: "Punto estratégico para la observación de fauna marina.",
        location: "Malecón Sur",
        image: "https://images.unsplash.com/photo-1590418606746-018840fb9cd0?w=800",
        is_free: true,
        opening_hours: "24/7"
    },
    {
        name: "Plaza de Armas de Ilo",
        category: "Plaza",
        description: "Centro principal de la ciudad, con hermosa vegetación.",
        location: "Centro de llo",
        image: "https://images.unsplash.com/photo-1531956102140-52261944510b?w=800",
        is_free: true,
        opening_hours: "24/7"
    },
    {
        name: "Anfiteatro De Ilo",
        category: "Cultural",
        description: "Espacio cultural y recreativo para eventos locales.",
        location: "Malecón Costero",
        image: "https://images.unsplash.com/photo-1514306191717-452ec28c7814?w=800",
        is_free: true,
        opening_hours: "Variable"
    },
    {
        name: "Malecón Costero",
        category: "Recreativo",
        description: "Extenso espacio costero con ambiente turístico y recreativo.",
        location: "Borde costero de Ilo",
        image: "https://images.unsplash.com/photo-1493246318656-5bbd4fcf53b5?w=800",
        is_free: true,
        opening_hours: "24/7"
    },
    {
        name: "Reserva Nacional Punta Coles",
        category: "Natural",
        description: "Área protegida con gran diversidad de fauna marina.",
        location: "Punta de Coles",
        image: "https://images.unsplash.com/photo-1518151210857-41724d9c49ca?w=800",
        is_free: false,
        opening_hours: "9:00 AM - 3:00 PM"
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

async function updateContent() {
    console.log('🔄 Iniciando actualización masiva de contenido...');

    try {
        // 1. Limpiar datos antiguos (Opcional, pero recomendado para consistencia)
        console.log('🗑️  Limpiando tablas...');
        await supabase.from('events').delete().neq('id', 0);
        await supabase.from('attractions').delete().neq('id', 0);
        await supabase.from('restaurants').delete().neq('id', 0);

        // 2. Insertar Restaurantes
        console.log('🍽️  Insertando restaurantes...');
        const { error: errRest } = await supabase.from('restaurants').insert(restaurants.map(r => ({
            name: r.name,
            description: r.description,
            address: r.address,
            cuisine: r.category,
            rating: r.rating,
            image: r.image,
            opening_hours: r.opening_hours,
            price_range: '$$'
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
            is_free: a.is_free,
            opening_hours: a.opening_hours
        })));
        if (errAttr) throw errAttr;

        // 4. Insertar Eventos
        console.log('📅  Insertando eventos...');
        const { error: errEv } = await supabase.from('events').insert(events);
        if (errEv) throw errEv;

        console.log('🎉 Actualización exitosa.');
    } catch (error) {
        console.error('❌ Error actualizando:', error.message);
    }
}

updateContent();
