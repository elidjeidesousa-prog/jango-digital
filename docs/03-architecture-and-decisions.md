# Jango Digital — Arquitetura de Software e Decisões Técnicas (ADR)

Este documento descreve a topologia técnica, padrões de desenvolvimento e as decisões de arquitetura (Architectural Decision Records - ADR) adotadas para o ecossistema Jango Digital.

---

## 1. Visão Geral da Arquitetura

O Jango Digital é concebido como um **Monólito Modular** (Modular Monolith) em Next.js (App Router), centralizando regras de negócio e persistência enquanto isola os domínios por módulos independentes.

```
┌─────────────────────────────────────────────────────────────┐
│                    INTERFACES DE USUÁRIO                    │
│  ┌──────────────────┐  ┌──────────────────┐  ┌───────────┐  │
│  │   Loja Pública   │  │ Área do Cliente  │  │  Control  │  │
│  │   (Storefront)   │  │   (My Account)   │  │  Center   │  │
│  └────────┬─────────┘  └────────┬─────────┘  └─────┬─────┘  │
└───────────┼─────────────────────┼──────────────────┼────────┘
            │                     │                  │
┌───────────▼─────────────────────▼──────────────────▼────────┐
│                     CAMADA DE APLICAÇÃO                     │
│          Server Actions / Versioned Route Handlers          │
└─────────────────────────────┬───────────────────────────────┘
                              │
┌─────────────────────────────▼───────────────────────────────┐
│                     DOMÍNIOS MODULARES                      │
│  ┌──────────────┐  ┌──────────────┐  ┌───────────────────┐  │
│  │ Identity/RBAC│  │   Catalog    │  │ Courses/Learning  │  │
│  ├──────────────┤  ├──────────────┤  ├───────────────────┤  │
│  │ Cart/Checkout│  │    Orders    │  │ Payments/Gateway  │  │
│  ├──────────────┤  ├──────────────┤  ├───────────────────┤  │
│  │   Delivery   │  │   Library    │  │ Refunds/Finance   │  │
│  ├──────────────┤  ├──────────────┤  ├───────────────────┤  │
│  │   Support    │  │Marketing/CRM │  │  Audit/Telemetry  │  │
│  └──────────────┴──────────────┴───────────────────┘  │
└─────────────────────────────┬───────────────────────────────┘
                              │
┌─────────────────────────────▼───────────────────────────────┐
│                    CAMADA DE DADOS E INFRA                  │
│       Prisma ORM | PostgreSQL | Private Object Storage      │
└─────────────────────────────────────────────────────────────┘
```

---

## 2. Decisões Arquiteturais Registadas (ADR)

### ADR 001: Padrão Monólito Modular em Next.js App Router
* **Contexto:** Necessidade de gerir loja pública, área do cliente e painel administrativo com forte consistência transacional, baixo custo de manutenção inicial e rapidez de entrega sem a sobrecarga operacional de microsserviços.
* **Decisão:** Unificar a aplicação num único repositório com Next.js App Router, particionando rotas através de Route Groups:
  * `(store)/` para páginas públicas.
  * `customer/` para ambiente privado do cliente.
  * `admin/` para o Jango Control Center.
  * `modules/` contendo a lógica pura de cada domínio (entidades, repositórios, serviços e schemas Zod).
* **Consequência:** Facilidade de deploy (Vercel ou container Node), reutilização de componentes UI e integridade de tipos TypeScript em ponta a ponta.

### ADR 002: Base de Dados Relacional PostgreSQL + Prisma ORM
* **Contexto:** A plataforma gere transações financeiras, auditoria rigorosa, inventário digital e relacionamentos complexos (RBAC, encomendas com múltiplos itens, histórico de pagamentos e estados).
* **Decisão:** Utilizar PostgreSQL como banco relacional e Prisma ORM para gerir o schema tipado e migrações versionadas (`prisma migrate`).
* **Consequência:** Garantia de conformidade ACID, restrições de integridade por chaves estrangeiras (`FOREIGN KEY`), índices performantes e migrações rastreáveis via Git.

### ADR 003: Validação de Entrada Estrita com Zod e Tipagem Estrita
* **Contexto:** Riscos de injeção de dados maliciosos, submissão de valores alterados pelo navegador e inconsistências de payload.
* **Decisão:** Todos os payloads de Server Actions e Route Handlers devem ser validados em tempo de execução via schemas Zod. Nenhuma operação de cálculo de preço ou total pode aceitar valores vindos do frontend; o recálculo ocorre sempre no servidor com base nos dados do banco.
* **Consequência:** Segurança em camadas (Defense in Depth) e blindagem contra manipulação de preços.

### ADR 004: Modelo de Pagamento Inicial por Transferência com Verificação Administrativa
* **Contexto:** No mercado angolano, a transferência bancária é amplamente utilizada, mas a integração direta automatizada via API bancária/Express exige licenciamento, credenciais de produção e validação bancária formal.
* **Decisão:** No primeiro lançamento, implementar o fluxo seguro de transferência bancária com submissão de comprovativo e reconciliação manual por administradores autorizados. A arquitetura de código incluirá a camada de abstração `PaymentGatewayAdapter` para plugar Multicaixa Express assim que as credenciais e o contrato oficial com o provedor estiverem ativos.
* **Consequência:** Operação viável imediatamente no lançamento com risco zero de fraudes automáticas decorrentes de integrações incompletas.

### ADR 005: Armazenamento Privado para Ficheiros Digitais Pagos
* **Contexto:** Os clientes compram bens digitais (eBooks, materiais, recursos). Ficheiros pagos nunca podem estar acessíveis em URLs públicas ou diretórios estáticos públicos.
* **Decisão:** Armazenar todos os ativos digitais pagos em Object Storage privado (S3 / Cloudflare R2 / GCS). O download só é concedido mediante geração de URL assinada de curta duração (máximo 60 minutos) após verificação rigorosa de titularidade da conta e pagamento confirmado.
* **Consequência:** Proteção contra pirataria direta e compartilhamento indevido de links estáticos.

### ADR 006: Tratamento de Moeda e Valores Financeiros
* **Contexto:** Cálculos monetários com tipos de ponto flutuante binário (`float` ou `number` padrão em JavaScript) sofrem com erros de arredondamento cumulativos.
* **Decisão:** Todos os valores monetários são representados no banco como `Decimal(12, 2)` (ou inteiros em centésimos de Kwanza se necessário) e manipulados com bibliotecas de precisão decimal. A moeda (`currency: "AOA"`) é obrigatoriamente persistida junto a cada valor.
* **Consequência:** Precisão contábil e auditoria financeira sem discrepâncias.
