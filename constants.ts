
import { ReadingPractice, LessonModule, ListeningModule } from './types';

export const ADMIN_CREDENTIALS = {
  username: 'kamron.oo2',
  password: 'kamron.oo2'
};

export const ESSAY_TOPICS = [
  { category: 'Education', prompt: 'Is higher education necessary for a successful career in the 21st century?' },
  { category: 'Technology', prompt: 'Has technology made our lives simpler or more complex?' },
  { category: 'Environment', prompt: 'Whose responsibility is it to solve climate change: governments or individuals?' },
  { category: 'Society', prompt: 'How does social media influence modern relationships?' },
  { category: 'Career', prompt: 'Is it better to have a stable job or follow your passion?' },
  { category: 'Culture', prompt: 'Does globalization threaten local cultures and traditions?' },
  { category: 'Lifestyle', prompt: 'The impact of fast food on public health: causes and solutions.' }
];

export const MOCK_LESSONS: LessonModule[] = [
  {
    id: 'g1',
    type: 'grammar',
    title: 'Present Simple vs Continuous',
    content: 'Present Simple odatiy harakatlar va faktlar uchun, Present Continuous esa aynan hozir sodir bo\'layotgan ish-harakatlar uchun ishlatiladi.',
    examples: ['I eat breakfast every day.', 'I am eating breakfast now.'],
    exercises: [
      { question: 'She ___ to the gym every Monday.', options: ['go', 'goes', 'is going'], answer: 1 },
      { question: 'Look! They ___ football.', options: ['play', 'plays', 'are playing'], answer: 2 },
      { question: 'Water ___ at 100 degrees Celsius.', options: ['boil', 'boils', 'is boiling'], answer: 1 }
    ],
    homeworkUrl: 'https://example.com/homework-present'
  },
  {
    id: 'g2',
    type: 'grammar',
    title: 'Conditionals (Zero & First)',
    content: 'Zero conditional umumiy haqiqatlar uchun (If + Present Simple, Present Simple). First conditional real ehtimolliklar uchun (If + Present Simple, Will + Verb).',
    examples: ['If you heat ice, it melts.', 'If it rains, I will stay home.'],
    exercises: [
      { question: 'If you ___ me, I will help you.', options: ['ask', 'asks', 'will ask'], answer: 0 },
      { question: 'Plants die if they ___ enough water.', options: ['don\'t get', 'doesn\'t get', 'won\'t get'], answer: 0 }
    ],
    homeworkUrl: 'https://example.com/homework-conditionals'
  }
];

export const MOCK_READINGS: ReadingPractice[] = [
  {
    id: 'r1',
    level: 'B1',
    title: 'The Future of AI',
    text: 'Artificial Intelligence is transforming how we live and work. From self-driving cars to virtual assistants, AI is everywhere. However, some experts warn about job displacement...',
    questions: [
      { question: 'What is transforming our lives?', options: ['Robots', 'AI', 'Computers'], answer: 1 },
      { question: 'Are self-driving cars mentioned?', options: ['Yes', 'No', 'Maybe'], answer: 0 }
    ]
  }
];

// Generate 30 Listening Modules for demo
export const MOCK_LISTENING: ListeningModule[] = Array.from({ length: 30 }).map((_, i) => ({
  id: `l${i + 1}`,
  title: `Listening Module ${i + 1}: ${['General English', 'IELTS Tips', 'Business Talk', 'Daily Conversation'][i % 4]}`,
  videoSrc: `./`, // Placeholder as requested
  transcript: `Bu ${i + 1}-modul uchun demo transkript hisoblanadi. Listening qobiliyatingizni oshirish uchun videoni diqqat bilan tomosha qiling va quyidagi savollarga javob bering.`,
  questions: [
    { question: 'Videoning asosiy mavzusi nima?', options: ['Sayohat', 'Ta\'lim', 'Ish', 'Texnologiya'], answer: i % 4 },
    { question: 'Spiker nimani tavsiya qildi?', options: ['Ko\'proq o\'qish', 'Amaliyot', 'Dam olish', 'Sotib olish'], answer: 1 }
  ]
}));
