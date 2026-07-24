"use client";

import { Reveal } from "./Reveal";
import { motion } from "framer-motion";
import { Zap, Eye, Timer } from "lucide-react";

export function Solution() {
  return (
    <section id="demonstracao" className="relative bg-navy py-24 md:py-32 overflow-hidden">
      <div className="absolute inset-0 bg-grid-faint bg-grid opacity-[0.08] pointer-events-none" />
      <div className="relative container-px max-w-7xl mx-auto grid lg:grid-cols-2 gap-16 items-center">
        <Reveal>
          <span className="node-marker font-mono text-xs tracking-wide text-yellow-600 uppercase">
            A solução
          </span>
          <h2 className="font-display text-3xl md:text-4xl font-bold text-white mt-4 text-balance">
            InfoCards: Informática que entra na cabeça pela imagem, não pelo texto
          </h2>
          <p className="mt-5 text-white/70 text-lg leading-relaxed">
            Em vez de páginas e páginas de texto corrido, o InfoCards resume cada
            tópico do edital em mapas mentais visuais — ligando conceitos,
            destacando o que mais cai em prova e tornando a revisão rápida mesmo
            nos dias mais corridos.
          </p>

          <div className="mt-10 space-y-5">
            {[
              {
                icon: Eye,
                title: "Aprendizado visual",
                text: "Cada mapa conecta os conceitos por associação, do jeito que o cérebro memoriza melhor.",
              },
              {
                icon: Timer,
                title: "Revisão em minutos",
                text: "Antes da prova, um olhar no mapa mental substitui horas de releitura.",
              },
              {
                icon: Zap,
                title: "Estudo mais eficiente",
                text: "Menos tempo perdido, mais foco no que realmente é cobrado pelas bancas.",
              },
            ].map((item, i) => (
              <div key={i} className="flex items-start gap-4">
                <div className="w-10 h-10 shrink-0 rounded-lg bg-yellow-600/10 border border-yellow-600/20 flex items-center justify-center">
                  <item.icon className="w-5 h-5 text-yellow-600" />
                </div>
                <div>
                  <h3 className="font-display font-semibold text-white">{item.title}</h3>
                  <p className="text-sm text-white/60 mt-1 leading-relaxed">{item.text}</p>
                </div>
              </div>
            ))}
          </div>
        </Reveal>

        <Reveal delay={0.1}>
          {/* placeholder: substitua por print real da área de membros ou de um mapa mental */}
          <motion.div
            whileHover={{ rotate: 0, scale: 1.01 }}
            initial={{ rotate: -2 }}
            className="relative rounded-3xl bg-white p-3 shadow-2xl"
          >
            <div className="rounded-2xl border-2 border-dashed border-navy/15 aspect-[4/3] flex flex-col items-center justify-center gap-3 bg-paper text-center px-8">
              <span className="font-mono text-xs text-navy/40 uppercase tracking-wider">
                Espaço reservado
              </span>
              <p className="font-display font-semibold text-navy/60">
                IMAGEM_MAPA_MENTAL_EXEMPLO
              </p>
              <p className="text-xs text-navy/40 max-w-xs">
                Substitua por um print real de um mapa mental do módulo, em alta
                resolução.
              </p>
            </div>
          </motion.div>
        </Reveal>
      </div>
    </section>
  );
}
