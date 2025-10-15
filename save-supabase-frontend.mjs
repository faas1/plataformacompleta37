#!/usr/bin/env node

// Script para salvar credenciais Supabase no localStorage do frontend

const credentials = {
  supabase: {
    url: 'https://axrvyrpefpntacuibyds.supabase.co',
    anon_key: 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImF4cnZ5cnBlZnBudGFjdWlieWRzIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NTY1NTI0MDUsImV4cCI6MjA3MjEyODQwNX0.gxBncGJuDEajfo25UTgPHarg9x48i0esVv7Bqp1Piqc'
  }
};

console.log('✅ Credenciais do Supabase configuradas!');
console.log('\nPara aplicar no navegador, execute este código no Console do navegador:');
console.log('\n---COPIE E COLE NO CONSOLE DO NAVEGADOR---\n');
console.log(`localStorage.setItem('credentials_1', '${JSON.stringify(credentials)}');`);
console.log(`localStorage.setItem('client_credentials', JSON.stringify({supabase_configured: true, n8n_configured: false, whatsapp: false, evolution_api: false}));`);
console.log('location.reload();');
console.log('\n---FIM---\n');

console.log('\nOu use este comando simplificado:');
console.log(`\nPaste no console: localStorage.setItem('credentials_1', '${JSON.stringify(credentials)}'); localStorage.setItem('client_credentials', JSON.stringify({supabase_configured: true})); location.reload();\n`);
