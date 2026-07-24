import React, { useState } from 'react';
import { useStudyStore } from '../../stores/useStudyStore';
import { StatsBanner } from './StatsBanner';
import { FolderBar } from './FolderBar';
import { DeckCard } from './DeckCard';
import { EditDeckModal } from './EditDeckModal';
import type { Deck } from '../../types';
import { Plus, Search, Layers } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

export const Dashboard: React.FC = () => {
  const { decks, selectedFolderId, folders, setView } = useStudyStore();
  const [selectedCategory, setSelectedCategory] = useState<string>('Todos');
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [editingDeck, setEditingDeck] = useState<Deck | null>(null);

  const activeFolder = folders.find((f) => f.id === selectedFolderId);

  const categories = ['Todos', ...Array.from(new Set(decks.map((d) => d.category)))];

  const filteredDecks = decks.filter((deck) => {
    const matchesFolder = selectedFolderId === null || deck.folderId === selectedFolderId;
    const matchesCategory = selectedCategory === 'Todos' || deck.category === selectedCategory;
    const matchesSearch =
      deck.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      deck.description.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesFolder && matchesCategory && matchesSearch;
  });

  return (
    <div className="max-w-7xl mx-auto px-6 sm:px-8 py-12">
      
      {/* Metrics Banner */}
      <StatsBanner />

      {/* Folders Bar (Disciplinas / Matérias de Concurso) */}
      <FolderBar />

      {/* Control Header */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-8">
        <div>
          <h1 className="text-4xl font-semibold tracking-tight text-[#1d1d1f]">
            {activeFolder ? activeFolder.name : 'Seus Baralhos'}
          </h1>
          <p className="text-lg text-[#86868b] font-medium mt-1">
            {activeFolder
              ? activeFolder.description || `Baralhos da pasta ${activeFolder.name}`
              : 'Selecione um baralho para praticar a repetição espaçada em 3D.'}
          </p>
        </div>

        <div className="flex items-center gap-3">
          {/* Search bar */}
          <div className="relative flex-1 sm:w-64">
            <Search className="w-4 h-4 text-[#86868b] absolute left-4 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              placeholder="Buscar baralho..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full bg-white border border-black/10 rounded-full pl-10 pr-4 py-2.5 text-xs text-[#1d1d1f] placeholder-[#86868b] focus:outline-none focus:border-[#0071e3] transition-colors shadow-none"
            />
          </div>

          {/* New Deck Pill Button */}
          <button
            onClick={() => setView('generator')}
            className="flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#0071e3] hover:bg-[#0077ed] text-white text-xs font-semibold transition-all active:scale-95 whitespace-nowrap shadow-none"
          >
            <Plus className="w-4 h-4 stroke-[2.5]" />
            <span>Criar Baralho</span>
          </button>
        </div>
      </div>

      {/* Category Pills */}
      <div className="flex items-center gap-2 overflow-x-auto pb-4 mb-8 scrollbar-none">
        {categories.map((cat) => (
          <button
            key={cat}
            onClick={() => setSelectedCategory(cat)}
            className={`px-4.5 py-2 rounded-full text-xs font-medium transition-all whitespace-nowrap ${
              selectedCategory === cat
                ? 'bg-[#1d1d1f] text-white'
                : 'bg-[#e8e8ed] text-[#1d1d1f] hover:bg-[#d2d2d7]'
            }`}
          >
            {cat}
          </button>
        ))}
      </div>

      {/* Deck Grid */}
      {filteredDecks.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredDecks.map((deck, idx) => (
            <DeckCard
              key={deck.id}
              deck={deck}
              index={idx}
              onEdit={(d) => setEditingDeck(d)}
            />
          ))}
        </div>
      ) : (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="apple-card p-12 text-center max-w-md mx-auto my-16 border border-black/5"
        >
          <Layers className="w-10 h-10 text-[#86868b] mx-auto mb-3" />
          <h3 className="text-xl font-semibold tracking-tight text-[#1d1d1f] mb-1">Nenhum baralho nesta pasta</h3>
          <p className="text-sm text-[#86868b] mb-6">
            Não encontramos baralhos para os filtros selecionados nesta pasta. Crie um novo com nossa IA!
          </p>
          <button
            onClick={() => setView('generator')}
            className="px-5 py-2.5 rounded-full bg-[#0071e3] hover:bg-[#0077ed] text-white text-xs font-semibold transition-all shadow-none"
          >
            Gerar Baralho com IA
          </button>
        </motion.div>
      )}

      {/* Edit Deck Modal */}
      <AnimatePresence>
        {editingDeck && (
          <EditDeckModal
            deck={editingDeck}
            onClose={() => setEditingDeck(null)}
          />
        )}
      </AnimatePresence>

    </div>
  );
};
