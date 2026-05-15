"use client";

import React from 'react';
import { motion } from 'framer-motion';
import { Camera, Image as ImageIcon, Box, Cpu, Zap, Download } from 'lucide-react';

const steps = [
  {
    icon: <Camera className="w-6 h-6" />,
    title: "Upload",
    description: "Envio das fotos ou vídeos capturados de diversos ângulos."
  },
  {
    icon: <ImageIcon className="w-6 h-6" />,
    title: "Extração",
    description: "Nossa IA seleciona automaticamente os melhores frames do vídeo."
  },
  {
    icon: <Cpu className="w-6 h-6" />,
    title: "Fotogrametria",
    description: "Cálculo de profundidade e pontos de interesse para reconstrução."
  },
  {
    icon: <Box className="w-6 h-6" />,
    title: "Malha 3D",
    description: "Geração da geometria (mesh) e textura em alta resolução."
  },
  {
    icon: <Zap className="w-6 h-6" />,
    title: "Otimização",
    description: "Refinamento por IA para reduzir polígonos sem perder detalhes."
  },
  {
    icon: <Download className="w-6 h-6" />,
    title: "Exportação",
    description: "Arquivos prontos em STL, OBJ e GLB para uso profissional."
  }
];

export default function WorkflowSection() {
  return (
    <section id="workflow" className="py-24 bg-white/[0.02]">
      <div className="max-w-6xl mx-auto px-4">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl md:text-4xl font-bold mb-4">Como funciona</h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            Combinamos técnicas tradicionais de fotogrametria com o poder da inteligência artificial para resultados superiores.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {steps.map((step, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="p-8 rounded-2xl bg-white/5 border border-white/10 glass hover:border-primary/30 transition-colors"
            >
              <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center mb-6">
                <div className="text-primary">
                  {step.icon}
                </div>
              </div>
              <h3 className="text-xl font-semibold mb-3">{step.title}</h3>
              <p className="text-muted-foreground text-sm leading-relaxed">
                {step.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
