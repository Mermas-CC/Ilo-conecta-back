-- 1. Add lat/lng columns to restaurants table
ALTER TABLE public.restaurants 
ADD COLUMN IF NOT EXISTS lat float,
ADD COLUMN IF NOT EXISTS lng float;

-- 2. Update existing restaurants with coordinates (Mexico City locations)
-- La Trattoria Italiana (Near Zocalo)
UPDATE public.restaurants 
SET lat = 19.4326, lng = -99.1332 
WHERE name = 'La Trattoria Italiana';

-- Sushi Zen (Polanco)
UPDATE public.restaurants 
SET lat = 19.4350, lng = -99.1950 
WHERE name = 'Sushi Zen';

-- Add more sample data if needed for testing
-- El Asador Argentino (Condesa)
INSERT INTO public.restaurants (name, cuisine, description, address, phone, image, rating, opening_hours, price_range, lat, lng)
VALUES (
  'El Asador Argentino', 
  'Argentina', 
  'Carnes premium a la parrilla y vinos argentinos seleccionados', 
  'Boulevard Roma 789, Condesa', 
  '+52 55 3456 7890', 
  'https://images.unsplash.com/photo-1544025162-d76694265947?w=600', 
  4.6, 
  '1:00 PM - 11:00 PM', 
  '$$$',
  19.4150,
  -99.1750
);

-- Café Bohemio (Roma Norte)
INSERT INTO public.restaurants (name, cuisine, description, address, phone, image, rating, opening_hours, price_range, lat, lng)
VALUES (
  'Café Bohemio', 
  'Café & Brunch', 
  'Brunch todo el día, café de especialidad y postres caseros', 
  'Calle Insurgentes 321, Roma Norte', 
  '+52 55 4567 8901', 
  'https://images.unsplash.com/photo-1559339352-11d035aa65de?w=600', 
  4.3, 
  '8:00 AM - 6:00 PM', 
  '$$',
  19.4200,
  -99.1650
);
