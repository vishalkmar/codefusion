// Chapter 4: Pointers and Arrays - Complete Guide
export const pointerChapter4 = {
  id: 'pointer_arrays',
  title: 'Chapter 4: Pointers and Arrays - Complete Integration',
  description: 'Master relationship between pointers and arrays, array decay, multidimensional arrays, and dynamic allocation',
  info: `Arrays and pointers have a special relationship in C. In fact, arrays are implemented using pointers internally. Understanding this relationship is crucial for mastering C programming.

**Array Decay**
When an array is used in most contexts, its name "decays" into a pointer to its first element. This is one of the most important concepts in C.

**Key Relationship**
- arr (array name) decays to &arr[0] (pointer to first element)
- arr[i] is equivalent to *(arr + i)
- Functions receive array as pointer, lose size information
- Size must be passed separately as function parameter

**Dynamic Arrays**
Using malloc/calloc, you can create arrays of runtime-determined size, accessed through pointers.`,

  useCases: [
    { case: 'Dynamic Arrays', example: 'Create int *arr = malloc(n * sizeof(int))' },
    { case: 'Function Parameters', example: 'Pass arrays to functions via pointers' },
    { case: '2D Arrays', example: 'Access matrix elements using pointers' },
    { case: 'Array Initialization', example: 'Initialize array elements using pointers' },
    { case: 'Array Copying', example: 'Copy array data using pointer traversal' },
    { case: 'Jagged Arrays', example: 'Array of pointers for variable-size rows' }
  ],

  features: [
    { feature: 'Array Decay', explanation: 'Array name becomes pointer to first element', example: 'int arr[5]; arr == &arr[0]' },
    { feature: 'Index vs Pointer', explanation: 'arr[i] and *(arr+i) are identical', example: 'arr[3] == *(arr+3)' },
    { feature: 'Size Loss', explanation: 'Array size info lost when passed to function', example: 'void func(int arr[]) only receives pointer' },
    { feature: 'Dynamic Allocation', explanation: 'Create arrays at runtime using malloc', example: 'int *arr = malloc(n*sizeof(int))' },
    { feature: 'Multi-dim Access', explanation: '2D arrays accessed with pointer arithmetic', example: 'matrix[i][j] == *(*(matrix+i)+j)' }
  ],

  types: [
    {
      type: '1D Arrays and Pointers',
      definition: 'Basic array pointer relationship',
      syntax: 'int arr[10]; int *p = arr;',
      explanation: 'p points to first element, can access all elements'
    },
    {
      type: '2D Arrays and Pointers',
      definition: 'Matrix access through pointers',
      syntax: 'int arr[3][4]; int (*p)[4] = arr;',
      explanation: 'p is pointer to array of 4 ints (row pointer)'
    },
    {
      type: 'Array of Pointers',
      definition: 'Array where each element is a pointer',
      syntax: 'int *arr[5]; char *names[10];',
      explanation: 'Useful for jagged arrays and variable-size strings'
    }
  ],

  sections: [
    {
      sectionTitle: 'Array Decay Mechanism',
      sectionDescription: 'When and how arrays decay to pointers',
      content: 'Array decay happens in most contexts except: sizeof (gives array size), & operator (gives pointer to array). In function parameters, int arr[] becomes int *arr. In expressions, arr becomes &arr[0]. This automatic decay is why array indices work: arr[i] is internally *(arr+i).'
    },
    {
      sectionTitle: 'Size vs Pointer Confusion',
      sectionDescription: 'Why array size is lost in functions',
      content: 'Inside function, sizeof(arr) gives sizeof(int*) not sizeof(array). This is because arr has become a pointer. Solution: pass size as separate parameter. Convention: void func(int arr[], int size). This is why loops need size parameter.'
    }
  ],

  codeExamples: [
    {
      example: 'Example 1: Array Decay - Name to Pointer',
      code: `#include <stdio.h>

int main() {
    int arr[] = {10, 20, 30, 40, 50};
    
    printf("--- Array Decay Concept ---\\n\\n");
    
    printf("Array name: arr\\n");
    printf("arr = %p (array name)\\n", (void*)arr);
    printf("&arr[0] = %p (address of first element)\\n", (void*)&arr[0]);
    printf("arr == &arr[0]: %s\\n\\n", (arr == &arr[0]) ? "YES" : "NO");
    
    printf("Pointer to first element:\\n");
    int *ptr = arr;  // arr decays to &arr[0]
    printf("ptr = arr: %p\\n", (void*)ptr);
    printf("*ptr = %d (first element)\\n\\n", *ptr);
    
    printf("Array elements access:\\n");
    printf("arr[0] = %d (using index)\\n", arr[0]);
    printf("*arr = %d (dereferencing array like pointer)\\n", *arr);
    printf("*(arr+1) = %d (pointer arithmetic)\\n\\n", *(arr+1));
    
    printf("Type confusion:\\n");
    printf("arr as pointer: %p\\n", (void*)arr);
    printf("&arr (entire array): %p\\n", (void*)&arr);
    printf("arr + 1 = %p (next element)\\n", (void*)(arr + 1));
    printf("&arr + 1 = %p (skip entire array)\\n", (void*)(&arr + 1));
    
    return 0;
}`,
      explanation: [
        'arr (array name) automatically becomes pointer to first element',
        'arr == &arr[0] both point to same address',
        '*arr accesses first element, same as arr[0]',
        'arr[i] is syntactic sugar for *(arr+i)',
        'arr+1 points to second element (scaled by element size)',
        '&arr is pointer to entire array (different type)',
        '&arr+1 skips entire array, arr+1 skips one element',
        'This decay is the foundation of array handling in C'
      ],
      output: '--- Array Decay Concept ---\n\nArray name: arr\narr = 0x7ffc1a2c (array name)\n&arr[0] = 0x7ffc1a2c (address of first element)\narr == &arr[0]: YES\n\nPointer to first element:\nptr = arr: 0x7ffc1a2c\n*ptr = 10 (first element)\n\nArray elements access:\narr[0] = 10 (using index)\n*arr = 10 (dereferencing array like pointer)\n*(arr+1) = 20 (pointer arithmetic)\n\nType confusion:\narr as pointer: 0x7ffc1a2c\n&arr (entire array): 0x7ffc1a2c\narr + 1 = 0x7ffc1a30 (next element)\n&arr + 1 = 0x7ffc1a44 (skip entire array)'
    },

    {
      example: 'Example 2: Passing Arrays to Functions',
      code: `#include <stdio.h>

void printArray(int arr[], int size) {
    printf("Inside function:\\n");
    printf("arr = %p (received as pointer)\\n", (void*)arr);
    printf("sizeof(arr) = %zu (pointer size, not array!)\\n\\n", sizeof(arr));
    
    printf("Array contents:\\n");
    for (int i = 0; i < size; i++) {
        printf("arr[%d] = %d\\n", i, arr[i]);
    }
}

void modifyArray(int arr[], int size) {
    for (int i = 0; i < size; i++) {
        arr[i] = arr[i] * 2;
    }
}

int main() {
    printf("--- Passing Arrays to Functions ---\\n\\n");
    
    int numbers[] = {5, 10, 15, 20};
    int size = 4;
    
    printf("Before function call:\\n");
    printf("numbers = %p\\n", (void*)numbers);
    printf("sizeof(numbers) = %zu (in main)\\n\\n", sizeof(numbers));
    
    printf("Calling printArray(numbers, size):\\n");
    printArray(numbers, size);
    printf("\\n");
    
    printf("Modifying array through function:\\n");
    printf("Before: ");
    for (int i = 0; i < size; i++) printf("%d ", numbers[i]);
    printf("\\n");
    
    modifyArray(numbers, size);
    
    printf("After: ");
    for (int i = 0; i < size; i++) printf("%d ", numbers[i]);
    printf("\\n");
    
    return 0;
}`,
      explanation: [
        'Array passed as pointer to first element',
        'Function parameter int arr[] becomes int *arr',
        'sizeof(arr) in function gives sizeof(pointer), not array',
        'Size information lost - must pass as separate parameter',
        'Modifications in function affect original array',
        'Pass-by-reference (via pointer) for arrays',
        'Common convention: func(int arr[], int size)',
        'Function receives address, not copy of array'
      ],
      output: '--- Passing Arrays to Functions ---\n\nBefore function call:\nnumbers = 0x7ffc1a2c\nsizeof(numbers) = 16 (in main)\n\nCalling printArray(numbers, size):\nInside function:\narr = 0x7ffc1a2c (received as pointer)\nsizeof(arr) = 8 (pointer size, not array!)\n\nArray contents:\narr[0] = 5\narr[1] = 10\narr[2] = 15\narr[3] = 20\n\nModifying array through function:\nBefore: 5 10 15 20\nAfter: 10 20 30 40'
    },

    {
      example: 'Example 3: Dynamic Arrays with malloc',
      code: `#include <stdio.h>
#include <stdlib.h>

int main() {
    int size = 5;
    
    printf("--- Dynamic Array Allocation ---\\n\\n");
    
    // Allocate array dynamically
    int *arr = (int*)malloc(size * sizeof(int));
    
    if (arr == NULL) {
        printf("Memory allocation failed!\\n");
        return 1;
    }
    
    printf("Allocated array at: %p\\n", (void*)arr);
    printf("Size: %d elements\\n\\n", size);
    
    // Initialize array
    printf("Initializing array:\\n");
    for (int i = 0; i < size; i++) {
        arr[i] = (i + 1) * 10;
        printf("arr[%d] = %d\\n", i, arr[i]);
    }
    printf("\\n");
    
    // Access and modify
    printf("Modifying elements:\\n");
    *(arr + 2) = 100;
    arr[4] = 200;
    printf("After changes: ");
    for (int i = 0; i < size; i++) {
        printf("%d ", arr[i]);
    }
    printf("\\n\\n");
    
    // Important: Free memory
    printf("Freeing memory...\\n");
    free(arr);
    arr = NULL;
    printf("Array freed successfully\\n");
    
    return 0;
}`,
      explanation: [
        'malloc allocates size * sizeof(int) bytes',
        'Returns void pointer, cast to desired type',
        'Check if malloc returns NULL (allocation failure)',
        'Array accessed normally through pointer',
        'arr[i] and *(arr+i) work identically',
        'Size not tracked automatically - must maintain manually',
        'IMPORTANT: Always free with free() when done',
        'Set to NULL after freeing to avoid dangling pointer'
      ],
      output: '--- Dynamic Array Allocation ---\n\nAllocated array at: 0x55c2e100\nSize: 5 elements\n\nInitializing array:\narr[0] = 10\narr[1] = 20\narr[2] = 30\narr[3] = 40\narr[4] = 50\n\nModifying elements:\nAfter changes: 10 20 100 40 200\n\nFreeing memory...\nArray freed successfully'
    },

    {
      example: 'Example 4: 2D Arrays with Pointers',
      code: `#include <stdio.h>

int main() {
    int matrix[3][4] = {
        {1, 2, 3, 4},
        {5, 6, 7, 8},
        {9, 10, 11, 12}
    };
    
    printf("--- 2D Arrays and Pointers ---\\n\\n");
    
    printf("Different pointer types:\\n");
    printf("int *ptr = (int*)matrix;       // Pointer to int (element)\\n");
    printf("int (*rowPtr)[4] = matrix;     // Pointer to row (array of 4)\\n\\n");
    
    int *ptr = (int*)matrix;
    int (*rowPtr)[4] = matrix;
    
    printf("Flattened access (all 12 elements as 1D):\\n");
    for (int i = 0; i < 12; i++) {
        printf("*(ptr + %d) = %d\\n", i, *(ptr + i));
    }
    printf("\\n");
    
    printf("Row-based access:\\n");
    for (int i = 0; i < 3; i++) {
        printf("Row %d: ", i);
        for (int j = 0; j < 4; j++) {
            printf("%d ", rowPtr[i][j]);
        }
        printf("\\n");
    }
    printf("\\n");
    
    printf("Manual offset calculation:\\n");
    int row = 1, col = 2;
    int element = *(ptr + row * 4 + col);
    printf("matrix[%d][%d] = %d\\n", row, col, element);
    printf("Calculated as: *(ptr + %d*4 + %d) = %d\\n", row, col, element);
    
    return 0;
}`,
      explanation: [
        'int *ptr treats 2D array as 1D (flattened)',
        'int (*rowPtr)[4] is pointer to row (array of 4 ints)',
        'matrix[i][j] stored at offset i*cols + j in memory',
        '*(ptr + i*4 + j) accesses element at [i][j]',
        'Row-major storage: rows stored consecutively',
        'rowPtr[i][j] easier than manual offset calculation',
        'Both methods access same element',
        'Foundation for dynamic 2D array allocation'
      ],
      output: '--- 2D Arrays and Pointers ---\n\nDifferent pointer types:\nint *ptr = (int*)matrix;       // Pointer to int (element)\nint (*rowPtr)[4] = matrix;     // Pointer to row (array of 4)\n\nFlattened access (all 12 elements as 1D):\n*(ptr + 0) = 1\n*(ptr + 1) = 2\n... (up to 12)\n\nRow-based access:\nRow 0: 1 2 3 4\nRow 1: 5 6 7 8\nRow 2: 9 10 11 12\n\nManual offset calculation:\nmatrix[1][2] = 7\nCalculated as: *(ptr + 1*4 + 2) = 7'
    },

    {
      example: 'Example 5: Array of Pointers',
      code: `#include <stdio.h>
#include <string.h>

int main() {
    printf("--- Array of Pointers ---\\n\\n");
    
    // Array of string pointers
    char *names[] = {"Alice", "Bob", "Charlie", "Diana"};
    int count = 4;
    
    printf("Array of String Pointers:\\n");
    printf("names[0] = %s (at %p)\\n", names[0], (void*)names[0]);
    printf("names[1] = %s (at %p)\\n", names[1], (void*)names[1]);
    printf("names[2] = %s (at %p)\\n", names[2], (void*)names[2]);
    printf("names[3] = %s (at %p)\\n\\n", names[3], (void*)names[3]);
    
    // Array of integer pointers (jagged array example)
    int row1[] = {1, 2};
    int row2[] = {3, 4, 5};
    int row3[] = {6, 7, 8, 9};
    
    int *rows[] = {row1, row2, row3};
    int sizes[] = {2, 3, 4};
    
    printf("Jagged 2D Array (variable row sizes):\\n");
    for (int i = 0; i < 3; i++) {
        printf("Row %d: ", i);
        for (int j = 0; j < sizes[i]; j++) {
            printf("%d ", rows[i][j]);
        }
        printf("(size: %d)\\n", sizes[i]);
    }
    printf("\\n");
    
    printf("Accessing elements:\\n");
    printf("names[1] = %s\\n", names[1]);
    printf("rows[2][3] = %d\\n", rows[2][3]);
    
    return 0;
}`,
      explanation: [
        'Array of pointers: Each element is a pointer',
        'char *names[] array of string pointers',
        'int *arr[] array of int pointers (jagged array)',
        'Jagged arrays: Variable number of columns per row',
        'Different from 2D array which has fixed structure',
        'Flexible but requires manual size tracking',
        'Common for: String arrays, linked structures, sparse matrices',
        'More memory efficient than rectangular arrays with cells'
      ],
      output: '--- Array of Pointers ---\n\nArray of String Pointers:\nnames[0] = Alice (at 0x400800)\nnames[1] = Bob (at 0x400808)\nnames[2] = Charlie (at 0x400810)\nnames[3] = Diana (at 0x400818)\n\nJagged 2D Array (variable row sizes):\nRow 0: 1 2 (size: 2)\nRow 1: 3 4 5 (size: 3)\nRow 2: 6 7 8 9 (size: 4)\n\nAccessing elements:\nnames[1] = Bob\nrows[2][3] = 9'
    },

    {
      example: 'Example 6: sizeof with Arrays vs Pointers',
      code: `#include <stdio.h>

void checkSize(int arr[]) {
    printf("\\nInside function checkSize(int arr[]):\\n");
    printf("sizeof(arr) = %zu bytes (POINTER size!)\\n", sizeof(arr));
    printf("This is why we need size parameter\\n");
}

void checkSizePointer(int *ptr) {
    printf("\\nInside function checkSizePointer(int *ptr):\\n");
    printf("sizeof(ptr) = %zu bytes (pointer size)\\n", sizeof(ptr));
}

int main() {
    int arr[] = {1, 2, 3, 4, 5};
    int size = 5;
    
    printf("--- sizeof with Arrays vs Pointers ---\\n\\n");
    
    printf("In main (where array is declared):\\n");
    printf("int arr[] = {1,2,3,4,5}\\n");
    printf("sizeof(arr) = %zu bytes (FULL array!)\\n", sizeof(arr));
    printf("Elements: %zu / %zu = %zu\\n", sizeof(arr), sizeof(int), sizeof(arr)/sizeof(int));
    printf("sizeof(&arr) = %zu bytes (pointer)\\n\\n", sizeof(&arr));
    
    printf("Pointer to array:\\n");
    int *ptr = arr;
    printf("int *ptr = arr;\\n");
    printf("sizeof(ptr) = %zu bytes (pointer, not array)\\n\\n", sizeof(ptr));
    
    printf("Calling function with array:\\n");
    checkSize(arr);
    
    printf("\\nCalling function with pointer:\\n");
    checkSizePointer(ptr);
    
    printf("\\n--- Key Lesson ---\\n");
    printf("sizeof works on ARRAY only in scope where declared\\n");
    printf("In functions, must pass size explicitly\\n");
    printf("This is why: void func(int arr[], int size)\\n");
    
    return 0;
}`,
      explanation: [
        'sizeof(arr) in main = full array size (5*4 = 20 bytes)',
        'sizeof(arr) in function = pointer size (8 bytes on 64-bit)',
        'Array name decays to pointer in function parameters',
        'Size information is lost - programmer must track it',
        'This is the main reason arrays behave differently in functions',
        'Solution: Always pass size as separate parameter',
        'Convention: void func(int arr[], int size)',
        'Can calculate elements in main: sizeof(arr)/sizeof(int)'
      ],
      output: '--- sizeof with Arrays vs Pointers ---\n\nIn main (where array is declared):\nint arr[] = {1,2,3,4,5}\nsizeof(arr) = 20 bytes (FULL array!)\nElements: 20 / 4 = 5\nsizeof(&arr) = 8 bytes (pointer)\n\nPointer to array:\nint *ptr = arr;\nsizeof(ptr) = 8 bytes (pointer, not array)\n\nCalling function with array:\nInside function checkSize(int arr[]):\nsizeof(arr) = 8 bytes (POINTER size!)\nThis is why we need size parameter'
    },

    {
      example: 'Example 7: Array Copying Using Pointers',
      code: `#include <stdio.h>
#include <string.h>

void copyArray(int *dest, int *src, int size) {
    printf("Copying %d elements...\\n", size);
    for (int i = 0; i < size; i++) {
        *(dest + i) = *(src + i);
        printf("dest[%d] = src[%d] = %d\\n", i, i, *(dest + i));
    }
}

void printArray(int *arr, int size) {
    printf("Array: ");
    for (int i = 0; i < size; i++) {
        printf("%d ", *(arr + i));
    }
    printf("\\n");
}

int main() {
    printf("--- Array Copy Using Pointers ---\\n\\n");
    
    int source[] = {10, 20, 30, 40, 50};
    int dest[5];
    int size = 5;
    
    printf("Source array:\\n");
    printArray(source, size);
    printf("\\n");
    
    printf("Destination array (before copy):\\n");
    printArray(dest, size);
    printf("\\n");
    
    copyArray(dest, source, size);
    printf("\\n");
    
    printf("Destination array (after copy):\\n");
    printArray(dest, size);
    printf("\\n");
    
    // Using memcpy (built-in)
    printf("Using memcpy (built-in):...\\n");
    int dest2[5];
    memcpy(dest2, source, size * sizeof(int));
    printArray(dest2, size);
    
    return 0;
}`,
      explanation: [
        'copyArray receives two pointers and size',
        'Loop copies elements from src to dest',
        '*(dest + i) = *(src + i) copies element',
        'Pointer arithmetic for traversal',
        'memcpy() built-in for efficient copying',
        'memcpy uses byte-level copying (needs size in bytes)',
        'Important: Destination must have enough space',
        'Buffer overflow if dest too small - undefined behavior'
      ],
      output: '--- Array Copy Using Pointers ---\n\nSource array:\nArray: 10 20 30 40 50\n\nDestination array (before copy):\nArray: (garbage values)\n\nCopying 5 elements...\ndest[0] = src[0] = 10\ndest[1] = src[1] = 20\ndest[2] = src[2] = 30\ndest[3] = src[3] = 40\ndest[4] = src[4] = 50\n\nDestination array (after copy):\nArray: 10 20 30 40 50'
    },

    {
      example: 'Example 8: Common Mistakes - Array Function Parameters',
      code: `#include <stdio.h>

// WRONG: Can't determine size from parameter
void printWrong(int arr[]) {
    printf("Mistake: Can't access array size here\\n");
    printf("sizeof(arr) = %zu (only sizeof pointer)\\n", sizeof(arr));
    // Loop would be wrong: for (int i = 0; i < sizeof(arr)/sizeof(int); i++)
}

// CORRECT: Pass size explicitly
void printCorrect(int arr[], int size) {
    printf("Correct: Using passed size parameter\\n");
    for (int i = 0; i < size; i++) {
        printf("arr[%d] = %d\\n", i, arr[i]);
    }
}

// WRONG: Writing beyond array bounds
void copyWrong(int *dest, int *src) {
    // No size check - copies beyond bounds!
    for (int i = 0; i < 10; i++) {
        dest[i] = src[i];  // Might write past destination!
    }
}

// CORRECT: With size bounds checking
void copyCorrect(int *dest, int *src, int maxSize) {
    for (int i = 0; i < maxSize; i++) {
        dest[i] = src[i];
    }
}

int main() {
    printf("--- Common Mistakes with Arrays and Pointers ---\\n\\n");
    
    int data[] = {1, 2, 3, 4, 5};
    int size = 5;
    
    printf("Mistake 1: Assuming size in function\\n");
    printWrong(data);
    printf("\\n");
    
    printf("Correct way: Pass size\\n");
    printCorrect(data, size);
    printf("\\n");
    
    printf("Lesson:\\n");
    printf("- Arrays decay to pointers in functions\\n");
    printf("- Size information is lost\\n");
    printf("- Always pass size as separate parameter\\n");
    printf("- Use: func(int arr[], int size)\\n");
    
    return 0;
}`,
      explanation: [
        'Common mistake: Forgetting to pass array size',
        'sizeof(arr) in function gives pointer size',
        'Must pass size explicitly as parameter',
        'Without size, loop extent unknown',
        'Buffer overflow when no bounds checking',
        'Accessing beyond array causes undefined behavior',
        'Solution: Always use (int arr[], int size) pattern',
        'Standard library also uses this pattern: memcpy(dest, src, bytes)'
      ],
      output: '--- Common Mistakes with Arrays and Pointers ---\n\nMistake 1: Assuming size in function\nMistake: Can\'t access array size here\nsizeof(arr) = 8 (only sizeof pointer)\n\nCorrect way: Pass size\nCorrect: Using passed size parameter\narr[0] = 1\narr[1] = 2\narr[2] = 3\narr[3] = 4\narr[4] = 5'
    },

    {
      example: 'Example 9: Dynamic 2D Arrays',
      code: `#include <stdio.h>
#include <stdlib.h>

int main() {
    int rows = 3, cols = 4;
    
    printf("--- Dynamic 2D Array Allocation ---\\n\\n");
    
    // Method 1: Array of pointers (jagged)
    printf("Method 1: Array of Pointers (One allocation per row)\\n");
    int **matrix = (int**)malloc(rows * sizeof(int*));
    
    for (int i = 0; i < rows; i++) {
        matrix[i] = (int*)malloc(cols * sizeof(int));
    }
    
    // Initialize
    int value = 1;
    for (int i = 0; i < rows; i++) {
        for (int j = 0; j < cols; j++) {
            matrix[i][j] = value++;
        }
    }
    
    // Print
    for (int i = 0; i < rows; i++) {
        printf("Row %d: ", i);
        for (int j = 0; j < cols; j++) {
            printf("%2d ", matrix[i][j]);
        }
        printf("\\n");
    }
    printf("\\n");
    
    // Free memory (reverse order)
    for (int i = 0; i < rows; i++) {
        free(matrix[i]);
    }
    free(matrix);
    
    printf("Memory freed successfully\\n");
    
    return 0;
}`,
      explanation: [
        'Dynamic 2D: Pointer to array of pointers',
        'int **matrix: Pointer to int pointers',
        'Allocate rows: matrix = malloc(rows * sizeof(int*))',
        'For each row: matrix[i] = malloc(cols * sizeof(int))',
        'Access: matrix[i][j] works normally',
        'Freeing: Free rows first, then matrix itself',
        'Jagged arrays: Each row can have different size',
        'Alternative: Single malloc for all (contiguous)'
      ],
      output: '--- Dynamic 2D Array Allocation ---\n\nMethod 1: Array of Pointers (One allocation per row)\nRow 0:  1  2  3  4\nRow 1:  5  6  7  8\nRow 2:  9 10 11 12\n\nMemory freed successfully'
    },

    {
      example: 'Example 10: Practical - String Array Processing',
      code: `#include <stdio.h>
#include <string.h>

void printStrings(char *strings[], int count) {
    printf("Strings in array:\\n");
    for (int i = 0; i < count; i++) {
        printf("%d: %s (length: %zu)\\n", i, strings[i], strlen(strings[i]));
    }
}

void reverseStrings(char *strings[], int count) {
    for (int i = 0; i < count / 2; i++) {
        // Swap pointers
        char *temp = strings[i];
        strings[i] = strings[count - 1 - i];
        strings[count - 1 - i] = temp;
    }
}

int main() {
    printf("--- String Array with Pointers ---\\n\\n");
    
    char *fruits[] = {"Apple", "Banana", "Cherry", "Date", "Elderberry"};
    int count = 5;
    
    printf("Original order:\\n");
    printStrings(fruits, count);
    printf("\\n");
    
    printf("Reversing order...\\n");
    reverseStrings(fruits, count);
    
    printf("\\nReversed order:\\n");
    printStrings(fruits, count);
    printf("\\n");
    
    printf("Finding string:\\n");
    char *search = "Cherry";
    int found = -1;
    for (int i = 0; i < count; i++) {
        if (strcmp(fruits[i], search) == 0) {
            found = i;
            break;
        }
    }
    if (found != -1) {
        printf("Found '%s' at index %d\\n", search, found);
    }
    
    return 0;
}`,
      explanation: [
        'char *strings[] is array of string pointers',
        'Each string is separate in memory',
        'Can swap string pointers without copying strings',
        'strcmp() compares strings',
        'strlen() gets length without recopying',
        'More efficient than array of fixed-size strings',
        'Flexible: Each string can be different length',
        'Common for: Command args, menu options, data processing'
      ],
      output: '--- String Array with Pointers ---\n\nOriginal order:\nStrings in array:\n0: Apple (length: 5)\n1: Banana (length: 6)\n2: Cherry (length: 6)\n3: Date (length: 4)\n4: Elderberry (length: 10)\n\nReversing order...\n\nReversed order:\n0: Elderberry (length: 10)\n1: Date (length: 4)\n2: Cherry (length: 6)\n3: Banana (length: 6)\n4: Apple (length: 5)\n\nFinding string:\nFound \'Cherry\' at index 2'
    }
  ],

  keyPoints: [
    'Arrays decay to pointers to first element in most contexts',
    'arr[i] is equivalent to *(arr + i)',
    'Array size lost when passed to function - pass size parameter',
    'int arr[] in function becomes int *arr',
    'sizeof(arr) in main gives array size, in function gives pointer size',
    'Dynamic arrays use malloc: int *arr = malloc(n * sizeof(int))',
    '2D arrays stored row-major: matrix[i][j] at *(ptr + i*cols + j)',
    'int (*ptr)[cols] is pointer to row, int *ptr is pointer to element',
    'Array of pointers for jagged arrays and string collections',
    'Always free dynamically allocated memory with free()'
  ]
};
