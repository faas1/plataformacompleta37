import { decrypt } from './server/lib/credentialsManager.js';
import { db } from './server/db.js';
import { supabaseConfig } from './shared/db-schema.js';

async function migrateCreds() {
  try {
    const configs = await db.select().from(supabaseConfig).limit(1);
    
    if (configs.length === 0) {
      console.log('No Supabase config found in database');
      return;
    }
    
    const config = configs[0];
    const url = decrypt(config.supabaseUrl);
    const anonKey = decrypt(config.supabaseAnonKey);
    
    console.log('Decrypted credentials:');
    console.log('URL:', url);
    console.log('Anon Key:', anonKey.substring(0, 20) + '...');
    
  } catch (error) {
    console.error('Error:', error.message);
  }
  process.exit(0);
}

migrateCreds();
