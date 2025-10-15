# 📚 ÍNDICE DA DOCUMENTAÇÃO - ExecutiveAI Pro

## 🚀 COMEÇAR AQUI (Importação/Exportação)

### 📥 Importação Zero Créditos
1. **[README_IMPORTACAO.md](README_IMPORTACAO.md)** - Guia rápido (3 passos)
2. **[GUIA_ZERO_CREDITOS.md](GUIA_ZERO_CREDITOS.md)** - Guia completo e detalhado
3. **[COMANDOS_RAPIDOS.md](COMANDOS_RAPIDOS.md)** - Cola de comandos
4. **[import-zero-creditos.sh](import-zero-creditos.sh)** - Script automático

### 🎯 Ordem de Uso:
```
1. Ler: README_IMPORTACAO.md (2 min)
2. Executar: import-zero-creditos.sh (5 min)
3. Consultar: COMANDOS_RAPIDOS.md (quando precisar)
4. Detalhes: GUIA_ZERO_CREDITOS.md (se tiver dúvidas)
```

---

## 📖 DOCUMENTAÇÃO TÉCNICA

### Arquivos Consolidados (100% preservado)
- **[DOCS_TECNICAS_COMPLETAS.md](DOCS_TECNICAS_COMPLETAS.md)** (182KB) - Toda documentação técnica
- **[DOCS_EXPORTACAO_IMPORTACAO.md](DOCS_EXPORTACAO_IMPORTACAO.md)** (132KB) - Guias de exportação/importação
- **[DOCS_LEGACY_BANCO.md](DOCS_LEGACY_BANCO.md)** (123KB) - Documentação legacy

### Documentação Principal
- **[README.md](README.md)** - Overview do projeto
- **[replit.md](replit.md)** - Guia técnico principal (atualizado)
- **[README_DOCUMENTACAO.md](README_DOCUMENTACAO.md)** - Navegação completa

---

## 🔧 ARQUIVOS DE CONFIGURAÇÃO

### Essenciais
- `package.json` - Dependências e scripts npm
- `vite.config.ts` - Configuração Vite (com allowedHosts)
- `drizzle.config.ts` - Configuração Drizzle ORM
- `tsconfig.json` - Configuração TypeScript
- `tailwind.config.ts` - Configuração Tailwind CSS

### Banco de Dados
- `shared/db-schema.ts` - Schema Drizzle (10 tabelas)
- `migrations/` - Migrações do banco

### Scripts
- `start.sh` - Script de inicialização
- `import-zero-creditos.sh` - Script de importação
- `.replitignore` - Arquivos ignorados

---

## 📂 ESTRUTURA DO PROJETO

### Frontend (`src/`)
```
src/
├── components/          # Componentes React
│   ├── auth/           # Autenticação
│   ├── billing/        # Faturamento/Pluggy
│   ├── notion/         # Workspace estilo Notion
│   └── kanban/         # Quadros Kanban
├── pages/              # Páginas da aplicação
├── lib/                # Bibliotecas e utils
├── hooks/              # React hooks customizados
└── stores/             # Estado Zustand
```

### Backend (`server/`)
```
server/
├── index.ts            # Servidor principal
├── routes.ts           # Registro de rotas
├── db.ts              # Conexão PostgreSQL
├── vite.ts            # Integração Vite
├── routes/            # Rotas API
│   ├── auth.ts
│   ├── automation.ts
│   ├── billing.ts
│   ├── credentials.ts
│   ├── dashboard.ts
│   └── workspace.ts
├── lib/               # Serviços
│   ├── billing-service.ts
│   ├── automationManager.ts
│   ├── clientMonitor.ts
│   ├── credentialsManager.ts
│   └── supabase.ts
└── middleware/        # Middlewares
    ├── auth.ts
    └── configAuth.ts
```

### Compartilhado (`shared/`)
```
shared/
├── db-schema.ts       # Schema Drizzle (10 tabelas)
└── schema.ts          # Types TypeScript
```

---

## 🗄️ BANCO DE DADOS

### PostgreSQL Local (10 Tabelas)
1. `pluggy_config` - Configurações Pluggy
2. `pluggy_items` - Conexões bancárias
3. `cached_transactions` - Transações
4. `cached_invoices` - Faturas
5. `cache_metadata` - Metadados de sync
6. `attachments` - Anexos/recibos
7. `files` - Arquivos processados
8. `transaction_attachments` - Relações
9. `supabase_config` - Config Supabase
10. `n8n_config` - Config webhook

### Supabase (Opcional)
- `workspace_pages` - Páginas Notion
- `workspace_databases` - Databases
- `workspace_boards` - Quadros Kanban

---

## 🔑 CREDENCIAIS E CONFIGURAÇÃO

### Pluggy (Faturamento)
- Interface: `/faturamento` → Configurações
- Campos: Client ID, Client Secret
- Fonte: https://dashboard.pluggy.ai/

### Supabase (Workspace)
- Interface: `/configuracoes`
- Campos: URL, Anon Key
- Fonte: https://app.supabase.com/

### Google Calendar (Opcional)
- Interface: `/configuracoes`
- Campos: OAuth credentials
- Fonte: Google Cloud Console

### N8N Webhook (Opcional)
- Interface: `/faturamento/anexos`
- Campo: Webhook URL
- Para: Processamento de anexos

---

## 🚀 COMANDOS PRINCIPAIS

### Desenvolvimento
```bash
npm install              # Instalar dependências
npm run db:push         # Criar/atualizar tabelas
npm run dev             # Iniciar servidor dev
npm run build           # Build produção
npm start               # Servidor produção
```

### Banco de Dados
```bash
npm run db:push         # Sync schema
pg_dump $DATABASE_URL > backup.sql  # Backup
psql $DATABASE_URL < backup.sql     # Restore
psql $DATABASE_URL -c "\dt"         # Listar tabelas
```

### Manutenção
```bash
npm run lint            # Lint código
npm audit               # Verificar vulnerabilidades
npm outdated            # Ver atualizações
```

---

## 🎯 FLUXOS PRINCIPAIS

### 1. Importação (0 Créditos)
```
GitHub → Skip Agent → Create DB → import-zero-creditos.sh → Pronto
```

### 2. Exportação (0 Créditos)
```
Salvar credenciais → Backup DB → git push → Pronto
```

### 3. Desenvolvimento
```
npm run dev → Configurar credenciais → Desenvolver
```

### 4. Deploy
```
npm run build → npm start → Deploy VM
```

---

## 📊 ESTATÍSTICAS DO PROJETO

- **Pacotes npm:** 599
- **Tabelas PostgreSQL:** 10
- **Arquivos TypeScript:** ~200+
- **Componentes React:** ~100+
- **Rotas API:** ~50+
- **Integrações:** 4 (Pluggy, Supabase, Google, N8N)

---

## 🔗 LINKS ÚTEIS

### Documentação Externa
- [Pluggy Docs](https://docs.pluggy.ai/)
- [Supabase Docs](https://supabase.com/docs)
- [Drizzle ORM](https://orm.drizzle.team/)
- [Vite Docs](https://vitejs.dev/)

### Dashboards
- [Pluggy Dashboard](https://dashboard.pluggy.ai/)
- [Supabase Dashboard](https://app.supabase.com/)
- [Google Cloud Console](https://console.cloud.google.com/)

---

## 💡 DICAS RÁPIDAS

### Para Economizar Créditos
1. ✅ SEMPRE pule o Agent na importação
2. ✅ Use `import-zero-creditos.sh` para automatizar
3. ✅ Configure credenciais pela UI, não por Secrets
4. ✅ Use GitHub para exportar (mais rápido)

### Para Desenvolvimento
1. ✅ Vite HMR está configurado (hot reload funciona)
2. ✅ Mock mode ativo sem Supabase (app funciona)
3. ✅ Dual-write ativo (salva local + Supabase)
4. ✅ Workflow já configurado (npm run dev)

### Para Troubleshooting
1. ✅ Consulte [COMANDOS_RAPIDOS.md](COMANDOS_RAPIDOS.md)
2. ✅ Veja logs em `/tmp/logs/`
3. ✅ Use `psql $DATABASE_URL` para debugar DB
4. ✅ Leia [DOCS_TECNICAS_COMPLETAS.md](DOCS_TECNICAS_COMPLETAS.md)

---

## 🎯 NAVEGAÇÃO RÁPIDA

### Preciso Importar?
→ [README_IMPORTACAO.md](README_IMPORTACAO.md)

### Preciso Exportar?
→ [GUIA_ZERO_CREDITOS.md](GUIA_ZERO_CREDITOS.md) (Seção Exportação)

### Esqueci um Comando?
→ [COMANDOS_RAPIDOS.md](COMANDOS_RAPIDOS.md)

### Preciso Detalhes Técnicos?
→ [DOCS_TECNICAS_COMPLETAS.md](DOCS_TECNICAS_COMPLETAS.md)

### Erro ou Problema?
→ [GUIA_ZERO_CREDITOS.md](GUIA_ZERO_CREDITOS.md) (Seção Erros Comuns)

---

**📌 Última atualização:** October 15, 2025  
**✨ Projeto 100% funcional e documentado**  
**💰 Importação/Exportação: 0 créditos**
