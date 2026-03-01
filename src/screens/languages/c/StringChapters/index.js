// String Chapters Index and Course Structure
import { stringChapter1 } from './chapter1';
import { stringChapter2 } from './chapter2';
import { stringChapter3 } from './chapter3';
import { stringChapter4 } from './chapter4';

export const StringCourse = {
  courseId: 'c_strings',
  title: 'C Language Strings - Complete Course',
  description: 'Master C string programming: fundamentals, functions, traversal, and problem solving',
  
  courseOverview: `
String programming is fundamental in C. This comprehensive course covers:
- Fundamentals: char arrays, null termination, I/O operations
- Functions: strlen, strcpy, strcat, strcmp, strchr, strstr, strtok, sprintf
- Traversal: forward, backward, two-pointers, pointer arithmetic
- Problems: palindromes, anagrams, vowel counting, reversal, validation

Each chapter includes 10 comprehensive code examples with detailed explanations and practical applications.
  `,
  
  prerequisites: [
    'Basic C syntax and data types',
    'Arrays and array indexing',
    'Pointers and pointer arithmetic',
    'Function definitions and calls',
    'Control flow (loops, conditionals)'
  ],
  
  learningOutcomes: [
    'Declare and initialize strings correctly',
    'Use string library functions safely',
    'Traverse strings efficiently with different methods',
    'Solve common string problems using algorithms',
    'Write safe, buffer-overflow-free string code',
    'Understand memory considerations for strings',
    'Apply strings in real-world applications'
  ],
  
  chapters: [
    {
      number: 1,
      title: stringChapter1.title,
      topics: ['Declaration', 'Null Termination', 'Input/Output', 'Pointers', 'String Arrays']
    },
    {
      number: 2,
      title: stringChapter2.title,
      topics: ['strlen', 'strcpy', 'strcat', 'strcmp', 'strchr', 'strstr', 'strtok', 'sprintf']
    },
    {
      number: 3,
      title: stringChapter3.title,
      topics: ['Forward Traversal', 'Backward Traversal', 'Two Pointers', 'Pointer Arithmetic', 'Pattern Matching']
    },
    {
      number: 4,
      title: stringChapter4.title,
      topics: ['Palindrome', 'Anagram', 'Vowel Counting', 'Reversal', 'Word Operations']
    }
  ],
  
  keyConcepts: [
    {
      concept: 'Null Terminator',
      importance: 'Critical',
      description: 'Every C string ends with \'\\0\' character',
      impact: 'Determines string length, loop termination condition'
    },
    {
      concept: 'Buffer Overflow',
      importance: 'Critical',
      description: 'Writing beyond allocated memory causes crashes/security issues',
      impact: 'Use safe functions: strncpy, strncat, snprintf instead of strcpy, strcat, sprintf'
    },
    {
      concept: 'String Functions',
      importance: 'High',
      description: 'Library functions in string.h for common operations',
      impact: 'Reduces bugs, improves readability, standard practices'
    },
    {
      concept: 'Pointer Arithmetic',
      importance: 'High',
      description: 'str + offset points to byte at index offset',
      impact: 'Enables efficient substring operations, optimization'
    },
    {
      concept: 'Character Classification',
      importance: 'Medium',
      description: 'Functions like isalpha, isdigit, toupper, tolower',
      impact: 'Simplifies character validation, case conversion'
    },
    {
      concept: 'Algorithm Thinking',
      importance: 'High',
      description: 'Solving string problems with efficient algorithms',
      impact: 'Interview preparation, real-world problem solving'
    }
  ],
  
  practiceProjects: [
    {
      title: 'Text File Parser',
      description: 'Read text file, count words/lines/characters, find longest line',
      skills: ['File I/O', 'String functions', 'Counting']
    },
    {
      title: 'String Utilities Library',
      description: 'Create common string functions: reverse, uppercase, trim, split',
      skills: ['String manipulation', 'Safe coding', 'Library design']
    },
    {
      title: 'Palindrome Checker',
      description: 'Check if input is palindrome, ignore spaces/case',
      skills: ['Two pointers', 'Case handling', 'Validation']
    },
    {
      title: 'Word Frequency Counter',
      description: 'Count word frequencies, find most common, remove duplicates',
      skills: ['Hash tables', 'Traversal', 'Sorting']
    },
    {
      title: 'String Cipher',
      description: 'Implement Caesar cipher, ROT13, simple encryption',
      skills: ['Character manipulation', 'Modulo arithmetic', 'Loops']
    }
  ],
  
  commonMistakes: [
    {
      mistake: 'Not null-terminating strings',
      consequence: 'Undefined behavior, buffer overrun',
      solution: 'Always include \'\\0\' at end: strcpy(dest, src) includes it'
    },
    {
      mistake: 'Using strcpy instead of strncpy',
      consequence: 'Buffer overflow vulnerability',
      solution: 'Always specify max length: strncpy(dest, src, MAX_LEN)'
    },
    {
      mistake: 'Comparing strings with ==',
      consequence: 'Compares pointers, not content',
      solution: 'Use strcmp(str1, str2) function'
    },
    {
      mistake: 'Declaring fixed-size arrays as parameters',
      consequence: 'Array degrades to pointer, sizeof unreliable',
      solution: 'Pass size parameter separately'
    },
    {
      mistake: 'Forgetting null terminator in output',
      consequence: 'Prints garbage after intended string',
      solution: 'Manually null-terminate after modifications'
    }
  ],
  
  performanceTips: [
    'Cache strlen() result instead of calling repeatedly',
    'Prefer strncpy over strcpy for safety without performance loss',
    'Use pointer arithmetic for efficient substring operations',
    'Traverse once for multiple property checks when possible',
    'Use character frequency arrays instead of strchr for multiple searches',
    'Preallocate output buffer instead of dynamic allocation when size known',
    'Profile code to identify bottlenecks in string processing'
  ],
  
  safetyGuidelines: [
    'Always check for NULL pointers before use',
    'Validate user input lengths before processing',
    'Use safe functions: strncpy, strncat, snprintf',
    'Specify buffer size in user-input functions',
    'Never assume input is null-terminated unless verified',
    'Use const char* for read-only string parameters',
    'Document maximum string lengths in comments'
  ],
  
  relatedTopics: [
    'Character Arrays',
    'Pointers and Pointer Arithmetic',
    'Memory Management (malloc/free)',
    'File I/O and Text Processing',
    'Regular Expressions',
    'Dynamic Strings (custom implementations)',
    'Unicode and Encoding'
  ]
};

export {
  stringChapter1,
  stringChapter2,
  stringChapter3,
  stringChapter4
};

// Export individual chapters for direct access
export const chapters = [stringChapter1, stringChapter2, stringChapter3, stringChapter4];

// Helper function: Get chapter by ID
export const getChapterById = (id) => {
  const allChapters = [stringChapter1, stringChapter2, stringChapter3, stringChapter4];
  return allChapters.find(ch => ch.id === id);
};

// Helper function: Get chapter by number
export const getChapterByNumber = (number) => {
  const allChapters = [stringChapter1, stringChapter2, stringChapter3, stringChapter4];
  return allChapters[number - 1] || null;
};

// Get all chapter IDs
export const getAllChapterIds = () => {
  return [
    stringChapter1.id,
    stringChapter2.id,
    stringChapter3.id,
    stringChapter4.id
  ];
};

// Get all chapter titles
export const getAllChapterTitles = () => {
  return [
    stringChapter1.title,
    stringChapter2.title,
    stringChapter3.title,
    stringChapter4.title
  ];
};

// Export default course data
export default StringCourse;
