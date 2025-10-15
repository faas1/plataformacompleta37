# ⚡ COMANDOS RÁPIDOS - COLA DE EMERGÊNCIA

## 🚀 IMPORTAÇÃO ZERO CRÉDITOS (3 comandos)

```bash
# 1. Instalar dependências
npm install

# 2. Criar tabelas do banco
npm run db:push

# 3. Iniciar servidor
npm run dev
```

**Pronto! Aplicação rodando em 0 créditos.**

---

## 📤 EXPORTAÇÃO (Backup completo)

```bash
# Backup do banco PostgreSQL (se tem dados)
pg_dump $DATABASE_URL > backup_postgres.sql

# Backup das automações (se usa)
cp data/automation-state.json automation-backup.json

# Push para GitHub (melhor opção)
git add .
git commit -m "backup completo"
git push origin main
```

---

## 🔧 COMANDOS ÚTEIS

### Verificar Status
```bash
# Ver se o servidor está rodando
ps aux | grep tsx

# Ver se o banco está configurado
echo $DATABASE_URL

# Ver logs do servidor
tail -f /tmp/logs/*.log
```

### Resetar e Recomeçar
```bash
# Limpar node_modules e reinstalar
rm -rf node_modules package-lock.json
npm install

# Resetar banco (CUIDADO: perde dados!)
npm run db:push --force

# Reiniciar servidor
pkill -f tsx
npm run dev
```

### Verificar Instalação
```bash
# Ver quantos pacotes instalados
npm list --depth=0 | wc -l

# Ver se tabelas foram criadas
psql $DATABASE_URL -c "\dt"

# Testar endpoint
curl http://localhost:5000/health
```

---

## 🎯 CHECKLIST VISUAL

### ✅ Importação Bem-Sucedida Quando Ver:
```
✅ up to date, audited 599 packages
✅ [✓] Changes applied (db:push)
✅ serving on port 5000
✅ [vite] connected.
```

### ❌ Sinais de Problema:
```
❌ DATABASE_URL is not set
❌ Error: Cannot find module
❌ EADDRINUSE (porta em uso)
❌ Connection refused
```

---

## 🔑 CONFIGURAR CREDENCIAIS (Interface Web)

**NÃO use comandos! Configure pela UI:**

1. **Pluggy:** `https://seu-repl.replit.dev/faturamento` → Configurações
2. **Supabase:** `https://seu-repl.replit.dev/configuracoes`
3. **Google Calendar:** `https://seu-repl.replit.dev/configuracoes`
4. **N8N Webhook:** `https://seu-repl.replit.dev/faturamento/anexos`

---

## 💾 BACKUP E RESTAURAÇÃO

### Fazer Backup
```bash
# Backup completo do banco
pg_dump $DATABASE_URL > backup_$(date +%Y%m%d_%H%M%S).sql

# Ver tamanho do backup
ls -lh backup_*.sql
```

### Restaurar Backup
```bash
# Restaurar do arquivo
psql $DATABASE_URL < backup_20251015_143000.sql

# Verificar se restaurou
psql $DATABASE_URL -c "SELECT COUNT(*) FROM cached_transactions;"
```

---

## 🐛 TROUBLESHOOTING RÁPIDO

### Servidor não inicia?
```bash
# Ver erro exato
PORT=5000 NODE_ENV=development npx tsx server/index.ts

# Ver se porta está em uso
lsof -i :5000
```

### Banco não conecta?
```bash
# Testar conexão
psql $DATABASE_URL -c "SELECT 1;"

# Ver tabelas
psql $DATABASE_URL -c "\dt"
```

### Vite não carrega?
```bash
# Limpar cache do Vite
rm -rf node_modules/.vite

# Reiniciar com cache limpo
npm run dev
```

---

## 📊 ESTATÍSTICAS DO PROJETO

```bash
# Total de arquivos TypeScript
find . -name "*.ts" -o -name "*.tsx" | wc -l

# Total de componentes React
find src/components -name "*.tsx" | wc -l

# Tamanho do projeto
du -sh .

# Linhas de código
find src server shared -name "*.ts" -o -name "*.tsx" | xargs wc -l
```

---

## 🎯 SCRIPT DE IMPORTAÇÃO COMPLETO

Salve como `import.sh` e execute com `bash import.sh`:

```bash
#!/bin/bash
echo "🚀 Iniciando importação zero créditos..."

# 1. Instalar
echo "📦 Instalando dependências..."
npm install

# 2. Banco
echo "🗄️ Criando tabelas..."
npm run db:push

# 3. Servidor
echo "⚡ Iniciando servidor..."
npm run dev
```

---

**💡 Dica:** Salve este arquivo para consulta rápida!
