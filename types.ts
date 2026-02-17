
export type EnglishLevel = 'A1' | 'A2' | 'B1' | 'B2' | 'C1' | 'C2';

export interface Subscription {
  type: '1_month' | '6_months' | '1_year' | 'none';
  status: 'active' | 'inactive';
  startDate?: string;
  endDate?: string;
}

export interface User {
  id: string;
  username: string;
  password?: string;
  name?: string;
  surname?: string;
  age?: number;
  level?: EnglishLevel;
  registrationDate: string;
  subscription: Subscription;
  scores: {
    reading: number[];
    grammar: number[];
    essays: number[];
    listening: number[];
  };
  completedModules: string[];
  dailyTimeSpent: number; // in minutes
  lastActivity: string;
  isAdmin?: boolean;
  isBlocked?: boolean;
}

export interface EssaySubmission {
  id: string;
  userId: string;
  username: string;
  topic: string;
  content: string;
  score: number;
  grammarEstimation: number;
  vocabularyLevel: string;
  wordCount: number;
  submissionDate: string;
}

export interface LessonModule {
  id: string;
  title: string;
  type: 'grammar' | 'reading';
  content: string;
  examples: string[];
  exercises: { question: string; options: string[]; answer: number }[];
  homeworkUrl: string;
}

export interface ListeningModule {
  id: string;
  title: string;
  videoSrc: string;
  transcript?: string;
  questions: { question: string; options: string[]; answer: number }[];
}

export interface ReadingPractice {
  id: string;
  level: EnglishLevel;
  title: string;
  text: string;
  questions: { question: string; options: string[]; answer: number }[];
}
