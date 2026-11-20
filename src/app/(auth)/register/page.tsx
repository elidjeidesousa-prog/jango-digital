"use client";

import React, { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { Card, CardHeader, CardTitle, CardDescription, CardContent, CardFooter } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Logo } from "@/components/ui/logo";
import { User, Mail, Lock, Phone, AlertCircle, CheckCircle } from "lucide-react";
import { registerCustomer } from "@/modules/identity/actions";

export default function RegisterPage() {
  const router = useRouter();
  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);

    if (password !== confirmPassword) {
      setError("As palavras-passe introduzidas não coincidem.");
      return;
    }

    if (password.length < 8) {
      setError("A palavra-passe deve ter pelo menos 8 caracteres.");
      return;
    }

    setLoading(true);

    try {
      const res = await registerCustomer({
        fullName,
        email,
        phone,
        password,
      });

      if (!res.success) {
        setError(res.error || "Ocorreu um erro ao registar a conta.");
      } else {
        setSuccess(true);
        setTimeout(() => {
          router.push("/login");
        }, 2000);
      }
    } catch {
      setError("Erro de ligação ao servidor. Por favor, tente novamente.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-[80vh] flex items-center justify-center px-4 py-12">
      <div className="w-full max-w-md space-y-6">
        <div className="text-center">
          <Logo variant="horizontal" className="justify-center mb-4" />
          <h1 className="text-2xl font-heading font-bold text-jango-green">
            Criar Conta no Jango Digital
          </h1>
          <p className="text-sm text-gray-600 mt-1">
            Junte-se à plataforma e tenha acesso imediato aos seus conteúdos digitais.
          </p>
        </div>

        <Card>
          {success ? (
            <CardContent className="p-8 text-center space-y-4">
              <div className="w-12 h-12 rounded-full bg-emerald-100 text-emerald-700 flex items-center justify-center mx-auto">
                <CheckCircle className="w-6 h-6" />
              </div>
              <h2 className="text-xl font-heading font-bold text-jango-green">
                Conta Criada com Sucesso!
              </h2>
              <p className="text-xs text-gray-600">
                A redirecionar para a página de início de sessão...
              </p>
            </CardContent>
          ) : (
            <form onSubmit={handleSubmit}>
              <CardHeader className="space-y-1">
                <CardTitle className="text-xl">Novo Registo</CardTitle>
                <CardDescription>
                  Preencha os campos abaixo com as suas informações.
                </CardDescription>
              </CardHeader>

              <CardContent className="space-y-4">
                {error && (
                  <div className="p-3 rounded-md bg-red-50 border border-red-200 text-red-700 text-xs flex items-center gap-2">
                    <AlertCircle className="w-4 h-4 shrink-0" />
                    <span>{error}</span>
                  </div>
                )}

                <div className="space-y-2">
                  <label className="text-xs font-semibold text-gray-700" htmlFor="fullName">
                    Nome Completo
                  </label>
                  <div className="relative">
                    <Input
                      id="fullName"
                      required
                      placeholder="Manuel António da Silva"
                      value={fullName}
                      onChange={(e) => setFullName(e.target.value)}
                      className="pl-10"
                    />
                    <User className="absolute left-3 top-3 w-4 h-4 text-gray-400" />
                  </div>
                </div>

                <div className="space-y-2">
                  <label className="text-xs font-semibold text-gray-700" htmlFor="email">
                    Endereço de Email
                  </label>
                  <div className="relative">
                    <Input
                      id="email"
                      type="email"
                      required
                      placeholder="manuel.silva@exemplo.ao"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      className="pl-10"
                    />
                    <Mail className="absolute left-3 top-3 w-4 h-4 text-gray-400" />
                  </div>
                </div>

                <div className="space-y-2">
                  <label className="text-xs font-semibold text-gray-700" htmlFor="phone">
                    Telefone (Opcional - Angola)
                  </label>
                  <div className="relative">
                    <Input
                      id="phone"
                      type="tel"
                      placeholder="+244 923 000 000"
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      className="pl-10"
                    />
                    <Phone className="absolute left-3 top-3 w-4 h-4 text-gray-400" />
                  </div>
                </div>

                <div className="space-y-2">
                  <label className="text-xs font-semibold text-gray-700" htmlFor="password">
                    Palavra-passe (mínimo 8 caracteres)
                  </label>
                  <div className="relative">
                    <Input
                      id="password"
                      type="password"
                      required
                      placeholder="••••••••"
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      className="pl-10"
                    />
                    <Lock className="absolute left-3 top-3 w-4 h-4 text-gray-400" />
                  </div>
                </div>

                <div className="space-y-2">
                  <label className="text-xs font-semibold text-gray-700" htmlFor="confirmPassword">
                    Confirmar Palavra-passe
                  </label>
                  <div className="relative">
                    <Input
                      id="confirmPassword"
                      type="password"
                      required
                      placeholder="••••••••"
                      value={confirmPassword}
                      onChange={(e) => setConfirmPassword(e.target.value)}
                      className="pl-10"
                    />
                    <Lock className="absolute left-3 top-3 w-4 h-4 text-gray-400" />
                  </div>
                </div>
              </CardContent>

              <CardFooter className="flex flex-col gap-4">
                <Button
                  type="submit"
                  disabled={loading}
                  className="w-full font-bold"
                >
                  {loading ? "A criar conta..." : "Concluir Registo"}
                </Button>

                <div className="text-center text-xs text-gray-600">
                  Já possui conta?{" "}
                  <Link
                    href="/login"
                    className="font-bold text-jango-green hover:text-jango-gold underline"
                  >
                    Iniciar sessão
                  </Link>
                </div>
              </CardFooter>
            </form>
          )}
        </Card>
      </div>
    </div>
  );
}
