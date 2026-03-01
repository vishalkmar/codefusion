// ArrayChapters Index - Export all array chapters
export { chapter1 } from './chapter1.js';
export { chapter2 } from './chapter2.js';
export { chapter3 } from './chapter3.js';
export { chapter4 } from './chapter4.js';
export { chapter5 } from './chapter5.js';

// Export as array for easy iteration
import { chapter1 } from './chapter1.js';
import { chapter2 } from './chapter2.js';
import { chapter3 } from './chapter3.js';
import { chapter4 } from './chapter4.js';
import { chapter5 } from './chapter5.js';

export const ArrayChapters = [
  chapter1,
  chapter2,
  chapter3,
  chapter4,
  chapter5
];

// Export as object for indexed access
export const ArrayChaptersMap = {
  chapter1: chapter1,
  chapter2: chapter2,
  chapter3: chapter3,
  chapter4: chapter4,
  chapter5: chapter5
};

// Total chapters info
export const ArrayChaptersInfo = {
  title: 'Arrays - Complete Master Guide with 5 Comprehensive Chapters',
  totalChapters: 5,
  description: 'Master arrays from fundamentals to advanced problem solving',
  chapters: [
    {
      id: 'array_intro',
      title: 'Chapter 1: Introduction to Arrays Fundamentals',
      topics: 'Basic concepts, declaration, initialization, indexing, types'
    },
    {
      id: 'array_1d',
      title: 'Chapter 2: 1D Arrays - Complete Guide',
      topics: 'Reading, searching, sorting, operations with 10 examples'
    },
    {
      id: 'array_2d',
      title: 'Chapter 3: 2D Arrays (Matrices)',
      topics: 'Matrix operations, traversal, addition, multiplication, transpose'
    },
    {
      id: 'array_functions',
      title: 'Chapter 4: Arrays in Functions',
      topics: 'Passing arrays, decay, size loss, modification, 2D array parameters'
    },
    {
      id: 'array_problems',
      title: 'Chapter 5: Common Array Problems',
      topics: 'Sum, max/min, reverse, duplicates, sliding window, prefix sum'
    }
  ]
};
