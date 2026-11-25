// Script de verificação e inicialização da base de dados PostgreSQL
const { execSync } = require("child_process");

console.log("=========================================");
console.log("  Jango Digital — Inicialização de Dados ");
console.log("=========================================");

if (!process.env.DATABASE_URL) {
  console.error("ERRO: A variável DATABASE_URL não está definida.");
  console.log("Configure o seu ficheiro .env com os dados de ligação do PostgreSQL.");
  process.exit(1);
}

try {
  console.log("1. Gerando o Prisma Client...");
  execSync("npx prisma generate", { stdio: "inherit" });

  console.log("2. Aplicando o schema relacional no PostgreSQL...");
  execSync("npx prisma db push", { stdio: "inherit" });

  console.log("3. Executando seed de dados essenciais (Papéis, Categorias e Configurações)...");
  execSync("node prisma/seed.js", { stdio: "inherit" });

  console.log("Base de dados do Jango Digital inicializada com sucesso!");
} catch (error) {
  console.error("Falha ao inicializar a base de dados:", error.message);
  process.exit(1);
}
