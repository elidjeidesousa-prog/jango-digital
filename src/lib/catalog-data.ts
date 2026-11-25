export interface Product {
  id: string;
  slug: string;
  title: string;
  type: "DIGITAL_FILE" | "COURSE";
  format: string;
  category: string;
  categorySlug: string;
  regularPrice: number;
  salePrice: number | null;
  shortDesc: string;
  fullDesc: string;
  author: string;
  specs: string;
  fileSize: string;
  coverImage: string;
  creativeGallery: string[];
  highlights: string[];
}

export const CATEGORIES = [
  { slug: "livros-e-ebooks", title: "Livros e eBooks", count: 12 },
  { slug: "cursos-e-masterclasses", title: "Cursos e Masterclasses", count: 8 },
  { slug: "negocios-e-empreendedorismo", title: "Negócios e Empreendedorismo", count: 15 },
  { slug: "templates-e-ferramentas", title: "Modelos e Ferramentas", count: 10 },
  { slug: "idiomas", title: "Idiomas", count: 6 },
  { slug: "produtividade", title: "Produtividade", count: 9 },
];

export const INITIAL_PRODUCTS: Product[] = [
  {
    id: "prod-1",
    slug: "guia-gestao-financeira-pme-angola",
    title: "Guia de Gestão Financeira para Pequenas Empresas em Angola",
    type: "DIGITAL_FILE",
    format: "PDF + Planilhas de Apoio",
    category: "Negócios e Empreendedorismo",
    categorySlug: "negocios-e-empreendedorismo",
    regularPrice: 14500,
    salePrice: 11500,
    shortDesc: "Manual prático de controlo de caixa, margens e custos operacionais ajustado ao contexto financeiro angolano.",
    fullDesc: "Um compêndio essencial para gestores e empresários que operam no mercado de Angola. Aborda controlo de tesouraria em Kwanzas, gestão cambial para importação, optimização de custos de pessoal, obrigações com a AGT e planeamento orçamental anual.",
    author: "Dr. Domingos Panzo (Auditor & Consultor Financeiro)",
    specs: "248 páginas • Edição 2026",
    fileSize: "18.4 MB (Download Seguro)",
    coverImage: "https://images.unsplash.com/photo-1554224155-6726b3ff858f?auto=format&fit=crop&w=800&q=80",
    creativeGallery: [
      "https://images.unsplash.com/photo-1554224155-6726b3ff858f?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1551836022-d5d88e9218df?auto=format&fit=crop&w=800&q=80"
    ],
    highlights: [
      "Adaptação integral ao regime fiscal da AGT",
      "Modelos de folha de caixa e fluxo projetado em Excel",
      "Estratégias de mitigação da desvalorização cambial",
      "Checklists operacionais para fecho mensal de contas",
    ],
  },
  {
    id: "prod-2",
    slug: "curso-oratoria-comunicacao-profissional",
    title: "Curso Prático de Oratória e Comunicação Assertiva",
    type: "COURSE",
    format: "Aulas em Vídeo + Apostilas",
    category: "Cursos e Masterclasses",
    categorySlug: "cursos-e-masterclasses",
    regularPrice: 28000,
    salePrice: 22000,
    shortDesc: "Aprenda a estruturar discursos, conduzir reuniões corporativas e falar com clareza e autoridade.",
    fullDesc: "Formação completa com 12 módulos gravados e materiais didáticos para profissionais que pretendem liderar apresentações de sucesso, negociações de alto impacto e vencer a inibição de falar em público.",
    author: "Profa. Carla Cassoma (Especialista em Comunicação)",
    specs: "12 Módulos • 4h 30m de vídeo • Certificado digital",
    fileSize: "Acesso Imediato na Plataforma",
    coverImage: "https://images.unsplash.com/photo-1475721027785-f74eccf877e2?auto=format&fit=crop&w=800&q=80",
    creativeGallery: [
      "https://images.unsplash.com/photo-1475721027785-f74eccf877e2?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1524178232363-1fb2b075b655?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1516321318423-f06f85e504b3?auto=format&fit=crop&w=800&q=80"
    ],
    highlights: [
      "Técnicas de modulação de voz e postura corporal",
      "Estrutura persuasiva para reuniões comerciais",
      "Roteiros para apresentações no Microsoft PowerPoint",
      "Acesso vitalício às gravações e atualizações",
    ],
  },
  {
    id: "prod-3",
    slug: "pacote-planilhas-orcamento-fluxo-caixa",
    title: "Pacote Profissional de Planilhas: Fluxo de Caixa e Orçamento",
    type: "DIGITAL_FILE",
    format: "ZIP (Excel .XLSX)",
    category: "Modelos e Ferramentas",
    categorySlug: "templates-e-ferramentas",
    regularPrice: 9500,
    salePrice: null,
    shortDesc: "Templates automatizados em Excel prontos para utilização com gráficos e relatórios gerenciais.",
    fullDesc: "Kit de ferramentas digitais prontas com fórmulas automáticas, gráficos dinâmicos de faturamento, dashboards de custos e controlo de pagamentos a fornecedores. Compatível com Excel 2016 ou superior e Google Sheets.",
    author: "Equipa Técnica Jango Digital",
    specs: "5 Planilhas Profissionais + Manual em PDF",
    fileSize: "12.2 MB",
    coverImage: "https://images.unsplash.com/photo-1543286386-713bdd548da4?auto=format&fit=crop&w=800&q=80",
    creativeGallery: [
      "https://images.unsplash.com/photo-1543286386-713bdd548da4?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=800&q=80"
    ],
    highlights: [
      "Dashboards visuais com gráficos em tempo real",
      "Módulo de conciliação bancária BAI, BFA e BIC",
      "Sem fórmulas bloqueadas (100% personalizável)",
      "Manual de instruções passo a passo em PDF",
    ],
  },
  {
    id: "prod-4",
    slug: "manual-juridico-contratos-angola",
    title: "Manual Jurídico de Contratos Comerciais e Laborais em Angola",
    type: "DIGITAL_FILE",
    format: "PDF + Minutas em Word (.docx)",
    category: "Negócios e Empreendedorismo",
    categorySlug: "negocios-e-empreendedorismo",
    regularPrice: 18000,
    salePrice: 14000,
    shortDesc: "Modelos e diretrizes jurídicas conforme a Lei Geral do Trabalho e Código Comercial de Angola.",
    fullDesc: "Coletânea estruturada com mais de 25 minutas contratuais editáveis, incluindo contratos de prestação de serviços, termos de confidencialidade (NDA), contratos de trabalho por tempo determinado e acordos de parceria.",
    author: "Gabinete Jurídico & Consultores Associados",
    specs: "190 páginas + 25 ficheiros Word editáveis",
    fileSize: "15.7 MB",
    coverImage: "https://images.unsplash.com/photo-1450133064473-71024230f91b?auto=format&fit=crop&w=800&q=80",
    creativeGallery: [
      "https://images.unsplash.com/photo-1450133064473-71024230f91b?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1589829545856-d10d557cf95f?auto=format&fit=crop&w=800&q=80"
    ],
    highlights: [
      "Atualizado com a mais recente Lei Geral do Trabalho de Angola",
      "Cláusulas de proteção de propriedade intelectual",
      "Minutas prontas para preenchimento no Microsoft Word",
      "Notas explicativas sobre cada cláusula",
    ],
  },
  {
    id: "prod-5",
    slug: "masterclass-marketing-digital-angola",
    title: "Masterclass: Estratégias de Marketing Digital no Mercado Angolano",
    type: "COURSE",
    format: "Vídeo Aulas + Planos de Ação",
    category: "Cursos e Masterclasses",
    categorySlug: "cursos-e-masterclasses",
    regularPrice: 24000,
    salePrice: 19500,
    shortDesc: "Como gerar vendas consistentes através de anúncios no Facebook, Instagram e WhatsApp Business.",
    fullDesc: "Descubra como posicionar a sua marca e atrair clientes qualificados em Angola, explorando estratégias adaptadas ao comportamento de consumo local, pagamento por multicaixa e atendimento direto pelo WhatsApp.",
    author: "Mauro Vunge (Consultor de Tráfego & Crescimento)",
    specs: "8 Aulas Práticas • Estudos de Caso Reais",
    fileSize: "Acesso Imediato na Plataforma",
    coverImage: "https://images.unsplash.com/photo-1611162617474-5b21e879e113?auto=format&fit=crop&w=800&q=80",
    creativeGallery: [
      "https://images.unsplash.com/photo-1611162617474-5b21e879e113?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1432888622747-4eb9a8efeb07?auto=format&fit=crop&w=800&q=80"
    ],
    highlights: [
      "Configuração correta do gestor de anúncios Meta para Angola",
      "Estratégia de funil de vendas via WhatsApp Business",
      "Criação de criativos e copys que convertem",
      "Métricas essenciais: CAC, ROAS e taxa de conversão",
    ],
  },
  {
    id: "prod-6",
    slug: "e-book-ingles-para-negocios",
    title: "Inglês para Negócios: Guia Prático para Reuniões e Negociações",
    type: "DIGITAL_FILE",
    format: "PDF + Áudios em MP3",
    category: "Idiomas",
    categorySlug: "idiomas",
    regularPrice: 12000,
    salePrice: null,
    shortDesc: "Vocabulário corporativo essencial, expressões idiomáticas e simulações de entrevistas e apresentações.",
    fullDesc: "Aprenda a comunicar com parceiros internacionais, redigir emails profissionais de forma assertiva e participar de reuniões em inglês sem receio. Inclui faixas de áudio nativo para treino auditivo e pronúncia.",
    author: "Prof. Kenneth Silva (Instrutor Executivo)",
    specs: "140 páginas + 40 faixas de áudio MP3",
    fileSize: "68.5 MB",
    coverImage: "https://images.unsplash.com/photo-1544716278-ca5e3f4abd8c?auto=format&fit=crop&w=800&q=80",
    creativeGallery: [
      "https://images.unsplash.com/photo-1544716278-ca5e3f4abd8c?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1517842645767-c639042777db?auto=format&fit=crop&w=800&q=80"
    ],
    highlights: [
      "Vocabulário técnico de contratos, vendas e logística",
      "Modelos prontos de emails formais em inglês",
      "Áudios gravados por locutores nativos britânicos e americanos",
      "Exercícios práticos com gabarito de respostas",
    ],
  },
];

export const PRODUCTS: Product[] = [...INITIAL_PRODUCTS];

export function getAllProducts(): Product[] {
  return PRODUCTS;
}

export function getProductBySlug(slug: string): Product | undefined {
  return PRODUCTS.find((p) => p.slug === slug);
}

export function getProductsByCategory(categorySlug: string): Product[] {
  return PRODUCTS.filter((p) => p.categorySlug === categorySlug);
}

export function registerMemoryProduct(product: Product): void {
  const existingIdx = PRODUCTS.findIndex((p) => p.slug === product.slug);
  if (existingIdx >= 0) {
    PRODUCTS[existingIdx] = product;
  } else {
    PRODUCTS.unshift(product);
  }
}
