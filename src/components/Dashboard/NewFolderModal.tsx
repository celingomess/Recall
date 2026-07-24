import React, { useState } from 'react';
import { useStudyStore } from '../../stores/useStudyStore';
import { X, FolderPlus, Folder as FolderIcon } from 'lucide-react';
import { motion } from 'framer-motion';

interface NewFolderModalProps {
  onClose: () => void;
}

export const NewFolderModal: React.FC<NewFolderModalProps> = ({ onClose }) => {
  const { addFolder, folders, selectedFolderId } = useStudyStore();
  const [name, setName] = useState('');
  const [description, setDescription] = useState('');
  const [parentId, setParentId] = useState<string | null>(selectedFolderId);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim()) return;
    addFolder(name.trim(), description.trim(), parentId);
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/40 backdrop-blur-sm">
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        exit={{ opacity: 0, scale: 0.95 }}
        className="bg-white rounded-3xl border border-black/10 p-6 sm:p-8 max-w-md w-full shadow-2xl space-y-5"
      >
        {/* Header */}
        <div className="flex items-center justify-between pb-4 border-b border-black/5">
          <div className="flex items-center gap-2">
            <FolderPlus className="w-5 h-5 text-[#0071e3]" />
            <h2 className="text-xl font-semibold tracking-tight text-[#1d1d1f]">
              Criar Nova Pasta / Sub-pasta
            </h2>
          </div>
          <button
            onClick={onClose}
            className="p-1.5 rounded-full hover:bg-[#e8e8ed] text-[#86868b] hover:text-[#1d1d1f] transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-xs font-semibold text-[#1d1d1f] mb-1 flex items-center gap-1">
              <FolderIcon className="w-3.5 h-3.5 text-[#0071e3]" />
              <span>Pasta Pai (Onde esta pasta ficará guardada)</span>
            </label>
            <select
              value={parentId || ''}
              onChange={(e) => setParentId(e.target.value ? e.target.value : null)}
              className="w-full bg-[#f5f5f7] border border-black/5 rounded-2xl px-4 py-2.5 text-xs text-[#1d1d1f] focus:outline-none focus:border-[#0071e3]"
            >
              <option value="">Nenhuma (Pasta Principal / Concurso Raiz)</option>
              {folders.map((f) => (
                <option key={f.id} value={f.id}>
                  {f.name}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label className="block text-xs font-semibold text-[#1d1d1f] mb-1">
              Nome da Pasta / Área de Conhecimento
            </label>
            <input
              type="text"
              placeholder="Ex: Língua Portuguesa, Raciocínio Lógico, TI..."
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="w-full bg-[#f5f5f7] border border-black/5 rounded-2xl px-4 py-2.5 text-xs text-[#1d1d1f] focus:outline-none focus:border-[#0071e3]"
              autoFocus
            />
          </div>

          <div>
            <label className="block text-xs font-semibold text-[#1d1d1f] mb-1">
              Descrição (Opcional)
            </label>
            <textarea
              rows={2}
              placeholder="Ex: Assuntos específicos de TI para a prova da DATAPREV..."
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              className="w-full bg-[#f5f5f7] border border-black/5 rounded-2xl p-3.5 text-xs text-[#1d1d1f] focus:outline-none focus:border-[#0071e3] resize-none"
            />
          </div>

          <div className="pt-3 border-t border-black/5 flex items-center justify-end gap-3">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2 rounded-full bg-[#e8e8ed] hover:bg-[#d2d2d7] text-xs font-semibold text-[#1d1d1f] transition-colors"
            >
              Cancelar
            </button>
            <button
              type="submit"
              disabled={!name.trim()}
              className="px-5 py-2 rounded-full bg-[#0071e3] hover:bg-[#0077ed] disabled:opacity-50 text-xs font-semibold text-white transition-all shadow-none"
            >
              Criar Pasta
            </button>
          </div>
        </form>
      </motion.div>
    </div>
  );
};
