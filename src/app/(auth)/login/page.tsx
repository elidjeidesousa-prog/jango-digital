"use client";

import React, { useState, Suspense } from "react";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { signIn } from "next-auth/react";
import { Card, CardHeader, CardTitle, CardDescription, CardContent, CardFooter } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Logo } from "@/components/ui/logo";
import { Lock, Mail, AlertCircle, ShieldAlert } from "lucide-react";

function LoginContent() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const callbackUrl = searchParams.get("callbackUrl") || "";
  const authRequired = callbackUrl ? true : false;

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setLoading(true);

    try {
      const res = await signIn("credentials", {
        email: email.trim(),
        password,
        redirect: false,
      });

      if (res?.error) {
        setError("Email ou palavra-passe incorretos. Por favor, verifique as suas credenciais.");
      } else {
        if (callbackUrl && !callbackUrl.includes("/login")) {
          router.push(callbackUrl);
        } else if (email.toLowerCase().trim() === "admin@jango.ao") {
          router.push("/admin");
        } else {
          router.push("/customer/library");
        }
        router.refresh();
      }
    } catch {
      setError("Ocorreu um erro ao tentar iniciar sessão. Tente novamente mais tarde.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-[75vh] flex items-center justify-center px-4 py-12">
      <div className="w-full max-w-md space-y-6">
        <div className="text-center">
          <Logo variant="horizontal" className="justify-center mb-4" />
          <h1 className="text-2xl font-heading font-bold text-jango-green">
            Aceder à Plataforma
          </h1>
          <p className="text-sm text-gray-600 mt-1">
            Inicie sessão para gerir o painel, consultar encomendas e aceder aos conteúdos digitais.
          </p>
        </div>

        {authRequired && (
          <div className="p-3.5 rounded-lg bg-amber-50 border border-amber-200 text-amber-800 text-xs flex items-center gap-2.5 shadow-sm">
            <ShieldAlert className="w-5 h-5 shrink-0 text-amber-600" />
            <div>
              <strong className="block font-semibold">Autenticação Obrigatória</strong>
              <span>É necessário iniciar sessão com as suas credenciais para aceder a esta área da loja.</span>
            </div>
          </div>
        )}

        <Card>
          <form onSubmit={handleSubmit}>
            <CardHeader className="space-y-1">
              <CardTitle className="text-xl">Iniciar Sessão</CardTitle>
              <CardDescription>
                Introduza as suas credenciais de utilizador ou administrador.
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
                <label className="text-xs font-semibold text-gray-700" htmlFor="email">
                  Endereço de Email
                </label>
                <div className="relative">
                  <Input
                    id="email"
                    type="email"
                    required
                    placeholder="seu.email@exemplo.ao"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="pl-10"
                  />
                  <Mail className="absolute left-3 top-3 w-4 h-4 text-gray-400" />
                </div>
              </div>

              <div className="space-y-2">
                <div className="flex items-center justify-between">
                  <label className="text-xs font-semibold text-gray-700" htmlFor="password">
                    Palavra-passe
                  </label>
                  <Link
                    href="/recovery"
                    className="text-xs font-semibold text-jango-green hover:text-jango-gold"
                  >
                    Esqueceu a palavra-passe?
                  </Link>
                </div>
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
            </CardContent>

            <CardFooter className="flex flex-col gap-3">
              <Button
                type="submit"
                disabled={loading}
                className="w-full bg-jango-green hover:bg-jango-green/90 text-white font-bold"
              >
                {loading ? "A verificar credenciais..." : "Entrar no Sistema"}
              </Button>

              <div className="text-center text-xs text-gray-600 mt-2">
                Ainda não tem conta?{" "}
                <Link href="/register" className="font-bold text-jango-green hover:underline">
                  Registe-se gratuitamente
                </Link>
              </div>
            </CardFooter>
          </form>
        </Card>
      </div>
    </div>
  );
}

export default function LoginPage() {
  return (
    <Suspense fallback={<div className="min-h-[75vh] flex items-center justify-center text-sm text-gray-500">A carregar início de sessão...</div>}>
      <LoginContent />
    </Suspense>
  );
}
