require('dotenv').config({ path: '.env' });
const { createClient } = require('@supabase/supabase-js');

const supabaseUrl = process.env.SUPABASE_URL;
const supabaseKey = process.env.SUPABASE_KEY;

if (!supabaseUrl || !supabaseKey) {
    console.error('⚠️ Error: Faltan las credenciales de Supabase en el archivo .env');
    process.exit(1);
}

const supabase = createClient(supabaseUrl, supabaseKey);

async function updateLayout() {
    console.log('🔄 Updating table layout...');

    const updates = [
        // T1 / S1 (Small)
        { capacity: 2, x: 20, y: 20 },
        // T2 / S2 (Medium)
        { capacity: 4, x: 120, y: 20 },
        // T3 / S3 (Large)
        { capacity: 6, x: 60, y: 130 }
    ];

    for (const update of updates) {
        const { error } = await supabase
            .from('tables')
            .update({ x: update.x, y: update.y })
            .eq('capacity', update.capacity);

        if (error) {
            console.error(`❌ Error updating tables with capacity ${update.capacity}:`, error);
        } else {
            console.log(`✅ Updated tables with capacity ${update.capacity} to x:${update.x}, y:${update.y}`);
        }
    }

    console.log('✨ Layout update complete!');
}

updateLayout();
