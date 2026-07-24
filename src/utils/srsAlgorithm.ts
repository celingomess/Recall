import type { Flashcard, SRSRating } from '../types';

/**
 * Algoritmo SuperMemo 2 (SM-2) para Repetição Espaçada (SRS)
 */
export function calculateSRS(card: Flashcard, rating: SRSRating): Flashcard {
  const qMap: Record<SRSRating, number> = {
    1: 1,
    2: 3,
    3: 4,
    4: 5,
  };
  
  const q = qMap[rating];
  let { repetitions, interval, easeFactor } = card;

  easeFactor = easeFactor + (0.1 - (5 - q) * (0.08 + (5 - q) * 0.02));
  if (easeFactor < 1.3) {
    easeFactor = 1.3;
  }

  if (q < 3) {
    // Errei
    repetitions = 0;
    interval = 1;
  } else {
    // Acerto
    if (repetitions === 0) {
      interval = 1;
    } else if (repetitions === 1) {
      interval = 6;
    } else {
      interval = Math.round(interval * easeFactor);
    }
    
    if (rating === 4) {
      interval = Math.round(interval * 1.2);
    }
    
    repetitions += 1;
  }

  const nextDueDate = new Date();
  nextDueDate.setDate(nextDueDate.getDate() + interval);

  let status: Flashcard['status'] = 'learning';
  if (repetitions >= 4 && easeFactor >= 2.2) {
    status = 'mastered';
  } else if (repetitions === 0) {
    status = 'new';
  }

  return {
    ...card,
    repetitions,
    interval,
    easeFactor: Number(easeFactor.toFixed(2)),
    dueDate: nextDueDate.toISOString(),
    lastStudied: new Date().toISOString(),
    status,
  };
}

/**
 * Verifica se um cartão precisa ser revisado no dia de HOJE
 */
export function isCardDueToday(card: Flashcard): boolean {
  if (!card.lastStudied) return true; // Nunca estudado -> pendente

  const now = new Date();
  const lastStudiedDate = new Date(card.lastStudied);

  // Se já foi estudado HOJE e a próxima data de revisão é no futuro (ex: amanhã), não está pendente hoje!
  const isStudiedToday =
    lastStudiedDate.getDate() === now.getDate() &&
    lastStudiedDate.getMonth() === now.getMonth() &&
    lastStudiedDate.getFullYear() === now.getFullYear();

  if (isStudiedToday) {
    const dueDate = new Date(card.dueDate);
    if (dueDate > now) {
      return false; // Já revisado hoje e agendado para o futuro!
    }
  }

  // Se venceu ou é um cartão novo
  return new Date(card.dueDate) <= now || card.status === 'new';
}
