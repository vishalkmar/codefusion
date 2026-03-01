// Import all pointer chapters
import { pointerChapter1 } from './chapter1';
import { pointerChapter2 } from './chapter2';
import { pointerChapter3 } from './chapter3';
import { pointerChapter4 } from './chapter4';
import { pointerChapter5 } from './chapter5';
import { pointerChapter6 } from './chapter6';
import { pointerChapter7 } from './chapter7';

// Comprehensive Pointer Course
export const CPointersCourse = {
  id: 'c-pointers-course',
  title: 'Complete C Pointers Course',
  description: 'Master pointers in C from basics to advanced memory management',
  totalChapters: 7,
  difficultyLevel: 'Intermediate to Advanced',
  
  chapters: [
    pointerChapter1,
    pointerChapter2,
    pointerChapter3,
    pointerChapter4,
    pointerChapter5,
    pointerChapter6,
    pointerChapter7
  ],

  courseOverview: `
    This comprehensive course covers everything about pointers in C:

    **Chapter 1: Pointer Fundamentals**
    - What are pointers and addresses
    - Declaration, initialization, dereferencing
    - Reference and dereference operators
    - Null pointers and safety

    **Chapter 2: Pointers and Arrays**
    - Arrays are pointers under the hood
    - Array-pointer relationship
    - Multi-dimensional arrays
    - Array of pointers

    **Chapter 3: Pointers and Dynamic Memory**
    - malloc and calloc allocation
    - free for deallocation
    - Dynamic arrays and resizing
    - Memory management patterns

    **Chapter 4: Pointers and Structs**
    - Struct pointers and member access
    - Arrow operator (->)
    - Nested structures
    - Linked lists and trees

    **Chapter 5: Pointers and Strings**
    - String handling with pointers
    - String manipulation functions
    - String arrays
    - Custom string operations

    **Chapter 6: Function Pointers and Callbacks**
    - Function pointer syntax and usage
    - Callbacks and event handling
    - Function arrays and dispatch tables
    - Higher-order functions

    **Chapter 7: Advanced Management**
    - Common pitfalls (dangling pointers, leaks)
    - Debugging techniques
    - Memory safety patterns
    - Best practices
  `,

  prerequisites: [
    'Basic C syntax (variables, loops, functions)',
    'Understanding of memory concepts',
    'Familiarity with operators'
  ],

  learningOutcomes: [
    'Understand pointers and memory addresses',
    'Use pointers with arrays and structs',
    'Manage dynamic memory safely',
    'Implement complex data structures',
    'Use function pointers for advanced patterns',
    'Debug pointer-related issues',
    'Write robust, memory-safe code'
  ],

  practicalProjects: [
    {
      name: 'Dynamic Array Manipulator',
      description: 'Build a dynamic array with operations like insert, delete, resize',
      concepts: ['Pointer arithmetic', 'Dynamic memory', 'Arrays']
    },
    {
      name: 'Linked List Implementation',
      description: 'Create a full linked list with add, remove, search operations',
      concepts: ['Struct pointers', 'Dynamic allocation', 'Traversal']
    },
    {
      name: 'String Processor',
      description: 'Build string functions like reverse, search, replace',
      concepts: ['String manipulation', 'Pointer traversal', 'Memory management']
    },
    {
      name: 'Simple Database',
      description: 'Create records, search, and store data structures',
      concepts: ['Struct pointers', 'Dynamic arrays', 'Complex data management']
    },
    {
      name: 'Function Dispatch System',
      description: 'Build a menu system using function pointers',
      concepts: ['Function pointers', 'Callbacks', 'Design patterns']
    }
  ],

  commonMistakes: [
    'Dereferencing uninitialized pointers',
    'Memory leaks from unreleased allocations',
    'Accessing freed memory (use-after-free)',
    'Buffer overflow with strcpy()',
    'Dangling pointers after scope exit',
    'Not checking malloc() return value',
    'Mixing pointer types unsafely',
    'Incorrect pointer arithmetic'
  ],

  debuggingTips: [
    'Use Valgrind to detect memory leaks',
    'Compile with -Wall -Wextra -pedantic',
    'Enable AddressSanitizer: -fsanitize=address',
    'Use gdb debugger to step through code',
    'Print addresses with %p in printf()',
    'Check pointer validity before dereferencing',
    'Use static analysis tools (clang-analyzer)',
    'Test with different inputs and edge cases'
  ],

  resourceRecommendations: [
    {
      name: 'K&R C Book',
      description: 'The definitive C reference',
      type: 'Book'
    },
    {
      name: 'Valgrind Documentation',
      description: 'Memory debugging tool',
      type: 'Tool'
    },
    {
      name: 'GDB Tutorial',
      description: 'GNU Debugger for step-through debugging',
      type: 'Tool'
    },
    {
      name: 'CLANG Static Analyzer',
      description: 'Automated code analysis',
      type: 'Tool'
    }
  ],

  assessmentQuestions: [
    {
      question: 'What is a pointer?',
      answer: 'A pointer is a variable that stores the memory address of another variable.'
    },
    {
      question: 'What is the difference between & and *?',
      answer: '& is the address-of operator (gets address), * is dereference operator (accesses value at address)'
    },
    {
      question: 'When should I use malloc()?',
      answer: 'Use malloc() when you need to allocate memory on the heap at runtime with size determined at runtime'
    },
    {
      question: 'What is a use-after-free error?',
      answer: 'Accessing memory after it has been freed, which causes undefined behavior'
    },
    {
      question: 'How do I prevent buffer overflow?',
      answer: 'Use length-limited functions like strncpy(), fgets(), snprintf() instead of strcpy(), gets(), sprintf()'
    },
    {
      question: 'What is a dangling pointer?',
      answer: 'A pointer that points to memory that has been freed or deallocated'
    },
    {
      question: 'What does a function pointer do?',
      answer: 'A function pointer stores the address of a function and allows calling that function dynamically'
    },
    {
      question: 'How do I find memory leaks?',
      answer: 'Use tools like Valgrind with --leak-check=full flag to detect unfreed allocations'
    }
  ]
};

// Export individual chapters for direct access
export {
  pointerChapter1,
  pointerChapter2,
  pointerChapter3,
  pointerChapter4,
  pointerChapter5,
  pointerChapter6,
  pointerChapter7
};

// Export a function to get chapter by number
export const getPointerChapter = (chapterNumber) => {
  const chapters = [
    pointerChapter1,
    pointerChapter2,
    pointerChapter3,
    pointerChapter4,
    pointerChapter5,
    pointerChapter6,
    pointerChapter7
  ];
  
  if (chapterNumber < 1 || chapterNumber > chapters.length) {
    return null;
  }
  
  return chapters[chapterNumber - 1];
};

// Export all chapters as array
export const allPointerChapters = [
  pointerChapter1,
  pointerChapter2,
  pointerChapter3,
  pointerChapter4,
  pointerChapter5,
  pointerChapter6,
  pointerChapter7
];
