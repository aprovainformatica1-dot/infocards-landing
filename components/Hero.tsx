"use client";

import { motion } from "framer-motion";
import { ArrowRight, PlayCircle, Sparkles } from "lucide-react";
import { MindMapSignature } from "./MindMapSignature";

export function Hero() {
  return (
    <section className="relative overflow-hidden bg-navy pt-28 pb-20 md:pt-36 md:pb-28">
      {/* fundo: grade sutil + brilho radial */}
      <div className="absolute inset-0 bg-grid-faint bg-grid opacity-[0.15] pointer-events-none" />
      <div
        className="absolute -top-40 left-1/2 -translate-x-1/2 w-[900px] h-[600px] rounded-full pointer-events-none"
        style={{ background: "radial-gradient(ellipse, rgba(30,79,217,0.35), transparent 65%)" }}
      />

      <div className="relative container-px max-w-7xl mx-auto grid lg:grid-cols-2 gap-16 items-center">
        <div>
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="inline-flex items-center gap-2 rounded-full bg-white/5 border border-white/10 px-4 py-1.5 text-xs font-mono tracking-wide text-yellow-400 mb-6"
          >
            <Sparkles className="w-3.5 h-3.5" />
            MATERIAL DIGITAL · ACESSO IMEDIATO
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.05 }}
            className="font-display text-4xl sm:text-5xl lg:text-[3.4rem] font-bold text-white leading-[1.08] text-balance"
          >
            Informática para concursos,{" "}
            <span className="text-yellow-600">organizada em mapas mentais</span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.15 }}
            className="mt-6 text-lg max-w-xl leading-relaxed"
            style={{ color: "rgba(255,255,255,0.72)" }}
          >
            Chega de decorar apostilas gigantes. O InfoCards transforma cada assunto
            de Informática em mapas visuais objetivos, feitos para você revisar em
            minutos e não esquecer no dia da prova.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.25 }}
            className="mt-10 flex flex-col sm:flex-row items-start sm:items-center gap-4"
          >
            <a
              href="#comprar"
              className="group inline-flex items-center gap-2 rounded-xl bg-yellow-600 text-navy px-7 py-4 font-display font-bold text-base shadow-glow transition-all hover:bg-yellow-400 hover:-translate-y-0.5"
            >
              Quero garantir meu acesso
              <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
            </a>
            <a
              href="#demonstracao"
              className="inline-flex items-center gap-2 rounded-xl border border-white/20 px-6 py-4 font-semibold text-white/90 transition-colors hover:bg-white/5 hover:border-white/40"
            >
              <PlayCircle className="w-5 h-5" />
              Assistir demonstração
            </a>
          </motion.div>

          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="mt-6 text-sm font-mono text-white/40"
          >
            GARANTIA DE 7 DIAS · ACESSO VITALÍCIO · ATUALIZAÇÕES INCLUSAS
          </motion.p>
        </div>

        <div className="relative">
          {/* placeholder de imagem do material — substitua pela mockup real do produto */}
          <div className="hidden">IMAGEM_DO_MATERIAL_AQUI</div>
          <motion.div
            initial={{ opacity: 0, scale: 0.94 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.7, delay: 0.2 }}
            className="relative rounded-3xl border border-white/10 bg-white/[0.03] p-6 md:p-10 backdrop-blur-sm"
          >
            <MindMapSignature />
          </motion.div>
        </div>
      </div>
    </section>
  );
}
