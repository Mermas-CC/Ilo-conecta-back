-- ==========================================
-- ILOCONECTA: ULTIMATE RECOVERY SCRIPT
-- ==========================================
-- Execute this in the Supabase SQL Editor if data is missing

-- 1. CLEANUP (CRITICAL: Be sure you want to delete current data)
TRUNCATE TABLE reservations CASCADE;
TRUNCATE TABLE tables CASCADE;
TRUNCATE TABLE agencies CASCADE;
TRUNCATE TABLE attractions CASCADE;
TRUNCATE TABLE routes CASCADE;
TRUNCATE TABLE events CASCADE;
TRUNCATE TABLE hotels CASCADE;
TRUNCATE TABLE restaurants CASCADE;

-- 2. RESTAURANTS
INSERT INTO restaurants (id, name, cuisine, description, address, phone, image, rating, openingHours, priceRange, category, location) VALUES
(1, 'Nayar Restaurante', 'Gourmet Peruana', 'Elegante propuesta gastronómica con la mejor vista al mar.', 'Malecón Costanero s/n', '+51 953 654 444', 'https://images.unsplash.com/photo-1551218808-94e220e03496?w=800', 4.8, '11:30 AM - 10:30 PM', '$$$', 'Gastronomía', 'Malecón Center'),
(2, 'Cevichería Puerto Inglés', 'Tradicional Marina', 'El sabor auténtico de la pesca del día.', 'Balneario Puerto Inglés', '+51 953 123 999', 'https://images.unsplash.com/photo-1559339352-11d035aa65de?w=800', 4.9, '10:00 AM - 6:00 PM', '$$', 'Gastronomía', 'Puerto Inglés'),
(3, 'Carbon Y Sal Grill', 'Parrillas & Carnes', 'La mejor sazón en brasas de Ilo.', 'Av. Mariano Lino Urquieta 345', '+51 953 098 765', 'https://images.unsplash.com/photo-1544025162-d76694265947?w=800', 4.3, '12:00 PM - 10:00 PM', '$$', 'Gastronomía', 'Centro'),
(4, 'La Negra Restaurante', 'Cocina de Autor', 'Fusión innovadora rescatando insumos locales.', 'Calle Junín 102', '+51 953 444 333', 'https://images.unsplash.com/photo-1514362545857-3bc16c4c7d1b?w=800', 4.3, '11:00 AM - 4:00 PM', '$$$', 'Gastronomía', 'Centro'),
(5, 'Cevichería Hikary', 'Nikkei & Marina', 'Fusión perfecta entre técnica japonesa y productos del mar.', 'Av. Mariano Lino Urquieta', '+51 953 333 222', 'https://images.unsplash.com/photo-1579584425555-c3ce17fd4351?w=800', 4.7, '11:00 AM - 5:00 PM', '$$', 'Gastronomía', 'Centro'),
(6, 'Café Bohemio', 'Cafetería de Especialidad', 'Postres artesanales y el mejor ambiente.', 'Calle Ayacucho 456', '+51 953 555 444', 'https://images.unsplash.com/photo-1554118811-1e0d58224f24?w=800', 4.6, '8:00 AM - 9:00 PM', '$', 'Gastronomía', 'Centro');

-- 3. HOTELS
INSERT INTO hotels (id, name, description, address, phone, image, rating, priceRange, amenities, rooms, checkIn, checkOut) VALUES
(1, 'InkaOcean Hotel', 'El hotel más exclusivo de Ilo. Vistas panorámicas.', 'Frente al Malecón, Ilo', '+51 953 666 777', 'https://images.unsplash.com/photo-1566073771259-6a8506099945?w=800', 4.9, '$$$', ARRAY['Vista al Mar', 'Terraza Sunset'], 25, '2:00 PM', '11:00 AM'),
(2, 'VIP Hotel Ilo', 'Comodidad y elegancia en el centro financiero.', 'Calle Moquegua 200', '+51 953 111 222', 'https://images.unsplash.com/photo-1542314831-068cd1dbfeeb?w=800', 4.5, '$$', ARRAY['Aire Acondicionado', 'WiFi Alta Velocidad'], 40, '3:00 PM', '12:00 PM'),
(3, 'Señorio Chiribaya', 'Hospitalidad ileña con toques coloniales.', 'Plaza Bolivia, Ilo', '+51 953 333 444', 'https://images.unsplash.com/photo-1520250497591-112f2f40a3f4?w=800', 4.7, '$$', ARRAY['Jardín', 'Terraza', 'Spa'], 15, '1:00 PM', '11:00 AM');

-- 4. ATTRACTIONS
INSERT INTO attractions (id, name, category, description, location, image, qrCode, latitude, longitude, isFree, openingHours) VALUES
(1, 'Glorieta José Gálvez', 'Arquitectura', 'Símbolo de Ilo desde hace más de 100 años.', 'Malecón Costero', 'https://images.unsplash.com/photo-1533093818801-90dd2b6e0a00?w=800', 'QR-GJC-001', -17.6394, -71.3378, true, '24/7'),
(2, 'Balneario Puerto Inglés', 'Playa', 'Pequeña ensenada con aguas cristalinas.', 'Puerto Inglés', 'https://images.unsplash.com/photo-1578070181910-f1e514afdd08?w=800', 'QR-PI-002', -17.6528, -71.3567, true, '6:00 AM - 6:00 PM'),
(3, 'Playa Pozo de Lizas', 'Natural', 'La playa más extensa y popular de Ilo.', 'Costanera Sur KM 142', 'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=800', 'QR-PPL-003', -17.7123, -71.2890, true, '24/7'),
(4, 'Reserva Punta de Coles', 'Fauna', 'Refugio natural de miles de lobos marinos.', 'Punta de Coles', 'https://images.unsplash.com/photo-1590418606746-018840fb9cd0?w=800', 'QR-RPC-005', -17.6600, -71.3700, false, '9:00 AM - 3:00 PM'),
(5, 'Museo Chiribaya', 'Cultural', 'Cultura que domesticó al perro pastor Chiribaya.', 'El Algarrobal', 'https://images.unsplash.com/photo-1518151210857-41724d9c49ca?w=800', 'QR-MCH-006', -17.6500, -71.2500, false, '8:00 AM - 3:30 PM'),
(6, 'Bosque de Piedras', 'Natural', 'Figuras pétreas milenarias en la Quebrada Coloca.', 'Quebrada Coloca', 'https://images.unsplash.com/photo-1500673922987-e212871fec22?w=800', 'QR-BDP-007', -17.6100, -71.2800, true, '24/7'),
(7, 'Playa Pocoma', 'Aventura', 'Aguas turquesas y ruinas arqueológicas.', 'Costanera Norte KM 28', 'https://images.unsplash.com/photo-1502680390469-be75c86b636f?w=800', 'QR-POC-008', -17.4500, -71.4200, true, '24/7');

-- 5. EVENTS
INSERT INTO events (id, title, date, category, description, location, image, organizer, isFree) VALUES
(1, 'Aniversario de Ilo - Festi Ilo', '2025-05-26', 'Celebración', 'Feria gastronómica, conciertos y más.', 'Explanada del Malecón', 'https://images.unsplash.com/photo-1493225255756-d9584f8606e9?w=800', 'Municipalidad de Ilo', true),
(2, 'Día del Pescador (San Pedro)', '2025-06-29', 'Tradición', 'Solemne procesión marítima.', 'Muelle de Ilo', 'https://images.unsplash.com/photo-1534073737927-85f1df904594?w=800', 'Gremio de Pescadores', true);

-- 6. ROUTES
INSERT INTO routes (id, name, duration, difficulty, interests, description, image, stops, totalDistance) VALUES
(1, 'Ilo Histórico y Sabor Marino', '4 horas', 'Baja', ARRAY['Cultura', 'Gastronomía'], 'Historia del puerto con cocina marina.', 'https://images.unsplash.com/photo-1578070181910-f1e514afdd08?w=800', '[{"name": "Glorieta José Gálvez", "type": "Visita"}]'::jsonb, '3.5 km'),
(2, 'Expedición al Norte Salvaje', '6 horas', 'Media', ARRAY['Aventura', 'Naturaleza'], 'Playas turquesas de Pocoma y Wawakiki.', 'https://images.unsplash.com/photo-1502680390469-be75c86b636f?w=800', '[{"name": "Playa Pocoma", "type": "Visita"}]'::jsonb, '33 km');

-- 7. AGENCIES
INSERT INTO agencies (id, name, description, phone, image, services, location) VALUES
(1, 'Ilo Tours & Aventura', 'Avistamiento de fauna mariana.', '+51 953 001 002', 'https://images.unsplash.com/photo-1544620347-c4fd4a3d5957?w=600', ARRAY['Fauna', 'Bote'], 'Malecón Costanero'),
(2, 'Chiribaya Expeditions', 'Viajes culturales al Valle.', '+51 953 003 004', 'https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?w=600', ARRAY['Cultura', 'Historia'], 'Plaza de Armas');

-- 8. TABLES
INSERT INTO tables (id, restaurant_id, table_number, capacity, location, x, y) VALUES
(1, 1, 'M1', 2, 'Ventana Mar', 10, 10),
(2, 1, 'M2', 4, 'Interior VIP', 60, 10);
