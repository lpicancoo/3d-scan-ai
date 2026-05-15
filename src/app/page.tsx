"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { ArrowRight, ChevronDown } from "lucide-react";
import Image from "next/image";
import UploadArea from "@/components/UploadArea";
import WorkflowSection from "@/components/WorkflowSection";
import SessionView from "@/components/SessionView";

interface FileWithProgress {
  file: File;
  id: string;
  preview?: string;
  status: 'selected' | 'sending' | 'uploaded' | 'processing' | 'completed' | 'error';
}

interface FileData {
  name: string;
  size: string;
  type: string;
  preview?: string;
  status: 'selected' | 'sending' | 'uploaded' | 'processing' | 'completed' | 'error';
}

interface SessionData {
  id: string;
  date: string;
  files: FileData[];
  status: 'sending' | 'extracting' | 'completed';
  frames: string[];
}

export default function Home() {
  const [currentSession, setCurrentSession] = useState<SessionData | null>(null);

  const handleProcess = async (files: FileWithProgress[]) => {
    const formatSize = (bytes: number) => {
      if (bytes === 0) return '0 Bytes';
      const k = 1024;
      const sizes = ['Bytes', 'KB', 'MB', 'GB'];
      const i = Math.floor(Math.log(bytes) / Math.log(k));
      return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + ' ' + sizes[i];
    };

    try {
      // 1. Create Session
      const sessionRes = await fetch('/api/session', { method: 'POST' });
      const sessionData = await sessionRes.json();
      
      if (!sessionData.success) {
        alert('Falha ao criar sessão');
        return;
      }
      
      const sessionId = sessionData.sessionId;

      const initialSession: SessionData = {
        id: sessionId,
        date: new Date().toLocaleString('pt-BR'),
        files: files.map(f => ({
          name: f.file.name,
          size: formatSize(f.file.size),
          type: f.file.type,
          preview: f.preview,
          status: 'selected'
        })),
        status: 'sending',
        frames: []
      };

      setCurrentSession(initialSession);

      // 2. Upload Files sequentially
      for (const fileObj of files) {
        setCurrentSession(prev => {
          if (!prev) return null;
          return {
            ...prev,
            files: prev.files.map(f => f.name === fileObj.file.name ? { ...f, status: 'sending' } : f)
          };
        });

        const formData = new FormData();
        formData.append('file', fileObj.file);

        const uploadRes = await fetch(`/api/session/${sessionId}/upload`, {
          method: 'POST',
          body: formData
        });

        const uploadData = await uploadRes.json();

        if (uploadData.success) {
          setCurrentSession(prev => {
            if (!prev) return null;
            return {
              ...prev,
              files: prev.files.map(f => f.name === fileObj.file.name ? { ...f, status: 'uploaded' } : f)
            };
          });
        } else {
          setCurrentSession(prev => {
            if (!prev) return null;
            return {
              ...prev,
              files: prev.files.map(f => f.name === fileObj.file.name ? { ...f, status: 'error' } : f)
            };
          });
        }
      }

      // 3. Process (Extract Frames)
      setCurrentSession(prev => prev ? { ...prev, status: 'extracting' } : null);

      const processRes = await fetch(`/api/session/${sessionId}/process`, {
        method: 'POST'
      });

      const processData = await processRes.json();

      if (processData.success) {
        setCurrentSession(prev => prev ? { 
          ...prev, 
          status: 'completed', 
          frames: processData.frames 
        } : null);
      } else {
        alert(processData.error || 'Erro ao processar');
        setCurrentSession(prev => prev ? { ...prev, status: 'completed' } : null);
      }

    } catch (error) {
      console.error('Error in handleProcess:', error);
      alert('Erro inesperado durante o processamento.');
    }
  };

  if (currentSession) {
    return <SessionView session={currentSession} onBack={() => setCurrentSession(null)} />;
  }

  return (
    <div className="flex flex-col min-h-screen">
      {/* Hero Section */}
      <section className="relative min-h-[90vh] flex items-center justify-center overflow-hidden px-4">
        {/* Background Gradients */}
        <div className="absolute top-0 left-1/4 w-96 h-96 bg-primary/20 rounded-full blur-[120px] -z-10 animate-pulse" />
        <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-accent/20 rounded-full blur-[120px] -z-10 animate-pulse" />

        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
          >
            <h1 className="text-5xl md:text-7xl font-extrabold tracking-tight leading-tight mb-6">
              O futuro do <span className="gradient-text">Escaneamento 3D</span> está aqui
            </h1>
            <p className="text-xl text-muted-foreground mb-10 max-w-lg leading-relaxed">
              Transforme fotos e vídeos de objetos reais em modelos 3D otimizados com o poder da Inteligência Artificial e Fotogrametria.
            </p>
            <div className="flex flex-wrap gap-4">
              <a 
                href="#upload"
                className="px-8 py-4 bg-primary text-white rounded-full font-bold text-lg flex items-center gap-2 hover:bg-primary/80 transition-all transform hover:scale-105"
              >
                Começar Agora <ArrowRight className="w-5 h-5" />
              </a>
              <a 
                href="#workflow"
                className="px-8 py-4 bg-white/5 border border-white/10 rounded-full font-bold text-lg hover:bg-white/10 transition-all glass"
              >
                Saiba Mais
              </a>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1, ease: "easeOut" }}
            className="relative flex justify-center items-center"
          >
            <div className="relative w-full aspect-square max-w-[500px]">
              <div className="absolute inset-0 bg-gradient-to-br from-primary/30 to-accent/30 rounded-3xl blur-2xl -z-10" />
              <Image 
                src="/hero-3d.png" 
                alt="3D Scanning Visualization" 
                fill
                className="object-cover rounded-3xl border border-white/10 shadow-2xl"
                priority
              />
            </div>
          </motion.div>
        </div>

        <motion.div 
          animate={{ y: [0, 10, 0] }}
          transition={{ repeat: Infinity, duration: 2 }}
          className="absolute bottom-10 left-1/2 -translate-x-1/2 text-muted-foreground cursor-pointer"
          onClick={() => document.getElementById('workflow')?.scrollIntoView({ behavior: 'smooth' })}
        >
          <ChevronDown className="w-8 h-8" />
        </motion.div>
      </section>

      {/* Workflow Section */}
      <WorkflowSection />

      {/* Upload Section */}
      <UploadArea onProcess={handleProcess} />

      {/* Footer */}
      <footer className="py-12 px-6 border-t border-white/10 bg-black">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-8">
          <div className="flex flex-col items-center md:items-start">
            <span className="text-xl font-bold mb-2">3D Scan AI</span>
            <p className="text-sm text-muted-foreground">© 2024 3D Scan AI. Todos os direitos reservados.</p>
          </div>
          <div className="flex gap-8 text-sm text-muted-foreground">
            <a href="#" className="hover:text-foreground transition-colors">Termos</a>
            <a href="#" className="hover:text-foreground transition-colors">Privacidade</a>
            <a href="#" className="hover:text-foreground transition-colors">Suporte</a>
          </div>
        </div>
      </footer>
    </div>
  );
}
