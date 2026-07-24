"use client";

import { motion } from "framer-motion";
import { Reveal } from "./Reveal";
import { ArrowRight, ShieldCheck, Infinity as InfinityIcon, Zap } from "lucide-react";

export function FinalCTA() {
  return (
    <section id="comprar" className="relative bg-navy py-24 md:py-32 overflow-hidden">
      <div
        className="absolute -bottom-40 left-1/2 -translate-x-1/2 w-[900px] h-[600px] rounded-full pointer-events-none"
        style={{ background: "radial-gradient(ellipse, rgba(255,201,60,0.18), transparent 65%)" }}
      />
      <div className="absolute inset-0 bg-grid-faint bg-grid opacity-[0.08] pointer-events-none" />

      <div className="relative container-px max-w-3xl mx-auto text-center">
        <Reveal>
          <h2 className="font-display text-3xl md:text-5xl font-bold text-white text-balance leading-tight">
            Sua aprovação começa por organizar o que você já sabe
          </h2>
          <p className="mt-6 text-lg text-white/70 max-w-xl mx-auto leading-relaxed">
            Comece hoje a revisar Informática de um jeito mais rápido, visual e
            eficiente — e chegue com segurança nas questões que decidem sua
            aprovação.
          </p>

          <motion.a
            href="#" /* LINK_DE_CHECKOUT_KIWIFY_AQUI */
            whileHover={{ scale: 1.03 }}
            whileTap={{ scale: 0.98 }}
            className="mt-10 inline-flex items-center gap-2 rounded-xl bg-yellow-600 text-navy px-10 py-5 font-display font-bold text-lg shadow-glow"
          >
            Quero estudar com InfoCards agora
            <ArrowRight className="w-5 h-5" />
          </motion.a>

          <div className="mt-8 flex flex-wrap justify-center gap-x-8 gap-y-3 text-sm text-white/50 font-mono">
            <span className="inline-flex items-center gap-2">
              <ShieldCheck className="w-4 h-4 text-yellow-600" /> GARANTIA DE 7 DIAS
            </span>
            <span className="inline-flex items-center gap-2">
              <InfinityIcon className="w-4 h-4 text-yellow-600" /> ACESSO VITALÍCIO
            </span>
            <span className="inline-flex items-center gap-2">
              <Zap className="w-4 h-4 text-yellow-600" /> LIBERAÇÃO IMEDIATA
            </span>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
