require('dotenv').config();
const supabase = require('./supabaseClient');

async function checkSchema() {
    console.log('--- INSPECCIONANDO ESQUEMA DE RESTAURANTS ---');

    // Consultar un solo registro para ver las llaves de los objetos devueltos
    const { data, error } = await supabase.from('restaurants').select('*').limit(1);

    if (error) {
        console.error('❌ Error al consultar:', error.message);
        return;
    }

    if (data && data.length > 0) {
        console.log('✅ Columnas encontradas en restaurants:', Object.keys(data[0]));
    } else {
        console.log('⚠️ No hay datos en restaurants, no se puede inferir columnas así.');
    }

    console.log('\n--- INSPECCIONANDO ESQUEMA DE ATTRACTIONS ---');
    const { data: aData, error: aError } = await supabase.from('attractions').select('*').limit(1);
    if (aData && aData.length > 0) {
        console.log('✅ Columnas encontradas en attractions:', Object.keys(aData[0]));
    }
}

checkSchema();
