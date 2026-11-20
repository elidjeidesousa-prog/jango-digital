import React from "react";
import Link from "next/link";
import { Logo } from "@/components/ui/logo";
import { ShieldCheck, DownloadCloud, BookOpen } from "lucide-react";

export function StoreFooter() {
  return (
    <footer className="bg-jango-soft-black text-white border-t-4 border-jango-gold">
      {/* Diferenciais Jango Digital */}
      <div className="border-b border-white/10 py-8 bg-black/20">
        <div className="container mx-auto px-4 grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="flex items-center gap-4">
            <div className="p-3 rounded-lg bg-jango-green text-jango-gold">
              <DownloadCloud className="w-6 h-6" />
            </div>
            <div>
              <h4 className="font-heading font-bold text-sm text-white">Entrega Digital Imediata</h4>
              <p className="text-xs text-gray-400">Acesso protegido à biblioteca após validação do pagamento.</p>
            </div>
          </div>

          <div className="flex items-center gap-4">
            <div className="p-3 rounded-lg bg-jango-green text-jango-gold">
              <ShieldCheck className="w-6 h-6" />
            </div>
            <div>
              <h4 className="font-heading font-bold text-sm text-white">Pagamentos Verificados</h4>
              <p className="text-xs text-gray-400">Transferência bancária e Multicaixa Express em Kwanzas (AOA).</p>
            </div>
          </div>

          <div className="flex items-center gap-4">
            <div className="p-3 rounded-lg bg-jango-green text-jango-gold">
              <BookOpen className="w-6 h-6" />
            </div>
            <div>
              <h4 className="font-heading font-bold text-sm text-white">Conteúdo Estruturado</h4>
              <p className="text-xs text-gray-400">eBooks, cursos práticos, modelos e ferramentas profissionais.</p>
            </div>
          </div>
        </div>
      </div>

      {/* Conteúdo Principal do Rodapé */}
      <div className="container mx-auto px-4 py-12 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-8">
        {/* Coluna 1: Marca e Slogan */}
        <div className="space-y-4">
          <Logo variant="horizontal" theme="dark" />
          <p className="text-xs text-gray-400 leading-relaxed italic">
            &ldquo;O conhecimento, as oportunidades e as soluções ao seu alcance.&rdquo;
          </p>
          <p className="text-xs text-gray-400">
            Plataforma de comércio digital concebida para Angola. Luanda, Angola.
          </p>
        </div>

        {/* Coluna 2: Navegação */}
        <div>
          <h4 className="font-heading font-bold text-sm text-jango-gold mb-3 uppercase tracking-wider">
            Explorar Catálogo
          </h4>
          <ul className="space-y-2 text-xs text-gray-300">
            <li><Link href="/catalog?category=livros-e-ebooks" className="hover:text-jango-gold">Livros e eBooks</Link></li>
            <li><Link href="/catalog?category=cursos-e-masterclasses" className="hover:text-jango-gold">Cursos e Formações</Link></li>
            <li><Link href="/catalog?category=negocios-e-empreendedorismo" className="hover:text-jango-gold">Negócios e Empreendedorismo</Link></li>
            <li><Link href="/catalog?category=templates-e-ferramentas" className="hover:text-jango-gold">Modelos e Ferramentas</Link></li>
            <li><Link href="/catalog" className="hover:text-jango-gold">Todos os Produtos Digitais</Link></li>
          </ul>
        </div>

        {/* Coluna 3: Apoio ao Cliente */}
        <div>
          <h4 className="font-heading font-bold text-sm text-jango-gold mb-3 uppercase tracking-wider">
            Apoio ao Cliente
          </h4>
          <ul className="space-y-2 text-xs text-gray-300">
            <li><Link href="/how-to-buy" className="hover:text-jango-gold">Como Comprar</Link></li>
            <li><Link href="/payment-methods" className="hover:text-jango-gold">Instruções de Pagamento</Link></li>
            <li><Link href="/customer/library" className="hover:text-jango-gold">Como Aceder aos Downloads</Link></li>
            <li><Link href="/faq" className="hover:text-jango-gold">Perguntas Frequentes</Link></li>
            <li><Link href="/support" className="hover:text-jango-gold">Abrir Pedido de Suporte</Link></li>
          </ul>
        </div>

        {/* Coluna 4: Políticas e Legal */}
        <div>
          <h4 className="font-heading font-bold text-sm text-jango-gold mb-3 uppercase tracking-wider">
            Transparência e Termos
          </h4>
          <ul className="space-y-2 text-xs text-gray-300">
            <li><Link href="/terms" className="hover:text-jango-gold">Termos e Condições</Link></li>
            <li><Link href="/privacy" className="hover:text-jango-gold">Política de Privacidade</Link></li>
            <li><Link href="/refund-policy" className="hover:text-jango-gold">Política de Reembolso</Link></li>
            <li><Link href="/delivery-policy" className="hover:text-jango-gold">Termos de Entrega Digital</Link></li>
            <li><Link href="/admin" className="text-gray-500 hover:text-jango-gold">Acesso Administrativo</Link></li>
          </ul>
        </div>
      </div>

      {/* Faixa Inferior de Direitos */}
      <div className="border-t border-white/10 py-4 text-center text-xs text-gray-400">
        <div className="container mx-auto px-4 flex flex-col sm:flex-row items-center justify-between gap-2">
          <span>&copy; {new Date().getFullYear()} Jango Digital. Todos os direitos reservados.</span>
          <span>Moeda Oficial: Kwanza (AOA / Kz) | Fuso Horário: Africa/Luanda</span>
        </div>
      </div>
    </footer>
  );
}
