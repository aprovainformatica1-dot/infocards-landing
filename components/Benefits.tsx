"use client";

import { motion } from "framer-motion";
import { RevealStagger, revealItem, Reveal } from "./Reveal";
import {
  Eye,
  BrainCog,
  Timer,
  Hourglass,
  Landmark,
  BookMarked,
  ClipboardList,
} from "lucide-react";

const BENEFITS = [
  { icon: Eye, title: "Aprenda de forma visual" },
  { icon: BrainCog, title: "Memorize com mais facilidade" },
  { icon: Timer, title: "Revise em poucos minutos" },
  { icon: Hourglass, title: "Economize tempo de estudo" },
  { icon: Landmark, title: "Entenda como as bancas cobram" },
  { icon: BookMarked, title: "Estude por assunto" },
  { icon: ClipboardList, title: "Organize sua preparação" },
];

export function Benefits() {
  return (
    <section className="bg-paper py-24 md:py-32">
      <div className="container-px max-w-7xl mx-auto">
        <Reveal className="max-w-2xl">
          <span className="node-marker font-mono text-xs tracking-wide text-blue-700 uppercase">
            Benefícios
          </span>
          <h2 className="font-display text-3xl md:text-4xl font-bold text-navy mt-4 text-balance">
            O que muda na sua preparação
          </h2>
        </Reveal>

        <RevealStagger className="mt-14 grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {BENEFITS.map((b, i) => (
            <motion.div key={i} variants={revealItem}>
              <div className="h-full flex flex-col gap-4 rounded-2xl bg-white border border-navy/[0.06] p-6 shadow-card transition-all hover:shadow-card-hover hover:-translate-y-1">
                <div className="w-10 h-10 rounded-lg bg-navy/[0.05] flex items-center justify-center">
                  <b.icon className="w-5 h-5 text-blue-700" />
                </div>
                <h3 className="font-display font-semibold text-navy leading-snug">
                  {b.title}
                </h3>
              </div>
            </motion.div>
          ))}
        </RevealStagger>
      </div>
    </section>
  );
}
