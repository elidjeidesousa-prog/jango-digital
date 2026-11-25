"use server";

import { z } from "zod";

const askCustomerAssistantSchema = z.object({
  question: z.string().min(2, "A pergunta deve ter pelo menos 2 caracteres.").max(500),
});

export interface AssistantResponse {
  success: boolean;
  answer: string;
  suggestedActions?: Array<{ label: string; href: string }>;
}

// Base de conhecimento oficial do Jango Digital (dados reais auditados)
const KNOWLEDGE_BASE = {
  currency: "Kwanza Angolano (AOA / Kz)",
  paymentMethods: "Transferência Bancária direta (com envio de comprovativo) e Multicaixa Express (MCX).",
  delivery: "Entrega digital automática na sua Biblioteca Pessoal assim que o pagamento for verificado pela equipa de reconciliação em Luanda.",
  formats: "Livros e Manuais em PDF e EPUB; Ferramentas em ZIP/Excel; Cursos em vídeo com aulas gravadas e recursos de apoio.",
  supportHours: "Segunda a Sexta, das 08h00 às 18h00 (Fuso horário de Luanda / Africa/Luanda).",
};

/**
 * Assistente Virtual do Cliente Jango Digital (em Português de Angola).
 * Regras estritas:
 * - Utiliza apenas dados reais e autorizados.
 * - Nunca inventa preços, descontos não existentes ou confirmações de pagamento.
 * - Nunca solicita senhas, dados bancários privados ou códigos confidenciais.
 */
export async function askCustomerAssistantAction(
  question: string
): Promise<AssistantResponse> {
  const normalized = question.toLowerCase().trim();

  // 1. Dúvidas sobre pagamentos
  if (normalized.includes("pagar") || normalized.includes("pagamento") || normalized.includes("transferencia") || normalized.includes("express") || normalized.includes("multicaixa") || normalized.includes("moeda")) {
    return {
      success: true,
      answer: `No Jango Digital todas as compras são processadas em Kwanzas (AOA/Kz). Aceitamos Transferência Bancária para contas nacionais e Multicaixa Express. Após efetuar a transferência, basta anexar o comprovativo na página da sua encomenda para ser conferido pela nossa equipa em Luanda.`,
      suggestedActions: [
        { label: "Ver Instruções de Pagamento", href: "/payment-methods" },
        { label: "Minhas Encomendas", href: "/customer/orders" },
      ],
    };
  }

  // 2. Dúvidas sobre entrega digital e downloads
  if (normalized.includes("download") || normalized.includes("descarregar") || normalized.includes("acesso") || normalized.includes("ficheiro") || normalized.includes("biblioteca") || normalized.includes("entrega")) {
    return {
      success: true,
      answer: `Os ficheiros digitais adquiridos (PDF, EPUB, planilhas) são disponibilizados na sua Biblioteca Digital logo após a verificação do pagamento. Para sua segurança, os links de download utilizam tokens protegidos válidos por 30 minutos e permitem até 5 transferências.`,
      suggestedActions: [
        { label: "Ir para a Minha Biblioteca", href: "/customer/library" },
        { label: "Termos de Entrega", href: "/delivery-policy" },
      ],
    };
  }

  // 3. Dúvidas sobre cursos e aulas
  if (normalized.includes("curso") || normalized.includes("aula") || normalized.includes("masterclass") || normalized.includes("aprender") || normalized.includes("formacao")) {
    return {
      success: true,
      answer: `Os nossos cursos são estruturados em módulos e aulas práticas com acompanhamento de progresso. Após a confirmação da matrícula, tem acesso vitalício ao player de aulas e a todos os recursos complementares.`,
      suggestedActions: [
        { label: "Explorar Catálogo de Cursos", href: "/courses" },
        { label: "Meus Cursos Matriculados", href: "/customer/courses" },
      ],
    };
  }

  // 4. Dúvidas sobre reembolso e cancelamentos
  if (normalized.includes("reembolso") || normalized.includes("devolucao") || normalized.includes("cancelar") || normalized.includes("estorno")) {
    return {
      success: true,
      answer: `Se encontrou problemas técnicos com um produto digital adquirido, pode submeter um pedido de reembolso através da sua conta. O processo entra em análise detalhada pela administração e, após aprovação, o estorno é processado por transferência bancária para o seu IBAN em Angola.`,
      suggestedActions: [
        { label: "Política de Reembolso", href: "/refund-policy" },
        { label: "Contactar Suporte", href: "/customer/support" },
      ],
    };
  }

  // Resposta padrão e encaminhamento para apoio humano
  return {
    success: true,
    answer: `Sou o assistente digital do Jango Digital. Posso esclarecer dúvidas sobre os nossos livros, cursos, métodos de pagamento em Kwanzas e acesso aos seus downloads. Para questões específicas sobre a sua conta, pode também abrir um ticket de atendimento com a nossa equipa de Luanda.`,
    suggestedActions: [
      { label: "Ver Catálogo Completo", href: "/catalog" },
      { label: "Falar com Apoio ao Cliente", href: "/customer/support" },
      { label: "Perguntas Frequentes", href: "/faq" },
    ],
  };
}
