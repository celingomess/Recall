import React, { useState } from 'react';
import type { Deck, Flashcard } from '../../types';
import { useStudyStore } from '../../stores/useStudyStore';
import { X, Save, Trash2, Plus, Edit2, Layers, Folder } from 'lucide-react';
import { motion } from 'framer-motion';

interface EditDeckModalProps {
  deck: Deck;
  onClose: () => void;
}

export const EditDeckModal: React.FC<EditDeckModalProps> = ({ deck, onClose }) => {
  const { updateDeck, folders } = useStudyStore();
  
  const [title, setTitle] = useState(deck.title);
  const [description, setDescription] = useState(deck.description);
  const [category, setCategory] = useState(deck.category);
  const [folderId, setFolderId] = useState<string | undefined>(deck.folderId);
  const [cards, setCards] = useState<Flashcard[]>([...deck.cards]);

  const [newFront, setNewFront] = useState('');
  const [newBack, setNewBack] = useState('');

  const handleSave = () => {
    updateDeck(deck.id, {
      title,
      description,
      category,
      folderId,
      cards,
      cardCount: cards.length,
    });
    onClose();
  };

  const handleDeleteCard = (cardId: string) => {
    setCards(cards.filter((c) => c.id !== cardId));
  };

  const handleAddCard = () => {
    if (!newFront.trim() || !newBack.trim()) return;
    const newCard: Flashcard = {
      id: `card-${Date.now()}`,
      deckId: deck.id,
      front: newFront,
      back: newBack,
      repetitions: 0,
      interval: 1,
      easeFactor: 2.5,
      dueDate: new Date().toISOString(),
      status: 'new',
    };
    setCards([...cards, newCard]);
    setNewFront('');
    setNewBack('');
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/40 backdrop-blur-sm">
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        exit={{ opacity: 0, scale: 0.95 }}
        className="bg-white rounded-3xl border border-black/10 p-6 sm:p-8 max-w-xl w-full max-h-[90vh] overflow-y-auto no-scrollbar shadow-2xl space-y-6"
      >
        {/* Header */}
        <div className="flex items-center justify-between pb-4 border-b border-black/5">
          <div className="flex items-center gap-2">
            <Edit2 className="w-5 h-5 text-[#0071e3]" />
            <h2 className="text-xl font-semibold tracking-tight text-[#1d1d1f]">
              Editar Baralho
            </h2>
          </div>
          <button
            onClick={onClose}
            className="p-1.5 rounded-full hover:bg-[#e8e8ed] text-[#86868b] hover:text-[#1d1d1f] transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Deck General Details */}
        <div className="space-y-4">
          <div>
            <label className="block text-xs font-semibold text-[#1d1d1f] mb-1">
              Título do Baralho
            </label>
            <input
              type="text"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              className="w-full bg-[#f5f5f7] border border-black/5 rounded-xl px-3.5 py-2 text-xs text-[#1d1d1f] focus:outline-none focus:border-[#0071e3]"
            />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-semibold text-[#1d1d1f] mb-1 flex items-center gap-1">
                <Folder className="w-3.5 h-3.5 text-[#0071e3]" />
                <span>Pasta / Disciplina</span>
              </label>
              <select
                value={folderId || ''}
                onChange={(e) => setFolderId(e.target.value || undefined)}
                className="w-full bg-[#f5f5f7] border border-black/5 rounded-xl px-3 py-2 text-xs text-[#1d1d1f] focus:outline-none focus:border-[#0071e3]"
              >
                <option value="">Sem Pasta (Raiz)</option>
                {folders.map((f) => (
                  <option key={f.id} value={f.id}>
                    {f.name}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-xs font-semibold text-[#1d1d1f] mb-1">
                Categoria
              </label>
              <input
                type="text"
                value={category}
                onChange={(e) => setCategory(e.target.value)}
                className="w-full bg-[#f5f5f7] border border-black/5 rounded-xl px-3.5 py-2 text-xs text-[#1d1d1f] focus:outline-none focus:border-[#0071e3]"
              />
            </div>
          </div>

          <div>
            <label className="block text-xs font-semibold text-[#1d1d1f] mb-1">
              Descrição
            </label>
            <textarea
              rows={2}
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              className="w-full bg-[#f5f5f7] border border-black/5 rounded-xl p-3.5 text-xs text-[#1d1d1f] focus:outline-none focus:border-[#0071e3] resize-none"
            />
          </div>
        </div>

        {/* Cards Manager Section */}
        <div className="pt-4 border-t border-black/5">
          <h3 className="text-xs font-semibold uppercase tracking-wider text-[#86868b] mb-3 flex items-center gap-1.5">
            <Layers className="w-3.5 h-3.5 text-[#0071e3]" />
            <span>Gerenciar Cartões ({cards.length})</span>
          </h3>

          {/* Add New Card Form */}
          <div className="bg-[#f5f5f7] p-3.5 rounded-2xl border border-black/5 space-y-2.5 mb-4">
            <span className="text-[11px] font-semibold text-[#1d1d1f] block">
              Adicionar Novo Cartão
            </span>
            <input
              type="text"
              placeholder="Pergunta / Conceito (Frente)"
              value={newFront}
              onChange={(e) => setNewFront(e.target.value)}
              className="w-full bg-white border border-black/10 rounded-xl px-3 py-1.5 text-xs text-[#1d1d1f] focus:outline-none focus:border-[#0071e3]"
            />
            <input
              type="text"
              placeholder="Resposta / Explicação (Verso)"
              value={newBack}
              onChange={(e) => setNewBack(e.target.value)}
              className="w-full bg-white border border-black/10 rounded-xl px-3 py-1.5 text-xs text-[#1d1d1f] focus:outline-none focus:border-[#0071e3]"
            />
            <button
              type="button"
              onClick={handleAddCard}
              disabled={!newFront.trim() || !newBack.trim()}
              className="w-full py-1.5 rounded-xl bg-[#0071e3] hover:bg-[#0077ed] disabled:opacity-50 text-white text-xs font-semibold flex items-center justify-center gap-1 transition-colors"
            >
              <Plus className="w-3.5 h-3.5" />
              <span>Adicionar Cartão</span>
            </button>
          </div>

          {/* Cards List sem barra de rolagem visual */}
          <div className="space-y-2 max-h-48 overflow-y-auto no-scrollbar pr-1">
            {cards.map((c, idx) => (
              <div
                key={c.id}
                className="bg-[#f5f5f7] p-3 rounded-xl border border-black/5 flex items-center justify-between text-xs gap-3"
              >
                <div className="truncate flex-1">
                  <span className="font-semibold text-[#1d1d1f] block truncate">
                    #{idx + 1}: {c.front}
                  </span>
                  <span className="text-[#86868b] block truncate text-[11px]">
                    {c.back}
                  </span>
                </div>
                <button
                  onClick={() => handleDeleteCard(c.id)}
                  className="p-1 text-rose-600 hover:bg-rose-500/10 rounded-lg transition-colors shrink-0"
                  title="Excluir cartão"
                >
                  <Trash2 className="w-3.5 h-3.5" />
                </button>
              </div>
            ))}
          </div>
        </div>

        {/* Footer Actions */}
        <div className="pt-4 border-t border-black/5 flex items-center justify-end gap-3">
          <button
            onClick={onClose}
            className="px-4 py-2 rounded-full bg-[#e8e8ed] hover:bg-[#d2d2d7] text-xs font-semibold text-[#1d1d1f] transition-colors"
          >
            Cancelar
          </button>
          <button
            onClick={handleSave}
            className="px-5 py-2 rounded-full bg-[#0071e3] hover:bg-[#0077ed] text-xs font-semibold text-white flex items-center gap-1.5 transition-all"
          >
            <Save className="w-3.5 h-3.5" />
            <span>Salvar Alterações</span>
          </button>
        </div>
      </motion.div>
    </div>
  );
};
