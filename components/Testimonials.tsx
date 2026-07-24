"use client";

import { useState, useEffect, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Reveal } from "./Reveal";
import { ChevronLeft, ChevronRight, Quote, Star } from "lucide-react";

// Depoimentos fictícios — substitua pelos depoimentos reais dos seus alunos.
const TESTIMONIALS = [
  {
    name: "Fulana de Tal",
    role: "Aprovada em concurso municipal",
    text: "Os mapas mentais mudaram completamente minha forma de revisar. Consegui rever Informática inteira em uma tarde antes da prova.",
  },
  {
    name: "Ciclano da Silva",
    role: "Candidato a concurso federal",
    text: "Eu travava em detalhes de Word e Excel. Depois do InfoCards, ficou muito mais fácil visualizar as diferenças entre os aplicativos.",
  },
  {
    name: "Beltrana Souza",
    role: "Estudante de concurso público",
    text: "A área de membros é super organizada. Consigo estudar por módulo, no meu tempo, sem me perder no conteúdo.",
  },
  {
    name: "Fulano Pereira",
    role: "Aprovado em concurso estadual",
    text: "O simulado comentado foi decisivo para eu entender como as bancas cobram os temas de segurança da informação.",
  },
];

export function Testimonials() {
  const [index, setIndex] = useState(0);

  const next = useCallback(() => {
    setIndex((i) => (i + 1) % TESTIMONIALS.length);
  }, []);

  const prev = () => setIndex((i) => (i - 1 + TESTIMONIALS.length) % TESTIMONIALS.length);

  useEffect(() => {
    const t = setInterval(next, 6000);
    return () => clearInterval(t);
  }, [next]);

  const current = TESTIMONIALS[index];

  return (
    <section className="bg-white py-24 md:py-32">
      <div className="container-px max-w-4xl mx-auto">
        <Reveal className="text-center">
          <span className="node-marker mx-auto justify-center font-mono text-xs tracking-wide text-blue-700 uppercase">
            Depoimentos
          </span>
          <h2 className="font-display text-3xl md:text-4xl font-bold text-navy mt-4 text-balance">
            Quem estuda com InfoCards recomenda
          </h2>
          <p className="mt-2 text-sm text-ink/40">
            * Depoimentos ilustrativos — substitua pelos relatos reais dos seus alunos.
          </p>
        </Reveal>

        <div className="relative mt-14">
          <div className="rounded-3xl bg-paper border border-navy/[0.06] p-10 md:p-14 min-h-[280px] flex flex-col items-center justify-center text-center">
            <Quote className="w-8 h-8 text-yellow-600 mb-6" />
            <AnimatePresence mode="wait">
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -12 }}
                transition={{ duration: 0.4 }}
                className="max-w-xl"
              >
                <div className="flex justify-center gap-1 mb-5">
                  {Array.from({ length: 5 }).map((_, i) => (
                    <Star key={i} className="w-4 h-4 fill-yellow-600 text-yellow-600" />
                  ))}
                </div>
                <p className="text-lg text-navy/85 leading-relaxed font-medium">
                  “{current.text}”
                </p>
                <p className="mt-6 font-display font-semibold text-navy">{current.name}</p>
                <p className="text-sm text-ink/50">{current.role}</p>
              </motion.div>
            </AnimatePresence>
          </div>

          <button
            aria-label="Depoimento anterior"
            onClick={prev}
            className="absolute -left-4 md:-left-6 top-1/2 -translate-y-1/2 w-11 h-11 rounded-full bg-white border border-navy/10 shadow-card flex items-center justify-center text-navy hover:bg-navy hover:text-white transition-colors"
          >
            <ChevronLeft className="w-5 h-5" />
          </button>
          <button
            aria-label="Próximo depoimento"
            onClick={next}
            className="absolute -right-4 md:-right-6 top-1/2 -translate-y-1/2 w-11 h-11 rounded-full bg-white border border-navy/10 shadow-card flex items-center justify-center text-navy hover:bg-navy hover:text-white transition-colors"
          >
            <ChevronRight className="w-5 h-5" />
          </button>
        </div>

        <div className="flex justify-center gap-2 mt-8">
          {TESTIMONIALS.map((_, i) => (
            <button
              key={i}
              aria-label={`Ir para depoimento ${i + 1}`}
              onClick={() => setIndex(i)}
              className={`h-1.5 rounded-full transition-all ${
                i === index ? "w-6 bg-blue-600" : "w-1.5 bg-navy/15"
              }`}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
