"use client";

import { motion } from "framer-motion";

const NODES = [
  { x: 300, y: 78, label: "Windows" },
  { x: 448, y: 164, label: "Word & Excel" },
  { x: 448, y: 336, label: "Internet" },
  { x: 300, y: 422, label: "Segurança" },
  { x: 152, y: 336, label: "IA" },
  { x: 152, y: 164, label: "Redes" },
];

const CENTER = { x: 300, y: 250 };

export function MindMapSignature() {
  return (
    <div className="relative w-full max-w-[560px] mx-auto">
      <svg
        viewBox="0 0 600 500"
        className="w-full h-auto overflow-visible"
        aria-label="Mapa mental representando os módulos de Informática do InfoCards"
        role="img"
      >
        {/* linhas conectando o nó central aos nós de tópico */}
        {NODES.map((node, i) => (
          <motion.line
            key={`line-${i}`}
            x1={CENTER.x}
            y1={CENTER.y}
            x2={node.x}
            y2={node.y}
            stroke="#1E4FD9"
            strokeOpacity={0.35}
            strokeWidth={2}
            initial={{ pathLength: 0, opacity: 0 }}
            animate={{ pathLength: 1, opacity: 1 }}
            transition={{ duration: 0.9, delay: 0.15 * i, ease: [0.22, 1, 0.36, 1] }}
          />
        ))}

        {/* nó central */}
        <motion.g
          initial={{ scale: 0, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 0.5, ease: "backOut" }}
          style={{ transformOrigin: `${CENTER.x}px ${CENTER.y}px` }}
        >
          <circle cx={CENTER.x} cy={CENTER.y} r={62} fill="#0B2545" />
          <circle cx={CENTER.x} cy={CENTER.y} r={62} fill="none" stroke="#FFC93C" strokeWidth={3} />
          <text
            x={CENTER.x}
            y={CENTER.y - 4}
            textAnchor="middle"
            fill="#FFFFFF"
            fontSize="15"
            fontWeight={700}
            fontFamily="var(--font-sora)"
          >
            INFO
          </text>
          <text
            x={CENTER.x}
            y={CENTER.y + 16}
            textAnchor="middle"
            fill="#FFC93C"
            fontSize="12"
            fontWeight={600}
            fontFamily="var(--font-jbmono)"
          >
            CARDS
          </text>
        </motion.g>

        {/* nós de tópico */}
        {NODES.map((node, i) => (
          <motion.g
            key={`node-${i}`}
            initial={{ scale: 0, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ duration: 0.45, delay: 0.15 * i + 0.5, ease: "backOut" }}
            style={{ transformOrigin: `${node.x}px ${node.y}px` }}
          >
            <circle
              cx={node.x}
              cy={node.y}
              r={44}
              fill="#FFFFFF"
              stroke="#1E4FD9"
              strokeWidth={1.5}
              className="drop-shadow-sm"
            />
            <foreignObject x={node.x - 40} y={node.y - 20} width={80} height={40}>
              <div className="w-full h-full flex items-center justify-center text-center text-[11px] font-semibold leading-tight text-navy px-1">
                {node.label}
              </div>
            </foreignObject>
          </motion.g>
        ))}
      </svg>
    </div>
  );
}
