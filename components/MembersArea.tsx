"use client";

import { motion } from "framer-motion";
import { RevealStagger, revealItem, Reveal } from "./Reveal";
import {
  MonitorCog,
  AppWindow,
  FileSpreadsheet,
  Globe,
  Mail,
  ShieldCheck,
  Cpu,
} from "lucide-react";

const MODULES = [
  { code: "MOD.01", icon: MonitorCog, title: "Fundamentos da Informática" },
  { code: "MOD.02", icon: AppWindow, title: "Sistemas Operacionais" },
  { code: "MOD.03", icon: FileSpreadsheet, title: "Microsoft 365" },
  { code: "MOD.04", icon: Globe, title: "Internet e Navegação" },
  { code: "MOD.05", icon: Mail, title: "Correio Eletrônico" },
  { code: "MOD.06", icon: ShieldCheck, title: "Segurança da Informação" },
  { code: "MOD.07", icon: Cpu, title: "Inteligência Artificial" },
];

export function MembersArea() {
  return (
    <section className="bg-white py-24 md:py-32">
      <div className="container-px max-w-7xl mx-auto">
        <div className="grid lg:grid-cols-[0.9fr_1.1fr] gap-16 items-start">
          <Reveal className="lg:sticky lg:top-28">
            <span className="node-marker font-mono text-xs tracking-wide text-blue-700 uppercase">
              Área de membros
            </span>
            <h2 className="font-display text-3xl md:text-4xl font-bold text-navy mt-4 text-balance">
              Sete módulos, um único caminho até a aprovação
            </h2>
            <p className="mt-4 text-ink/70 text-lg leading-relaxed">
              O conteúdo é organizado na sequência ideal de estudo — dos
              fundamentos até os temas mais atuais cobrados pelas bancas, tudo
              dentro da sua área de membros.
            </p>
          </Reveal>

          <RevealStagger className="grid sm:grid-cols-2 gap-5">
            {MODULES.map((m, i) => (
              <motion.div key={i} variants={revealItem}>
                <div className="relative rounded-2xl border border-navy/[0.08] bg-paper p-6 transition-all hover:border-blue-600/30 hover:shadow-card">
                  {/* "conector" de ficha — reforça o motivo de card conectado do mapa mental */}
                  <span className="absolute -left-1.5 top-7 w-3 h-3 rounded-full bg-yellow-600 ring-4 ring-white" />
                  <span className="font-mono text-[11px] tracking-widest text-blue-700/70">
                    {m.code}
                  </span>
                  <div className="mt-3 flex items-center gap-3">
                    <div className="w-10 h-10 rounded-lg bg-navy/[0.06] flex items-center justify-center">
                      <m.icon className="w-5 h-5 text-navy" />
                    </div>
                    <h3 className="font-display font-semibold text-navy leading-snug">
                      {m.title}
                    </h3>
                  </div>
                </div>
              </motion.div>
            ))}
          </RevealStagger>
        </div>
      </div>
    </section>
  );
}
