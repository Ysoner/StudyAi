export interface QuizQuestion {
  question: string;
  options: string[];
  correctAnswerIndex: number;
  explanation: string;
}

export interface QuizData {
  title: string;
  questions: QuizQuestion[];
}

export interface Flashcard {
  front: string;
  back: string;
}

export interface KeyPoint {
  title: string;
  description: string;
}

export interface Slide {
  title: string;
  content: string[];
  speakerNotes: string;
}

export enum AppState {
  UPLOAD = 'UPLOAD',
  PROCESSING = 'PROCESSING',
  RESULT = 'RESULT',
  ERROR = 'ERROR'
}

export enum Tab {
  SUMMARY = 'SUMMARY',
  KEYPOINTS = 'KEYPOINTS',
  FLASHCARDS = 'FLASHCARDS',
  SLIDES = 'SLIDES',
  QUIZ = 'QUIZ'
}