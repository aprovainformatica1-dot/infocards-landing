"use client";

import { motion } from "framer-motion";

export function Header() {
  return (
    <motion.header
      initial={{ y: -80, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.5 }}
      className="fixed top-0 inset-x-0 z-50 backdrop-blur-md bg-navy/70 border-b border-white/5"
    >
      <div className="container-px max-w-7xl mx-auto flex items-center justify-between h-16">
        <span className="font-display font-bold text-white text-lg">
          Info<span className="text-yellow-600">Cards</span>
        </span>
        <a
          href="#comprar"
          className="rounded-lg bg-yellow-600 text-navy text-sm font-display font-bold px-4 py-2 transition-colors hover:bg-yellow-400"
        >
          Garantir acesso
        </a>
      </div>
    </motion.header>
  );
}
