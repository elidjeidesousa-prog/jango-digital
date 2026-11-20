# Jango Digital — Ecossistema de Comércio Digital

> *"O conhecimento, as oportunidades e as soluções ao seu alcance."*  
> *(English: “Knowledge, opportunities and solutions within your reach.”)*

Plataforma de comércio digital concebida para o mercado de **Angola**, preparada para comercialização de livros digitais (eBooks), cursos estruturados, modelos e ferramentas profissionais com entregas digitais seguras e pagamentos em Kwanzas (**AOA / Kz**).

---

## 🚀 Tecnologias e Arquitetura

O projeto adota uma arquitetura de **Monólito Modular** sobre o ecossistema moderno de JavaScript/TypeScript:

* **Framework:** [Next.js 14](https://nextjs.org/) (App Router, Server Components e Server Actions)
* **Linguagem:** [TypeScript](https://www.typescriptlang.org/) (Configuração estrita)
* **Estilização e Design System:** [Tailwind CSS](https://tailwindcss.com/) com tokens de cores oficiais:
  * Verde Primário: `#103C2D`
  * Dourado: `#D9A52B`
  * Bege: `#F5F2E9`
  * Preto Suave: `#202522`
  * Branco: `#FFFFFF`
* **Tipografia:** Montserrat (títulos) e Open Sans (corpo e formulários)
* **Base de Dados:** PostgreSQL com [Prisma ORM](https://www.prisma.io/) e migrações versionadas
* **Validação de Dados:** [Zod](https://zod.dev/)
* **Testes:** [Vitest](https://vitest.dev/) para testes unitários e de integração
* **Ícones:** [Lucide React](https://lucide.dev/)

---

## 📁 Estrutura de Documentação (`docs/`)

Toda a especificação formal e arquitetural do projeto está documentada em [`docs/`](./docs):

1. [`01-brand-and-requirements.md`](./docs/01-brand-and-requirements.md): Visão de produto, posicionamento, paleta de cores e escopo dos 3 ambientes (Loja Pública, Área do Cliente e Jango Control Center).
2. [`02-glossary.md`](./docs/02-glossary.md): Glossário oficial com terminologia adaptada ao mercado angolano.
3. [`03-architecture-and-decisions.md`](./docs/03-architecture-and-decisions.md): Registos de Decisão Arquitetural (ADRs 001 a 006).
4. [`04-acceptance-criteria.md`](./docs/04-acceptance-criteria.md): Critérios inegociáveis de aceitação e *Definition of Done*.
5. [`05-entity-relationship-model.md`](./docs/05-entity-relationship-model.md): Modelo Entidade-Relacionamento Formal (ERD) cobrindo 13 domínios.
6. [`06-api-contracts.md`](./docs/06-api-contracts.md): Especificação de contratos de API e Server Actions com tratamento de idempotência.

---

## 🛠️ Como Executar o Projeto Localmente

### Pré-requisitos
* Node.js LTS (v20+ ou v26+)
* npm ou pnpm
* PostgreSQL (instância local ou nuvem)

### 1. Clonar e Instalar Dependências
```bash
npm install
```

### 2. Configurar Variáveis de Ambiente
Copie o ficheiro de exemplo e configure a sua string de ligação à base de dados:
```bash
cp .env.example .env
```

### 3. Gerar o Cliente Prisma e Popular Dados
```bash
npm run prisma:generate
npm run prisma:seed
```

### 4. Executar os Testes Automatizados
```bash
npm test
```

### 5. Iniciar o Servidor de Desenvolvimento
```bash
npm run dev
```
Aceda à loja pública em `http://localhost:3000`.

### 6. Compilar para Produção
```bash
npm run build
npm start
```

---

## 🔒 Princípios de Segurança e Negócio

* **Isolamento de Dados:** Cada cliente acede estritamente aos seus próprios dados e concessões através de verificação no servidor.
* **Inviolabilidade da Entrega Digital:** Comprovativos de transferência bancária não liberam downloads automaticamente; é obrigatória a conferência e aprovação administrativa.
* **Cálculos no Servidor:** Todos os totais, taxas e descontos de cupão são recalculados no backend, prevenindo adulteração de valores pelo navegador.
* **Ficheiros Pagos Protegidos:** Armazenamento em storage privado com links temporários e assinados de curta duração.

---

## 📄 Licença e Direitos

Projeto desenvolvido para a **Jango Digital**. Todos os direitos reservados.
