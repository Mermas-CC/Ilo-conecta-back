const supabase = require('./supabaseClient');

const restaurants = [
    {
        name: "Restaurante Amar - Amor Marino y Criollo",
        description: "Especialidad en pescados, mariscos y comida criolla. Un lugar acogedor para disfrutar de la mejor sazón de Ilo.",
        address: "Urb, Ilo 18601",
        lat: -17.63214147729784,
        lng: -71.34199886487423,
        category: "Mariscos",
        rating: 4.4,
        reviews: 265,
        image: "https://scontent.ftcq3-1.fna.fbcdn.net/v/t39.30808-6/489733776_1152640093540051_1982729693593757243_n.jpg?_nc_cat=107&ccb=1-7&_nc_sid=cc71e4&_nc_eui2=AeGZJUtS7u_0kGrUahfXbErsAAW2-9aIuaoABbb71oi5qo79LlAGYXZb21VbixZz91R-Bns395GD7ljLpfV93lUg&_nc_ohc=vSvprpawPpMQ7kNvwF68HED&_nc_oc=AdluptI-zTOlEbwlg52sCJQrf7ErWYb8qDNv7MUV-Kycu32YyqNFBwRrYPF99iiExlQRFlNoNZEsI29LeY65vFpW&_nc_zt=23&_nc_ht=scontent.ftcq3-1.fna&_nc_gid=42854SfzLrIw64znJ3jw_A&oh=00_Afmybtd_AlpTfAMXxB0_TAoIFW7JusF2yMpptUpx50iuVA&oe=6948DA20",
        opening_hours: "11:00 AM - 10:30 PM"
    },
    {
        name: "El Tablón - Ilo",
        description: "Famoso por sus pollos a la brasa y parrillas. Un ambiente moderno y familiar en el corazón de Ilo.",
        address: "Callao 322, Ilo 18601",
        lat: -17.64645359349507,
        lng: -71.34553296581036,
        category: "Parrilla",
        rating: 3.7,
        reviews: 1027,
        image: "https://scontent.ftcq3-1.fna.fbcdn.net/v/t39.30808-6/419869029_393118053077147_3803691487984222892_n.jpg?_nc_cat=109&ccb=1-7&_nc_sid=6ee11a&_nc_eui2=AeEeQICuysE6Q_yVdapkr09y8ZpcKpJNp0Lxmlwqkk2nQg2DSeX3IbqLvgJLwHdQT7FBmQ3lloIIzD3NY1_lJMwk&_nc_ohc=HwlFJzPpYq8Q7kNvwErhSpj&_nc_oc=AdmhrjJ2firbmDqmnAwz29534JA-wfQr2UzdB3ZTEc_DkM25GQLcRb36wceMEextXgwBsJ-faoyCWuigp0nbJHoV&_nc_zt=23&_nc_ht=scontent.ftcq3-1.fna&_nc_gid=TNXHy87xcX_tFe3AAGonug&oh=00_AfmRF_tIwOhxIs0XTM0r62W8CrTfok57KpYyYli_OnBbPA&oe=6948E966",
        opening_hours: "Abierto 24 horas"
    },
    {
        name: "La Lecheria",
        description: "Cafetería y postres. El lugar ideal para un desayuno, un café por la tarde o un antojo dulce.",
        address: "Av. La Costanera, Ilo 18601",
        lat: -17.631347477026885,
        lng: -71.34223050663377,
        category: "Cafetería",
        rating: 3.6,
        reviews: 40,
        image: "https://scontent.ftcq3-1.fna.fbcdn.net/v/t39.30808-6/594549662_1156758023322252_4305609242726279692_n.jpg?stp=cp6_dst-jpg_tt6&_nc_cat=104&ccb=1-7&_nc_sid=6ee11a&_nc_eui2=AeGcdK-2MxXozQrbB8e9sOf_aeoFCC6MKp1p6gUILowqnSYo1vPWtig7FxUmgp7WKL4nVKMPsa_9psuOw2FC48XY&_nc_ohc=3QFoTkJ0OPcQ7kNvwHpBgtr&_nc_oc=AdmDusioSKMnHGcaEKbRJH4y3bbQ2zsEDPztcsmr3M6Cbcq5EeVn6Fy-Bli7poNi2vslK4auGsUe1AU48wYmi8R1&_nc_zt=23&_nc_ht=scontent.ftcq3-1.fna&_nc_gid=pPn79AKIkX5YekK7mY3Amw&oh=00_AfmBnbbXQVmybQpOYfh2lWydcyAriYMcY7ntoUwgGFhwzA&oe=6948EAB4",
        opening_hours: "8:00 AM - 9:00 PM"
    },
    {
        name: "Panchito’s Grill & Bar",
        description: "Grill & Bar con excelente ambiente frente al mar. Hamburguesas, tragos y buena música.",
        address: "Av. La Costanera, Ilo 18601",
        lat: -17.631024886522177,
        lng: -71.34216421616604,
        category: "Bar & Grill",
        rating: 4.1,
        reviews: 92,
        image: "https://scontent.ftcq3-1.fna.fbcdn.net/v/t39.30808-6/559370346_811804528103880_5971112800277733072_n.jpg?_nc_cat=110&ccb=1-7&_nc_sid=cc71e4&_nc_eui2=AeGwY-9QdXt-5h9rjQw2i2PThL2l5B7XRqaEvaXkHtdGpkKVyE8vKAO9o_rUyvoscdBKnhtUKF4g1_7p3LrsPncH&_nc_ohc=Zw9ru6n2aZAQ7kNvwGEaPM7&_nc_oc=AdlWbFlolEYMbz533qZQ2GxLnR5KFuKVISZlb171hXkJ_DCgr2ZHVHFq5vl8Re_LW0EgZMgfzOTn3elxcip9yx7M&_nc_zt=23&_nc_ht=scontent.ftcq3-1.fna&_nc_gid=mIG2JHsd8zEvrDAj_n4NfA&oh=00_AflCbTRv9g1tM4Wp90yyzMNN9hNUtqCC3i7L2Gqc73_4zw&oe=6948FFE2",
        opening_hours: "12:00 PM - 9:30 PM"
    }
];

const defaultTables = [
    { table_number: '1', capacity: 2, x: 50, y: 50 },
    { table_number: '2', capacity: 2, x: 150, y: 50 },
    { table_number: '3', capacity: 4, x: 50, y: 150 },
    { table_number: '4', capacity: 4, x: 150, y: 150 },
    { table_number: '5', capacity: 6, x: 250, y: 100 },
    { table_number: '6', capacity: 2, x: 350, y: 50 },
    { table_number: '7', capacity: 4, x: 350, y: 150 },
];

async function updateRestaurants() {
    console.log('🔄 Iniciando actualización de restaurantes...');

    try {
        // 1. Delete existing data (Order matters due to FKs)
        console.log('🗑️  Eliminando datos antiguos...');

        const { error: errReservations } = await supabase.from('reservations').delete().neq('id', 0);
        if (errReservations) throw errReservations;

        const { error: errTables } = await supabase.from('tables').delete().neq('id', 0);
        if (errTables) throw errTables;

        const { error: errRestaurants } = await supabase.from('restaurants').delete().neq('id', 0);
        if (errRestaurants) throw errRestaurants;

        console.log('✅ Datos antiguos eliminados.');

        // 2. Insert new restaurants
        console.log('Inserting new restaurants...');
        for (const r of restaurants) {
            const { data: newRestaurant, error: errInsert } = await supabase
                .from('restaurants')
                .insert([{
                    name: r.name,
                    description: r.description,
                    address: r.address,
                    lat: r.lat,
                    lng: r.lng,
                    cuisine: r.category, // Map category to cuisine
                    rating: r.rating,
                    // reviews: r.reviews, // Removed reviews
                    image: r.image,
                    opening_hours: r.opening_hours
                }])
                .select()
                .single();

            if (errInsert) {
                console.error(`❌ Error insertando ${r.name}:`, errInsert.message);
                continue;
            }

            console.log(`✅ Restaurante creado: ${newRestaurant.name}`);

            // 3. Insert tables for this restaurant
            const tablesWithId = defaultTables.map(t => ({
                ...t,
                restaurant_id: newRestaurant.id
                // is_available: true // Removed
            }));

            const { error: errTablesInsert } = await supabase
                .from('tables')
                .insert(tablesWithId);

            if (errTablesInsert) {
                console.error(`❌ Error insertando mesas para ${newRestaurant.name}:`, errTablesInsert.message);
            } else {
                console.log(`   └─ ✅ ${defaultTables.length} mesas agregadas.`);
            }
        }

        console.log('🎉 ¡Actualización completada con éxito!');

    } catch (error) {
        console.error('❌ Error fatal:', error.message);
    }
}

updateRestaurants();
