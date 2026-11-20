// Jango Digital — Seed Inicial (Dados não-sensíveis)
// Categorias oficiais, papéis (RBAC) e configurações básicas da plataforma

const { PrismaClient } = require("@prisma/client");
const prisma = new PrismaClient();

async function main() {
  console.log("Iniciando seed do Jango Digital...");

  // 1. Roles essenciais do sistema
  const roles = [
    { name: "OWNER", description: "Proprietário supremo da plataforma", isSystem: true },
    { name: "ADMIN", description: "Administrador com acesso à gestão operacional e financeira", isSystem: true },
    { name: "MANAGER", description: "Gestor de produtos, cursos e publicações", isSystem: true },
    { name: "SUPPORT", description: "Agente de atendimento e tickets de suporte", isSystem: true },
    { name: "CUSTOMER", description: "Cliente com acesso à biblioteca e cursos adquiridos", isSystem: true },
  ];

  for (const role of roles) {
    await prisma.role.upsert({
      where: { name: role.name },
      update: {},
      create: role,
    });
  }
  console.log("Papéis (RBAC) criados.");

  // 2. Categorias sugeridas do catálogo oficial
  const categories = [
    { name: "Livros e eBooks", slug: "livros-e-ebooks", description: "Livros digitais em PDF e EPUB sobre diversas áreas do saber." },
    { name: "Cursos e Masterclasses", slug: "cursos-e-masterclasses", description: "Formações digitais estruturadas com aulas e materiais de apoio." },
    { name: "Negócios e Empreendedorismo", slug: "negocios-e-empreendedorismo", description: "Recursos práticos para empreendedores e criação de negócios em Angola." },
    { name: "Educação e Aprendizagem", slug: "educacao-e-aprendizagem", description: "Materiais didáticos e recursos de desenvolvimento educacional." },
    { name: "Idiomas", slug: "idiomas", description: "Cursos e materiais para aprendizagem de línguas estrangeiras." },
    { name: "Produtividade", slug: "produtividade", description: "Métodos, guias e ferramentas para otimizar o tempo e a rotina de trabalho." },
    { name: "Desenvolvimento Pessoal", slug: "desenvolvimento-pessoal", description: "Conteúdos voltados para competências humanas e liderança." },
    { name: "Modelos e Ferramentas Digitais", slug: "templates-e-ferramentas", description: "Planilhas, apresentações e modelos prontos para aplicação imediata." },
    { name: "Recursos Criativos", slug: "recursos-criativos", description: "Arquivos gráficos, pacotes de design e ativos multimídia." },
  ];

  for (let i = 0; i < categories.length; i++) {
    const cat = categories[i];
    await prisma.category.upsert({
      where: { slug: cat.slug },
      update: {},
      create: {
        name: cat.name,
        slug: cat.slug,
        description: cat.description,
        sortOrder: i,
        isActive: true,
      },
    });
  }
  console.log("Categorias iniciais criadas.");

  // 3. Configurações de Sistema (dados institucionais padrão sem dados bancários reais)
  const settings = [
    { key: "store_name", value: "Jango Digital", description: "Nome oficial da loja", isPublic: true },
    { key: "store_slogan", value: "O conhecimento, as oportunidades e as soluções ao seu alcance.", description: "Slogan oficial", isPublic: true },
    { key: "primary_currency", value: "AOA", description: "Moeda padrão", isPublic: true },
    { key: "timezone", value: "Africa/Luanda", description: "Fuso horário de apresentação", isPublic: true },
    { key: "download_token_ttl_minutes", value: "30", description: "Tempo de vida dos tokens de download temporários", isPublic: false },
    { key: "max_downloads_per_token", value: "5", description: "Limite de downloads por token", isPublic: false },
  ];

  for (const s of settings) {
    await prisma.systemSetting.upsert({
      where: { key: s.key },
      update: {},
      create: s,
    });
  }
  console.log("Configurações do sistema inicializadas.");

  console.log("Seed finalizado com sucesso!");
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
