"use client";

import { motion } from "framer-motion";
import { RevealStagger, revealItem, Reveal } from "./Reveal";
import { FileQuestion, Video, RefreshCw, Gift } from "lucide-react";

const BONUSES = [
  {
    icon: FileQuestion,
    title: "Simulado comentado",
    text: "Mais de 100 questões comentadas em PDF, para você testar o que aprendeu.",
  },
  {
    icon: Video,
    title: "Questões resolvidas em vídeo",
    text: "Resoluções em vídeo organizadas por assunto, explicando o raciocínio de cada questão.",
  },
  {
    icon: RefreshCw,
    title: "Atualizações constantes",
    text: "Novos conteúdos e ajustes são adicionados sem custo extra para quem já é aluno.",
  },
];

export function Bonus() {
  return (
    <section className="relative py-24 md:py-32 bg-yellow-600 overflow-hidden">
      <div className="absolute inset-0 opacity-[0.08] bg-grid-faint bg-grid pointer-events-none" />
      <div className="relative container-px max-w-7xl mx-auto">
        <Reveal className="max-w-2xl">
          <span className="inline-flex items-center gap-2 font-mono text-xs tracking-wide text-navy/70 uppercase">
            <Gift className="w-4 h-4" />
            Bônus exclusivos
          </span>
          <h2 className="font-display text-3xl md:text-4xl font-bold text-navy mt-4 text-balance">
            Ao garantir seu acesso hoje, você também leva
          </h2>
        </Reveal>

        <RevealStagger className="mt-14 grid md:grid-cols-3 gap-6">
          {BONUSES.map((b, i) => (
            <motion.div key={i} variants={revealItem}>
              <div className="h-full rounded-2xl bg-navy p-7 text-white shadow-xl transition-transform hover:-translate-y-1">
                <div className="w-11 h-11 rounded-xl bg-white/10 flex items-center justify-center">
                  <b.icon className="w-5 h-5 text-yellow-600" />
                </div>
                <h3 className="font-display font-semibold text-lg mt-5">{b.title}</h3>
                <p className="mt-2 text-sm text-white/65 leading-relaxed">{b.text}</p>
              </div>
            </motion.div>
          ))}
        </RevealStagger>
      </div>
    </section>
  );
}
