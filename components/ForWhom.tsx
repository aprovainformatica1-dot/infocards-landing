"use client";

import { motion } from "framer-motion";
import { RevealStagger, revealItem, Reveal } from "./Reveal";
import { CheckCircle2 } from "lucide-react";

const PROFILES = [
  "Quem está começando a estudar Informática do zero",
  "Quem já estuda, mas sente dificuldade em memorizar",
  "Quem precisa revisar rapidamente antes da prova",
  "Quem quer melhorar o desempenho em questões de Informática",
];

export function ForWhom() {
  return (
    <section className="bg-navy py-24 md:py-32 relative overflow-hidden">
      <div className="absolute inset-0 bg-grid-faint bg-grid opacity-[0.08] pointer-events-none" />
      <div className="relative container-px max-w-5xl mx-auto text-center">
        <Reveal>
          <span className="node-marker mx-auto justify-center font-mono text-xs tracking-wide text-yellow-600 uppercase">
            Para quem é o InfoCards
          </span>
          <h2 className="font-display text-3xl md:text-4xl font-bold text-white mt-4 text-balance">
            Se você está de olho na sua aprovação, o InfoCards é para você
          </h2>
        </Reveal>

        <RevealStagger className="mt-14 grid sm:grid-cols-2 gap-5 text-left">
          {PROFILES.map((p, i) => (
            <motion.div key={i} variants={revealItem}>
              <div className="flex items-start gap-4 rounded-2xl bg-white/[0.04] border border-white/10 p-6 transition-colors hover:bg-white/[0.07]">
                <CheckCircle2 className="w-5 h-5 text-yellow-600 shrink-0 mt-0.5" />
                <p className="text-white/85 font-medium leading-relaxed">{p}</p>
              </div>
            </motion.div>
          ))}
        </RevealStagger>
      </div>
    </section>
  );
}
