"use client";

import React, { useState } from "react";
import Link from "next/link";
import { Card, CardHeader, CardTitle, CardDescription, CardContent, CardFooter } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Logo } from "@/components/ui/logo";
import { Mail, CheckCircle2, ArrowLeft, AlertCircle } from "lucide-react";

export default function RecoveryPage() {
  const [email, setEmail] = useState("");
  const [sent, setSent] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    if (!email) {
      setError("Por favor, introduza o seu endereço de email.");
      return;
    }
    setLoading(true);
    setTimeout(() => {
      setSent(true);
      setLoading(false);
    }, 700);
  };

  return (
    <div className="min-h-[75vh] flex items-center justify-center px-4 py-12">
      <div className="w-full max-w-md space-y-6">
        <div className="text-center">
          <Logo variant="horizontal" className="justify-center mb-4" />
          <h1 className="text-2xl font-heading font-bold text-jango-green">
            Recuperação de Acesso
          </h1>
          <p className="text-sm text-gray-600 mt-1">
            Recupere o acesso à sua conta de cliente ou painel Jango Digital.
          </p>
        </div>

        <Card>
          {sent ? (
            <CardContent className="p-8 text-center space-y-4">
              <div className="w-12 h-12 rounded-full bg-emerald-100 text-emerald-700 flex items-center justify-center mx-auto">
                <CheckCircle2 className="w-6 h-6" />
              </div>
              <h2 className="text-xl font-heading font-bold text-jango-green">
                Instruções Enviadas
              </h2>
              <p className="text-xs text-gray-600 leading-relaxed">
                Se o endereço <strong>{email}</strong> estiver associado a uma conta no Jango Digital, enviámos um link seguro para redefinir a sua palavra-passe.
              </p>
              <div className="pt-4">
                <Link href="/login">
                  <Button variant="outline" className="text-xs font-semibold">
                    Voltar ao Início de Sessão
                  </Button>
                </Link>
              </div>
            </CardContent>
          ) : (
            <form onSubmit={handleSubmit}>
              <CardHeader className="space-y-1">
                <CardTitle className="text-xl">Esqueceu a palavra-passe?</CardTitle>
                <CardDescription>
                  Introduza o email da sua conta para receber as instruções de recuperação.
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
                    Endereço de Email Registado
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
              </CardContent>

              <CardFooter className="flex flex-col gap-3">
                <Button
                  type="submit"
                  disabled={loading}
                  className="w-full bg-jango-green hover:bg-jango-green/90 text-white font-bold"
                >
                  {loading ? "A processar..." : "Enviar Link de Recuperação"}
                </Button>
                <Link
                  href="/login"
                  className="text-xs text-gray-500 hover:text-jango-green flex items-center justify-center gap-1.5 py-1"
                >
                  <ArrowLeft className="w-3.5 h-3.5" /> Voltar ao Início de Sessão
                </Link>
              </CardFooter>
            </form>
          )}
        </Card>
      </div>
    </div>
  );
}
