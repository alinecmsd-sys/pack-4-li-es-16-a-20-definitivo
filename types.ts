export interface VocabularyItem {
  en: string;
  pt: string;
}

export interface PhraseItem {
  en: string;
  pt: string;
}

export interface LessonData {
  id: string;
  title: string;
  subTitle: string;
  vocabulary: VocabularyItem[];
  phrases: PhraseItem[];
  grammarNotes?: string[];
}

export enum ExerciseType {
  ORDER = 'ORDER',
  COMPLETE = 'COMPLETE'
}

export interface ExerciseItem {
  id: string;
  type: ExerciseType;
  question: string; // For 'ORDER': the full sentence. For 'COMPLETE': sentence with ___
  answer: string; // For 'ORDER': full sentence. For 'COMPLETE': the missing word
  hint?: string; // Portuguese translation
}
