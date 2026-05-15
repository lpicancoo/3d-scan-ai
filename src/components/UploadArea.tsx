"use client";

import React, { useState, useRef } from 'react';
import { Upload, File, X, CheckCircle2, AlertCircle } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import Image from 'next/image';

interface FileWithProgress {
  file: File;
  id: string;
  preview?: string;
  status: 'selected' | 'sending' | 'uploaded' | 'processing' | 'completed' | 'error';
}

interface UploadAreaProps {
  onProcess: (files: FileWithProgress[]) => void;
}

export default function UploadArea({ onProcess }: UploadAreaProps) {
  const [files, setFiles] = useState<FileWithProgress[]>([]);
  const [isDragging, setIsDragging] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const allowedTypes = [
    'image/jpeg', 'image/jpg', 'image/png', 'image/webp',
    'video/mp4', 'video/quicktime'
  ];

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files) {
      addFiles(Array.from(e.target.files));
    }
  };

  const addFiles = (newFiles: File[]) => {
    const validFiles = newFiles.filter(file => {
      const isValid = allowedTypes.includes(file.type);
      if (!isValid) {
        alert(`Arquivo ${file.name} não suportado.`);
      }
      return isValid;
    });
    
    const mappedFiles = validFiles.map(file => ({
      file,
      id: Math.random().toString(36).substring(7),
      preview: URL.createObjectURL(file),
      status: 'selected' as const
    }));

    setFiles(prev => [...prev, ...mappedFiles]);
  };

  const removeFile = (id: string) => {
    setFiles(prev => {
      const file = prev.find(f => f.id === id);
      if (file?.preview) {
        URL.revokeObjectURL(file.preview);
      }
      return prev.filter(f => f.id !== id);
    });
  };

  const formatSize = (bytes: number) => {
    if (bytes === 0) return '0 Bytes';
    const k = 1024;
    const sizes = ['Bytes', 'KB', 'MB', 'GB'];
    const i = Math.floor(Math.log(bytes) / Math.log(k));
    return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + ' ' + sizes[i];
  };

  const onDragOver = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(true);
  };

  const onDragLeave = () => {
    setIsDragging(false);
  };

  const onDrop = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);
    if (e.dataTransfer.files) {
      addFiles(Array.from(e.dataTransfer.files));
    }
  };

  const handleProcess = () => {
    if (files.length === 0) {
      alert("Por favor, selecione pelo menos um arquivo.");
      return;
    }
    onProcess(files);
  };

  const getStatusText = (status: string) => {
    switch (status) {
      case 'selected': return 'Selecionado';
      case 'sending': return 'Enviando...';
      case 'uploaded': return 'Enviado';
      case 'processing': return 'Processando...';
      case 'completed': return 'Concluído';
      case 'error': return 'Erro';
      default: return status;
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'selected': return 'text-muted-foreground';
      case 'sending': return 'text-yellow-400';
      case 'uploaded': return 'text-blue-400';
      case 'processing': return 'text-purple-400';
      case 'completed': return 'text-green-400';
      case 'error': return 'text-red-400';
      default: return 'text-white';
    }
  };

  return (
    <section id="upload" className="py-20 px-4 max-w-4xl mx-auto">
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="text-center mb-10"
      >
        <h2 className="text-3xl font-bold mb-4">Área de Upload</h2>
        <p className="text-muted-foreground">Selecione as fotos ou vídeos do seu objeto para começar.</p>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        whileInView={{ opacity: 1, scale: 1 }}
        viewport={{ once: true }}
        onDragOver={onDragOver}
        onDragLeave={onDragLeave}
        onDrop={onDrop}
        onClick={() => fileInputRef.current?.click()}
        className={`
          relative border-2 border-dashed rounded-2xl p-12 text-center cursor-pointer transition-all
          ${isDragging ? 'border-primary bg-primary/5' : 'border-border hover:border-primary/50 bg-white/5'}
          glass glow-border
        `}
      >
        <input 
          type="file" 
          multiple 
          ref={fileInputRef} 
          onChange={handleFileChange}
          accept=".jpg,.jpeg,.png,.webp,.mp4,.mov"
          className="hidden" 
        />
        <div className="flex flex-col items-center">
          <div className="w-16 h-16 rounded-full bg-primary/10 flex items-center justify-center mb-4">
            <Upload className="text-primary w-8 h-8" />
          </div>
          <p className="text-xl font-medium mb-2">Arraste ou clique para enviar</p>
          <p className="text-sm text-muted-foreground">
            Suporta JPG, PNG, WEBP, MP4 e MOV
          </p>
        </div>
      </motion.div>

      <AnimatePresence>
        {files.length > 0 && (
          <motion.div 
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="mt-8 space-y-3"
          >
            <div className="flex justify-between items-center mb-4">
              <h3 className="text-lg font-semibold">Arquivos selecionados ({files.length})</h3>
              <button 
                onClick={() => {
                  files.forEach(f => f.preview && URL.revokeObjectURL(f.preview));
                  setFiles([]);
                }}
                className="text-sm text-red-400 hover:text-red-300 transition-colors"
              >
                Limpar tudo
              </button>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
              {files.map((fileObj) => (
                <motion.div
                  key={fileObj.id}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: 20 }}
                  className="flex items-center p-3 rounded-xl bg-white/5 border border-white/10 glass"
                >
                  {/* Preview Area */}
                  <div className="relative w-12 h-12 rounded-lg overflow-hidden border border-white/10 mr-3 bg-black flex-shrink-0">
                    {fileObj.preview ? (
                      fileObj.file.type.startsWith('image/') ? (
                        <div className="relative w-full h-full">
                          <Image 
                            src={fileObj.preview} 
                            alt={fileObj.file.name} 
                            fill 
                            className="object-cover"
                          />
                        </div>
                      ) : (
                        <video src={fileObj.preview} className="w-full h-full object-cover" muted />
                      )
                    ) : (
                      <div className="flex items-center justify-center h-full">
                        <File className="text-primary w-5 h-5" />
                      </div>
                    )}
                  </div>

                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-medium truncate">{fileObj.file.name}</p>
                    <div className="flex items-center gap-2 text-xs">
                      <span className="text-muted-foreground">{formatSize(fileObj.file.size)}</span>
                      <span className={`font-medium ${getStatusColor(fileObj.status)}`}>
                        • {getStatusText(fileObj.status)}
                      </span>
                    </div>
                  </div>
                  <button 
                    onClick={(e) => {
                      e.stopPropagation();
                      removeFile(fileObj.id);
                    }}
                    className="p-1 hover:bg-white/10 rounded-full transition-colors"
                  >
                    <X className="w-4 h-4 text-muted-foreground" />
                  </button>
                </motion.div>
              ))}
            </div>

            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="mt-10 flex justify-center"
            >
              <button 
                onClick={handleProcess}
                className="px-8 py-4 bg-gradient-to-r from-primary to-accent rounded-full font-bold text-lg hover:shadow-lg hover:shadow-primary/20 transition-all transform hover:scale-105 active:scale-95"
              >
                Processar modelo 3D
              </button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
