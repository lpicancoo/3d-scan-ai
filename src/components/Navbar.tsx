"use client";

import React from 'react';
import { motion } from 'framer-motion';
import { Box } from 'lucide-react';

export default function Navbar() {
  return (
    <nav className="fixed top-0 left-0 right-0 z-50 glass border-b border-white/10 px-6 py-4">
      <div className="max-w-7xl mx-auto flex justify-between items-center">
        <motion.div 
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          className="flex items-center gap-2"
        >
          <div className="w-8 h-8 bg-gradient-to-br from-primary to-accent rounded-lg flex items-center justify-center">
            <Box className="text-white w-5 h-5" />
          </div>
          <span className="text-xl font-bold tracking-tight">3D Scan AI</span>
        </motion.div>

        <div className="hidden md:flex items-center gap-8 text-sm font-medium text-muted-foreground">
          <a href="#" className="hover:text-foreground transition-colors">Início</a>
          <a href="#workflow" className="hover:text-foreground transition-colors">Como Funciona</a>
          <a href="#upload" className="hover:text-foreground transition-colors">Upload</a>
          <button className="px-5 py-2 rounded-full bg-white text-black hover:bg-neutral-200 transition-colors">
            Entrar
          </button>
        </div>
      </div>
    </nav>
  );
}
