"use client";

import { Reveal } from "./Reveal";
import { ShieldCheck } from "lucide-react";

export function Guarantee() {
  return (
    <section className="bg-paper py-24 md:py-32">
      <div className="container-px max-w-4xl mx-auto">
        <Reveal>
          <div className="rounded-3xl bg-white border border-navy/[0.06] shadow-card p-10 md:p-14 flex flex-col md:flex-row items-center gap-10 text-center md:text-left">
            <div className="w-20 h-20 shrink-0 rounded-2xl bg-blue-600/[0.08] flex items-center justify-center">
              <ShieldCheck className="w-10 h-10 text-blue-700" />
            </div>
            <div>
              <span className="font-mono text-xs tracking-wide text-blue-700 uppercase">
                Risco zero
              </span>
              <h2 className="font-display text-2xl md:text-3xl font-bold text-navy mt-2 text-balance">
                Garantia incondicional de 7 dias
              </h2>
              <p className="mt-3 text-ink/70 leading-relaxed">
                Acesse o InfoCards, explore os mapas mentais e a área de membros.
                Se por qualquer motivo sentir que o material não é para você, basta
                solicitar o reembolso em até 7 dias — sem burocracia e sem
                perguntas.
              </p>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
