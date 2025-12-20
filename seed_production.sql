-- =============================================================
-- ILO CONECTA: SCRIPT DE ACTUALIZACIÓN DE CONTENIDO REAL
-- =============================================================
-- Instrucciones: Copia y pega este contenido en el Editor SQL de Supabase.
-- Este script limpia las tablas actuales e inserta el contenido oficial.

-- 1. LIMPIEZA DE DATOS EXISTENTES (CASCADE asegura borrar dependencias como mesas/reservas)
TRUNCATE TABLE public.reservations CASCADE;
TRUNCATE TABLE public.tables CASCADE;
TRUNCATE TABLE public.routes CASCADE;
TRUNCATE TABLE public.attractions CASCADE;
TRUNCATE TABLE public.events CASCADE;
TRUNCATE TABLE public.hotels CASCADE;
TRUNCATE TABLE public.agencies CASCADE;
TRUNCATE TABLE public.restaurants CASCADE;

-- 2. RESTAURANTES
INSERT INTO public.restaurants (name, cuisine, description, address, phone, image, rating, openingHours, priceRange, category, location) VALUES
('El Corsario Cevicheria Restaurant', 'Marina', 'Especialidad en comida marina y ceviches frescos frente al mar.', 'Ilo, Moquegua', '+51 9XX XXX XXX', 'https://images.unsplash.com/photo-1559339352-11d035aa65de?w=800', 4.5, '10:00 AM - 5:00 PM', '$$', 'Gastronomía', 'Puerto'),
('Panchito''s', 'Regional', 'Tradicional restaurante con excelente ambiente y variedad de platos.', 'Av. La Costanera, Ilo', '+51 9XX XXX XXX', 'https://images.unsplash.com/photo-1555939594-58d7cb561ad1?w=800', 4.2, '12:00 PM - 10:00 PM', '$$', 'Gastronomía', 'Costanera'),
('Cevichería El Cracken', 'Marina', 'Sabores del mar intensos y frescos en el puerto de Ilo.', 'Ilo, Moquegua', '+51 9XX XXX XXX', 'https://images.unsplash.com/photo-1563379091339-03b21bc4a6f8?w=800', 4.6, '11:00 AM - 6:00 PM', '$$', 'Gastronomía', 'Puerto'),
('El Dorado Restaurante', 'Criolla', 'Cocina variada con platos típicos y atención personalizada.', 'Ilo, Centro', '+51 9XX XXX XXX', 'https://images.unsplash.com/photo-1514362545857-3bc16c4c7d1b?w=800', 4.3, '11:30 AM - 9:00 PM', '$$', 'Gastronomía', 'Centro'),
('Cevicheria el manglar', 'Marina', 'Ceviches y mariscos con el toque secreto del norte.', 'Ilo, Moquegua', '+51 9XX XXX XXX', 'https://images.unsplash.com/photo-1512132411229-c30391241dd8?w=800', 4.4, '10:30 AM - 5:30 PM', '$$', 'Gastronomía', 'Puerto'),
('El Tablón - Ilo', 'Parrilla', 'Parrillas y pollos a la brasa de calidad reconocida.', 'Callao 322, Ilo', '+51 9XX XXX XXX', 'https://images.unsplash.com/photo-1544025162-d76694265947?w=800', 4.1, '12:00 PM - 11:30 PM', '$$', 'Gastronomía', 'Centro'),
('Tsunami Sushi Fusión Ilo', 'Nikkei', 'Fusión nikkei creativa con los mejores productos marinos de Ilo.', 'Ilo, Moquegua', '+51 9XX XXX XXX', 'https://images.unsplash.com/photo-1579584425555-c3ce17fd4351?w=800', 4.7, '12:30 PM - 10:30 PM', '$$', 'Gastronomía', 'Centro'),
('Restaurante Amar', 'Gourmet', 'Cocina de autor inspirada en nuestro amor por el mar.', 'Urb. Ilo', '+51 9XX XXX XXX', 'https://images.unsplash.com/photo-1551218808-94e220e03496?w=800', 4.8, '12:00 PM - 10:00 PM', '$$$', 'Gastronomía', 'Urb. Ilo'),
('Polleria El Gustazo', 'Pollería', 'El mejor sabor en pollos a la brasa y complementos tradicionales.', 'Ilo, Moquegua', '+51 9XX XXX XXX', 'https://images.unsplash.com/photo-1567622646622-4a089b09659b?w=800', 4.0, '5:00 PM - 11:00 PM', '$', 'Gastronomía', 'Cercado');

-- 3. ATRACTIVOS (PLAYAS Y LUGARES TURÍSTICOS)
INSERT INTO public.attractions (name, category, description, location, image, qrCode, isFree, openingHours) VALUES
('Playa Boca del Río', 'Playa', 'La más popular, con paseo costero y servicios para el turista.', 'Ilo, Cercado', 'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=800', 'QR-BDR', true, '24/7'),
('Playa Pozo Lizas', 'Playa', 'Arena fina y aguas tranquilas, ideal para familias.', 'Costanera Sur', 'https://images.unsplash.com/photo-1519046904884-53103b34b206?w=800', 'QR-PPL', true, '24/7'),
('Puerto Inglés', 'Playa', 'Muy concurrida, excelente vista y formaciones rocosas únicas.', 'Sur de Ilo', 'https://images.unsplash.com/photo-1578070181910-f1e514afdd08?w=800', 'QR-PI', true, '24/7'),
('Playa Tres Hermanas', 'Playa', 'Pequeña, tranquila y perfecta para el relax total.', 'Circuito de playas', 'https://images.unsplash.com/photo-1502680390469-be75c86b636f?w=800', 'QR-3H', true, '24/7'),
('Playa Wawakiki', 'Playa', 'Menos conocida, ambiente relajado y natural.', 'Pampa de Coles', 'https://images.unsplash.com/photo-1520942702018-0862200e6873?w=800', 'QR-WWK', true, '24/7'),
('La Glorieta José Gálvez', 'Arquitectura', 'Ícono histórico frente al muelle artesanal, símbolo de Ilo.', 'Malecón Costero', 'https://images.unsplash.com/photo-1533093818801-90dd2b6e0a00?w=800', 'QR-GJC', true, '24/7'),
('Muelle Fiscal', 'Cultural', 'Muelle tradicional, abierto las 24 horas para caminatas.', 'Frente a Plaza de Armas', 'https://images.unsplash.com/photo-1534073737927-85f1df904594?w=800', 'QR-MF', true, '24/7'),
('Mirador de lobos y pelícanos', 'Natural', 'Punto estratégico para la observación de fauna marina.', 'Malecón Sur', 'https://images.unsplash.com/photo-1590418606746-018840fb9cd0?w=800', 'QR-MLB', true, '24/7'),
('Plaza de Armas de Ilo', 'Plaza', 'Centro principal de la ciudad, con hermosa vegetación.', 'Centro de Ilo', 'https://images.unsplash.com/photo-1531956102140-52261944510b?w=800', 'QR-PDA', true, '24/7'),
('Anfiteatro De Ilo', 'Cultural', 'Espacio cultural y recreativo para eventos locales.', 'Malecón Costero', 'https://images.unsplash.com/photo-1514306191717-452ec28c7814?w=800', 'QR-ANF', true, 'Variable'),
('Malecón Costero', 'Recreativo', 'Extenso espacio costero con ambiente turístico y recreativo.', 'Borde costero de Ilo', 'https://images.unsplash.com/photo-1493246318656-5bbd4fcf53b5?w=800', 'QR-MC', true, '24/7'),
('Reserva Nacional Punta Coles', 'Natural', 'Área protegida con gran diversidad de fauna marina.', 'Punta de Coles', 'https://images.unsplash.com/photo-1518151210857-41724d9c49ca?w=800', 'QR-RPC', false, '9:00 AM - 3:00 PM'),
('Mercado Central', 'Experiencia', 'Vida local y productos frescos del puerto.', 'Centro de Ilo', 'https://images.unsplash.com/photo-1533900298318-6b8da08a523e?w=800', 'QR-MEC', true, '6:00 AM - 6:00 PM');

-- 4. EVENTOS
INSERT INTO public.events (title, date, category, description, location, image, organizer, isFree) VALUES
('Aniversario de Ilo', '2025-05-26', 'Celebración', 'Conciertos, deporte y eventos comunitarios por los 55 años de Ilo.', 'Toda la ciudad', 'https://images.unsplash.com/photo-1493225255756-d9584f8606e9?w=800', 'Municipalidad de Ilo', true),
('Semana Turística de Ilo', '2025-05-20', 'Turismo', 'Actividades culturales y gastronómicas variadas.', 'Puntos clave de Ilo', 'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=800', 'Dircetur Moquegua', true),
('Festival de San Pedro', '2025-06-29', 'Tradición', 'Celebración del patrón de los pescadores con procesión marítima.', 'Muelle artesanal', 'https://images.unsplash.com/photo-1516939884455-1445c8652f83?w=800', 'Gremio de pescadores', true);

-- 5. RUTAS
INSERT INTO public.routes (name, duration, difficulty, interests, description, image, stops, totalDistance) VALUES
('Malecón Costero', '2 horas', 'Baja', ARRAY['Vistas', 'Gastronomía'], 'Paseo con vistas impresionantes al mar y acceso a los mejores restaurantes.', 'https://images.unsplash.com/photo-1493246318656-5bbd4fcf53b5?w=800', '[{"name": "Malecón Costero", "type": "Paseo"}]'::jsonb, '2.5 km'),
('Circuito de Playas', '5 horas', 'Media', ARRAY['Playa', 'Naturaleza'], 'Recorrido por las mejores playas desde Boca del Río hasta Pozo Lizas.', 'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=800', '[{"name": "Boca del Río", "type": "Playa"}, {"name": "Pozo Lizas", "type": "Playa"}]'::jsonb, '15 km');

-- 6. ASISTENCIA TURÍSTICA (COMO AGENCIAS)
INSERT INTO public.agencies (name, description, phone, image, services, location) VALUES
('iPerú / PromPerú', 'Asistencia oficial al turista y promoción de destinos.', '+51 1 5748000', 'https://images.unsplash.com/photo-1454165833767-1306d644633b?w=600', ARRAY['Asistencia', 'Información'], 'Caseta Municipal'),
('Policía Nacional de Turismo', 'Seguridad y apoyo especializado para el visitante.', '+51 9XX XXX XXX', 'https://images.unsplash.com/photo-1589829545856-d10d557cf95f?w=600', ARRAY['Seguridad', 'Apoyo'], 'Comisaría de Ilo'),
('Oficina de Turismo - MPI', 'Información local y coordinación de eventos turísticos.', '+51 9XX XXX XXX', 'https://images.unsplash.com/photo-1517048676732-d65bc937f952?w=600', ARRAY['Información Local', 'Eventos'], 'Municipalidad de Ilo');

-- 7. HOTELES (MANTENER EJEMPLOS POR DEFECTO PERO LIMPIOS)
INSERT INTO public.hotels (name, description, address, phone, image, rating, priceRange, amenities, rooms, checkIn, checkOut) VALUES
('InkaOcean Hotel', 'Residencia premium frente al mar con todas las comodidades.', 'Malecón Costanero KM 2', '+51 9XX XXX XXX', 'https://images.unsplash.com/photo-1566073771259-6a8506099945?w=800', 4.9, '$$$', ARRAY['WiFi', 'Piscina', 'Vista al Mar'], 30, '2:00 PM', '11:00 AM'),
('VIP Hotel Ilo', 'Hotel ejecutivo en el centro de la ciudad.', 'Calle Moquegua 123', '+51 9XX XXX XXX', 'https://images.unsplash.com/photo-1542314831-068cd1dbfeeb?w=800', 4.5, '$$', ARRAY['WiFi', 'Cerca al Centro', 'Desayunó'], 25, '2:00 PM', '12:00 PM');
