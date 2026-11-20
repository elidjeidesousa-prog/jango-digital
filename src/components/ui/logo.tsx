import React from "react";
import Link from "next/link";
import { cn } from "@/lib/utils";

interface LogoProps {
  variant?: "horizontal" | "symbol";
  theme?: "light" | "dark";
  className?: string;
}

export function Logo({ variant = "horizontal", theme = "light", className }: LogoProps) {
  const isDark = theme === "dark";

  return (
    <Link href="/" className={cn("inline-flex items-center gap-2.5 focus:outline-none", className)}>
      {/* Símbolo Original Jango Digital */}
      <div className="relative flex items-center justify-center w-9 h-9 rounded-lg bg-jango-green shadow-sm border border-jango-gold/30">
        <svg
          viewBox="0 0 32 32"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className="w-5 h-5"
          aria-hidden="true"
        >
          {/* Geometria representando o 'J' estilizado e abertura digital */}
          <path
            d="M8 8V18C8 22.4183 11.5817 26 16 26C20.4183 26 24 22.4183 24 18V6"
            stroke="#D9A52B"
            strokeWidth="3.5"
            strokeLinecap="round"
          />
          <circle cx="16" cy="14" r="3" fill="#FFFFFF" />
        </svg>
      </div>

      {variant === "horizontal" && (
        <div className="flex flex-col leading-tight">
          <span
            className={cn(
              "font-heading font-bold text-lg tracking-tight",
              isDark ? "text-white" : "text-jango-green"
            )}
          >
            Jango <span className="text-jango-gold">Digital</span>
          </span>
          <span
            className={cn(
              "text-[10px] uppercase tracking-wider font-semibold",
              isDark ? "text-jango-beige/80" : "text-jango-soft-black/70"
            )}
          >
            Comércio Digital
          </span>
        </div>
      )}
    </Link>
  );
}
