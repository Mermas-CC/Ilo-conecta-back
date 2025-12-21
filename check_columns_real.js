require('dotenv').config();
const supabase = require('./supabaseClient');

async function checkActualColumns() {
    console.log('--- INSPECCIONANDO COLUMNAS REALES (SQL) ---');

    const tableNames = ['restaurants', 'attractions', 'hotels', 'events'];

    for (const tableName of tableNames) {
        // Usamos una consulta SQL directa a través de rpc si existe, 
        // o intentamos deducirlo de un error de inserción controlado.

        console.log(`\nTabla: ${tableName}`);
        // Intentamos una consulta que falle si la columna no existe para ver qué columnas HAY.
        // Pero Supabase JS no da el esquema fácilmente sin rpc.

        // Probemos un truco: select de una columna inexistente y ver el mensaje de error de PostgREST
        const { error } = await supabase.from(tableName).select('non_existent_column').limit(1);

        if (error && error.message.includes('column')) {
            console.log(`Mensaje de error: ${error.message}`);
        } else {
            console.log('No se pudo obtener el error esperado o la tabla no existe.');
        }
    }
}

checkActualColumns();
