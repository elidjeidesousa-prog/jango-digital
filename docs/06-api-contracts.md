# Jango Digital — Contratos de API e Server Actions

Este documento formaliza os contratos das rotas e Server Actions da plataforma, incluindo regras de autenticação, RBAC, parâmetros de entrada (validados via Zod), respostas estruturadas, tratamento de erros e idempotência.

---

## 1. Padrões Globais de Resposta

Todas as rotas sob `/api/v1` e Server Actions seguem a estrutura padronizada:

### Resposta de Sucesso (HTTP 200 / 201)
```json
{
  "success": true,
  "data": { ... },
  "meta": {
    "timestamp": "2026-11-20T14:00:00Z",
    "requestId": "req_abc123"
  }
}
```

### Resposta de Erro (HTTP 400 / 401 / 403 / 404 / 409 / 422 / 500)
```json
{
  "success": false,
  "error": {
    "code": "INVALID_PAYLOAD",
    "message": "Dados de entrada inválidos.",
    "details": [
      {
        "field": "customer_phone",
        "message": "Formato de telefone inválido para Angola."
      }
    ]
  }
}
```

---

## 2. Contratos por Domínio

### 2.1 Autenticação e Sessão (Auth)

* **`POST /api/v1/auth/register`**
  * **Objetivo:** Criar nova conta de cliente.
  * **Acesso:** Público (Visitante).
  * **Payload:** `{ email, password, full_name, phone }`
  * **Validação:** Senha mínima de 8 caracteres, email válido RFC 5322.
  * **Efeito:** Criação do registo `users`, associação ao role `CUSTOMER` e emissão de sessão.

* **`POST /api/v1/auth/login`**
  * **Objetivo:** Autenticação de credenciais.
  * **Payload:** `{ email, password }`
  * **Efeito:** Verificação de hash (Argon2id ou bcrypt), criação de cookie de sessão HttpOnly, Secure, SameSite=Lax.

---

### 2.2 Catálogo Público (Catalog)

* **`GET /api/v1/catalog/products`**
  * **Objetivo:** Listar produtos publicados com paginação e filtros.
  * **Acesso:** Público.
  * **Query Params:** `category_slug`, `search`, `min_price`, `max_price`, `type`, `page`, `limit`.
  * **Regra:** Retorna apenas produtos com `status = 'PUBLISHED'`. Preços em AOA.

* **`GET /api/v1/catalog/products/:slug`**
  * **Objetivo:** Obter detalhes completos do produto para a página pública.
  * **Acesso:** Público.
  * **Retorno:** Título, descrição, preço regular/promocional, autor, preview, FAQs, ecrãs e benefícios. Nunca expõe dados do storage de ficheiros privados.

---

### 2.3 Carrinho e Checkout (Commerce)

* **`POST /api/v1/cart/items` / Server Action: `addToCart`**
  * **Objetivo:** Adicionar produto ao carrinho.
  * **Acesso:** Público (sessão anónima por cookie de token) ou Cliente logado.
  * **Payload:** `{ product_id, quantity }`
  * **Regra:** Verifica se o produto está publicado e se já existe no carrinho.

* **`POST /api/v1/checkout/create-order` / Server Action: `createOrder`**
  * **Objetivo:** Finalizar checkout e criar encomenda pendente.
  * **Acesso:** Cliente autenticado.
  * **Headers/Header de Idempotência:** `Idempotency-Key` (evita duplicar encomendas ao clicar duas vezes).
  * **Payload:** `{ customer_name, customer_email, customer_phone, payment_method, coupon_code }`
  * **Processamento no Servidor:**
    1. Recalcula preços de cada item do carrinho diretamente do banco.
    2. Aplica regras e validações do cupão (validade, limite de uso).
    3. Cria `orders` com estado `PENDING`.
    4. Cria snapshots em `order_items`.
    5. Cria `payments` com referência única (`reference_code`) formatada.
    6. Esvazia o carrinho do cliente.
  * **Retorno:** `{ order_id, order_number, total_amount, reference_code, payment_instructions }`

---

### 2.4 Pagamentos e Comprovativos (Payments)

* **`POST /api/v1/payments/:order_id/proof` / Server Action: `submitPaymentProof`**
  * **Objetivo:** Cliente envia comprovativo da transferência bancária.
  * **Acesso:** Cliente proprietário da encomenda (`order.user_id === session.user.id`).
  * **Payload (Multipart/Form-Data):** `file` (PDF, JPG, PNG, máx 5MB), `notes`.
  * **Processamento:**
    1. Upload para o bucket privado em pasta isolada de comprovativos.
    2. Registo em `payment_proofs`.
    3. Atualização do estado do pagamento para `AWAITING_VERIFICATION`.
    4. Registo no histórico `payment_events`.
    5. **Aviso:** A encomenda permanece com entrega pendente até a revisão administrativa.

* **`POST /api/v1/admin/payments/:payment_id/verify` / Server Action: `verifyPayment`**
  * **Objetivo:** Administrador aprova ou rejeita o pagamento.
  * **Acesso:** Restrito a utilizadores com permissão `payments:verify` (`ADMIN` ou `OWNER`).
  * **Payload:** `{ decision: "APPROVED" | "REJECTED", reason?: string, bank_transaction_ref?: string }`
  * **Processamento Transacional (ACID):**
    * Se `APPROVED`:
      1. Atualiza `payments.status = 'PAID'`, `verified_at = now()`, `verified_by_user_id = admin.id`.
      2. Atualiza `orders.status = 'PROCESSING'` ou `'COMPLETED'`.
      3. Dispara serviço de concessão digital:
         * Insere itens na `customer_library`.
         * Cria matrículas ativas em `course_enrollments` para cursos inclusos.
         * Atualiza `digital_deliveries.status = 'DELIVERED'`.
      4. Gera `audit_logs` e notificação de boas-vindas/entrega para o cliente.
    * Se `REJECTED`:
      1. Atualiza `payments.status = 'FAILED'`, armazena o motivo fundamentado.
      2. Notifica o cliente para correção ou envio de novo comprovativo.
      3. Gera `audit_logs`.

---

### 2.5 Biblioteca Digital e Downloads Seguros (Library & Delivery)

* **`GET /api/v1/customer/library`**
  * **Objetivo:** Listar todos os produtos e cursos que o cliente possui acesso legítimo.
  * **Acesso:** Cliente autenticado.

* **`POST /api/v1/customer/library/:product_id/download-url`**
  * **Objetivo:** Obter link seguro temporário para descarregar o ficheiro do produto.
  * **Acesso:** Cliente autenticado proprietário da concessão (`customer_library`).
  * **Processamento:**
    1. Verifica se existe vínculo ativo em `customer_library` com `status = 'ACTIVE'`.
    2. Valida limite de downloads e expiração.
    3. Gera URL assinada de acesso direto ao storage privado com validade de 30 minutos.
    4. Regista evento em `download_logs`.
  * **Retorno:** `{ download_url, expires_at }`

---

### 2.6 Cursos e Progresso (Courses)

* **`GET /api/v1/customer/courses/:course_id`**
  * **Objetivo:** Obter grade de aulas e progresso do aluno.
  * **Acesso:** Aluno matriculado com `course_enrollments.status = 'ACTIVE'`.

* **`POST /api/v1/customer/courses/:course_id/lessons/:lesson_id/progress`**
  * **Objetivo:** Atualizar progresso ou marcar aula como concluída.
  * **Payload:** `{ is_completed, last_watched_seconds }`
