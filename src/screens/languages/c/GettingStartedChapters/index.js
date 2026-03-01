// GettingStartedChapters - Index / Export File
import { gettingStartedChapter1 } from './chapter1.js';
import { gettingStartedChapter2 } from './chapter2.js';
import { gettingStartedChapter3 } from './chapter3.js';
import { gettingStartedChapter4 } from './chapter4.js';
import { gettingStartedChapter5 } from './chapter5.js';
import { gettingStartedChapter6 } from './chapter6.js';
import { gettingStartedChapter7 } from './chapter7.js';

export const GettingStartedChapters = [
  gettingStartedChapter1,
  gettingStartedChapter2,
  gettingStartedChapter3,
  gettingStartedChapter4,
  gettingStartedChapter5,
  gettingStartedChapter6,
  gettingStartedChapter7
];

export {
  gettingStartedChapter1,
  gettingStartedChapter2,
  gettingStartedChapter3,
  gettingStartedChapter4,
  gettingStartedChapter5,
  gettingStartedChapter6,
  gettingStartedChapter7
};

// Course metadata
export const gettingStartedCourseInfo = {
  courseId: 'getting_started_c',
  courseName: 'Getting Started with C',
  courseDescription: 'Comprehensive 7-chapter introduction to C programming for complete beginners. Learn C fundamentals, program structure, best practices, and different C standards.',
  totalChapters: 7,
  targetAudience: 'Beginners with no prior programming experience',
  prerequisites: 'None - complete beginner friendly',
  duration: '20-30 hours',
  difficulty: 'Beginner',
  learningOutcomes: [
    'Understand what C is and why it matters',
    'Know C language features and capabilities',
    'Set up C development environment',
    'Write and run your first C programs',
    'Understand program structure and organization',
    'Know C keywords and identifier naming rules',
    'Understand different C standards and versions'
  ],
  topics: [
    'What is C?',
    'Features of C',
    'Setup and Compilation',
    'First Program',
    'Program Structure',
    'Keywords and Identifiers',
    'C Standards and Versions'
  ],
  chapters: GettingStartedChapters
};

// Helper function to get chapter by ID
export function getChapterById(id) {
  return GettingStartedChapters.find(chapter => chapter.id === id);
}

// Helper function to get chapter by index (1-based)
export function getChapterByNumber(number) {
  return GettingStartedChapters[number - 1];
}

// Get all chapter IDs
export function getAllChapterIds() {
  return GettingStartedChapters.map(chapter => chapter.id);
}

// Get all chapter titles
export function getAllChapterTitles() {
  return GettingStartedChapters.map(chapter => chapter.title);
}
