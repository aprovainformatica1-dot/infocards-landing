"use client";

import { motion } from "framer-motion";
import { RevealStagger, revealItem, Reveal } from "./Reveal";
import { Brain, LayoutGrid, FolderKanban, RefreshCw, Rocket, FileDown } from "lucide-react";

const ITEMS = [
  {
    icon: Brain,
    title: "Mapas mentais",
    text: "Cada assunto do edital resumido visualmente, pronto para memorizar e revisar.",
  },
  {
    icon: LayoutGrid,
    title: "Área de membros",
    text: "Plataforma organizada para você estudar do computador ou do celular, no seu ritmo.",
  },
  {
    icon: FolderKanban,
    title: "Organizado por módulos",
    text: "Conteúdo dividido por tema, seguindo a lógica dos editais de concurso.",
  },
  {
    icon: RefreshCw,
    title: "Atualizações constantes",
    text: "O material acompanha mudanças de versões de software e tendências de prova.",
  },
  {
    icon: Rocket,
    title: "Acesso imediato",
    text: "Assim que a compra é aprovada, você já entra na área de membros.",
  },
  {
    icon: FileDown,
    title: "Material digital",
    text: "Estude onde estiver, sem depender de material físico.",
  },
];

export function WhatsIncluded() {
  return (
    <section className="bg-paper py-24 md:py-32">
      <div className="container-px max-w-7xl mx-auto">
        <Reveal className="max-w-2xl mx-auto text-center">
          <span className="node-marker mx-auto font-mono text-xs tracking-wide text-blue-700 uppercase justify-center">
            O que você recebe
          </span>
          <h2 className="font-display text-3xl md:text-4xl font-bold text-navy mt-4 text-balance">
            Tudo o que você precisa para dominar Informática
          </h2>
        </Reveal>

        <RevealStagger className="mt-16 grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {ITEMS.map((item, i) => (
            <motion.div key={i} variants={revealItem}>
              <div className="group h-full rounded-2xl bg-white border border-navy/[0.06] p-7 shadow-card transition-all hover:shadow-card-hover hover:-translate-y-1 hover:border-blue-600/20">
                <div className="flex items-center gap-3">
                  <div className="w-11 h-11 rounded-xl bg-blue-600/[0.08] flex items-center justify-center transition-colors group-hover:bg-yellow-600/15">
                    <item.icon className="w-5 h-5 text-blue-700 transition-colors group-hover:text-yellow-700" />
                  </div>
                  <h3 className="font-display font-semibold text-navy">{item.title}</h3>
                </div>
                <p className="mt-4 text-sm text-ink/65 leading-relaxed">{item.text}</p>
              </div>
            </motion.div>
          ))}
        </RevealStagger>
      </div>
    </section>
  );
}
