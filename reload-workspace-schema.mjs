import pg from 'pg';

const { Client } = pg;

async function reloadSchemaCache() {
  const client = new Client({
    connectionString: process.env.DATABASE_URL
  });

  try {
    console.log('🔄 Conectando ao PostgreSQL...');
    await client.connect();
    console.log('✅ Conectado ao PostgreSQL');

    console.log('🔄 Recarregando schema cache do PostgREST...');
    await client.query("NOTIFY pgrst, 'reload schema'");
    console.log('✅ Schema cache recarregado com sucesso!');

    console.log('\n📊 Verificando tabelas workspace...');
    const tablesResult = await client.query(`
      SELECT table_name 
      FROM information_schema.tables 
      WHERE table_schema = 'public' 
      AND table_name LIKE 'workspace%'
      ORDER BY table_name
    `);

    console.log('✅ Tabelas encontradas:');
    tablesResult.rows.forEach(row => {
      console.log(`   - ${row.table_name}`);
    });

    console.log('\n📊 Contando registros...');
    const countResult = await client.query(`
      SELECT 'pages' as tipo, COUNT(*) as total FROM workspace_pages
      UNION ALL
      SELECT 'databases', COUNT(*) FROM workspace_databases
      UNION ALL
      SELECT 'boards', COUNT(*) FROM workspace_boards
    `);

    console.log('✅ Registros salvos:');
    countResult.rows.forEach(row => {
      console.log(`   - workspace_${row.tipo}: ${row.total} registros`);
    });

    console.log('\n🎉 WORKSPACE PRONTO PARA USO!');
    console.log('✅ As 3 tabelas workspace estão conectadas e funcionando');
    console.log('⏭️  Próximo passo: Reinicie o workflow "Dev Server"');

  } catch (error) {
    console.error('❌ Erro:', error.message);
    process.exit(1);
  } finally {
    await client.end();
  }
}

reloadSchemaCache();
