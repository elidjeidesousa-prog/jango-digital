import React from "react";
import { getLocalUsers } from "@/lib/local-store";
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Users, ShieldCheck, UserCheck } from "lucide-react";

export const dynamic = "force-dynamic";

export default async function AdminUsersPage() {
  const users = getLocalUsers();

  const getRoleBadge = (role: string) => {
    switch (role) {
      case "OWNER":
        return <Badge variant="outline" className="bg-amber-100 text-amber-900 border-amber-300 font-bold">PROPRIETÁRIO (OWNER)</Badge>;
      case "ADMIN":
        return <Badge variant="outline" className="bg-emerald-100 text-emerald-800 border-emerald-300 font-bold">ADMINISTRADOR</Badge>;
      case "FINANCE":
        return <Badge variant="outline" className="bg-blue-100 text-blue-800 border-blue-300 font-bold">FINANÇAS</Badge>;
      case "SUPPORT":
        return <Badge variant="outline" className="bg-purple-100 text-purple-800 border-purple-300 font-bold">SUPORTE</Badge>;
      default:
        return <Badge variant="outline" className="bg-gray-100 text-gray-800 border-gray-300">CLIENTE</Badge>;
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-2xl font-heading font-extrabold text-jango-green">
            Utilizadores & Papéis (RBAC)
          </h1>
          <p className="text-xs text-gray-600 mt-1">
            Gestão de contas de utilizador, permissões e privilégios de acesso ao sistema Jango Digital.
          </p>
        </div>
      </div>

      <Card>
        <CardHeader className="border-b border-gray-100 py-4 flex flex-row items-center justify-between">
          <CardTitle className="text-base text-jango-green">
            Utilizadores Registados ({users.length})
          </CardTitle>
        </CardHeader>

        <CardContent className="p-0">
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse text-xs">
              <thead>
                <tr className="bg-gray-50 border-b border-gray-200 text-gray-600 uppercase tracking-wider font-semibold">
                  <th className="py-3 px-4">Nome Completo</th>
                  <th className="py-3 px-4">Correio Eletrónico</th>
                  <th className="py-3 px-4">Telefone</th>
                  <th className="py-3 px-4">Papel no Sistema</th>
                  <th className="py-3 px-4">Data de Criação</th>
                  <th className="py-3 px-4 text-right">Estado</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100">
                {users.map((user) => (
                  <tr key={user.id} className="hover:bg-gray-50/80 transition-colors">
                    <td className="py-3.5 px-4 font-semibold text-gray-900">
                      {user.fullName}
                    </td>
                    <td className="py-3.5 px-4 text-gray-600 font-mono">
                      {user.email}
                    </td>
                    <td className="py-3.5 px-4 text-gray-500">
                      {user.phone || "—"}
                    </td>
                    <td className="py-3.5 px-4">
                      {getRoleBadge(user.role)}
                    </td>
                    <td className="py-3.5 px-4 text-gray-500 whitespace-nowrap">
                      {new Date(user.createdAt).toLocaleDateString("pt-AO")}
                    </td>
                    <td className="py-3.5 px-4 text-right">
                      <span className="inline-flex items-center gap-1 text-[11px] font-semibold text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded border border-emerald-200">
                        <ShieldCheck className="w-3.5 h-3.5" /> Ativo
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
