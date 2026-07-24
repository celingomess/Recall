export type SRSRating = 1 | 2 | 3 | 4;

export interface Flashcard {
  id: string;
  deckId: string;
  front: string;
  back: string;
  explanation?: string;
  category?: string;
  
  repetitions: number;
  interval: number;
  easeFactor: number;
  dueDate: string;
  lastStudied?: string;
  status: 'new' | 'learning' | 'mastered';
}

export interface Deck {
  id: string;
  folderId?: string; // ID da pasta/sub-pasta pai
  title: string;
  description: string;
  category: string;
  cardCount: number;
  color: string;
  iconName: string;
  lastStudied?: string;
  masteryPercentage: number;
  cards: Flashcard[];
}

export interface Folder {
  id: string;
  parentId?: string | null; // ID da pasta pai (para suporte a Sub-pastas / Concursos > Matérias)
  name: string; // Ex: "DATAPREV", "Língua Portuguesa"
  description?: string;
  iconName: string;
  color: string;
  deckCount?: number;
}

export interface SessionStats {
  totalCards: number;
  cardsReviewed: number;
  correctCount: number;
  hardCount: number;
  failedCount: number;
  startTime: number;
  endTime?: number;
}

export type ActiveView = 'dashboard' | 'arena' | 'generator';
