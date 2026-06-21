export interface Sentence {
  id: number;
  es: string;
  hy: string;
}

export interface QuizQuestion {
  id: number;
  questionEs: string;
  questionHy: string;
  options: string[];
  optionsHy: string[];
  correctAnswerIdx: number;
  explanationEs: string;
  explanationHy: string;
}

export interface InteractiveText {
  id: number;
  titleEs: string;
  titleHy: string;
  descriptionEs: string;
  descriptionHy: string;
  sentences: Sentence[];
  quiz: QuizQuestion[];
  difficulty: string;
  emoji: string;
}
