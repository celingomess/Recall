import React, { useState } from 'react';
import { useMutation } from '@tanstack/react-query';
import { useStudyStore } from '../../stores/useStudyStore';
import { ShimmerSkeleton } from './ShimmerSkeleton';
import { generateFlashcardsEngine } from '../../utils/aiGeneratorEngine';
import type { Deck } from '../../types';
import { 
  Upload, 
  Zap, 
  ArrowLeft, 
  CheckCircle2, 
  Bot
} from 'lucide-react';

interface GenerationParams {
  topic: string;
  cardCount: number;
  fileName?: string;
  rawText?: string;
}

const PRESET_PROMPTS = [
  { title: 'Fundamentos de React 18', category: 'Desenvolvimento Web' },
  { title: 'Comandos Docker & Containers', category: 'DevOps & Cloud' },
  { title: 'Direito Administrativo: LIMPE', category: 'Concursos & Leis' },
  { title: 'Engenharia de Prompt para AI', category: 'Inteligência Artificial' },
  { title: 'Kubernetes & Orquestração', category: 'DevOps & Cloud' },
  { title: 'Inglês Técnico para Entrevistas', category: 'Idiomas & Carreira' },
];

export const AIGeneratorModal: React.FC = () => {
  const { setView, addDeck } = useStudyStore();
  const [topicPrompt, setTopicPrompt] = useState<string>('');
  const [cardCount, setCardCount] = useState<number>(5);
  const [uploadedFileName, setUploadedFileName] = useState<string | null>(null);
  const [fileRawText, setFileRawText] = useState<string>('');
  const [stageText, setStageText] = useState<string>('Inicializando motor neural...');
  const [dragActive, setDragActive] = useState<boolean>(false);

  const generationMutation = useMutation({
    mutationFn: async (params: GenerationParams) => {
      setStageText('Lendo documento / resumo da aula...');
      await new Promise((r) => setTimeout(r, 600));

      setStageText('Extraindo conceitos-chave e teoremas centrais...');
      await new Promise((r) => setTimeout(r, 700));

      setStageText('Formulando perguntas de fixação e respostas explicativas...');
      await new Promise((r) => setTimeout(r, 700));

      setStageText('Calculando sementes do algoritmo SuperMemo-2 (SM-2)...');
      await new Promise((r) => setTimeout(r, 600));

      // Utiliza o motor inteligente para gerar o baralho completo
      const newDeck = generateFlashcardsEngine({
        topic: params.topic,
        cardCount: params.cardCount,
        fileName: params.fileName,
        rawText: params.rawText || fileRawText,
      });

      return newDeck;
    },
    onSuccess: (newDeck: Deck) => {
      addDeck(newDeck);
    },
  });

  const handleFileProcess = (file: File) => {
    setUploadedFileName(file.name);
    
    // Leitura nativa do arquivo para extrair o texto bruto se for TXT/MD/JSON ou legível
    const reader = new FileReader();
    reader.onload = (e) => {
      const text = e.target?.result as string;
      if (text) {
        setFileRawText(text);
      }
    };
    reader.readAsText(file);

    if (!topicPrompt) {
      const cleanName = file.name.replace(/\.(pdf|txt|md|doc|docx)$/i, '').replace(/[-_]+/g, ' ');
      setTopicPrompt(`Resumo de Aula: ${cleanName}`);
    }
  };

  const handleGenerate = (topicToUse?: string) => {
    const finalTopic = topicToUse || topicPrompt || 'Resumo de Aula';
    generationMutation.mutate({
      topic: finalTopic,
      cardCount,
      fileName: uploadedFileName || undefined,
      rawText: fileRawText,
    });
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    setDragActive(false);
    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      handleFileProcess(e.dataTransfer.files[0]);
    }
  };

  return (
    <div className="max-w-4xl mx-auto px-6 sm:px-8 py-12">
      
      {/* Back Button */}
      <button
        onClick={() => setView('dashboard')}
        className="flex items-center gap-2 text-xs font-medium text-[#86868b] hover:text-[#1d1d1f] mb-8 transition-colors"
      >
        <ArrowLeft className="w-4 h-4" />
        <span>Voltar aos Baralhos</span>
      </button>

      {/* Main Header */}
      <div className="text-center max-w-xl mx-auto mb-12">
        <span className="text-xs font-semibold uppercase tracking-wider text-[#86868b] block mb-2">
          Sintetizador Recall IA
        </span>
        <h1 className="text-4xl font-semibold tracking-tight text-[#1d1d1f]">
          Gerar Novo Baralho
        </h1>
        <p className="text-lg text-[#86868b] font-medium mt-2 leading-relaxed">
          Arraste o resumo da sua aula (PDF/TXT), escolha um atalho ou digite o assunto.
        </p>
      </div>

      {generationMutation.isPending ? (
        <ShimmerSkeleton stageText={stageText} />
      ) : (
        <div className="space-y-8">
          
          {/* 1. Quick Presets */}
          <div>
            <label className="block text-xs font-semibold text-[#86868b] mb-3 flex items-center gap-1.5 uppercase tracking-wider">
              <Zap className="w-3.5 h-3.5 text-[#1d1d1f]" />
              <span>Sugestões Rápidas (1-Clique)</span>
            </label>

            <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
              {PRESET_PROMPTS.map((preset) => (
                <button
                  key={preset.title}
                  onClick={() => {
                    setTopicPrompt(preset.title);
                    handleGenerate(preset.title);
                  }}
                  className="apple-card apple-card-interactive p-4 text-left group"
                >
                  <span className="block text-[10px] font-semibold text-[#86868b] uppercase tracking-wide mb-1">
                    {preset.category}
                  </span>
                  <h4 className="text-xs font-semibold text-[#1d1d1f] group-hover:text-[#0071e3] line-clamp-1">
                    {preset.title}
                  </h4>
                </button>
              ))}
            </div>
          </div>

          {/* 2. Upload / Input Container */}
          <div className="apple-card p-8 space-y-6">
            
            {/* File Dropzone */}
            <div
              onDragOver={(e) => {
                e.preventDefault();
                setDragActive(true);
              }}
              onDragLeave={() => setDragActive(false)}
              onDrop={handleDrop}
              className={`border border-dashed rounded-2xl p-8 text-center transition-all cursor-pointer ${
                dragActive
                  ? 'border-[#0071e3] bg-[#0071e3]/5'
                  : 'border-black/10 hover:border-black/20 bg-[#f5f5f7]'
              }`}
            >
              <input
                type="file"
                id="file-upload"
                className="hidden"
                accept=".pdf,.txt,.md,.doc,.docx"
                onChange={(e) => {
                  if (e.target.files && e.target.files[0]) {
                    handleFileProcess(e.target.files[0]);
                  }
                }}
              />
              <label htmlFor="file-upload" className="cursor-pointer block">
                {uploadedFileName ? (
                  <div className="flex items-center justify-center gap-2 text-emerald-600 font-semibold text-xs">
                    <CheckCircle2 className="w-5 h-5" />
                    <span>Arquivo analisado: {uploadedFileName}</span>
                  </div>
                ) : (
                  <>
                    <Upload className="w-7 h-7 text-[#0071e3] mx-auto mb-2" />
                    <span className="block text-xs font-semibold text-[#1d1d1f]">
                      Arraste seu arquivo PDF / TXT da aula ou clique para buscar
                    </span>
                    <span className="block text-xs text-[#86868b] mt-1">
                      Processa resumos de aula, apostilas ou editais automaticamente
                    </span>
                  </>
                )}
              </label>
            </div>

            {/* Prompt input */}
            <div>
              <label className="block text-xs font-semibold text-[#1d1d1f] mb-2 flex items-center justify-between">
                <span>Ou descreva/cole o resumo da aula</span>
                <span className="text-xs font-normal text-[#86868b]">Ex: "Aula sobre Anatomia do Sistema Cardíaco"</span>
              </label>
              <textarea
                rows={3}
                value={topicPrompt}
                onChange={(e) => setTopicPrompt(e.target.value)}
                placeholder="Cole o texto da aula ou descreva o assunto para a IA estruturar as perguntas e respostas..."
                className="w-full bg-white border border-black/10 rounded-2xl p-4 text-xs text-[#1d1d1f] placeholder-[#86868b] focus:outline-none focus:border-[#0071e3] transition-colors resize-none shadow-none"
              />
            </div>

            {/* Submits */}
            <div className="pt-4 border-t border-black/5 flex flex-col sm:flex-row items-center justify-between gap-4">
              
              <div className="flex items-center gap-3">
                <span className="text-xs font-medium text-[#86868b]">Quantidade de Cards:</span>
                <div className="flex items-center gap-1 bg-[#e8e8ed] p-1 rounded-full border border-black/5">
                  {[3, 5, 10, 15].map((cnt) => (
                    <button
                      key={cnt}
                      onClick={() => setCardCount(cnt)}
                      className={`px-3.5 py-1 rounded-full text-xs font-semibold transition-all ${
                        cardCount === cnt
                          ? 'bg-[#1d1d1f] text-white'
                          : 'text-[#86868b] hover:text-[#1d1d1f]'
                      }`}
                    >
                      {cnt}
                    </button>
                  ))}
                </div>
              </div>

              <button
                onClick={() => handleGenerate()}
                disabled={!topicPrompt && !uploadedFileName}
                className="w-full sm:w-auto px-6 py-2.5 rounded-full bg-[#0071e3] hover:bg-[#0077ed] disabled:opacity-50 text-white text-xs font-semibold flex items-center justify-center gap-2 transition-all active:scale-95 shadow-none"
              >
                <Bot className="w-4 h-4" />
                <span>Sintetizar {cardCount} Flashcards</span>
              </button>

            </div>

          </div>

        </div>
      )}

    </div>
  );
};
