// Chapter 1: Introduction to Arrays - Complete Fundamentals
export const chapter1 = {
  id: 'array_intro',
  title: 'Chapter 1: Introduction to Arrays Fundamentals',
  description: 'Learn array basics: declaration, creation, input, output, features, indexing, and types',
  info: `Arrays are one of the most fundamental data structures in programming. An array is a collection of elements of the same data type stored in contiguous memory locations. This allows efficient access and manipulation of data.

**What is an Array?**
An array is a linear data structure that stores multiple values of the same type. Each element can be accessed using an index (zero-based position). Arrays are fixed-size in C - you must declare the size at compile time.

**Array Memory Layout:**
When you declare int arr[5], C allocates 5 consecutive integers in memory. If each int is 4 bytes, the total is 20 bytes:
- arr[0] at memory address 1000
- arr[1] at memory address 1004
- arr[2] at memory address 1008
- arr[3] at memory address 1012
- arr[4] at memory address 1016

The array name 'arr' acts as a pointer to the first element (arr[0]).`,

  useCases: [
    { case: 'Student Grades', example: 'Store and process marks of 100 students to calculate average, find highest/lowest' },
    { case: 'Temperature Monitoring', example: 'Record daily temperatures for a month to find max/min/average temperature' },
    { case: 'Game Board', example: 'Chess (8x8), Tic-tac-toe (3x3), and Snake game boards are 2D arrays' },
    { case: 'Image Processing', example: 'Image pixels stored in 2D array, 3D array for color channels (RGB)' },
    { case: 'Leaderboard System', example: 'Store top 100 player scores, sort and display rankings' },
    { case: 'Inventory Management', example: 'Store product quantities across multiple warehouse locations' }
  ],

  features: [
    { feature: 'Fixed Size at Compile Time', explanation: 'Size must be known before program runs. int arr[100] allocates fixed space.', example: 'int arr[100]; // Cannot change size during execution' },
    { feature: 'Contiguous Memory Allocation', explanation: 'All elements stored sequentially in RAM, enabling fast access.', example: 'Elements stored back-to-back in memory without gaps' },
    { feature: 'Zero-Based Indexing', explanation: 'First element is at index 0, last at index (size-1).', example: 'arr[0], arr[1], arr[2]... arr[n-1]' },
    { feature: 'O(1) Access Time', explanation: 'Direct access to any element using index calculation formula.', example: 'address = base_address + (index × element_size)' },
    { feature: 'Static Memory Allocation', explanation: 'Memory allocated on stack, automatically freed when scope ends.', example: 'Memory freed when variable goes out of scope' },
    { feature: 'Same Data Type Requirement', explanation: 'All elements must be same type (all int or all float, etc.).', example: 'int arr[5]; // All 5 elements are integers' },
    { feature: 'Array Decay to Pointer', explanation: 'Array name acts as pointer to first element in functions.', example: 'When passed to function, array becomes pointer to first element' }
  ],

  types: [
    { 
      type: '1D Array (Linear Array)', 
      definition: 'Single row of elements arranged linearly',
      syntax: 'int arr[5]; // 1D array with 5 elements',
      visual: '┌─────┬─────┬─────┬─────┬─────┐\n│ 10  │ 20  │ 30  │ 40  │ 50  │  (1D Array)\n├─────┼─────┼─────┼─────┼─────┤\n│ [0] │ [1] │ [2] │ [3] │ [4] │ (Indices)\n└─────┴─────┴─────┴─────┴─────┘'
    },
    { 
      type: '2D Array (Matrix)', 
      definition: 'Table-like structure with rows and columns',
      syntax: 'int matrix[3][4]; // 3 rows, 4 columns',
      visual: '     Col 0  Col 1  Col 2  Col 3\nRow 0:  1      2      3      4\nRow 1:  5      6      7      8\nRow 2:  9     10     11     12'
    },
    { 
      type: 'Multi-dimensional', 
      definition: '3D and higher dimensional arrays',
      syntax: 'int cube[3][3][3]; // 3D array',
      explanation: '3D arrays used for storing 3D data like voxels in 3D games, 3D matrices in scientific computing'
    }
  ],

  codeExamples: [
    {
      example: 'Example 1: Array Declaration and Initialization',
      code: `#include <stdio.h>

int main() {
    // Method 1: Declare and initialize
    int arr[5] = {10, 20, 30, 40, 50};
    
    // Method 2: Declare with partial initialization
    int arr2[5] = {1, 2}; // {1, 2, 0, 0, 0}
    
    // Method 3: Declare without initialization
    int arr3[5]; // Contains garbage values
    
    // Method 4: Let compiler deduce size
    int arr4[] = {100, 200, 300}; // Size = 3
    
    return 0;
}`,
      explanation: [
        'Declaration: Tells compiler to allocate memory for array',
        'Initialization: Assigns initial values to array elements',
        'Partial initialization: Remaining elements set to 0',
        'Without initialization: Elements contain random garbage values',
        'Size deduction: Compiler counts elements and allocates accordingly'
      ],
      output: 'No output (just program structure)'
    },

    {
      example: 'Example 2: Accessing Array Elements Using Indexing',
      code: `#include <stdio.h>

int main() {
    int arr[5] = {10, 20, 30, 40, 50};
    
    // Accessing and printing elements
    printf("Element at index 0: %d\\n", arr[0]);  // 10
    printf("Element at index 2: %d\\n", arr[2]);  // 30
    printf("Element at index 4: %d\\n", arr[4]);  // 50
    
    // Changing element value
    arr[1] = 100;
    printf("Changed arr[1] to: %d\\n", arr[1]);   // 100
    
    // Modifying with arithmetic
    arr[3] = arr[3] + 50;
    printf("Modified arr[3]: %d\\n", arr[3]);     // 90
    
    return 0;
}`,
      explanation: [
        'Index 0 refers to first element (10)',
        'Index 2 refers to third element (30)',
        'Indexing is zero-based: n elements indexed from 0 to n-1',
        'Elements can be modified using assignment operator',
        'Elements can be updated using arithmetic operations'
      ],
      output: 'Element at index 0: 10\nElement at index 2: 30\nElement at index 4: 50\nChanged arr[1] to: 100\nModified arr[3]: 90'
    },

    {
      example: 'Example 3: Taking Array Input from User',
      code: `#include <stdio.h>

int main() {
    int n;
    printf("Enter number of elements: ");
    scanf("%d", &n);
    
    int arr[n]; // Variable Length Array (VLA) - GCC extension
    
    // Taking input for each element
    printf("Enter %d elements: \\n", n);
    for (int i = 0; i < n; i++) {
        printf("arr[%d]: ", i);
        scanf("%d", &arr[i]);
    }
    
    // Displaying entered elements
    printf("\\nEntered elements: ");
    for (int i = 0; i < n; i++) {
        printf("%d ", arr[i]);
    }
    printf("\\n");
    
    return 0;
}`,
      explanation: [
        'Read array size from user (n)',
        'Create array using variable length (GCC extension)',
        'Loop from 0 to n-1 to take input for each element',
        'Use &arr[i] (address) in scanf to store input',
        'Loop again to display all entered elements',
        'Note: Standard C requires fixed size, VLA is GCC extension'
      ],
      output: 'Enter number of elements: 5\nEnter 5 elements:\narr[0]: 10\narr[1]: 20\narr[2]: 30\narr[3]: 40\narr[4]: 50\n\nEntered elements: 10 20 30 40 50'
    },

    {
      example: 'Example 4: Printing Array Elements - Different Methods',
      code: `#include <stdio.h>

int main() {
    int arr[] = {5, 15, 25, 35, 45};
    int size = 5;
    
    // Method 1: Using for loop with index
    printf("Method 1 - Using for loop:\\n");
    for (int i = 0; i < size; i++) {
        printf("arr[%d] = %d\\n", i, arr[i]);
    }
    
    // Method 2: Using while loop
    printf("\\nMethod 2 - Using while loop:\\n");
    int i = 0;
    while (i < size) {
        printf("arr[%d] = %d ", i, arr[i]);
        i++;
    }
    printf("\\n");
    
    // Method 3: One line printing
    printf("\\nMethod 3 - One line output:\\n");
    for (int i = 0; i < size; i++) {
        printf("%d ", arr[i]);
    }
    printf("\\n");
    
    return 0;
}`,
      explanation: [
        'Method 1: Iterate with for loop and print index with value',
        'Method 2: Similar to Method 1 but using while loop',
        'Method 3: Print all elements in single line separated by space',
        'Use printf with %d format specifier for integer printing',
        'Loop always goes from 0 to size-1'
      ],
      output: 'Method 1 - Using for loop:\narr[0] = 5\narr[1] = 15\narr[2] = 25\narr[3] = 35\narr[4] = 45\n\nMethod 2 - Using while loop:\narr[0] = 5 arr[1] = 15 arr[2] = 25 arr[3] = 35 arr[4] = 45\n\nMethod 3 - One line output:\n5 15 25 35 45'
    },

    {
      example: 'Example 5: Changing Array Elements',
      code: `#include <stdio.h>

int main() {
    int arr[] = {10, 20, 30, 40, 50};
    int size = 5;
    
    printf("Original array: ");
    for (int i = 0; i < size; i++) printf("%d ", arr[i]);
    printf("\\n");
    
    // Change specific element
    arr[2] = 99;
    printf("After changing arr[2] to 99: ");
    for (int i = 0; i < size; i++) printf("%d ", arr[i]);
    printf("\\n");
    
    // Change multiple elements
    arr[0] = 100;
    arr[1] = 200;
    arr[4] = 500;
    printf("After changing arr[0], arr[1], arr[4]: ");
    for (int i = 0; i < size; i++) printf("%d ", arr[i]);
    printf("\\n");
    
    // Change using arithmetic
    for (int i = 0; i < size; i++) {
        arr[i] = arr[i] * 2;  // Multiply each by 2
    }
    printf("After doubling all elements: ");
    for (int i = 0; i < size; i++) printf("%d ", arr[i]);
    printf("\\n");
    
    return 0;
}`,
      explanation: [
        'Direct assignment changes array element: arr[index] = value',
        'Single element change: arr[2] = 99',
        'Multiple elements can be changed individually',
        'Array elements can be modified using arithmetic operations',
        'Loop allows changing all elements with formula'
      ],
      output: 'Original array: 10 20 30 40 50\nAfter changing arr[2] to 99: 10 20 99 40 50\nAfter changing arr[0], arr[1], arr[4]: 100 200 99 40 500\nAfter doubling all elements: 200 400 198 80 1000'
    },

    {
      example: 'Example 6: 1D vs 2D Array Structure Comparison',
      code: `#include <stdio.h>

int main() {
    // 1D Array
    int arr1D[5] = {10, 20, 30, 40, 50};
    printf("1D Array:\\n");
    printf("Size: 5 elements\\n");
    printf("Elements: ");
    for (int i = 0; i < 5; i++) {
        printf("%d ", arr1D[i]);
    }
    printf("\\n\\n");
    
    // 2D Array
    int arr2D[3][4] = {
        {1, 2, 3, 4},
        {5, 6, 7, 8},
        {9, 10, 11, 12}
    };
    
    printf("2D Array (3 rows x 4 columns):\\n");
    for (int i = 0; i < 3; i++) {
        for (int j = 0; j < 4; j++) {
            printf("%3d ", arr2D[i][j]);
        }
        printf("\\n");
    }
    
    return 0;
}`,
      explanation: [
        '1D Array: Single row of elements, accessed with arr[i]',
        '2D Array: Matrix with rows and columns, accessed with arr[i][j]',
        '1D uses single index for position',
        '2D uses two indices: row and column',
        'Nested loops required to traverse 2D array',
        '1D array is simpler, 2D is table-like structure'
      ],
      output: '1D Array:\nSize: 5 elements\nElements: 10 20 30 40 50\n\n2D Array (3 rows x 4 columns):\n  1   2   3   4\n  5   6   7   8\n  9  10  11  12'
    },

    {
      example: 'Example 7: Array Indexing - Accessing Specific Elements',
      code: `#include <stdio.h>

int main() {
    int arr[] = {100, 200, 300, 400, 500};
    int size = 5;
    
    printf("Array: ");
    for (int i = 0; i < size; i++) printf("%d ", arr[i]);
    printf("\\n\\n");
    
    // Access specific indices
    printf("Direct Access by Index:\\n");
    printf("arr[0] = %d (First element)\\n", arr[0]);
    printf("arr[1] = %d (Second element)\\n", arr[1]);
    printf("arr[2] = %d (Middle element)\\n", arr[2]);
    printf("arr[3] = %d (Fourth element)\\n", arr[3]);
    printf("arr[4] = %d (Last element)\\n", arr[4]);
    
    // Boundary access
    printf("\\nBoundary Cases:\\n");
    printf("First element: arr[0] = %d\\n", arr[0]);
    printf("Last element: arr[size-1] = arr[%d] = %d\\n", size-1, arr[size-1]);
    
    // Common operations using index
    printf("\\nOperations on elements:\\n");
    printf("Sum of arr[0] + arr[2] = %d + %d = %d\\n", arr[0], arr[2], arr[0] + arr[2]);
    printf("Average of arr[1] and arr[3] = (%d + %d)/2 = %d\\n", arr[1], arr[3], (arr[1] + arr[3])/2);
    
    return 0;
}`,
      explanation: [
        'Index 0 accesses first element without storage',
        'Index 1 accesses second element',
        'Index (size-1) accesses last element safely',
        'Memory address = base_address + (index × element_size)',
        'All operations respect zero-based indexing',
        'Out of bounds access causes undefined behavior'
      ],
      output: 'Array: 100 200 300 400 500\n\nDirect Access by Index:\narr[0] = 100 (First element)\narr[1] = 200 (Second element)\narr[2] = 300 (Middle element)\narr[3] = 400 (Fourth element)\narr[4] = 500 (Last element)\n\nBoundary Cases:\nFirst element: arr[0] = 100\nLast element: arr[size-1] = arr[4] = 500\n\nOperations on elements:\nSum of arr[0] + arr[2] = 100 + 300 = 400\nAverage of arr[1] and arr[3] = (200 + 400)/2 = 300'
    },

    {
      example: 'Example 8: Array in Loops - Complete Traversal',
      code: `#include <stdio.h>

int main() {
    int arr[] = {2, 4, 6, 8, 10};
    int size = 5;
    
    printf("Original array:\\n");
    for (int i = 0; i < size; i++) {
        printf("arr[%d] = %d\\n", i, arr[i]);
    }
    
    printf("\\nForward traversal: ");
    for (int i = 0; i < size; i++) {
        printf("%d ", arr[i]);
    }
    printf("\\n");
    
    printf("\\nBackward traversal: ");
    for (int i = size - 1; i >= 0; i--) {
        printf("%d ", arr[i]);
    }
    printf("\\n");
    
    printf("\\nAlternate elements: ");
    for (int i = 0; i < size; i += 2) {
        printf("%d ", arr[i]);
    }
    printf("\\n");
    
    printf("\\nProcessing with operations:\\n");
    for (int i = 0; i < size; i++) {
        printf("arr[%d] * 3 = %d\\n", i, arr[i] * 3);
    }
    
    return 0;
}`,
      explanation: [
        'Forward loop: i = 0 to size-1, prints elements in order',
        'Backward loop: i = size-1 down to 0, prints in reverse',
        'Alternate elements: i += 2 skips every other element',
        'Condition (i < size) ensures loop doesn\'t exceed bounds',
        'Each iteration accesses current element via arr[i]',
        'Loops essential for processing all array elements'
      ],
      output: 'Original array:\narr[0] = 2\narr[1] = 4\narr[2] = 6\narr[3] = 8\narr[4] = 10\n\nForward traversal: 2 4 6 8 10\n\nBackward traversal: 10 8 6 4 2\n\nAlternate elements: 2 6 10\n\nProcessing with operations:\narr[0] * 3 = 6\narr[1] * 3 = 12\narr[2] * 3 = 18\narr[3] * 3 = 24\narr[4] * 3 = 30'
    }
  ],

  keyPoints: [
    'Arrays are zero-indexed: first element is arr[0]',
    'Array size is fixed at declaration and cannot change',
    'All elements must be of the same data type',
    'Memory is allocated contiguously for fast access',
    'Use loops to process all array elements efficiently',
    '1D arrays are linear, 2D arrays are table-like (matrix)',
    'Out-of-bounds access causes undefined behavior',
    'Always pass array size to functions along with array'
  ]
};
