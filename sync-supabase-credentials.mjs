#!/usr/bin/env node

import pg from 'pg';
const { Client } = pg;
import fs from 'fs';
import path from 'path';
import crypto from 'crypto';

const CREDENTIALS_FILE = path.join(process.cwd(), 'data', 'credentials.json');

// Mesma lógica de criptografia do servidor
function getEncryptionKey() {
  console.warn('AVISO: Usando chave padrão para desenvolvimento. NÃO USE EM PRODUÇÃO!');
  return Buffer.from('dev-key-only-32-bytes-long-12345', 'utf8').subarray(0, 32);
}

function encrypt(text) {
  const ENCRYPTION_KEY = getEncryptionKey();
  const iv = crypto.randomBytes(16);
  const cipher = crypto.createCipheriv('aes-256-gcm', ENCRYPTION_KEY, iv);
  
  let encrypted = cipher.update(text, 'utf8', 'hex');
  encrypted += cipher.final('hex');
  
  const authTag = cipher.getAuthTag();
  
  // Retorna: iv:authTag:encrypted
  return iv.toString('hex') + ':' + authTag.toString('hex') + ':' + encrypted;
}

async function syncCredentials() {
  console.log('🔄 Sincronizando credenciais Supabase...\n');
  
  const client = new Client({
    connectionString: process.env.DATABASE_URL
  });
  
  try {
    await client.connect();
    
    // Buscar credenciais do banco
    const result = await client.query('SELECT * FROM supabase_config LIMIT 1');
    
    if (result.rows.length === 0) {
      console.log('❌ Nenhuma configuração Supabase encontrada no banco');
      return;
    }
    
    const config = result.rows[0];
    console.log('✅ Credenciais encontradas no banco:');
    console.log('   URL:', config.supabase_url);
    console.log('   Key: (configurada)\n');
    
    // Preparar dados para o credentials.json
    const supabaseCredentials = {
      url: config.supabase_url,
      anon_key: config.supabase_anon_key
    };
    
    const encryptedCredentials = encrypt(JSON.stringify(supabaseCredentials));
    
    // Carregar credentials.json existente ou criar novo
    let credentialsData = {};
    const dataDir = path.dirname(CREDENTIALS_FILE);
    
    if (!fs.existsSync(dataDir)) {
      fs.mkdirSync(dataDir, { recursive: true });
    }
    
    if (fs.existsSync(CREDENTIALS_FILE)) {
      credentialsData = JSON.parse(fs.readFileSync(CREDENTIALS_FILE, 'utf8'));
    }
    
    // Adicionar para o cliente '1' (admin)
    if (!credentialsData['1']) {
      credentialsData['1'] = {};
    }
    credentialsData['1']['supabase'] = encryptedCredentials;
    
    // Salvar arquivo
    fs.writeFileSync(CREDENTIALS_FILE, JSON.stringify(credentialsData, null, 2), 'utf8');
    
    console.log('✅ Credenciais sincronizadas com sucesso!');
    console.log(`📁 Arquivo salvo em: ${CREDENTIALS_FILE}\n`);
    
  } catch (error) {
    console.error('❌ Erro:', error.message);
  } finally {
    await client.end();
  }
}

syncCredentials();
