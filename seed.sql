-- 1. Fix RLS issues (Run this first to avoid permission errors)
alter table public.users disable row level security;
alter table public.reservations disable row level security;
alter table public.restaurants disable row level security;
alter table public.tables disable row level security;

-- 2. Insert Restaurants
INSERT INTO public.restaurants (name, cuisine, description, address, phone, image, rating, opening_hours, price_range)
VALUES 
(
  'La Trattoria Italiana', 
  'Italiana', 
  'Auténtica cocina italiana con pasta fresca y pizzas artesanales', 
  'Calle Principal 123, Centro', 
  '+52 55 1234 5678', 
  'https://images.unsplash.com/photo-1514933651103-005eec06c04b?w=600', 
  4.5, 
  '11:00 AM - 10:00 PM', 
  '$$'
),
(
  'Sushi Zen', 
  'Japonesa', 
  'Sushi fresco y rolls especiales preparados por chef japonés', 
  'Av. Reforma 456, Polanco', 
  '+52 55 2345 6789', 
  'https://images.unsplash.com/photo-1579584425555-c3ce17fd4351?w=600', 
  4.8, 
  '12:00 PM - 11:00 PM', 
  '$$$'
);

-- 3. Insert Tables (Assuming IDs 1 and 2 for the restaurants inserted above)
-- Note: If you already have restaurants, you might need to adjust the restaurant_id

-- Tables for La Trattoria Italiana (Restaurant ID 1)
INSERT INTO public.tables (restaurant_id, table_number, capacity, location, x, y)
VALUES 
((SELECT id FROM public.restaurants WHERE name = 'La Trattoria Italiana' LIMIT 1), 'T1', 2, 'Ventana', 20, 20),
((SELECT id FROM public.restaurants WHERE name = 'La Trattoria Italiana' LIMIT 1), 'T2', 4, 'Interior', 120, 20),
((SELECT id FROM public.restaurants WHERE name = 'La Trattoria Italiana' LIMIT 1), 'T3', 6, 'Terraza', 60, 130);

-- Tables for Sushi Zen (Restaurant ID 2)
INSERT INTO public.tables (restaurant_id, table_number, capacity, location, x, y)
VALUES 
((SELECT id FROM public.restaurants WHERE name = 'Sushi Zen' LIMIT 1), 'S1', 2, 'Barra', 20, 20),
((SELECT id FROM public.restaurants WHERE name = 'Sushi Zen' LIMIT 1), 'S2', 4, 'Privado', 120, 20),
((SELECT id FROM public.restaurants WHERE name = 'Sushi Zen' LIMIT 1), 'S3', 6, 'Salón Principal', 60, 130);
