import { create } from 'zustand';
import { persist, createJSONStorage } from 'zustand/middleware';
import type { Deck, Flashcard, SRSRating, ActiveView, SessionStats, Folder } from '../types';
import { INITIAL_DECKS, INITIAL_FOLDERS } from '../utils/mockData';
import { calculateSRS } from '../utils/srsAlgorithm';

interface StudyStore {
  folders: Folder[];
  decks: Deck[];
  selectedFolderId: string | null;
  activeDeckId: string | null;
  activeView: ActiveView;
  
  // Estado da Arena de Estudo
  sessionCards: Flashcard[];
  currentCardIndex: number;
  isFlipped: boolean;
  sessionStats: SessionStats | null;
  
  // Estatísticas de Gamificação (ZERADAS)
  streakDays: number;
  cardsStudiedToday: number;

  // Ações
  setView: (view: ActiveView) => void;
  selectFolder: (folderId: string | null) => void;
  addFolder: (name: string, description?: string, parentId?: string | null) => void;
  deleteFolder: (folderId: string) => void;
  selectDeck: (deckId: string) => void;
  flipCard: () => void;
  setFlipped: (flipped: boolean) => void;
  rateCard: (rating: SRSRating) => void;
  addDeck: (deck: Deck) => void;
  updateDeck: (deckId: string, updatedData: Partial<Deck>) => void;
  deleteDeck: (deckId: string) => void;
  resetSession: () => void;
  resetAllMetrics: () => void;
}

export const useStudyStore = create<StudyStore>()(
  persist(
    (set, get) => ({
      folders: INITIAL_FOLDERS,
      decks: INITIAL_DECKS.map((d) => ({
        ...d,
        masteryPercentage: 0,
        lastStudied: 'Nunca',
        cards: d.cards.map((c) => ({ ...c, repetitions: 0, interval: 1, status: 'new' as const, lastStudied: undefined })),
      })),
      selectedFolderId: 'folder-dataprev',
      activeDeckId: null,
      activeView: 'dashboard',
      
      sessionCards: [],
      currentCardIndex: 0,
      isFlipped: false,
      sessionStats: null,
      
      streakDays: 0,
      cardsStudiedToday: 0,

      setView: (view) => set({ activeView: view }),
      
      selectFolder: (folderId) => set({ selectedFolderId: folderId }),

      addFolder: (name, description, parentId) => {
        const newFolder: Folder = {
          id: `folder-${Date.now()}`,
          parentId: parentId !== undefined ? parentId : get().selectedFolderId,
          name,
          description: description || 'Sub-pasta / Matéria para organização de disciplinas.',
          iconName: 'Folder',
          color: 'bg-blue-500',
        };
        set((state) => ({
          folders: [...state.folders, newFolder],
        }));
      },

      deleteFolder: (folderId) => {
        set((state) => {
          const childFolderIds = state.folders.filter((f) => f.parentId === folderId).map((f) => f.id);
          const allToRemoveIds = [folderId, ...childFolderIds];

          return {
            folders: state.folders.filter((f) => !allToRemoveIds.includes(f.id)),
            selectedFolderId: allToRemoveIds.includes(state.selectedFolderId || '') ? null : state.selectedFolderId,
            decks: state.decks.map((deck) =>
              deck.folderId && allToRemoveIds.includes(deck.folderId)
                ? { ...deck, folderId: undefined }
                : deck
            ),
          };
        });
      },

      selectDeck: (deckId) => {
        const deck = get().decks.find((d) => d.id === deckId);
        if (!deck) return;

        const cardsToStudy = [...deck.cards].sort(() => Math.random() - 0.5);

        set({
          activeDeckId: deckId,
          activeView: 'arena',
          sessionCards: cardsToStudy,
          currentCardIndex: 0,
          isFlipped: false,
          sessionStats: {
            totalCards: cardsToStudy.length,
            cardsReviewed: 0,
            correctCount: 0,
            hardCount: 0,
            failedCount: 0,
            startTime: Date.now(),
          },
        });
      },

      flipCard: () => set((state) => ({ isFlipped: !state.isFlipped })),
      setFlipped: (flipped) => set({ isFlipped: flipped }),

      rateCard: (rating) => {
        const { sessionCards, currentCardIndex, activeDeckId, decks, sessionStats, cardsStudiedToday } = get();
        if (!sessionCards.length || currentCardIndex >= sessionCards.length) return;

        const currentCard = sessionCards[currentCardIndex];
        const updatedCard = calculateSRS(currentCard, rating);

        const updatedDecks = decks.map((deck) => {
          if (deck.id === activeDeckId) {
            const updatedCards = deck.cards.map((c) => (c.id === updatedCard.id ? updatedCard : c));
            const masteredCount = updatedCards.filter((c) => c.status === 'mastered').length;
            const newMastery = Math.round((masteredCount / updatedCards.length) * 100);

            return {
              ...deck,
              cards: updatedCards,
              lastStudied: 'Hoje',
              masteryPercentage: newMastery,
            };
          }
          return deck;
        });

        const newStats: SessionStats = sessionStats
          ? {
              ...sessionStats,
              cardsReviewed: sessionStats.cardsReviewed + 1,
              correctCount: rating >= 3 ? sessionStats.correctCount + 1 : sessionStats.correctCount,
              hardCount: rating === 2 ? sessionStats.hardCount + 1 : sessionStats.hardCount,
              failedCount: rating === 1 ? sessionStats.failedCount + 1 : sessionStats.failedCount,
            }
          : {
              totalCards: sessionCards.length,
              cardsReviewed: 1,
              correctCount: rating >= 3 ? 1 : 0,
              hardCount: rating === 2 ? 1 : 0,
              failedCount: rating === 1 ? 1 : 0,
              startTime: Date.now(),
            };

        const nextIndex = currentCardIndex + 1;

        set({
          decks: updatedDecks,
          currentCardIndex: nextIndex,
          isFlipped: false,
          sessionStats: newStats,
          cardsStudiedToday: cardsStudiedToday + 1,
          streakDays: Math.max(1, get().streakDays),
        });
      },

      addDeck: (newDeck) => {
        const { selectedFolderId } = get();
        set((state) => ({
          decks: [{ ...newDeck, folderId: selectedFolderId || newDeck.folderId }, ...state.decks],
          activeView: 'dashboard',
        }));
      },

      updateDeck: (deckId, updatedData) => {
        set((state) => ({
          decks: state.decks.map((deck) =>
            deck.id === deckId ? { ...deck, ...updatedData } : deck
          ),
        }));
      },

      deleteDeck: (deckId) => {
        set((state) => ({
          decks: state.decks.filter((deck) => deck.id !== deckId),
          activeDeckId: state.activeDeckId === deckId ? null : state.activeDeckId,
          activeView: state.activeDeckId === deckId ? 'dashboard' : state.activeView,
        }));
      },

      resetSession: () => {
        set({
          activeDeckId: null,
          activeView: 'dashboard',
          sessionCards: [],
          currentCardIndex: 0,
          isFlipped: false,
          sessionStats: null,
        });
      },

      resetAllMetrics: () => {
        set((state) => ({
          streakDays: 0,
          cardsStudiedToday: 0,
          decks: state.decks.map((d) => ({
            ...d,
            masteryPercentage: 0,
            lastStudied: 'Nunca',
            cards: d.cards.map((c) => ({ ...c, repetitions: 0, interval: 1, status: 'new' as const, lastStudied: undefined })),
          })),
        }));
      },
    }),
    {
      name: 'recall-flashcard-storage-v5',
      storage: createJSONStorage(() => localStorage),
      partialize: (state) => ({
        folders: state.folders,
        decks: state.decks,
        selectedFolderId: state.selectedFolderId,
        streakDays: state.streakDays,
        cardsStudiedToday: state.cardsStudiedToday,
      }),
    }
  )
);
