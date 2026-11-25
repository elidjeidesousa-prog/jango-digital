"use client";

import React, { useState } from "react";
import { Card, CardHeader, CardTitle, CardDescription, CardContent, CardFooter } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { User, Mail, Phone, Lock, CheckCircle2, ShieldCheck } from "lucide-react";

export default function CustomerProfilePage() {
  const [fullName, setFullName] = useState("Cliente Jango Digital");
  const [email] = useState("cliente@exemplo.ao");
  const [phone, setPhone] = useState("+244 923 000 111");
  const [currentPassword, setCurrentPassword] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [saved, setSaved] = useState(false);

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    setSaved(true);
    setTimeout(() => setSaved(false), 3000);
  };

  return (
    <div className="space-y-6 w-full max-w-4xl">
      <div>
        <h1 className="text-2xl font-heading font-extrabold text-jango-green">
          Dados do Perfil
        </h1>
        <p className="text-xs text-gray-600 mt-1">
          Gerir as suas informações pessoais e credenciais de acesso à plataforma.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="md:col-span-2 space-y-6">
          <Card>
            <form onSubmit={handleSave}>
              <CardHeader>
                <CardTitle className="text-lg text-jango-green">Informações Pessoais</CardTitle>
                <CardDescription>
                  Estes dados são associados às suas encomendas e emissão de comprovativos.
                </CardDescription>
              </CardHeader>

              <CardContent className="space-y-4">
                {saved && (
                  <div className="p-3 bg-emerald-50 border border-emerald-200 text-emerald-800 text-xs rounded-md flex items-center gap-2">
                    <CheckCircle2 className="w-4 h-4 shrink-0" />
                    <span>Os seus dados foram atualizados com sucesso.</span>
                  </div>
                )}

                <div className="space-y-1.5">
                  <label className="text-xs font-semibold text-gray-700" htmlFor="name">
                    Nome Completo
                  </label>
                  <div className="relative">
                    <Input
                      id="name"
                      value={fullName}
                      onChange={(e) => setFullName(e.target.value)}
                      className="pl-9"
                    />
                    <User className="w-4 h-4 text-gray-400 absolute left-3 top-3" />
                  </div>
                </div>

                <div className="space-y-1.5">
                  <label className="text-xs font-semibold text-gray-700" htmlFor="email">
                    Endereço de Email (Principal)
                  </label>
                  <div className="relative">
                    <Input
                      id="email"
                      disabled
                      value={email}
                      className="pl-9 bg-gray-50 text-gray-500"
                    />
                    <Mail className="w-4 h-4 text-gray-400 absolute left-3 top-3" />
                  </div>
                  <p className="text-[11px] text-gray-400">
                    O email de registo não pode ser alterado diretamente por questões de segurança dos downloads.
                  </p>
                </div>

                <div className="space-y-1.5">
                  <label className="text-xs font-semibold text-gray-700" htmlFor="phone">
                    Número de Telefone / WhatsApp
                  </label>
                  <div className="relative">
                    <Input
                      id="phone"
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      className="pl-9"
                      placeholder="+244 9XX XXX XXX"
                    />
                    <Phone className="w-4 h-4 text-gray-400 absolute left-3 top-3" />
                  </div>
                </div>
              </CardContent>

              <CardFooter className="border-t border-gray-100 flex justify-end">
                <Button type="submit" variant="secondary" className="text-xs font-bold">
                  Guardar Alterações
                </Button>
              </CardFooter>
            </form>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle className="text-lg text-jango-green">Segurança e Palavra-passe</CardTitle>
              <CardDescription>
                Atualize a sua palavra-passe periodicamente para proteger os seus acessos.
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-1.5">
                <label className="text-xs font-semibold text-gray-700" htmlFor="current-pass">
                  Palavra-passe Atual
                </label>
                <Input
                  id="current-pass"
                  type="password"
                  placeholder="••••••••"
                  value={currentPassword}
                  onChange={(e) => setCurrentPassword(e.target.value)}
                />
              </div>

              <div className="space-y-1.5">
                <label className="text-xs font-semibold text-gray-700" htmlFor="new-pass">
                  Nova Palavra-passe
                </label>
                <Input
                  id="new-pass"
                  type="password"
                  placeholder="Mínimo de 8 caracteres"
                  value={newPassword}
                  onChange={(e) => setNewPassword(e.target.value)}
                />
              </div>
            </CardContent>
            <CardFooter className="border-t border-gray-100 flex justify-end">
              <Button variant="outline" className="text-xs font-semibold">
                Atualizar Palavra-passe
              </Button>
            </CardFooter>
          </Card>
        </div>

        <div className="space-y-6">
          <Card className="bg-jango-beige/40 border-jango-gold/30">
            <CardContent className="p-5 space-y-3">
              <div className="flex items-center gap-2 text-jango-green font-heading font-bold text-sm">
                <ShieldCheck className="w-5 h-5 text-jango-gold" />
                <span>Estado da Conta</span>
              </div>
              <Badge variant="outline" className="bg-emerald-100 text-emerald-800 border-emerald-300 text-xs">
                Conta Ativa e Verificada
              </Badge>
              <p className="text-xs text-gray-600 leading-relaxed">
                As suas compras digitais e acessos a cursos permanecem vinculados a este perfil e protegidos com criptografia.
              </p>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
