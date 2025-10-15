#!/usr/bin/env node

import { createClient } from '@supabase/supabase-js';
import pg from 'pg';
const { Client } = pg;

const supabaseUrl = 'https://axrvyrpefpntacuibyds.supabase.co';
const supabaseAnonKey = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImF4cnZ5cnBlZnBudGFjdWlieWRzIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NTY1NTI0MDUsImV4cCI6MjA3MjEyODQwNX0.gxBncGJuDEajfo25UTgPHarg9x48i0esVv7Bqp1Piqc';

console.log('🔍 Verificando tabela dashboard_completo_v5_base no Supabase...\n');

const supabase = createClient(supabaseUrl, supabaseAnonKey);

try {
  // Testar conexão e buscar dados
  const { data, error, count } = await supabase
    .from('dashboard_completo_v5_base')
    .select('*', { count: 'exact', head: false })
    .limit(5);

  if (error) {
    console.log('❌ Erro ao acessar a tabela:', error.message);
    console.log('\n📋 A tabela dashboard_completo_v5_base precisa ser criada no Supabase.');
    console.log('   Acesse o Supabase SQL Editor e crie a tabela conforme a documentação.\n');
  } else {
    console.log(`✅ Tabela dashboard_completo_v5_base encontrada!`);
    console.log(`📊 Total de registros: ${count || 0}`);
    
    if (data && data.length > 0) {
      console.log(`\n📝 Primeiros ${data.length} registros:`);
      data.forEach((item, idx) => {
        console.log(`   ${idx + 1}. ${item.nome_completo || 'Sem nome'} - ${item.email_principal || 'Sem email'}`);
      });
    } else {
      console.log('\n⚠️  A tabela existe mas está vazia. Adicione dados via Supabase dashboard.');
    }
  }
} catch (err) {
  console.log('❌ Erro inesperado:', err.message);
}

console.log('\n✅ Verificação concluída!\n');
