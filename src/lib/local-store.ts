// Sistema de Armazenamento Local Resiliente (Fallback quando PostgreSQL não está ativo localmente)
import fs from "fs";
import path from "path";

const dataDir = path.join(process.cwd(), ".data");
const usersFile = path.join(dataDir, "users.json");

if (!fs.existsSync(dataDir)) {
  fs.mkdirSync(dataDir, { recursive: true });
}

export interface LocalUser {
  id: string;
  email: string;
  fullName: string;
  passwordHash: string;
  phone?: string | null;
  role: string;
  createdAt: string;
}

export function getLocalUsers(): LocalUser[] {
  try {
    if (!fs.existsSync(usersFile)) {
      // Utilizadores padrão iniciais para teste imediato
      const defaultUsers: LocalUser[] = [
        {
          id: "admin-local-1",
          email: "admin@jango.ao",
          fullName: "Administrador Jango Digital",
          // Senha padrão 'admin1234'
          passwordHash: "$2a$12$e8YkYgD3wQ4tq8B1N7bLzeN4rFv31Wc5v8g2uVb4sE9A.3s4t2Jq2",
          role: "OWNER",
          createdAt: new Date().toISOString(),
        },
      ];
      fs.writeFileSync(usersFile, JSON.stringify(defaultUsers, null, 2), "utf8");
      return defaultUsers;
    }
    const data = fs.readFileSync(usersFile, "utf8");
    return JSON.parse(data);
  } catch {
    return [];
  }
}

export function saveLocalUser(user: LocalUser): void {
  const users = getLocalUsers();
  users.push(user);
  fs.writeFileSync(usersFile, JSON.stringify(users, null, 2), "utf8");
}

export function findLocalUserByEmail(email: string): LocalUser | undefined {
  const users = getLocalUsers();
  return users.find((u) => u.email.toLowerCase() === email.toLowerCase());
}

