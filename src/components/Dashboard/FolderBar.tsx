import React, { useState } from 'react';
import { useStudyStore } from '../../stores/useStudyStore';
import { Folder as FolderIcon, FolderPlus, Trash2, Layers, ChevronRight, CornerDownRight } from 'lucide-react';
import { NewFolderModal } from './NewFolderModal';
import { AnimatePresence } from 'framer-motion';

export const FolderBar: React.FC = () => {
  const { folders, decks, selectedFolderId, selectFolder, deleteFolder } = useStudyStore();
  const [showNewFolderModal, setShowNewFolderModal] = useState(false);
  const [confirmDeleteFolderId, setConfirmDeleteFolderId] = useState<string | null>(null);

  const activeFolder = folders.find((f) => f.id === selectedFolderId);
  const parentFolder = activeFolder?.parentId ? folders.find((f) => f.id === activeFolder.parentId) : null;

  const rootFolders = folders.filter((f) => !f.parentId);

  const currentSubFolders = activeFolder
    ? folders.filter((f) => f.parentId === activeFolder.id)
    : [];

  const getDeckCountForFolder = (folderId: string) => {
    const childIds = folders.filter((f) => f.parentId === folderId).map((f) => f.id);
    return decks.filter((d) => d.folderId === folderId || (d.folderId && childIds.includes(d.folderId))).length;
  };

  const handleDeleteFolder = (e: React.MouseEvent, folderId: string) => {
    e.stopPropagation();
    if (confirmDeleteFolderId === folderId) {
      deleteFolder(folderId);
      setConfirmDeleteFolderId(null);
    } else {
      setConfirmDeleteFolderId(folderId);
      setTimeout(() => setConfirmDeleteFolderId(null), 3000);
    }
  };

  return (
    <div className="mb-10 space-y-3">
      
      {/* Breadcrumbs Navigation Bar */}
      <div className="flex items-center justify-between text-xs text-[#86868b] font-medium">
        <div className="flex items-center gap-1.5 flex-wrap">
          <button
            onClick={() => selectFolder(null)}
            className={`hover:text-[#1d1d1f] transition-colors ${selectedFolderId === null ? 'text-[#1d1d1f] font-bold' : ''}`}
          >
            Todas as Matérias
          </button>

          {parentFolder && (
            <>
              <ChevronRight className="w-3.5 h-3.5 text-[#86868b]" />
              <button
                onClick={() => selectFolder(parentFolder.id)}
                className="hover:text-[#1d1d1f] transition-colors flex items-center gap-1"
              >
                <FolderIcon className="w-3 h-3 text-[#0071e3]" />
                <span>{parentFolder.name}</span>
              </button>
            </>
          )}

          {activeFolder && (
            <>
              <ChevronRight className="w-3.5 h-3.5 text-[#86868b]" />
              <span className="text-[#0071e3] font-semibold flex items-center gap-1">
                <FolderIcon className="w-3 h-3 text-[#0071e3]" />
                <span>{activeFolder.name}</span>
              </span>
            </>
          )}
        </div>

        <button
          onClick={() => setShowNewFolderModal(true)}
          className="flex items-center gap-1 text-xs font-semibold text-[#0071e3] hover:underline"
        >
          <FolderPlus className="w-3.5 h-3.5" />
          <span>{activeFolder ? '+ Sub-pasta / Área' : '+ Criar Concurso'}</span>
        </button>
      </div>

      {/* Primary Folders Bar */}
      <div className="flex items-center gap-2.5 overflow-x-auto pb-2 scrollbar-none">
        
        <button
          onClick={() => selectFolder(null)}
          className={`px-4.5 py-2 rounded-full text-xs font-medium transition-all flex items-center gap-2 whitespace-nowrap border ${
            selectedFolderId === null
              ? 'bg-[#1d1d1f] text-white border-transparent'
              : 'bg-white text-[#1d1d1f] border-black/5 hover:bg-[#e8e8ed]'
          }`}
        >
          <Layers className="w-3.5 h-3.5" />
          <span>Visão Geral</span>
          <span className="ml-1 text-[10px] opacity-75 bg-black/10 px-1.5 py-0.5 rounded-full font-mono">
            {decks.length}
          </span>
        </button>

        {rootFolders.map((folder) => {
          const isSelected = selectedFolderId === folder.id || activeFolder?.parentId === folder.id;
          const count = getDeckCountForFolder(folder.id);
          const isConfirming = confirmDeleteFolderId === folder.id;

          return (
            <div key={folder.id} className="relative group shrink-0">
              <button
                onClick={() => selectFolder(folder.id)}
                className={`px-4.5 py-2.5 rounded-2xl text-xs font-medium transition-all flex items-center gap-2 whitespace-nowrap border ${
                  isSelected
                    ? 'bg-[#0071e3] text-white border-transparent'
                    : 'bg-white text-[#1d1d1f] border-black/5 hover:bg-[#e8e8ed]'
                }`}
              >
                <FolderIcon className="w-3.5 h-3.5" />
                <span>{folder.name}</span>
                <span className={`text-[10px] px-1.5 py-0.5 rounded-full font-mono ${
                  isSelected ? 'bg-white/20 text-white' : 'bg-black/5 text-[#86868b]'
                }`}>
                  {count}
                </span>

                <span
                  onClick={(e) => handleDeleteFolder(e, folder.id)}
                  className={`ml-1 p-0.5 rounded-md hover:bg-black/10 transition-colors ${
                    isConfirming ? 'text-rose-500 font-bold' : 'text-[#86868b] opacity-0 group-hover:opacity-100'
                  }`}
                  title={isConfirming ? 'Clique para apagar' : 'Excluir pasta'}
                >
                  {isConfirming ? 'Apagar?' : <Trash2 className="w-3 h-3" />}
                </span>
              </button>
            </div>
          );
        })}

      </div>

      {/* Sub-Folders Row */}
      {activeFolder && (
        <div className="bg-white rounded-2xl p-3 border border-black/5 flex items-center gap-2 overflow-x-auto scrollbar-none">
          <div className="flex items-center gap-1 text-[11px] text-[#86868b] font-semibold uppercase px-2 shrink-0">
            <CornerDownRight className="w-3.5 h-3.5 text-[#0071e3]" />
            <span>Áreas em {activeFolder.name}:</span>
          </div>

          {currentSubFolders.length > 0 ? (
            currentSubFolders.map((sub) => {
              const isSubSelected = selectedFolderId === sub.id;
              const subCount = decks.filter((d) => d.folderId === sub.id).length;
              const isSubConfirming = confirmDeleteFolderId === sub.id;

              return (
                <button
                  key={sub.id}
                  onClick={() => selectFolder(sub.id)}
                  className={`px-3.5 py-1.5 rounded-xl text-xs font-medium transition-all flex items-center gap-1.5 whitespace-nowrap ${
                    isSubSelected
                      ? 'bg-[#1d1d1f] text-white'
                      : 'bg-[#f5f5f7] text-[#1d1d1f] hover:bg-[#e8e8ed]'
                  }`}
                >
                  <FolderIcon className="w-3 h-3 text-[#0071e3]" />
                  <span>{sub.name}</span>
                  <span className="text-[10px] opacity-75 font-mono">({subCount})</span>
                  <span
                    onClick={(e) => handleDeleteFolder(e, sub.id)}
                    className="hover:text-rose-500 ml-1 text-gray-400"
                  >
                    {isSubConfirming ? 'Apagar?' : '×'}
                  </span>
                </button>
              );
            })
          ) : (
            <span className="text-xs text-[#86868b] italic px-2">
              Nenhuma sub-pasta criada. Clique em "+ Sub-pasta" para separar por áreas!
            </span>
          )}
        </div>
      )}

      {/* New Folder Modal */}
      <AnimatePresence>
        {showNewFolderModal && (
          <NewFolderModal onClose={() => setShowNewFolderModal(false)} />
        )}
      </AnimatePresence>

    </div>
  );
};
