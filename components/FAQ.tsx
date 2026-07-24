"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Reveal } from "./Reveal";
import { Plus } from "lucide-react";

const FAQS = [
  {
    q: "O acesso é vitalício?",
    a: "Sim. Após a confirmação da compra, seu acesso à área de membros e aos mapas mentais é vitalício, sem mensalidades.",
  },
  {
    q: "Receberei atualizações?",
    a: "Sim. Sempre que o conteúdo for atualizado — por mudança de versão de software ou tendência de prova — você recebe automaticamente, sem custo extra.",
  },
  {
    q: "Serve para qualquer banca?",
    a: "Sim. O conteúdo cobre os tópicos de Informática mais recorrentes nos editais, independentemente da banca organizadora.",
  },
  {
    q: "Como funciona a área de membros?",
    a: "Após a compra, você recebe acesso a uma plataforma organizada por módulos, onde pode estudar pelo computador ou pelo celular, no seu ritmo.",
  },
  {
    q: "O material é em PDF?",
    a: "Os mapas mentais e o simulado ficam disponíveis para download em PDF, e as questões resolvidas em vídeo ficam disponíveis diretamente na área de membros.",
  },
  {
    q: "Como acesso após a compra?",
    a: "Assim que o pagamento é aprovado, você recebe um e-mail com os dados de acesso à área de membros — o acesso é imediato.",
  },
];

export function FAQ() {
  const [open, setOpen] = useState<number | null>(0);

  return (
    <section className="bg-white py-24 md:py-32">
      <div className="container-px max-w-3xl mx-auto">
        <Reveal className="text-center">
          <span className="node-marker mx-auto justify-center font-mono text-xs tracking-wide text-blue-700 uppercase">
            Dúvidas frequentes
          </span>
          <h2 className="font-display text-3xl md:text-4xl font-bold text-navy mt-4 text-balance">
            Perguntas frequentes
          </h2>
        </Reveal>

        <div className="mt-14 space-y-3">
          {FAQS.map((item, i) => {
            const isOpen = open === i;
            return (
              <Reveal key={i} delay={i * 0.04}>
                <div className="rounded-2xl border border-navy/[0.08] overflow-hidden bg-paper">
                  <button
                    onClick={() => setOpen(isOpen ? null : i)}
                    className="w-full flex items-center justify-between gap-4 px-6 py-5 text-left"
                    aria-expanded={isOpen}
                  >
                    <span className="font-display font-semibold text-navy">{item.q}</span>
                    <motion.span
                      animate={{ rotate: isOpen ? 45 : 0 }}
                      transition={{ duration: 0.25 }}
                      className="shrink-0 w-8 h-8 rounded-full bg-blue-600/[0.08] flex items-center justify-center"
                    >
                      <Plus className="w-4 h-4 text-blue-700" />
                    </motion.span>
                  </button>
                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
                        className="overflow-hidden"
                      >
                        <p className="px-6 pb-6 text-ink/65 leading-relaxed">{item.a}</p>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
