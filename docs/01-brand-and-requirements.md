# Jango Digital — Identidade de Marca, Visão e Requisitos Gerais

**Versão:** 1.0 consolidada  
**Data:** 20 de Novembro de 2026  
**Mercado Inicial:** Angola  
**Moeda Principal:** Kwanza Angolano (AOA / Kz)  
**Idioma Principal:** Português de Angola (pt-AO)  
**Fuso Horário de Apresentação:** Africa/Luanda (WAT / UTC+1)  

---

## 1. Visão e Posicionamento

O **Jango Digital** é um ecossistema de comércio digital com posicionamento equilibrado:
* **Profissional e moderno:** design limpo, tipografia consistente e fluxos claros.
* **Acessível e fácil de usar:** navegação intuitiva em dispositivos móveis e computadores.
* **Capaz tecnologicamente:** arquitetura modular e escalável, automações robustas e integrações seguras.
* **Confiável e transparente:** sem falsas promessas, com rastreabilidade total de dados, pagamentos e acessos.

### Slogan Oficial
> *"O conhecimento, as oportunidades e as soluções ao seu alcance."*  
> *(English reference: “Knowledge, opportunities and solutions within your reach.”)*

### Princípios de Comunicação
* Tom claro, respeitoso, direto e positivo.
* Ausência de reivindicações de ganhos fáceis, enriquecimento rápido ou promessas enganosas.
* Informações comerciais, legais, tributárias e bancárias verdadeiras e configuráveis pelo proprietário (nunca hardcoded).

---

## 2. Identidade Visual e Sistema de Design

### 2.1 Paleta de Cores Oficial
| Nome do Token | Valor Hex | Uso Principal |
| :--- | :--- | :--- |
| **Primary Green** | `#103C2D` | Cabeçalhos, navegação principal, botões de ação primária, elementos institucionais. |
| **Gold** | `#D9A52B` | Acentos, realces, crachás de destaque, chamadas secundárias (usar com moderação e contraste WCAG AA). |
| **Beige** | `#F5F2E9` | Fundos suaves, secções editoriais, superfícies de apoio. |
| **Soft Black** | `#202522` | Tipografia principal, ícones de alto contraste, bordas destacadas. |
| **White** | `#FFFFFF` | Cartões, superfícies elevadas, áreas de leitura e formulários. |

### 2.2 Tipografia
* **Títulos e Cabeçalhos:** Montserrat (pesos 600, 700).
* **Corpo de Texto, Interfaces e Formulários:** Open Sans (pesos 400, 500, 600).
* Conformidade de acessibilidade: WCAG 2.2 nível AA para contrastes e tamanhos de toque mínimos (44x44px).

### 2.3 Logo e Símbolo
* Símbolo independente (para favicon, app icon, PWA, avatar).
* Logo horizontal (símbolo + "Jango Digital").
* Variantes para fundo claro e fundo escuro.

---

## 3. Os Três Ambientes Integrados

1. **Loja Pública (`src/app/(store)/`):**
   * Descoberta e visualização de produtos digitais e cursos sem necessidade de login prévio.
   * Pesquisa avançada, filtros por categoria/preço e ordenação.
   * Carrinho multiproduto persistente entre sessões e durante o processo de autenticação.
   * Checkout limpo com cálculo estrito no servidor (sem campo de NIF na versão inicial de lançamento).
   * Páginas institucionais, políticas e contactos.

2. **Área do Cliente — "Minha Conta" (`src/app/customer/`):**
   * Visão geral da conta, perfil e dados de contacto.
   * Histórico de encomendas e estado do pagamento.
   * **Biblioteca Digital:** acesso aos ficheiros adquiridos através de URLs temporárias seguras.
   * **Ambiente de Cursos:** acompanhamento de aulas, módulos e progresso de aprendizagem.
   * Gestão de pedidos de suporte e preferências de privacidade.

3. **Painel de Administração — "Jango Control Center" (`src/app/admin/`):**
   * Gestão de produtos, ficheiros privados, categorias e cursos.
   * Validação e reconciliação administrativa de comprovativos de transferência bancária.
   * Gestão e monitorização de encomendas e entregas digitais.
   * Gestão de clientes, pedidos de reembolso e suporte/tickets.
   * Dashboard financeiro com separação rigorosa entre valores confirmados e pendentes.
   * Registo e auditoria completa de ações administrativas (Audit Logs).
