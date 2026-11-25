# Jango Digital — Guia de Operações, Base de Dados e Deploy

Este documento detalha os procedimentos para configuração de ambientes (desenvolvimento, homologação e produção), migrações de base de dados PostgreSQL, testes e deploy do ecossistema Jango Digital.

---

## 1. Ambientes Suportados

* **Local / Desenvolvimento:** Execução em máquina local com Node.js LTS e PostgreSQL.
* **Homologação / Staging:** Ambiente idêntico a produção para testes e validação com dados de teste.
* **Produção:** Hospedagem em nuvem de alta disponibilidade (Vercel ou container Node) com PostgreSQL gerido (Neon, Supabase, Railway ou AWS RDS) e Object Storage privado (Cloudflare R2 ou AWS S3).

---

## 2. Configuração da Base de Dados PostgreSQL

### 2.1 String de Ligação (`DATABASE_URL`)
No seu ficheiro `.env`, defina a URL com o formato padrão do PostgreSQL:
```env
DATABASE_URL="postgresql://<UTILIZADOR>:<SENHA>@<HOST>:<PORTA>/<NOME_BASE_DADOS>?sslmode=require&schema=public"
```

### 2.2 Comandos de Migração e Inicialização
* **Aplicar o schema e criar as tabelas:**
  ```bash
  npx prisma db push
  ```
* **Criar uma nova migração versionada:**
  ```bash
  npx prisma migrate dev --name <nome_da_migracao>
  ```
* **Popular os dados padrão (Papéis RBAC, Categorias e Configurações):**
  ```bash
  npm run prisma:seed
  ```
* **Comando Unificado de Inicialização:**
  ```bash
  npm run db:setup
  ```
* **Interface Gráfica de Dados (Prisma Studio):**
  ```bash
  npm run prisma:studio
  ```

---

## 3. Checklist de Variáveis de Ambiente para Produção

| Variável | Descrição | Exemplo / Formato |
| :--- | :--- | :--- |
| `NEXT_PUBLIC_APP_URL` | Domínio público oficial | `https://jangodigital.ao` |
| `DATABASE_URL` | Ligação PostgreSQL com SSL | `postgresql://...` |
| `NEXTAUTH_URL` | URL base de autenticação | `https://jangodigital.ao` |
| `NEXTAUTH_SECRET` | Chave criptográfica aleatória | Mínimo 32 caracteres seguros |
| `STORAGE_PROVIDER` | Provedor de storage privado | `s3` ou `r2` |
| `STORAGE_BUCKET_NAME` | Nome do bucket privado | `jango-digital-private` |
| `STORAGE_ACCESS_KEY_ID` | Chave de acesso do storage | `...` |
| `STORAGE_SECRET_ACCESS_KEY` | Segredo de acesso do storage | `...` |

---

## 4. Integração Contínua (CI/CD)

O repositório inclui automação completa via **GitHub Actions** em [`.github/workflows/ci.yml`](../.github/workflows/ci.yml). A cada `push` ou `pull request` para o ramo `main`, o pipeline:
1. Instala dependências limpas com `npm ci`.
2. Gera os tipos do Prisma Client com `npx prisma generate`.
3. Executa toda a bateria de testes automatizados com `npm test`.
4. Valida a compilação completa de produção com `npm run build`.

---

## 5. Como Ligar e Submeter para o GitHub

Para enviar o código para o seu repositório no GitHub:
```bash
git remote add origin https://github.com/<SEU_UTILIZADOR>/jango-digital.git
git branch -M main
git push -u origin main
```
