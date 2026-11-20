# Jango Digital — Modelo Entidade-Relacionamento Formal (ERD)

Este documento define a modelagem formal da base de dados relacional (PostgreSQL) para a plataforma Jango Digital, mapeando entidades, atributos, cardinalidades, chaves primárias/estrangeiras e estados de negócio.

---

## 1. Visão Geral dos Domínios de Dados

A arquitetura de dados está organizada em 13 domínios coesos:

```
[Identity & RBAC] ──────┐
                        ├──► [Orders & Checkout] ◄────── [Cart]
[Catalog & Courses] ────┤             │
                        │             ▼
                        ├────► [Payments & Proofs]
                        │             │
                        ├────► [Digital Delivery & Library]
                        │             │
                        ├────► [Refunds & Complaints]
                        │
                        ├────► [Support & Tickets]
                        │
                        ├────► [Marketing & Coupons]
                        │
                        └────► [Finance, Audit & System Settings]
```

---

## 2. Entidades Detalhadas por Domínio

### 2.1 Domínio: Identidade e Controlo de Acesso (Identity & RBAC)

#### `users`
* `id`: UUID, Primary Key, default `gen_random_uuid()`
* `email`: VARCHAR(255), UNIQUE, NOT NULL
* `password_hash`: VARCHAR(255), NOT NULL
* `full_name`: VARCHAR(255), NOT NULL
* `phone`: VARCHAR(50), NULL (número de contacto para Angola)
* `is_active`: BOOLEAN, default `true`
* `email_verified_at`: TIMESTAMP WITH TIME ZONE, NULL
* `created_at`: TIMESTAMP WITH TIME ZONE, default `now()`
* `updated_at`: TIMESTAMP WITH TIME ZONE, default `now()`

#### `roles`
* `id`: UUID, Primary Key
* `name`: VARCHAR(50), UNIQUE, NOT NULL (e.g. `OWNER`, `ADMIN`, `MANAGER`, `SUPPORT`, `CUSTOMER`)
* `description`: VARCHAR(255), NULL
* `is_system`: BOOLEAN, default `true` (impede exclusão do cargo OWNER/ADMIN)

#### `permissions`
* `id`: UUID, Primary Key
* `code`: VARCHAR(100), UNIQUE, NOT NULL (e.g. `catalog:write`, `payments:verify`, `refunds:approve`, `users:manage`)
* `description`: VARCHAR(255), NULL

#### `user_roles`
* `user_id`: UUID, FK -> `users.id` ON DELETE CASCADE
* `role_id`: UUID, FK -> `roles.id` ON DELETE CASCADE
* Primary Key: `(user_id, role_id)`

#### `role_permissions`
* `role_id`: UUID, FK -> `roles.id` ON DELETE CASCADE
* `permission_id`: UUID, FK -> `permissions.id` ON DELETE CASCADE
* Primary Key: `(role_id, permission_id)`

#### `sessions`
* `id`: VARCHAR(255), Primary Key
* `user_id`: UUID, FK -> `users.id` ON DELETE CASCADE
* `expires_at`: TIMESTAMP WITH TIME ZONE, NOT NULL
* `ip_address`: VARCHAR(45), NULL
* `user_agent`: TEXT, NULL

---

### 2.2 Domínio: Catálogo e Produtos Digitais (Catalog)

#### `categories`
* `id`: UUID, Primary Key
* `name`: VARCHAR(100), NOT NULL
* `slug`: VARCHAR(120), UNIQUE, NOT NULL
* `description`: TEXT, NULL
* `parent_id`: UUID, NULL, FK -> `categories.id` ON DELETE SET NULL (subcategorias)
* `sort_order`: INTEGER, default 0
* `is_active`: BOOLEAN, default `true`

#### `products`
* `id`: UUID, Primary Key
* `sku`: VARCHAR(50), UNIQUE, NOT NULL
* `slug`: VARCHAR(150), UNIQUE, NOT NULL
* `title`: VARCHAR(255), NOT NULL
* `subtitle`: VARCHAR(255), NULL
* `description`: TEXT, NOT NULL
* `product_type`: VARCHAR(50), NOT NULL (e.g. `DIGITAL_FILE`, `COURSE`, `BUNDLE`)
* `status`: VARCHAR(30), default `'DRAFT'` (`DRAFT`, `PUBLISHED`, `UNPUBLISHED`, `ARCHIVED`)
* `regular_price`: DECIMAL(12, 2), NOT NULL (em AOA)
* `sale_price`: DECIMAL(12, 2), NULL
* `currency`: VARCHAR(3), default `'AOA'`, NOT NULL
* `featured_image_url`: TEXT, NULL
* `preview_url`: TEXT, NULL (amostra pública)
* `file_format`: VARCHAR(50), NULL (e.g. `PDF`, `EPUB`, `ZIP`, `MP4`)
* `file_size_bytes`: BIGINT, NULL
* `metadata`: JSONB, default `'{}'` (instruções de uso, licença, FAQs)
* `created_at`: TIMESTAMP WITH TIME ZONE, default `now()`
* `updated_at`: TIMESTAMP WITH TIME ZONE, default `now()`

#### `product_categories`
* `product_id`: UUID, FK -> `products.id` ON DELETE CASCADE
* `category_id`: UUID, FK -> `categories.id` ON DELETE CASCADE
* Primary Key: `(product_id, category_id)`

#### `product_files` (Ativos Digitais Pagos em Armazenamento Privado)
* `id`: UUID, Primary Key
* `product_id`: UUID, FK -> `products.id` ON DELETE CASCADE
* `storage_key`: VARCHAR(500), NOT NULL (caminho seguro no bucket privado)
* `original_filename`: VARCHAR(255), NOT NULL
* `file_size_bytes`: BIGINT, NOT NULL
* `mime_type`: VARCHAR(100), NOT NULL
* `version`: VARCHAR(20), default `'1.0'`
* `checksum_sha256`: VARCHAR(64), NULL
* `is_active`: BOOLEAN, default `true`
* `created_at`: TIMESTAMP WITH TIME ZONE, default `now()`

---

### 2.3 Domínio: Cursos e Formação (Courses)

#### `courses`
* `id`: UUID, Primary Key
* `product_id`: UUID, UNIQUE, FK -> `products.id` ON DELETE CASCADE
* `title`: VARCHAR(255), NOT NULL
* `headline`: VARCHAR(255), NULL
* `estimated_hours`: INTEGER, default 0
* `created_at`: TIMESTAMP WITH TIME ZONE, default `now()`

#### `course_sections`
* `id`: UUID, Primary Key
* `course_id`: UUID, FK -> `courses.id` ON DELETE CASCADE
* `title`: VARCHAR(255), NOT NULL
* `sort_order`: INTEGER, default 0

#### `lessons`
* `id`: UUID, Primary Key
* `section_id`: UUID, FK -> `course_sections.id` ON DELETE CASCADE
* `title`: VARCHAR(255), NOT NULL
* `slug`: VARCHAR(150), NOT NULL
* `content`: TEXT, NULL (conteúdo textual e diretrizes)
* `video_provider`: VARCHAR(50), NULL (e.g. `MUX`, `VIMEO_PRIVATE`, `DIRECT_STORAGE`)
* `video_id`: VARCHAR(255), NULL
* `duration_seconds`: INTEGER, default 0
* `is_preview`: BOOLEAN, default `false` (aula aberta para degustação)
* `sort_order`: INTEGER, default 0

#### `course_enrollments`
* `id`: UUID, Primary Key
* `user_id`: UUID, FK -> `users.id` ON DELETE CASCADE
* `course_id`: UUID, FK -> `courses.id` ON DELETE CASCADE
* `order_id`: UUID, NULL, FK -> `orders.id` ON DELETE SET NULL
* `status`: VARCHAR(30), default `'ACTIVE'` (`ACTIVE`, `SUSPENDED`, `COMPLETED`, `REVOKED`)
* `completed_at`: TIMESTAMP WITH TIME ZONE, NULL
* `created_at`: TIMESTAMP WITH TIME ZONE, default `now()`
* UNIQUE CONSTRAINT: `(user_id, course_id)`

#### `lesson_progress`
* `id`: UUID, Primary Key
* `enrollment_id`: UUID, FK -> `course_enrollments.id` ON DELETE CASCADE
* `lesson_id`: UUID, FK -> `lessons.id` ON DELETE CASCADE
* `is_completed`: BOOLEAN, default `false`
* `last_watched_seconds`: INTEGER, default 0
* `completed_at`: TIMESTAMP WITH TIME ZONE, NULL
* `updated_at`: TIMESTAMP WITH TIME ZONE, default `now()`
* UNIQUE CONSTRAINT: `(enrollment_id, lesson_id)`

---

### 2.4 Domínio: Carrinho e Checkout (Cart & Commerce)

#### `carts`
* `id`: UUID, Primary Key
* `user_id`: UUID, NULL, FK -> `users.id` ON DELETE CASCADE (NULL para visitante)
* `session_token`: VARCHAR(255), UNIQUE, NOT NULL (identificador de visitante anónimo)
* `expires_at`: TIMESTAMP WITH TIME ZONE, NOT NULL
* `created_at`: TIMESTAMP WITH TIME ZONE, default `now()`
* `updated_at`: TIMESTAMP WITH TIME ZONE, default `now()`

#### `cart_items`
* `id`: UUID, Primary Key
* `cart_id`: UUID, FK -> `carts.id` ON DELETE CASCADE
* `product_id`: UUID, FK -> `products.id` ON DELETE CASCADE
* `quantity`: INTEGER, default 1 (para produtos digitais tipicamente 1)
* `created_at`: TIMESTAMP WITH TIME ZONE, default `now()`
* UNIQUE CONSTRAINT: `(cart_id, product_id)`

#### `orders`
* `id`: UUID, Primary Key
* `order_number`: VARCHAR(50), UNIQUE, NOT NULL (e.g. `JD-2026-00001`)
* `user_id`: UUID, FK -> `users.id` ON DELETE RESTRICT
* `status`: VARCHAR(30), default `'PENDING'` (`DRAFT`, `PENDING`, `PROCESSING`, `COMPLETED`, `CANCELLED`, `REFUNDED`)
* `subtotal`: DECIMAL(12, 2), NOT NULL
* `discount_total`: DECIMAL(12, 2), default 0.00
* `total_amount`: DECIMAL(12, 2), NOT NULL
* `currency`: VARCHAR(3), default `'AOA'`, NOT NULL
* `customer_name`: VARCHAR(255), NOT NULL
* `customer_email`: VARCHAR(255), NOT NULL
* `customer_phone`: VARCHAR(50), NULL
* `coupon_id`: UUID, NULL, FK -> `coupons.id` ON DELETE SET NULL
* `created_at`: TIMESTAMP WITH TIME ZONE, default `now()`
* `updated_at`: TIMESTAMP WITH TIME ZONE, default `now()`

#### `order_items` (Snapshot Imutável)
* `id`: UUID, Primary Key
* `order_id`: UUID, FK -> `orders.id` ON DELETE CASCADE
* `product_id`: UUID, FK -> `products.id` ON DELETE RESTRICT
* `product_title_snapshot`: VARCHAR(255), NOT NULL
* `product_sku_snapshot`: VARCHAR(50), NOT NULL
* `product_type_snapshot`: VARCHAR(50), NOT NULL
* `unit_price`: DECIMAL(12, 2), NOT NULL
* `quantity`: INTEGER, NOT NULL
* `total_price`: DECIMAL(12, 2), NOT NULL

---

### 2.5 Domínio: Pagamentos e Reconciliação (Payments)

#### `payments`
* `id`: UUID, Primary Key
* `order_id`: UUID, UNIQUE, FK -> `orders.id` ON DELETE RESTRICT
* `payment_method`: VARCHAR(50), NOT NULL (`BANK_TRANSFER`, `MULTICAIXA_EXPRESS`)
* `status`: VARCHAR(30), default `'PENDING'` (`PENDING`, `AWAITING_VERIFICATION`, `PAID`, `FAILED`, `CANCELLED`, `REFUNDED`, `PARTIALLY_REFUNDED`)
* `amount`: DECIMAL(12, 2), NOT NULL
* `currency`: VARCHAR(3), default `'AOA'`, NOT NULL
* `reference_code`: VARCHAR(100), UNIQUE, NOT NULL (referência única da encomenda para pagamento)
* `verified_by_user_id`: UUID, NULL, FK -> `users.id` ON DELETE SET NULL
* `verified_at`: TIMESTAMP WITH TIME ZONE, NULL
* `rejection_reason`: TEXT, NULL
* `created_at`: TIMESTAMP WITH TIME ZONE, default `now()`
* `updated_at`: TIMESTAMP WITH TIME ZONE, default `now()`

#### `payment_proofs` (Comprovativos de Transferência Bancária)
* `id`: UUID, Primary Key
* `payment_id`: UUID, FK -> `payments.id` ON DELETE CASCADE
* `storage_key`: VARCHAR(500), NOT NULL
* `original_filename`: VARCHAR(255), NOT NULL
* `file_size_bytes`: BIGINT, NOT NULL
* `mime_type`: VARCHAR(100), NOT NULL
* `notes`: TEXT, NULL
* `submitted_at`: TIMESTAMP WITH TIME ZONE, default `now()`

#### `payment_events` (Histórico Contábil Imutável)
* `id`: UUID, Primary Key
* `payment_id`: UUID, FK -> `payments.id` ON DELETE CASCADE
* `event_type`: VARCHAR(50), NOT NULL (`CREATED`, `PROOF_SUBMITTED`, `VERIFIED_APPROVED`, `VERIFIED_REJECTED`, `GATEWAY_WEBHOOK`)
* `previous_status`: VARCHAR(30), NULL
* `new_status`: VARCHAR(30), NOT NULL
* `payload`: JSONB, default `'{}'`
* `created_at`: TIMESTAMP WITH TIME ZONE, default `now()`

---

### 2.6 Domínio: Entrega Digital e Biblioteca do Cliente (Delivery & Library)

#### `digital_deliveries`
* `id`: UUID, Primary Key
* `order_id`: UUID, FK -> `orders.id` ON DELETE RESTRICT
* `order_item_id`: UUID, UNIQUE, FK -> `order_items.id` ON DELETE RESTRICT
* `user_id`: UUID, FK -> `users.id` ON DELETE RESTRICT
* `status`: VARCHAR(30), default `'PENDING'` (`PENDING`, `IN_PROGRESS`, `DELIVERED`, `FAILED`)
* `delivered_at`: TIMESTAMP WITH TIME ZONE, NULL
* `error_message`: TEXT, NULL
* `created_at`: TIMESTAMP WITH TIME ZONE, default `now()`
* `updated_at`: TIMESTAMP WITH TIME ZONE, default `now()`

#### `customer_library` (Concessão Ativa de Acesso)
* `id`: UUID, Primary Key
* `user_id`: UUID, FK -> `users.id` ON DELETE CASCADE
* `product_id`: UUID, FK -> `products.id` ON DELETE RESTRICT
* `order_id`: UUID, FK -> `orders.id` ON DELETE RESTRICT
* `status`: VARCHAR(30), default `'ACTIVE'` (`ACTIVE`, `REVOKED`)
* `granted_at`: TIMESTAMP WITH TIME ZONE, default `now()`
* UNIQUE CONSTRAINT: `(user_id, product_id)`

#### `download_tokens`
* `id`: UUID, Primary Key
* `library_id`: UUID, FK -> `customer_library.id` ON DELETE CASCADE
* `product_file_id`: UUID, FK -> `product_files.id` ON DELETE CASCADE
* `user_id`: UUID, FK -> `users.id` ON DELETE CASCADE
* `token_hash`: VARCHAR(255), UNIQUE, NOT NULL
* `expires_at`: TIMESTAMP WITH TIME ZONE, NOT NULL
* `download_count`: INTEGER, default 0
* `max_downloads`: INTEGER, default 5
* `created_at`: TIMESTAMP WITH TIME ZONE, default `now()`

#### `download_logs`
* `id`: UUID, Primary Key
* `download_token_id`: UUID, FK -> `download_tokens.id` ON DELETE CASCADE
* `user_id`: UUID, FK -> `users.id` ON DELETE CASCADE
* `ip_address`: VARCHAR(45), NULL
* `user_agent`: TEXT, NULL
* `downloaded_at`: TIMESTAMP WITH TIME ZONE, default `now()`

---

### 2.7 Domínio: Reembolsos, Auditoria e Suporte (Governance & Operations)

#### `refund_requests`
* `id`: UUID, Primary Key
* `order_id`: UUID, FK -> `orders.id` ON DELETE RESTRICT
* `user_id`: UUID, FK -> `users.id` ON DELETE RESTRICT
* `reason`: TEXT, NOT NULL
* `requested_amount`: DECIMAL(12, 2), NOT NULL
* `status`: VARCHAR(30), default `'PENDING'` (`PENDING`, `APPROVED`, `REJECTED`, `EXECUTED`)
* `created_at`: TIMESTAMP WITH TIME ZONE, default `now()`

#### `refund_decisions`
* `id`: UUID, Primary Key
* `refund_request_id`: UUID, UNIQUE, FK -> `refund_requests.id` ON DELETE CASCADE
* `decided_by_user_id`: UUID, FK -> `users.id` ON DELETE RESTRICT
* `decision`: VARCHAR(20), NOT NULL (`APPROVED`, `REJECTED`)
* `justification`: TEXT, NOT NULL
* `decision_at`: TIMESTAMP WITH TIME ZONE, default `now()`

#### `refunds` (Execução Financeira)
* `id`: UUID, Primary Key
* `order_id`: UUID, FK -> `orders.id` ON DELETE RESTRICT
* `payment_id`: UUID, FK -> `payments.id` ON DELETE RESTRICT
* `decision_id`: UUID, FK -> `refund_decisions.id` ON DELETE RESTRICT
* `amount`: DECIMAL(12, 2), NOT NULL
* `currency`: VARCHAR(3), default `'AOA'`, NOT NULL
* `executed_by_user_id`: UUID, FK -> `users.id` ON DELETE RESTRICT
* `execution_reference`: VARCHAR(100), NULL (referência bancária da devolução)
* `executed_at`: TIMESTAMP WITH TIME ZONE, default `now()`

#### `audit_logs`
* `id`: UUID, Primary Key
* `user_id`: UUID, NULL, FK -> `users.id` ON DELETE SET NULL
* `action`: VARCHAR(100), NOT NULL (e.g. `PAYMENT_VERIFIED`, `REFUND_APPROVED`, `ROLE_UPDATED`)
* `resource`: VARCHAR(100), NOT NULL (e.g. `orders`, `payments`, `users`)
* `resource_id`: VARCHAR(100), NOT NULL
* `details`: JSONB, default `'{}'`
* `ip_address`: VARCHAR(45), NULL
* `user_agent`: TEXT, NULL
* `created_at`: TIMESTAMP WITH TIME ZONE, default `now()`

#### `support_tickets` & `support_messages`
* Gestão de solicitações de suporte, histórico de diálogo cliente-suporte, notas internas e estados (`OPEN`, `IN_PROGRESS`, `WAITING_CUSTOMER`, `RESOLVED`, `CLOSED`).

#### `system_settings`
* Tabela chave-valor para configurações da empresa (IBAN, coordenadas bancárias de Angola, nome do titular, taxas, chaves públicas, limites de download e parâmetros operacionais).
