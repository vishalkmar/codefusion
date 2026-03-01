// Chapter 4: Arrays in Functions - Complete Comprehensive Guide
export const chapter4 = {
  id: 'array_functions',
  title: 'Chapter 4: Arrays in Functions - Complete Guide',
  description: 'Master passing arrays to functions, return types, pointer relationships, scope and memory',
  info: `When arrays are used in functions, they behave differently from regular variables. Understanding how arrays interact with functions is crucial for writing modular, reusable code.

**Key Concepts:**
1. **Array Decay**: When passed to a function, arrays decay into pointers to their first element
2. **Pass by Reference**: Arrays are always passed by reference (pointer), not by copy
3. **Size Loss**: Function receives pointer, not size information
4. **Modification**: Changes inside function affect original array
5. **Memory Location**: Original array in caller's scope remains unchanged in location, but values can change

**Important Points:**
- Array name becomes pointer to first element when passed
- Function parameter int arr[] is equivalent to int *arr (pointer)
- Must pass size explicitly - lost during decay
- Function can modify original array (call by reference behavior)
- Multidimensional arrays passed differently than 1D arrays`,

  useCases: [
    { case: 'Sorting Library', example: 'Pass array to qsort() or custom sort function to organize data' },
    { case: 'Statistical Analysis', example: 'Pass array to functions calculating mean, median, standard deviation' },
    { case: 'Image Processing', example: 'Pass pixel array to filters, effects, compression functions' },
    { case: 'Game State Management', example: 'Pass game board arrays to AI/logic functions' },
    { case: 'Data Validation', example: 'Pass arrays to validation functions checking constraints' },
    { case: 'Report Generation', example: 'Pass data arrays to functions that format and display reports' }
  ],

  codeExamples: [
    {
      example: 'Example 1: Passing 1D Array to Function - Basic',
      code: `#include <stdio.h>

// Function to print array
void printArray(int arr[], int size) {
    printf("Array contents: ");
    for (int i = 0; i < size; i++) {
        printf("%d ", arr[i]);
    }
    printf("\\n");
}

int main() {
    int myArray[] = {10, 20, 30, 40, 50};
    int size = 5;
    
    printf("Before calling function:\\n");
    printf("Array address in main: %p\\n", (void*)myArray);
    printf("Array first element: %d\\n\\n", myArray[0]);
    
    // Pass array and size
    printArray(myArray, size);
    
    printf("\\nImportant observations:\\n");
    printf("1. Array name 'myArray' decays to pointer\\n");
    printf("2. Function receives pointer, not whole array\\n");
    printf("3. Must pass size separately\\n");
    printf("4. Only first element address is passed\\n");
    
    return 0;
}`,
      explanation: [
        'Array parameter: int arr[] means pointer to int',
        'arr[] and *arr are equivalent in function parameters',
        'Size parameter required because size information is lost',
        'Array name decays to address of first element',
        'Without size, no way to know array bounds in function',
        'Function receives only pointer, not original array',
        'Any modification affects original array in caller'
      ],
      output: 'Before calling function:\nArray address in main: 0x7ffc1234\nArray first element: 10\n\nArray contents: 10 20 30 40 50\n\nImportant observations:\n1. Array name "myArray" decays to pointer\n2. Function receives pointer, not whole array\n3. Must pass size separately\n4. Only first element address is passed'
    },

    {
      example: 'Example 2: Modifying Array in Function',
      code: `#include <stdio.h>

// Function to modify array - doubles each element
void doubleArray(int arr[], int size) {
    printf("Inside function - modifying array\\n");
    for (int i = 0; i < size; i++) {
        printf("arr[%d]: %d -> ", i, arr[i]);
        arr[i] = arr[i] * 2;
        printf("%d\\n", arr[i]);
    }
}

int main() {
    int myArray[] = {5, 10, 15, 20};
    int size = 4;
    
    printf("Original array:\\n");
    for (int i = 0; i < size; i++) printf("%d ", myArray[i]);
    printf("\\n\\n");
    
    // Call function
    doubleArray(myArray, size);
    
    printf("\\nBack in main - array after function call:\\n");
    for (int i = 0; i < size; i++) printf("%d ", myArray[i]);
    printf("\\n\\n");
    
    printf("Key point: Original array was MODIFIED!\\n");
    printf("This is because array was passed by reference (pointer).\\n");
    
    return 0;
}`,
      explanation: [
        'Arrays passed by reference - changes persist',
        'Function receives pointer to actual array',
        'Modifications in function = modifications to original',
        'No copying occurs - same memory location',
        'Different from passing int or float by value',
        'Designed for efficiency - large arrays not copied',
        'Risk: Unintended modifications possible',
        'Use const qualifier if function shouldn\'t modify'
      ],
      output: 'Original array:\n5 10 15 20\n\nInside function - modifying array\narr[0]: 5 -> 10\narr[1]: 10 -> 20\narr[2]: 15 -> 30\narr[3]: 20 -> 40\n\nBack in main - array after function call:\n10 20 30 40\n\nKey point: Original array was MODIFIED!\nThis is because array was passed by reference (pointer).'
    },

    {
      example: 'Example 3: Array Size Lost - Why We Need Size Parameter',
      code: `#include <stdio.h>

// WRONG: Trying to find array size inside function
void wrongWayFindSize(int arr[]) {
    int size = sizeof(arr) / sizeof(arr[0]);
    printf("Inside function - calculated size: %d\\n", size);
}

// CORRECT: Pass size explicitly
void correctWayPrintArray(int arr[], int size) {
    printf("Inside function - using passed size: %d\\n", size);
    for (int i = 0; i < size; i++) {
        printf("%d ", arr[i]);
    }
    printf("\\n");
}

int main() {
    int myArray[] = {1, 2, 3, 4, 5};
    int actualSize = 5;
    
    printf("In main:\\n");
    printf("Array size via sizeof: %lu\\n", sizeof(myArray) / sizeof(myArray[0]));
    
    printf("\\n--- Wrong Way ---\\n");
    wrongWayFindSize(myArray);
    printf("Result: Got 1 or 2 (size of pointer), not 5!\\n");
    
    printf("\\n--- Correct Way ---\\n");
    correctWayPrintArray(myArray, actualSize);
    
    printf("\\nExplanation:\\n");
    printf("sizeof() in function gives pointer size (typically 8 bytes),\\n");
    printf("not array size. Array decays to pointer, loses size info.\\n");
    
    return 0;
}`,
      explanation: [
        'sizeof(arr) in function gives pointer size, not array size',
        'Array decay loses dimension information',
        'Must pass size as separate parameter always',
        'Common beginner mistake: trying sizeof(arr) in function',
        'Works in main/local scope but not in function scope',
        'Pointer to int is typically 8 bytes (64-bit systems)',
        'Always adopt convention: array, size parameters together',
        'Some APIs use sentinels (like null-terminated strings) as workaround'
      ],
      output: 'In main:\nArray size via sizeof: 5\n\n--- Wrong Way ---\nInside function - calculated size: 1\nResult: Got 1 or 2 (size of pointer), not 5!\n\n--- Correct Way ---\nInside function - using passed size: 5\n1 2 3 4 5\n\nExplanation:\nsizeof() in function gives pointer size (typically 8 bytes),\nnot array size. Array decays to pointer, loses size info.'
    },

    {
      example: 'Example 4: Function Returning Array Element',
      code: `#include <stdio.h>

// Function that calculates and returns max element
int findMax(int arr[], int size) {
    if (size <= 0) return -1; // Error check
    
    int max = arr[0];
    printf("Finding maximum in function:\\n");
    for (int i = 1; i < size; i++) {
        printf("Comparing arr[%d]=%d with current max=%d\\n", i, arr[i], max);
        if (arr[i] > max) {
            max = arr[i];
            printf("  New max: %d\\n", max);
        }
    }
    return max;
}

// Function that returns sum
int sumArray(int arr[], int size) {
    int sum = 0;
    for (int i = 0; i < size; i++) {
        sum += arr[i];
    }
    return sum;
}

int main() {
    int numbers[] = {45, 23, 67, 12, 89, 34};
    int size = 6;
    
    printf("Array: ");
    for (int i = 0; i < size; i++) printf("%d ", numbers[i]);
    printf("\\n\\n");
    
    int maximum = findMax(numbers, size);
    printf("\\nMaximum value returned: %d\\n", maximum);
    
    int total = sumArray(numbers, size);
    printf("Sum of array returned: %d\\n", total);
    
    return 0;
}`,
      explanation: [
        'Functions can return single computed value',
        'Common pattern: Process array, return single result',
        'Return type must match what you\'re returning',
        'int arr[] as parameter, return int result',
        'Cannot return array directly (would decay)',
        'Use return value to get computed results from function',
        'Add error checks (size > 0, etc.)',
        'Clean function design separates concerns'
      ],
      output: 'Array: 45 23 67 12 89 34\n\nFinding maximum in function:\nComparing arr[1]=23 with current max=45\nComparing arr[2]=67 with current max=45\n  New max: 67\nComparing arr[3]=12 with current max=67\nComparing arr[4]=89 with current max=67\n  New max: 89\nComparing arr[5]=34 with current max=89\n\nMaximum value returned: 89\nSum of array returned: 270'
    },

    {
      example: 'Example 5: Function with const Array Parameter',
      code: `#include <stdio.h>

// Function with const - promises not to modify
void displayArray(const int arr[], int size) {
    printf("Array elements: ");
    for (int i = 0; i < size; i++) {
        printf("%d ", arr[i]);
    }
    printf("\\n");
    
    // This would cause COMPILE ERROR:
    // arr[0] = 100;  // Error: assignment of read-only location
}

// Regular function - can modify
void modifyArray(int arr[], int size) {
    for (int i = 0; i < size; i++) {
        arr[i] *= 2;
    }
}

int main() {
    int numbers[] = {10, 20, 30, 40, 50};
    int size = 5;
    
    printf("Original array:\\n");
    displayArray(numbers, size);
    
    printf("\\nAfter modifyArray function:\\n");
    modifyArray(numbers, size);
    displayArray(numbers, size);
    
    printf("\\nBest Practices:\\n");
    printf("1. Use 'const int arr[]' if function only reads\\n");
    printf("2. Omit 'const' if function needs to modify\\n");
    printf("3. Const provides compile-time safety\\n");
    printf("4. Prevents accidental modifications\\n");
    
    return 0;
}`,
      explanation: [
        'const keyword promises no modification',
        'Compiler enforces: attempts to modify cause error',
        'Good practice: use const for read-only functions',
        'Prevents accidental bugs and modifications',
        'Makes code intent clear to other programmers',
        'Library functions use const to indicate safety',
        'const int arr[] = cannot modify through arr pointer',
        'Different from const array (different limitation)'
      ],
      output: 'Original array:\nArray elements: 10 20 30 40 50\n\nAfter modifyArray function:\nArray elements: 20 40 60 80 100\n\nBest Practices:\n1. Use "const int arr[]" if function only reads\n2. Omit "const" if function needs to modify\n3. Const provides compile-time safety\n4. Prevents accidental modifications'
    },

    {
      example: 'Example 6: Passing 2D Array to Function',
      code: `#include <stdio.h>

// For 2D array, must specify column size (rows can be variable)
void print2DArray(int arr[][3], int rows) {
    printf("Printing 2D Array (%d x 3):\\n", rows);
    for (int i = 0; i < rows; i++) {
        for (int j = 0; j < 3; j++) {
            printf("%d ", arr[i][j]);
        }
        printf("\\n");
    }
}

// Function to sum all elements
int sum2DArray(int arr[][3], int rows) {
    int sum = 0;
    for (int i = 0; i < rows; i++) {
        for (int j = 0; j < 3; j++) {
            sum += arr[i][j];
        }
    }
    return sum;
}

int main() {
    int matrix[2][3] = {
        {1, 2, 3},
        {4, 5, 6}
    };
    
    printf("Original matrix:\\n");
    print2DArray(matrix, 2);
    
    int total = sum2DArray(matrix, 2);
    printf("\\nSum of all elements: %d\\n", total);
    
    printf("\\nKey Points:\\n");
    printf("1. Column size MUST be specified: arr[][3]\\n");
    printf("2. Row size can be variable parameter\\n");
    printf("3. Because compiler needs to know column size\\n");
    printf("4. For row-major memory layout calculation\\n");
    
    return 0;
}`,
      explanation: [
        '2D array: First dimension optional, second required',
        'Parameter syntax: int arr[][cols] - cols mandatory',
        'Compiler uses cols to calculate element addresses',
        'Formula: address = base + (row × cols × size) + (col × size)',
        'Only rows can be variable parameter, not cols',
        'Must pass rows as separate parameter (like 1D)',
        'Memory still contiguous - calculated as 1D with offset',
        'Common mistake: int arr[][], int arr[rows][cols]'
      ],
      output: 'Original matrix:\nPrinting 2D Array (2 x 3):\n1 2 3\n4 5 6\n\nSum of all elements: 21\n\nKey Points:\n1. Column size MUST be specified: arr[][3]\n2. Row size can be variable parameter\n3. Because compiler needs to know column size\n4. For row-major memory layout calculation'
    },

    {
      example: 'Example 7: Sorting Array Using Function',
      code: `#include <stdio.h>

// Function to sort array in ascending order (Bubble sort)
void sortArray(int arr[], int size) {
    printf("Sorting array in ascending order...\\n\\n");
    
    for (int i = 0; i < size - 1; i++) {
        for (int j = 0; j < size - i - 1; j++) {
            if (arr[j] > arr[j + 1]) {
                // Swap
                int temp = arr[j];
                arr[j] = arr[j + 1];
                arr[j + 1] = temp;
                
                printf("Swap arr[%d](%d) with arr[%d](%d)\\n", j, arr[j], j+1, arr[j+1]);
            }
        }
        printf("Pass %d complete\\n", i + 1);
    }
}

void printArray(const int arr[], int size) {
    for (int i = 0; i < size; i++) {
        printf("%d ", arr[i]);
    }
    printf("\\n");
}

int main() {
    int numbers[] = {64, 34, 25, 12, 22, 11, 90};
    int size = 7;
    
    printf("Original array: ");
    printArray(numbers, size);
    
    printf("\\n");
    sortArray(numbers, size);
    
    printf("\\nSorted array: ");
    printArray(numbers, size);
    
    return 0;
}`,
      explanation: [
        'Sorting function modifies original array directly',
        'Bubble sort: Compare adjacent, swap if needed',
        'Function void (no return) - modifies array in place',
        'Nested loops: Outer for passes, inner for comparisons',
        'size - i - 1: Optimization - sorted elements don\'t need checking',
        'Demonstrates pass-by-reference practical use',
        'Original array gets sorted, returns control to caller',
        'Extendable to other sorting algorithms'
      ],
      output: 'Original array: 64 34 25 12 22 11 90\n\nSorting array in ascending order...\n\nSwap arr[0](34) with arr[1](64)\nSwap arr[1](25) with arr[2](34)\nPass 1 complete\n... (multiple swaps)\nPass 6 complete\n\nSorted array: 11 12 22 25 34 64 90'
    },

    {
      example: 'Example 8: Function Returning Pointer to Array Element',
      code: `#include <stdio.h>

// Function returning pointer to element
int* findElement(int arr[], int size, int target) {
    printf("Searching for %d in array...\\n", target);
    
    for (int i = 0; i < size; i++) {
        if (arr[i] == target) {
            printf("Found at index %d\\n", i);
            return &arr[i];  // Return address of element
        }
    }
    
    printf("Not found\\n");
    return NULL;  // Return NULL if not found
}

int main() {
    int numbers[] = {10, 20, 30, 40, 50};
    int size = 5;
    
    printf("Array: ");
    for (int i = 0; i < size; i++) printf("%d ", numbers[i]);
    printf("\\n\\n");
    
    int *ptr = findElement(numbers, size, 30);
    
    if (ptr != NULL) {
        printf("Value at pointer: %d\\n", *ptr);
        printf("Address: %p\\n", (void*)ptr);
        
        printf("\\nModifying through pointer...\\n");
        *ptr = 999;
        
        printf("After modification:\\n");
        for (int i = 0; i < size; i++) printf("%d ", numbers[i]);
        printf("\\n");
    }
    
    return 0;
}`,
      explanation: [
        'Function can return pointer to array element',
        'Return type int* for pointer to int',
        'Return address &arr[i] not value',
        'NULL indicates not found/error condition',
        'Dereference returned pointer: *ptr',
        'Can modify original array through returned pointer',
        'Useful for advanced data structure operations',
        'Be careful with pointer lifetime and scope'
      ],
      output: 'Array: 10 20 30 40 50\n\nSearching for 30 in array...\nFound at index 2\nValue at pointer: 30\nAddress: 0x7ffd1234\n\nModifying through pointer...\nAfter modification:\n10 20 999 40 50'
    },

    {
      example: 'Example 9: Array of Pointers vs Pointer to Array',
      code: `#include <stdio.h>

int main() {
    int arr[] = {10, 20, 30, 40};
    
    printf("Understanding pointer differences:\\n\\n");
    
    // Pointer to int (points to single element)
    int *ptr1 = arr;
    printf("int *ptr1 = arr;\\n");
    printf("ptr1: %p (points to first element)\\n", (void*)ptr1);
    printf("*ptr1: %d\\n", *ptr1);
    printf("ptr1 + 1: %p (next int address)\\n", (void*)(ptr1 + 1));
    printf("*(ptr1 + 1): %d\\n\\n", *(ptr1 + 1));
    
    // Pointer to array (points to whole array)
    int (*ptr2)[4] = &arr;  // Pointer to array of 4 ints
    printf("int (*ptr2)[4] = &arr;\\n");
    printf("ptr2: %p (points to whole array)\\n", (void*)ptr2);
    printf("(*ptr2)[0]: %d\\n", (*ptr2)[0]);
    printf("ptr2 + 1: increments by array size\\n");
    printf("ptrdiff (difference):\\n");
    printf("ptr1 + 1 = %p (next byte based on int size)\\n", (void*)(ptr1 + 1));
    printf("ptr2 + 1 = %p (next byte based on array size)\\n", (void*)(ptr2 + 1));
    
    return 0;
}`,
      explanation: [
        'int *ptr: Points to single int element',
        'int (*ptr)[n]: Points to entire array of n ints',
        'Pointer arithmetic differs between them',
        'int *ptr + 1: Moves by sizeof(int)',
        'int (*ptr)[n] + 1: Moves by sizeof(int)*n',
        '&arr: Address of whole array',
        'arr: Decays to pointer to first element',
        '&arr and arr have same value but different types'
      ],
      output: 'Understanding pointer differences:\n\nint *ptr1 = arr;\nptr1: 0x7ffc1234 (points to first element)\n*ptr1: 10\nptr1 + 1: 0x7ffc1238 (next int address)\n*(ptr1 + 1): 20\n\nint (*ptr2)[4] = &arr;\nptr2: 0x7ffc1234 (points to whole array)\n(*ptr2)[0]: 10\nptr2 + 1: increments by array size\nptrdiff (difference):\nptr1 + 1 = 0x7ffc1238 (next byte based on int size)\nptr2 + 1 = 0x7ffc1248 (next byte based on array size)'
    },

    {
      example: 'Example 10: Practical - Statistical Analysis Functions',
      code: `#include <stdio.h>
#include <math.h>

// Calculate average
float average(int arr[], int size) {
    if (size <= 0) return 0;
    float sum = 0;
    for (int i = 0; i < size; i++) sum += arr[i];
    return sum / size;
}

// Calculate variance
float variance(int arr[], int size) {
    if (size <= 0) return 0;
    float avg = average(arr, size);
    float sum = 0;
    for (int i = 0; i < size; i++) {
        float diff = arr[i] - avg;
        sum += diff * diff;
    }
    return sum / size;
}

// Analyze array
void analyzeArray(int arr[], int size) {
    printf("Array: ");
    for (int i = 0; i < size; i++) printf("%d ", arr[i]);
    printf("\\n\\n");
    
    int min = arr[0], max = arr[0];
    for (int i = 1; i < size; i++) {
        if (arr[i] < min) min = arr[i];
        if (arr[i] > max) max = arr[i];
    }
    
    float avg = average(arr, size);
    float var = variance(arr, size);
    float std = sqrt(var);
    
    printf("Statistics:\\n");
    printf("Min: %d\\n", min);
    printf("Max: %d\\n", max);
    printf("Average: %.2f\\n", avg);
    printf("Variance: %.2f\\n", var);
    printf("Standard Deviation: %.2f\\n", std);
}

int main() {
    int scores[] = {75, 82, 68, 90, 76, 88, 92};
    int size = 7;
    
    analyzeArray(scores, size);
    
    return 0;
}`,
      explanation: [
        'Multiple helper functions process same array',
        'Each function has specific responsibility',
        'average() calculates mean',
        'variance() uses average function internally',
        'Modular design: Functions can call functions',
        'Pass array once, use multiple times',
        'Good practice: Single responsibility per function',
        'Composition: Combine simple functions for complex analysis'
      ],
      output: 'Array: 75 82 68 90 76 88 92\n\nStatistics:\nMin: 68\nMax: 92\nAverage: 81.57\nVariance: 77.39\nStandard Deviation: 8.80'
    }
  ],

  keyPoints: [
    'Arrays decay to pointers when passed to functions',
    'Array parameter int arr[] is equivalent to int *arr',
    'Size information is lost - must pass size explicitly',
    'Arrays passed by reference - modifications affect original',
    'For 2D arrays, column size must be specified in parameter',
    'Use const for read-only array parameters',
    'Cannot directly return arrays - return pointers or computed values',
    'Pointer arithmetic differs: int *p vs int (*p)[n]',
    'Always check for NULL when returning pointers',
    'Design functions with clear pre/post conditions for arrays'
  ]
};
