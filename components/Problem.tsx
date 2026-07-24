"use client";

import { motion } from "framer-motion";
import { RevealStagger, revealItem, Reveal } from "./Reveal";
import { BrainCircuit, Clock, FileWarning, ListX, RefreshCcw, AlertTriangle } from "lucide-react";

const PROBLEMS = [
  {
    icon: FileWarning,
    title: "Conteúdo demais para memorizar",
    text: "Editais cobram dezenas de tópicos técnicos e é fácil se perder em meio a tanta informação solta.",
  },
  {
    icon: BrainCircuit,
    title: "Detalhes que confundem",
    text: "Atalhos de teclado, versões de software, conceitos de segurança — tudo parecido, tudo fácil de trocar.",
  },
  {
    icon: RefreshCcw,
    title: "Dificuldade em revisar",
    text: "Reler apostilas inteiras antes da prova consome um tempo que você não tem sobrando.",
  },
  {
    icon: ListX,
    title: "Falta de organização",
    text: "Material espalhado em PDFs, vídeos e anotações soltas, sem uma sequência clara de estudo.",
  },
  {
    icon: Clock,
    title: "Pouco tempo para estudar",
    text: "Rotina corrida, poucas horas livres e uma matéria inteira de Informática ainda por revisar.",
  },
  {
    icon: AlertTriangle,
    title: "Erros por detalhes esquecidos",
    text: "Perder questões por um detalhe pequeno esquecido é frustrante — e evitável.",
  },
];

export function Problem() {
  return (
    <section className="bg-paper py-24 md:py-32">
      <div className="container-px max-w-7xl mx-auto">
        <Reveal className="max-w-2xl">
          <span className="node-marker font-mono text-xs tracking-wide text-blue-700 uppercase">
            O obstáculo
          </span>
          <h2 className="font-display text-3xl md:text-4xl font-bold text-navy mt-4 text-balance">
            Estudar Informática do jeito errado custa caro na hora da prova
          </h2>
          <p className="mt-4 text-ink/70 text-lg leading-relaxed">
            Se alguma dessas situações parece familiar, o problema não é falta de
            esforço — é falta de um método visual para fixar o conteúdo.
          </p>
        </Reveal>

        <RevealStagger className="mt-16 grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {PROBLEMS.map((p, i) => (
            <motion.div key={i} variants={revealItem}>
              <div className="h-full rounded-2xl bg-white border border-navy/[0.06] p-7 shadow-card transition-all hover:shadow-card-hover hover:-translate-y-1">
                <div className="w-11 h-11 rounded-xl bg-navy/[0.05] flex items-center justify-center mb-5">
                  <p.icon className="w-5 h-5 text-blue-700" />
                </div>
                <h3 className="font-display font-semibold text-navy text-lg">
                  {p.title}
                </h3>
                <p className="mt-2 text-sm text-ink/65 leading-relaxed">{p.text}</p>
              </div>
            </motion.div>
          ))}
        </RevealStagger>
      </div>
    </section>
  );
}
