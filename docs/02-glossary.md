# Jango Digital — Glossário de Domínio e Termos Comerciais

Este glossário estabelece a terminologia oficial utilizada em toda a plataforma Jango Digital, alinhada ao mercado de Angola e às regras de negócio da arquitetura.

---

## 1. Termos de Utilizadores e Acesso (Identity & RBAC)

* **Visitante (Visitor):** Utilizador não autenticado que navega pela loja pública, pesquisa produtos e adiciona itens ao carrinho.
* **Cliente (Customer):** Utilizador autenticado com conta ativa, detentor de histórico de encomendas e acesso à sua Biblioteca Digital pessoal e cursos matriculados.
* **Suporte (Support):** Agente administrativo com permissão restrita para visualizar e responder a tickets de atendimento e consultar encomendas sem permissão de estorno ou alteração de catálogo.
* **Gestor (Manager):** Operador com permissão para gerir produtos, categorias, cursos, publicações e rever relatórios de vendas.
* **Administrador (Admin):** Utilizador com autoridade para gerir encomendas, verificar comprovativos de pagamento, aprovar reembolsos e configurar elementos do sistema.
* **Proprietário (Owner):** Nível máximo de autoridade (titular da plataforma). Possui privilégios exclusivos de gestão de utilizadores administrativos, credenciais críticas e auditoria, sendo protegido contra remoção ou rebaixamento.

---

## 2. Termos do Catálogo e Conteúdo Digital

* **Produto Digital (Digital Product):** Bem intangível comercializado na plataforma (e.g., eBooks em PDF/EPUB, ferramentas em ZIP, templates, recursos gráficos).
* **Ficheiro Privado (Private Asset):** Ficheiro associado a um produto pago, armazenado em bucket privado e acedido exclusivamente por tokens temporários ou URLs assinadas de curta duração.
* **Amostra / Pré-visualização (Preview):** Trecho público ou amostra gratuita disponibilizada para ajudar o cliente a avaliar o conteúdo antes da compra.
* **Curso (Course):** Formação digital estruturada em módulos/secções e aulas (vídeo, texto, ficheiros de apoio).
* **Matrícula (Enrollment):** Registo de vínculo ativo que concede a um cliente específico o direito de aceder e progredir nas aulas de um determinado curso.
* **Progresso da Aula (Lesson Progress):** Registo individual de conclusão ou tempo assistido por aula.

---

## 3. Termos Comerciais, Carrinho e Encomendas

* **Carrinho Multiproduto (Multi-product Cart):** Funcionalidade que permite ao cliente reunir múltiplos produtos digitais e cursos de diferentes categorias numa única encomenda.
* **Snapshot de Compra (Order Item Snapshot):** Registo imutável do nome do produto, SKU, preço unitário e desconto no instante exato da criação da encomenda, prevenindo alterações retroativas se o catálogo mudar.
* **Encomenda (Order):** Registo formal de intenção de compra agrupando itens, valores, cliente e estados.
* **Estados da Encomenda (Order Status):**
  * `DRAFT`: Encomenda em preparação no checkout.
  * `PENDING`: Encomenda submetida, aguardando início ou receção do pagamento.
  * `PROCESSING`: Pagamento sob verificação ou entrega digital em curso.
  * `COMPLETED`: Pagamento confirmado e todos os acessos digitais concedidos com sucesso.
  * `CANCELLED`: Encomenda cancelada por expiração de prazo, ação do cliente ou recusa administrativa.
  * `REFUNDED`: Encomenda integralmente estornada.

---

## 4. Pagamentos e Reconciliação (Mercado de Angola)

* **Kwanza (AOA / Kz):** Moeda oficial utilizada em todos os cálculos monetários da plataforma, com suporte a precisão decimal apropriada (nunca ponto flutuante binário).
* **Transferência Bancária (Bank Transfer):** Método de pagamento direto para conta bancária da empresa em Angola, com exibição de IBAN/coordenadas bancárias e referência única de encomenda.
* **Comprovativo de Pagamento (Proof of Payment):** Ficheiro (PDF, JPG, PNG) submetido pelo cliente para atestar o envio de fundos.
  * *Regra Crítica:* A mera submissão do comprovativo **NUNCA** libera o acesso digital. É obrigatória a conferência e confirmação administrativa independente.
* **Multicaixa Express (MCX):** Canal de pagamento móvel/interbancário de referência em Angola. A plataforma mantém arquitetura de adaptadores preparados para futura integração com gateway/provedor licenciado.
* **Estados do Pagamento (Payment Status):**
  * `PENDING`: Aguardando ação do cliente.
  * `AWAITING_VERIFICATION`: Comprovativo recebido, na fila de análise da administração.
  * `PAID`: Fundos confirmados na conta ou validados pelo gateway.
  * `FAILED`: Pagamento recusado ou cancelado pelo processador.
  * `CANCELLED`: Transação abortada.
  * `REFUNDED`: Valor devolvido ao comprador.
  * `PARTIALLY_REFUNDED`: Reembolso parcial de itens da encomenda.

---

## 5. Entrega Digital e Biblioteca

* **Direito de Acesso / Concessão (Entitlement):** Registo de autorização que liga de forma imutável a conta do cliente aos produtos digitais pagos.
* **Biblioteca Digital (Customer Library):** Secção privada na área do cliente onde são apresentados todos os bens digitais adquiridos, histórico de versões, instruções de utilização e links protegidos para download.
* **Token de Download Temporário (Temporary Download Token):** Mecanismo de segurança com prazo de expiração estrito (e.g., 15 a 60 minutos) e verificação de titularidade a cada requisição de transferência de ficheiro.
* **Estados da Entrega (Delivery Status):**
  * `PENDING`: Aguardando pagamento confirmado.
  * `IN_PROGRESS`: Processando concessão e notificação.
  * `DELIVERED`: Acesso registado com sucesso na biblioteca do cliente.
  * `PARTIALLY_DELIVERED`: Falha pontual em um dos itens de uma encomenda mista.
  * `FAILED`: Erro técnico na concessão (aciona alerta operacional).

---

## 6. Reembolsos e Auditoria

* **Pedido de Reembolso (Refund Request):** Solicitação formal aberta pelo cliente especificando o motivo e os itens.
* **Decisão Administrativa (Refund Decision):** Despacho fundamentado de aprovação ou recusa emitido por um Administrador/Owner com registo do motivo.
* **Execução Financeira (Financial Execution):** Ato contábil/bancário de devolução dos fundos, formalmente separado do pedido e da decisão.
* **Registo de Auditoria (Audit Log):** Registo imutável contendo autor, data/hora UTC, endereço IP, recurso afetado, estado anterior e estado novo de qualquer operação sensível.
