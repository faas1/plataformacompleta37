import { createClient } from '@supabase/supabase-js';

const supabaseUrl = process.env.REACT_APP_SUPABASE_URL;
const supabaseAnonKey = process.env.REACT_APP_SUPABASE_ANON_KEY;

const supabase = createClient(supabaseUrl, supabaseAnonKey);

// Test 1: Check if table exists and get structure
console.log('\n🔍 Testando acesso à tabela dashboard_completo_v5_base...\n');

const { data, error } = await supabase
  .from('dashboard_completo_v5_base')
  .select('*')
  .limit(1);

if (error) {
  console.error('❌ Erro:', error);
} else {
  console.log('✅ Tabela encontrada!');
  if (data && data.length > 0) {
    console.log('\n📊 Estrutura da tabela (colunas):');
    console.log(Object.keys(data[0]));
    console.log('\n📝 Primeiro registro (amostra):');
    console.log(JSON.stringify(data[0], null, 2));
  } else {
    console.log('⚠️ Tabela vazia');
  }
}

process.exit(0);
