require('dotenv').config();
const supabase = require('./supabaseClient');

async function testConnection() {
    console.log('--- DIAGNÓSTICO DE ILOCONECTA ---');
    console.log('1. Verificando variables de entorno...');
    if (!process.env.SUPABASE_URL || !process.env.SUPABASE_KEY) {
        console.error('❌ Faltan credenciales en .env');
        return;
    }
    console.log('✅ Variables de entorno presentes.');

    console.log('2. Probando conexión a la tabla "restaurants"...');
    const { data, error, count } = await supabase
        .from('restaurants')
        .select('*', { count: 'exact' });

    if (error) {
        console.error('❌ Error al consultar Supabase:', error.message);
        console.error('Sugerencia: Revisa que la tabla "restaurants" exista y que la red permita la conexión.');
    } else {
        console.log(`✅ Conexión exitosa. Se encontraron ${data.length} registros en "restaurants".`);
    }

    console.log('3. Probando conexión a la tabla "routes"...');
    const { data: rData, error: rError } = await supabase
        .from('routes')
        .select('*');
    if (rError) console.error('❌ Error en "routes":', rError.message);
    else console.log(`✅ "routes": ${rData.length} registros.`);

    console.log('4. Probando conexión a la tabla "events"...');
    const { data: eData, error: eError } = await supabase
        .from('events')
        .select('*');
    if (eError) console.error('❌ Error en "events":', eError.message);
    else console.log(`✅ "events": ${eData.length} registros.`);

    console.log('5. Probando conexión a la tabla "agencies"...');
    const { data: aData, error: aError } = await supabase
        .from('agencies')
        .select('*');
    if (aError) console.error('❌ Error en "agencies":', aError.message);
    else console.log(`✅ "agencies": ${aData.length} registros.`);
}

testConnection();
