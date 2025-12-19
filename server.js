const express = require('express');
const cors = require('cors');
const bodyParser = require('body-parser');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const helmet = require('helmet');
const compression = require('compression');
const morgan = require('morgan');
const rateLimit = require('express-rate-limit');
const supabase = require('./supabaseClient');
require('dotenv').config();

const app = express();
const PORT = process.env.PORT || 3001;
const SALT_ROUNDS = parseInt(process.env.SALT_ROUNDS) || 10;
const SECRET_KEY = process.env.JWT_SECRET || 'your_super_secret_key_development_only';

// Middlewares de Seguridad y Producción
app.use(helmet());
app.use(compression());
app.use(morgan('dev'));
app.use(cors());
app.use(bodyParser.json());

// Rate Limiting para evitar abusos
const limiter = rateLimit({
  windowMs: 15 * 60 * 1000, // 15 minutos
  max: 100, // Limitar cada IP a 100 peticiones por ventana
  message: { error: 'Demasiadas peticiones desde esta IP, por favor intenta de nuevo más tarde.' }
});
app.use('/api/', limiter);

// POST /api/auth/register - Register a new user
app.post('/api/auth/register', async (req, res) => {
  try {
    const { name, email, password } = req.body;

    if (!name || !email || !password) {
      return res.status(400).json({ error: 'Nombre, email y contraseña son requeridos' });
    }

    // Check if user exists
    const { data: existingUser } = await supabase
      .from('users')
      .select('email')
      .eq('email', email)
      .single();

    if (existingUser) {
      return res.status(409).json({ error: 'El email ya está registrado' });
    }

    const hashedPassword = await bcrypt.hash(password, SALT_ROUNDS);

    const { error } = await supabase
      .from('users')
      .insert([{ name, email, password: hashedPassword }]);

    if (error) throw error;

    res.status(201).json({ message: 'Usuario registrado exitosamente' });
  } catch (error) {
    console.error('Error en el registro:', error);
    res.status(500).json({ error: 'Error al registrar usuario' });
  }
});

// POST /api/auth/login - Login a user
app.post('/api/auth/login', async (req, res) => {
  try {
    const { email, password } = req.body;

    if (!email || !password) {
      return res.status(400).json({ error: 'Email y contraseña son requeridos' });
    }

    const { data: user, error } = await supabase
      .from('users')
      .select('*')
      .eq('email', email)
      .single();

    if (error || !user) {
      return res.status(401).json({ error: 'Credenciales inválidas' });
    }

    const isPasswordValid = await bcrypt.compare(password, user.password);

    if (!isPasswordValid) {
      return res.status(401).json({ error: 'Credenciales inválidas' });
    }

    const token = jwt.sign(
      { id: user.id, email: user.email, name: user.name },
      SECRET_KEY,
      { expiresIn: '1h' }
    );

    res.json({
      message: 'Login exitoso',
      token,
      user: { id: user.id, email: user.email, name: user.name },
    });
  } catch (error) {
    console.error('Error en el login:', error);
    res.status(500).json({ error: 'Error al iniciar sesión' });
  }
});

// Middleware to verify JWT
function authenticateToken(req, res, next) {
  const authHeader = req.headers['authorization'];
  const token = authHeader && authHeader.split(' ')[1];

  if (token == null) {
    return res.status(401).json({ error: 'Token no proporcionado' });
  }

  jwt.verify(token, SECRET_KEY, (err, user) => {
    if (err) {
      return res.status(403).json({ error: 'Token inválido' });
    }
    req.user = user;
    next();
  });
}

// GET /api/restaurants - Get all restaurants
app.get('/api/restaurants', async (req, res) => {
  try {
    const { data: restaurants, error } = await supabase
      .from('restaurants')
      .select('*');

    if (error) throw error;
    res.json(restaurants);
  } catch (error) {
    res.status(500).json({ error: 'Error al obtener restaurantes' });
  }
});

// GET /api/restaurants/:id - Get restaurant by ID
app.get('/api/restaurants/:id', async (req, res) => {
  try {
    const { data: restaurant, error } = await supabase
      .from('restaurants')
      .select(`
        *,
        tables (*)
      `)
      .eq('id', req.params.id)
      .single();

    if (error || !restaurant) {
      return res.status(404).json({ error: 'Restaurante no encontrado' });
    }

    res.json(restaurant);
  } catch (error) {
    res.status(500).json({ error: 'Error al obtener restaurante' });
  }
});

// GET /api/search/availability - Search available tables across all restaurants
app.get('/api/search/availability', async (req, res) => {
  try {
    const { date, time, guests } = req.query;

    if (!date || !time || !guests) {
      return res.status(400).json({ error: 'Faltan parámetros: date, time, guests' });
    }

    // 1. Get all restaurants
    const { data: restaurants, error: rError } = await supabase
      .from('restaurants')
      .select('*');

    if (rError) throw rError;

    // 2. Get all tables with enough capacity
    const { data: tables, error: tError } = await supabase
      .from('tables')
      .select('*')
      .gte('capacity', parseInt(guests));

    if (tError) throw tError;

    // 3. Get all reservations for this date/time
    const { data: reservations, error: resError } = await supabase
      .from('reservations')
      .select('table_id')
      .eq('date', date)
      .eq('time', time);

    if (resError) throw resError;

    const reservedTableIds = new Set(reservations.map(r => r.table_id));

    // 4. Match restaurants with available tables
    const results = restaurants.map(restaurant => {
      const restaurantTables = tables.filter(t => t.restaurant_id === restaurant.id);
      const availableTables = restaurantTables.filter(t => !reservedTableIds.has(t.id));

      if (availableTables.length > 0) {
        return {
          ...restaurant,
          availableTable: availableTables[0], // The first available table
          totalAvailable: availableTables.length
        };
      }
      return null;
    }).filter(r => r !== null);

    res.json(results);
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: 'Error al buscar disponibilidad' });
  }
});

// GET /api/restaurants/:id/availability - Get available tables
app.get('/api/restaurants/:id/availability', async (req, res) => {
  try {
    const { date, time, guests } = req.query;
    const restaurantId = parseInt(req.params.id);

    if (!date || !time || !guests) {
      return res.status(400).json({ error: 'Faltan parámetros: date, time, guests' });
    }

    // Get restaurant
    const { data: restaurant } = await supabase
      .from('restaurants')
      .select('name')
      .eq('id', restaurantId)
      .single();

    if (!restaurant) {
      return res.status(404).json({ error: 'Restaurante no encontrado' });
    }

    // Get all tables for this restaurant with enough capacity
    const { data: suitableTables } = await supabase
      .from('tables')
      .select('*')
      .eq('restaurant_id', restaurantId)
      .gte('capacity', parseInt(guests));

    // Get reserved table IDs for this date/time
    const { data: reservations } = await supabase
      .from('reservations')
      .select('table_id')
      .eq('restaurant_id', restaurantId)
      .eq('date', date)
      .eq('time', time);

    const reservedTableIds = reservations.map(r => r.table_id);

    // Filter available tables
    const availableTables = suitableTables.filter(t => !reservedTableIds.includes(t.id));

    res.json({
      restaurant: restaurant.name,
      date,
      time,
      guests: parseInt(guests),
      availableTables
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: 'Error al verificar disponibilidad' });
  }
});

// POST /api/reservations - Create a new reservation
app.post('/api/reservations', authenticateToken, async (req, res) => {
  try {
    const { restaurantId, tableId, date, time, guests, customerPhone, country, specialRequests } = req.body;
    const { id: userId, name: customerName, email: customerEmail } = req.user;

    if (!restaurantId || !tableId || !date || !time || !guests) {
      return res.status(400).json({ error: 'Todos los campos son requeridos' });
    }

    // Check if table is already reserved (Double check)
    const { data: existing } = await supabase
      .from('reservations')
      .select('id')
      .eq('restaurant_id', restaurantId)
      .eq('table_id', tableId)
      .eq('date', date)
      .eq('time', time)
      .single();

    if (existing) {
      return res.status(409).json({ error: 'Esta mesa ya está reservada' });
    }

    // Get restaurant name for the record
    const { data: restaurant } = await supabase
      .from('restaurants')
      .select('name')
      .eq('id', restaurantId)
      .single();

    // Get table number
    const { data: table } = await supabase
      .from('tables')
      .select('table_number')
      .eq('id', tableId)
      .single();

    const { data: newReservation, error } = await supabase
      .from('reservations')
      .insert([{
        user_id: userId,
        restaurant_id: restaurantId,
        table_id: tableId,
        date,
        time,
        guests,
        customer_name: customerName,
        customer_email: customerEmail,
        customer_phone: customerPhone,
        country,
        special_requests: specialRequests,
        status: 'confirmed'
      }])
      .select()
      .single();

    if (error) throw error;

    // Add extra fields for response consistency if needed
    newReservation.restaurantName = restaurant.name;
    newReservation.tableNumber = table.table_number;

    res.status(201).json({
      message: 'Reservación creada exitosamente',
      reservation: newReservation
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: 'Error al crear reservación' });
  }
});

// GET /api/reservations - Get user reservations
app.get('/api/reservations', authenticateToken, async (req, res) => {
  try {
    const { id: userId } = req.user;

    // We need to join with restaurants and tables to get names/numbers
    // Supabase returns nested objects for joins
    const { data: reservations, error } = await supabase
      .from('reservations')
      .select(`
        *,
        restaurants (name, image),
        tables (table_number)
      `)
      .eq('user_id', userId)
      .order('date', { ascending: false })
      .order('time', { ascending: false });

    if (error) throw error;

    // Flatten the response to match frontend expectation
    const formattedReservations = reservations.map(r => ({
      ...r,
      restaurantName: r.restaurants?.name,
      restaurantImage: r.restaurants?.image,
      tableNumber: r.tables?.table_number,
      customerName: r.customer_name,
      customerEmail: r.customer_email,
      customerPhone: r.customer_phone
    }));

    res.json(formattedReservations);
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: 'Error al obtener reservaciones' });
  }
});

// DELETE /api/reservations/:id - Cancel reservation
app.delete('/api/reservations/:id', authenticateToken, async (req, res) => {
  try {
    const reservationId = parseInt(req.params.id);
    const { id: userId } = req.user;

    // Verify ownership
    const { data: reservation } = await supabase
      .from('reservations')
      .select('user_id')
      .eq('id', reservationId)
      .single();

    if (!reservation) {
      return res.status(404).json({ error: 'Reservación no encontrada' });
    }

    if (reservation.user_id !== userId) {
      return res.status(403).json({ error: 'No tienes permiso' });
    }

    const { error } = await supabase
      .from('reservations')
      .delete()
      .eq('id', reservationId);

    if (error) throw error;

    res.json({ message: 'Reservación cancelada exitosamente' });
  } catch (error) {
    res.status(500).json({ error: 'Error al cancelar reservación' });
  }
});

// ==================== IloConecta Endpoints ====================

// GET /api/hotels - Get all hotels
app.get('/api/hotels', async (req, res) => {
  try {
    const { data: hotels, error } = await supabase
      .from('hotels')
      .select('*');

    if (error) throw error;
    res.json(hotels);
  } catch (error) {
    console.error('Error fetching hotels:', error);
    res.status(500).json({ error: 'Error al obtener hoteles' });
  }
});

// GET /api/hotels/:id - Get hotel by ID
app.get('/api/hotels/:id', async (req, res) => {
  try {
    const { data: hotel, error } = await supabase
      .from('hotels')
      .select('*')
      .eq('id', req.params.id)
      .single();

    if (error || !hotel) {
      return res.status(404).json({ error: 'Hotel no encontrado' });
    }

    res.json(hotel);
  } catch (error) {
    console.error('Error fetching hotel:', error);
    res.status(500).json({ error: 'Error al obtener hotel' });
  }
});

// GET /api/events - Get all events
app.get('/api/events', async (req, res) => {
  try {
    const { data: events, error } = await supabase
      .from('events')
      .select('*')
      .order('date', { ascending: true });

    if (error) throw error;
    res.json(events);
  } catch (error) {
    console.error('❌ Error fetching events:', error);
    res.status(500).json({ error: 'Error al obtener eventos', details: error.message });
  }
});

// GET /api/events/:id - Get event by ID
app.get('/api/events/:id', async (req, res) => {
  try {
    const { data: event, error } = await supabase
      .from('events')
      .select('*')
      .eq('id', req.params.id)
      .single();

    if (error || !event) {
      return res.status(404).json({ error: 'Evento no encontrado' });
    }

    res.json(event);
  } catch (error) {
    console.error('❌ Error fetching event:', error);
    res.status(500).json({ error: 'Error al obtener evento', details: error.message });
  }
});

// GET /api/routes - Get all tourist routes
app.get('/api/routes', async (req, res) => {
  console.log('🗺️ Petición recibida en /api/routes');
  try {
    const { interests } = req.query;
    console.log('🔍 Filtro de intereses:', interests || 'Ninguno');

    let query = supabase.from('routes').select('*');

    if (interests) {
      const interestArray = interests.split(',');
      query = query.overlaps('interests', interestArray);
    }

    const { data: routes, error } = await query;

    if (error) {
      console.error('❌ Error de Supabase al obtener rutas:', error.message);
      return res.status(500).json({ error: error.message });
    }

    console.log(`✅ ¡Éxito! Se encontraron ${routes?.length || 0} rutas`);
    res.json(routes || []);
  } catch (error) {
    console.error('💥 Error crítico en el endpoint de rutas:', error);
    res.status(500).json({ error: 'Error interno al obtener rutas' });
  }
});

// GET /api/routes/:id - Get route by ID
app.get('/api/routes/:id', async (req, res) => {
  try {
    const { data: route, error } = await supabase
      .from('routes')
      .select('*')
      .eq('id', req.params.id)
      .single();

    if (error || !route) {
      return res.status(404).json({ error: 'Ruta no encontrada' });
    }

    res.json(route);
  } catch (error) {
    console.error('Error fetching route:', error);
    res.status(500).json({ error: 'Error al obtener ruta' });
  }
});

// GET /api/attractions - Get all tourist attractions
app.get('/api/attractions', async (req, res) => {
  try {
    const { category } = req.query;

    let query = supabase.from('attractions').select('*');

    if (category) {
      query = query.eq('category', category);
    }

    const { data: attractions, error } = await query;

    if (error) throw error;
    res.json(attractions);
  } catch (error) {
    console.error('Error fetching attractions:', error);
    res.status(500).json({ error: 'Error al obtener atractivos' });
  }
});

// GET /api/attractions/:id - Get attraction by ID
app.get('/api/attractions/:id', async (req, res) => {
  try {
    const { data: attraction, error } = await supabase
      .from('attractions')
      .select('*')
      .eq('id', req.params.id)
      .single();

    if (error || !attraction) {
      return res.status(404).json({ error: 'Atractivo no encontrado' });
    }

    res.json(attraction);
  } catch (error) {
    console.error('Error fetching attraction:', error);
    res.status(500).json({ error: 'Error al obtener atractivo' });
  }
});

// GET /api/attractions/qr/:code - Get attraction by QR code
app.get('/api/attractions/qr/:code', async (req, res) => {
  const { code } = req.params;
  console.log(`🔍 Buscando atractivo con QR: "${code}"`);

  try {
    const { data: attraction, error } = await supabase
      .from('attractions')
      .select('*')
      .eq('qrcode', code)
      .single();

    if (error) {
      console.error(`❌ Error de Supabase al buscar QR "${code}":`, error.message);
      return res.status(404).json({ error: 'Atractivo no encontrado con ese código QR' });
    }

    if (!attraction) {
      console.warn(`⚠️ No se encontró ningún atractivo para el código: "${code}"`);
      return res.status(404).json({ error: 'Atractivo no encontrado con ese código QR' });
    }

    console.log(`✅ ¡Éxito! Atractivo encontrado: ${attraction.name}`);
    res.json(attraction);
  } catch (error) {
    console.error(`💥 Error crítico al obtener atractivo por QR "${code}":`, error);
    res.status(500).json({ error: 'Error interno del servidor' });
  }
});

// GET /api/guides - Get all certified guides
app.get('/api/guides', async (req, res) => {
  try {
    const { data: guides, error } = await supabase
      .from('certifiedGuides')
      .select('*')
      .order('rating', { ascending: false });

    if (error) throw error;
    res.json(guides);
  } catch (error) {
    console.error('Error fetching guides:', error);
    res.status(500).json({ error: 'Error al obtener guías' });
  }
});

// POST /api/users/update-interests - Update user interests
app.post('/api/users/update-interests', authenticateToken, async (req, res) => {
  try {
    const { interests, isTourist } = req.body;
    const { id: userId } = req.user;

    const { error } = await supabase
      .from('users')
      .update({ interests, is_tourist: isTourist })
      .eq('id', userId);

    if (error) throw error;

    res.json({ message: 'Intereses actualizados exitosamente' });
  } catch (error) {
    console.error('Error updating interests:', error);
    res.status(500).json({ error: 'Error al actualizar intereses' });
  }
});

// GET /api/agencies - Get travel agencies
app.get('/api/agencies', async (req, res) => {
  try {
    const { data: agencies, error } = await supabase
      .from('agencies')
      .select('*');

    if (error) throw error;
    res.json(agencies);
  } catch (error) {
    console.error('Error fetching agencies:', error);
    res.status(500).json({ error: 'Error al obtener agencias' });
  }
});

app.listen(PORT, () => {
  console.log(`🚀 Servidor de IloConecta corriendo en http://localhost:${PORT}`);
  console.log(`📡 API disponible en http://localhost:${PORT}/api`);
  console.log(`🏨 Hoteles: http://localhost:${PORT}/api/hotels`);
  console.log(`🎉 Eventos: http://localhost:${PORT}/api/events`);
  console.log(`🗺️  Rutas: http://localhost:${PORT}/api/routes`);
  console.log(`📍 Atractivos: http://localhost:${PORT}/api/attractions`);
});
