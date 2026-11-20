# Jango Digital — Critérios de Aceitação e Definition of Done

Este documento formaliza as condições obrigatórias para que cada funcionalidade e o projeto como um todo sejam considerados concluídos ("Done").

---

## 1. Critérios Mínimos de Aceitação (Regras Inegociáveis)

1. **Isolamento Absoluto de Dados:**
   * Nenhum cliente pode, sob qualquer circunstância ou manipulação de parâmetros (IDOR), visualizar encomendas, comprovativos, ficheiros ou dados pessoais de outro cliente.
   * A verificação de titularidade (`userId === session.user.id`) deve ser executada obrigatoriamente no servidor em todas as consultas e Server Actions.

2. **Inviolabilidade da Entrega Digital:**
   * A mera submissão de um comprovativo de pagamento por transferência bancária **NUNCA** libera o produto ou curso na biblioteca do cliente.
   * A entrega digital automática só é disparada após o registo de confirmação legítima do pagamento (por aprovação administrativa autenticada ou webhook assinado de gateway homologado).

3. **Idempotência de Pagamentos e Entregas:**
   * Um pagamento confirmado múltiplas vezes (e.g. repetição de requisição ou reenvio de webhook) nunca gera duplicação de entregas, matrículas ou cobranças.

4. **Soberania do Servidor nos Cálculos Comerciais:**
   * Todos os preços, descontos de cupão, taxas e totais de encomendas são calculados exclusivamente no servidor a partir do catálogo persistido na base de dados.
   * O frontend envia apenas a lista de IDs e quantidades; qualquer valor de preço enviado pelo cliente é categoricamente ignorado.

5. **Controlo Rígido de Reembolsos:**
   * Pedidos de reembolso abertos por clientes nunca realizam estorno automático de fundos ou cancelamento imediato de acesso sem a prévia revisão e despacho fundamentado de um Administrador ou Owner.
   * O fluxo separa com clareza: Pedido -> Decisão Administrativa -> Execução Financeira -> Registo de Confirmação.

6. **Independência dos Estados Operacionais:**
   * O estado da Encomenda (`OrderStatus`), o estado do Pagamento (`PaymentStatus`) e o estado da Entrega (`DeliveryStatus`) são geridos em campos e tabelas independentes, mantendo coerência lógica sem sobreposição.

7. **Auditoria de Operações Sensíveis:**
   * Todas as ações administrativas (aprovação/rejeição de pagamentos, criação/exclusão de utilizadores, alteração de permissões RBAC, concessão de reembolsos e modificação de preços de catálogo) geram registos imutáveis na tabela de `audit_logs`.

8. **Tratamento Seguro de Erros e Uploads:**
   * Respostas de erro para o utilizador final nunca expõem stack traces, credenciais, consultas SQL internas ou caminhos do servidor.
   * Uploads de comprovativos passam por validação de tamanho (máximo 5MB), extensão permitida (`.pdf`, `.jpg`, `.jpeg`, `.png`) e verificação de tipo MIME.

---

## 2. Definition of Done (Pronto para Lançamento)

O ecossistema Jango Digital é considerado pronto para lançamento quando:
* [ ] As 3 interfaces principais (Loja Pública, Minha Conta e Jango Control Center) estão integradas e funcionais.
* [ ] O catálogo e o módulo de cursos operam em conformidade com o escopo desenhado.
* [ ] A autenticação e a matriz RBAC estão testadas com testes automatizados.
* [ ] O carrinho multiproduto e o fluxo de checkout operam sem falhas de cálculo.
* [ ] O fluxo de pagamento por transferência bancária está totalmente operacional com fila de verificação administrativa.
* [ ] A entrega digital automatizada e a geração de links temporários de download operam de forma segura e idempotente.
* [ ] Os formulários e layouts cumprem os critérios de acessibilidade WCAG 2.2 AA e responsividade completa (mobile e desktop).
* [ ] A bateria de testes unitários, de integração e ponta-a-ponta (E2E) é executada com sucesso.
* [ ] As variáveis de ambiente estão documentadas em `.env.example` sem dados sensíveis expostos.
