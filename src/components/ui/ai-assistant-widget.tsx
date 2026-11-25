"use client";

import React, { useState } from "react";
import Link from "next/link";
import { MessageSquare, X, Send, Bot, Sparkles, ArrowRight } from "lucide-react";
import { askCustomerAssistantAction, AssistantResponse } from "@/modules/ai/customer-assistant";

export function AiAssistantWidget() {
  const [isOpen, setIsOpen] = useState(false);
  const [input, setInput] = useState("");
  const [messages, setMessages] = useState<
    Array<{
      sender: "user" | "assistant";
      text: string;
      actions?: Array<{ label: string; href: string }>;
    }>
  >([
    {
      sender: "assistant",
      text: "Olá! Sou o assistente virtual do Jango Digital. Em que posso ajudar hoje relativamente aos nossos livros, cursos ou pagamentos em Kwanzas?",
    },
  ]);
  const [loading, setLoading] = useState(false);

  const handleSend = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!input.trim() || loading) return;

    const userText = input;
    setInput("");
    setMessages((prev) => [...prev, { sender: "user", text: userText }]);
    setLoading(true);

    try {
      const res: AssistantResponse = await askCustomerAssistantAction(userText);
      setMessages((prev) => [
        ...prev,
        {
          sender: "assistant",
          text: res.answer,
          actions: res.suggestedActions,
        },
      ]);
    } catch {
      setMessages((prev) => [
        ...prev,
        {
          sender: "assistant",
          text: "Pedimos desculpa, ocorreu uma indisponibilidade momentânea no assistente. Pode contactar a nossa equipa através do menu de Suporte.",
        },
      ]);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="fixed bottom-6 right-6 z-50 font-body">
      {isOpen ? (
        <div className="w-[340px] sm:w-[380px] h-[500px] bg-white rounded-2xl shadow-2xl border border-jango-gold/30 flex flex-col overflow-hidden animate-in fade-in slide-in-from-bottom-4">
          {/* Topo do Assistente */}
          <div className="bg-jango-green text-white p-4 flex items-center justify-between border-b border-jango-gold/30">
            <div className="flex items-center gap-2.5">
              <div className="w-8 h-8 rounded-full bg-jango-gold text-jango-soft-black flex items-center justify-center font-bold">
                <Bot className="w-4 h-4" />
              </div>
              <div>
                <h3 className="font-heading font-bold text-xs text-white">
                  Assistente Jango Digital
                </h3>
                <span className="text-[10px] text-jango-beige/80 flex items-center gap-1">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-400"></span> Online • Angola
                </span>
              </div>
            </div>
            <button
              onClick={() => setIsOpen(false)}
              className="text-jango-beige hover:text-jango-gold p-1"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Área de Mensagens */}
          <div className="flex-1 p-4 overflow-y-auto space-y-3 text-xs">
            {messages.map((m, idx) => (
              <div
                key={idx}
                className={`flex flex-col ${
                  m.sender === "user" ? "items-end" : "items-start"
                }`}
              >
                <div
                  className={`max-w-[85%] p-3 rounded-xl leading-relaxed ${
                    m.sender === "user"
                      ? "bg-jango-green text-white rounded-tr-none"
                      : "bg-jango-beige/80 text-jango-soft-black rounded-tl-none border border-border"
                  }`}
                >
                  {m.text}
                </div>

                {m.actions && m.actions.length > 0 && (
                  <div className="flex flex-wrap gap-1.5 mt-2">
                    {m.actions.map((act, aIdx) => (
                      <Link
                        key={aIdx}
                        href={act.href}
                        onClick={() => setIsOpen(false)}
                        className="text-[10px] font-bold bg-white text-jango-green border border-jango-green/30 hover:bg-jango-gold hover:text-jango-soft-black px-2.5 py-1 rounded-full transition-colors flex items-center gap-1 shadow-xs"
                      >
                        {act.label} <ArrowRight className="w-2.5 h-2.5" />
                      </Link>
                    ))}
                  </div>
                )}
              </div>
            ))}
            {loading && (
              <div className="text-[11px] text-gray-400 italic">
                O assistente está a responder...
              </div>
            )}
          </div>

          {/* Campo de Entrada */}
          <form
            onSubmit={handleSend}
            className="p-3 border-t border-gray-100 bg-gray-50 flex items-center gap-2"
          >
            <input
              type="text"
              placeholder="Coloque a sua dúvida em Kwanzas, cursos..."
              value={input}
              onChange={(e) => setInput(e.target.value)}
              className="flex-1 bg-white border border-gray-300 rounded-full px-3.5 py-2 text-xs focus:outline-none focus:ring-1 focus:ring-jango-green"
            />
            <button
              type="submit"
              disabled={loading || !input.trim()}
              className="w-8 h-8 rounded-full bg-jango-green text-white flex items-center justify-center hover:bg-jango-green-hover disabled:opacity-50"
            >
              <Send className="w-3.5 h-3.5" />
            </button>
          </form>
        </div>
      ) : (
        <button
          onClick={() => setIsOpen(true)}
          className="bg-jango-green text-jango-gold hover:bg-jango-green-hover shadow-xl border-2 border-jango-gold/40 rounded-full px-4 py-3 flex items-center gap-2.5 font-heading font-bold text-xs transition-all hover:scale-105"
        >
          <Sparkles className="w-4 h-4 text-jango-gold" />
          <span className="text-white hidden sm:inline">Dúvidas? Fale com a IA</span>
        </button>
      )}
    </div>
  );
}
