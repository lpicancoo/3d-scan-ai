"use client";

import React from 'react';
import { motion } from 'framer-motion';
import { ArrowLeft, Clock, Box, CheckCircle2, Loader2, Image as ImageIcon, Video } from 'lucide-react';
import Image from 'next/image';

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

interface SessionViewProps {
  session: SessionData;
  onBack: () => void;
}

export default function SessionView({ session, onBack }: SessionViewProps) {
  const getStatusText = (status: string) => {
    switch (status) {
      case 'sending': return 'Enviando arquivos...';
      case 'extracting': return 'Extraindo frames (FFmpeg)...';
      case 'completed': return 'Processamento concluído';
      default: return status;
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'sending': return 'text-yellow-400';
      case 'extracting': return 'text-blue-400';
      case 'completed': return 'text-green-400';
      default: return 'text-white';
    }
  };

  return (
    <div className="min-h-screen bg-background pt-24 pb-20 px-4">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-10 gap-4">
          <div>
            <button 
              onClick={onBack}
              className="flex items-center gap-2 text-muted-foreground hover:text-foreground transition-colors mb-4"
            >
              <ArrowLeft className="w-4 h-4" /> Voltar
            </button>
            <h1 className="text-3xl font-bold mb-1">Sessão de Processamento</h1>
            <div className="flex items-center gap-4 text-sm text-muted-foreground">
              <span className="flex items-center gap-1">
                <Box className="w-4 h-4" /> ID: {session.id}
              </span>
              <span className="flex items-center gap-1">
                <Clock className="w-4 h-4" /> {session.date}
              </span>
            </div>
          </div>

          <div className="flex items-center gap-3 bg-white/5 p-4 rounded-xl border border-white/10 glass">
            {session.status === 'completed' ? (
              <CheckCircle2 className="w-6 h-6 text-green-400" />
            ) : (
              <Loader2 className="w-6 h-6 text-primary animate-spin" />
            )}
            <div>
              <p className="text-sm text-muted-foreground">Status Atual</p>
              <p className={`font-semibold ${getStatusColor(session.status)}`}>
                {getStatusText(session.status)}
              </p>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Files List */}
          <div className="lg:col-span-1 space-y-6">
            <div className="bg-white/5 p-6 rounded-2xl border border-white/10 glass">
              <h2 className="text-xl font-semibold mb-4">Arquivos Enviados</h2>
              <div className="space-y-3">
                {session.files.map((file, index) => (
                  <div key={index} className="flex items-center gap-3 p-3 bg-white/5 rounded-lg border border-white/5">
                    {file.type.startsWith('image/') ? (
                      <ImageIcon className="w-5 h-5 text-primary" />
                    ) : (
                      <Video className="w-5 h-5 text-accent" />
                    )}
                    <div className="flex-1 min-w-0">
                      <p className="text-sm font-medium truncate">{file.name}</p>
                      <div className="flex items-center gap-2 text-xs">
                        <span className="text-muted-foreground">{file.size}</span>
                        <span className={`font-medium ${
                          file.status === 'completed' || file.status === 'uploaded' ? 'text-green-400' :
                          file.status === 'sending' ? 'text-yellow-400' :
                          file.status === 'error' ? 'text-red-400' :
                          'text-muted-foreground'
                        }`}>
                          • {
                            file.status === 'selected' ? 'Selecionado' :
                            file.status === 'sending' ? 'Enviando...' :
                            file.status === 'uploaded' ? 'Enviado' :
                            file.status === 'processing' ? 'Processando...' :
                            file.status === 'completed' ? 'Concluído' :
                            file.status === 'error' ? 'Erro' : file.status
                          }
                        </span>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Previews and Frames */}
          <div className="lg:col-span-2 space-y-8">
            {/* Previews */}
            <div className="bg-white/5 p-6 rounded-2xl border border-white/10 glass">
              <h2 className="text-xl font-semibold mb-4">Visualização dos Originais</h2>
              <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                {session.files.map((file, index) => (
                  <div key={index} className="relative aspect-square rounded-lg overflow-hidden border border-white/10 bg-black">
                    {file.preview ? (
                      file.type.startsWith('image/') ? (
                        <Image 
                          src={file.preview} 
                          alt={file.name} 
                          fill 
                          className="object-cover"
                        />
                      ) : (
                        <video src={file.preview} className="w-full h-full object-cover" controls={false} />
                      )
                    ) : (
                      <div className="flex items-center justify-center h-full text-muted-foreground text-xs">
                        Sem preview
                      </div>
                    )}
                  </div>
                ))}
              </div>
            </div>

            {/* Extracted Frames */}
            <div className="bg-white/5 p-6 rounded-2xl border border-white/10 glass">
              <div className="flex justify-between items-center mb-4">
                <h2 className="text-xl font-semibold">Frames Extraídos</h2>
                <span className="text-sm text-muted-foreground">
                  {session.frames.length} frames detectados
                </span>
              </div>
              
              {session.frames.length > 0 ? (
                <div className="grid grid-cols-3 md:grid-cols-4 gap-3">
                  {session.frames.map((frame, index) => (
                    <div key={index} className="relative aspect-video rounded-lg overflow-hidden border border-white/10 bg-black">
                      <Image 
                        src={frame} 
                        alt={`Frame ${index + 1}`} 
                        fill 
                        className="object-cover"
                      />
                    </div>
                  ))}
                </div>
              ) : (
                <div className="text-center py-10 text-muted-foreground">
                  <Loader2 className="w-8 h-8 animate-spin mx-auto mb-2 text-primary" />
                  <p>Aguardando extração de frames...</p>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
