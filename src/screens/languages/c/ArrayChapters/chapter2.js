// Chapter 2: 1D Arrays - Complete Comprehensive Guide
export const chapter2 = {
  id: 'array_1d',
  title: 'Chapter 2: 1D Arrays - Complete Guide',
  description: 'Comprehensive 1D array operations: creation, reading, searching, sorting with 10 code examples',
  info: `1D (One-Dimensional) Arrays are linear data structures that store multiple elements of the same type in sequence. A 1D array is the most basic form of array and is fundamental to understanding more complex data structures.

**1D Array Basics:**
A 1D array is declared as: int arr[n]; where n is the size (number of elements)
- Fixed size at compile time
- Elements accessed sequentially using single index
- Memory allocated contiguously
- Foundation for understanding 2D and higher-dimensional arrays

**Key Operations on 1D Arrays:**
1. **Creation/Declaration**: Allocating space for elements
2. **Reading/Input**: Getting data from user or file
3. **Searching**: Finding specific elements (Linear Search, Binary Search)
4. **Sorting**: Arranging elements in order (Bubble Sort, Quick Sort, etc.)
5. **Traversal**: Visiting each element
6. **Modification**: Updating element values
7. **Display**: Printing array contents

This chapter covers all these operations with detailed examples and explanations.`,

  useCases: [
    { case: 'Student Marks Storage', example: 'Store marks of 50 students, find highest, lowest, average, pass/fail count' },
    { case: 'Temperature Records', example: 'Daily temperature readings for weather forecasting and analysis' },
    { case: 'Search Results', example: 'Store and sort search results by relevance in search engines' },
    { case: 'Bank Transactions', example: 'Sort transaction history by date or amount' },
    { case: 'Product Ratings', example: 'Collect and sort customer ratings for products' },
    { case: 'Time Series Data', example: 'Stock prices over time, sensor readings, data logging' }
  ],

  sections: [
    {
      sectionTitle: 'Understanding 1D Array Memory',
      sectionDescription: 'How 1D arrays are stored in memory and how accessing works',
      content: 'When you declare int arr[5], memory layout is:\nAddress: 1000  1004  1008  1012  1016\nValue:   [10] [20] [30] [40] [50]\nIndex:    0    1    2    3    4\n\nEach integer takes 4 bytes, so arr[i] memory address = base_address + (i * 4)\nThis enables O(1) constant time access to any element.'
    },
    {
      sectionTitle: 'Array vs Other Structures',
      sectionDescription: 'Why 1D arrays are preferred for certain tasks',
      content: 'Arrays: Fast access O(1), but fixed size\nLinked Lists: Dynamic size, but slower access O(n)\nQueues/Stacks: Special ordering, built on arrays\nChoice depends on operation frequency and memory constraints'
    }
  ],

  codeExamples: [
    {
      example: 'Example 1: Creating and Initializing 1D Array',
      code: `#include <stdio.h>

int main() {
    // Method 1: Static declaration with initialization
    int arr1[5] = {10, 20, 30, 40, 50};
    
    // Method 2: Declaration without initialization
    int arr2[5];
    
    // Method 3: Partial initialization (rest are 0)
    int arr3[5] = {5, 10};
    
    // Method 4: Size deduced from initialization
    int arr4[] = {100, 200, 300};
    
    printf("Method 1 - Full initialization:\\n");
    for (int i = 0; i < 5; i++) printf("%d ", arr1[i]);
    printf("\\n");
    
    printf("Method 3 - Partial initialization:\\n");
    for (int i = 0; i < 5; i++) printf("%d ", arr3[i]);
    printf("\\n");
    
    printf("Method 4 - Size deduced (size=%zu):\\n", sizeof(arr4)/sizeof(arr4[0]));
    for (int i = 0; i < 3; i++) printf("%d ", arr4[i]);
    printf("\\n");
    
    return 0;
}`,
      explanation: [
        'Static initialization: Provide all values at declaration',
        'Partial initialization: Uninitialized elements become 0',
        'Size deduction: Compiler counts elements automatically',
        'No initialization: Elements contain garbage values (avoid!)',
        'Always initialize arrays to avoid undefined behavior',
        'sizeof(arr)/sizeof(arr[0]) gives array size only in same scope'
      ],
      output: 'Method 1 - Full initialization:\n10 20 30 40 50\nMethod 3 - Partial initialization:\n5 10 0 0 0\nMethod 4 - Size deduced (size=3):\n100 200 300'
    },

    {
      example: 'Example 2: Reading Array Input from User',
      code: `#include <stdio.h>

int main() {
    int n;
    printf("Enter number of elements: ");
    scanf("%d", &n);
    
    int arr[100]; // Use large fixed size instead of VLA
    
    printf("Enter %d elements:\\n", n);
    for (int i = 0; i < n; i++) {
        printf("arr[%d] = ", i);
        scanf("%d", &arr[i]);
    }
    
    printf("\\nYour array: ");
    for (int i = 0; i < n; i++) {
        printf("%d ", arr[i]);
    }
    printf("\\n");
    
    return 0;
}`,
      explanation: [
        'Read size n from user first',
        'Use loop to read each element one by one',
        '&arr[i] gets address of element for scanf',
        'First loop: Reading phase',
        'Second loop: Display what was entered',
        'Always validate that n doesn\'t exceed array size'
      ],
      output: 'Enter number of elements: 5\nEnter 5 elements:\narr[0] = 10\narr[1] = 20\narr[2] = 30\narr[3] = 40\narr[4] = 50\n\nYour array: 10 20 30 40 50'
    },

    {
      example: 'Example 3: Linear Search - Finding Element',
      code: `#include <stdio.h>

int main() {
    int arr[] = {5, 2, 8, 1, 9, 3, 7};
    int size = 7;
    int target = 8;
    
    printf("Array: ");
    for (int i = 0; i < size; i++) printf("%d ", arr[i]);
    printf("\\n");
    printf("Searching for: %d\\n", target);
    
    int found = -1;
    printf("\\nTraversing array:\\n");
    for (int i = 0; i < size; i++) {
        printf("Checking index %d: arr[%d] = %d ", i, i, arr[i]);
        if (arr[i] == target) {
            printf("✓ FOUND!\\n");
            found = i;
            break;
        } else {
            printf("(not match)\\n");
        }
    }
    
    if (found != -1) {
        printf("\\nElement found at index: %d\\n", found);
    } else {
        printf("\\nElement not found in array\\n");
    }
    
    return 0;
}`,
      explanation: [
        'Linear Search: Check each element sequentially',
        'Best Case: Element at first position (O(1))',
        'Worst Case: Element not found (O(n))',
        'Average Case: Element in middle (O(n/2))',
        'found = -1 indicates not found initially',
        'break statement exits loop when found',
        'Works on both sorted and unsorted arrays'
      ],
      output: 'Array: 5 2 8 1 9 3 7\nSearching for: 8\n\nTraversing array:\nChecking index 0: arr[0] = 5 (not match)\nChecking index 1: arr[1] = 2 (not match)\nChecking index 2: arr[2] = 8 ✓ FOUND!\n\nElement found at index: 2'
    },

    {
      example: 'Example 4: Binary Search - Fast Search in Sorted Array',
      code: `#include <stdio.h>

int main() {
    int arr[] = {1, 3, 5, 7, 9, 11, 13, 15, 17};
    int size = 9;
    int target = 7;
    
    printf("Sorted Array: ");
    for (int i = 0; i < size; i++) printf("%d ", arr[i]);
    printf("\\nSearching for: %d\\n", target);
    
    int left = 0, right = size - 1;
    int found = -1;
    printf("\\nBinary Search Steps:\\n");
    
    while (left <= right) {
        int mid = (left + right) / 2;
        printf("Left=%d, Right=%d, Mid=%d, arr[Mid]=%d\\n", left, right, mid, arr[mid]);
        
        if (arr[mid] == target) {
            found = mid;
            printf("✓ FOUND!\\n");
            break;
        } else if (arr[mid] < target) {
            printf("  %d < %d, search right half\\n", arr[mid], target);
            left = mid + 1;
        } else {
            printf("  %d > %d, search left half\\n", arr[mid], target);
            right = mid - 1;
        }
    }
    
    if (found != -1) {
        printf("\\nElement found at index: %d\\n", found);
    } else {
        printf("\\nElement not found\\n");
    }
    
    return 0;
}`,
      explanation: [
        'Binary Search: Divide and conquer approach',
        'Works ONLY on sorted arrays',
        'Time Complexity: O(log n) - very fast',
        'Start with left = 0, right = size - 1',
        'Calculate mid and compare with target',
        'Eliminate half of remaining elements each iteration',
        'Much faster than linear search for large arrays',
        'Requires array to be sorted first'
      ],
      output: 'Sorted Array: 1 3 5 7 9 11 13 15 17\nSearching for: 7\n\nBinary Search Steps:\nLeft=0, Right=8, Mid=4, arr[Mid]=9\n  9 > 7, search left half\nLeft=0, Right=3, Mid=1, arr[Mid]=3\n  3 < 7, search right half\nLeft=2, Right=3, Mid=2, arr[Mid]=5\n  5 < 7, search right half\nLeft=3, Right=3, Mid=3, arr[Mid]=7\n✓ FOUND!\n\nElement found at index: 3'
    },

    {
      example: 'Example 5: Bubble Sort - Ascending Order',
      code: `#include <stdio.h>

int main() {
    int arr[] = {5, 2, 8, 1, 9};
    int size = 5;
    
    printf("Original array: ");
    for (int i = 0; i < size; i++) printf("%d ", arr[i]);
    printf("\\n\\n");
    
    // Bubble Sort
    for (int i = 0; i < size - 1; i++) {
        printf("Pass %d: ", i + 1);
        for (int j = 0; j < size - i - 1; j++) {
            if (arr[j] > arr[j + 1]) {
                // Swap
                int temp = arr[j];
                arr[j] = arr[j + 1];
                arr[j + 1] = temp;
                printf("(swap %d,%d) ", arr[j], arr[j + 1]);
            }
        }
        printf("-> ");
        for (int k = 0; k < size; k++) printf("%d ", arr[k]);
        printf("\\n");
    }
    
    printf("\\nSorted array: ");
    for (int i = 0; i < size; i++) printf("%d ", arr[i]);
    printf("\\n");
    
    return 0;
}`,
      explanation: [
        'Bubble Sort: Compare adjacent elements',
        'Swap if left element > right element',
        'Larger elements "bubble" to end each pass',
        'Outer loop: Number of passes (i from 0 to n-2)',
        'Inner loop: Compare and swap adjacent pairs',
        'Time Complexity: O(n²)',
        'Simple but inefficient for large arrays',
        'Good for learning and small datasets'
      ],
      output: 'Original array: 5 2 8 1 9\n\nPass 1: (swap 5,2) (swap 8,1) (swap 9,8) -> 2 5 1 8 9\nPass 2: (swap 5,1) (swap 8,2) -> 2 1 5 8 9\nPass 3: (swap 2,1) -> 1 2 5 8 9\nPass 4: -> 1 2 5 8 9\n\nSorted array: 1 2 5 8 9'
    },

    {
      example: 'Example 6: Real-World - Find Maximum and Minimum',
      code: `#include <stdio.h>

int main() {
    int arr[] = {45, 23, 67, 12, 89, 34, 56};
    int size = 7;
    
    printf("Array: ");
    for (int i = 0; i < size; i++) printf("%d ", arr[i]);
    printf("\\n");
    
    int max = arr[0];
    int min = arr[0];
    int maxIndex = 0, minIndex = 0;
    
    printf("\\nFinding Max and Min:\\n");
    for (int i = 1; i < size; i++) {
        printf("Comparing arr[%d] = %d\\n", i, arr[i]);
        
        if (arr[i] > max) {
            printf("  %d > %d (new max)\\n", arr[i], max);
            max = arr[i];
            maxIndex = i;
        }
        if (arr[i] < min) {
            printf("  %d < %d (new min)\\n", arr[i], min);
            min = arr[i];
            minIndex = i;
        }
    }
    
    printf("\\nMaximum: %d (at index %d)\\n", max, maxIndex);
    printf("Minimum: %d (at index %d)\\n", min, minIndex);
    
    return 0;
}`,
      explanation: [
        'Initialize max and min with first element',
        'Traverse from second element (index 1)',
        'Update max if current element greater',
        'Update min if current element smaller',
        'Time Complexity: O(n) - single pass',
        'Also track indices for knowing position',
        'Simple but very useful operation',
        'Works with any numeric array'
      ],
      output: 'Array: 45 23 67 12 89 34 56\n\nFinding Max and Min:\nComparing arr[1] = 23\nComparing arr[2] = 67\n  67 > 45 (new max)\nComparing arr[3] = 12\n  12 < 23 (new min)\nComparing arr[4] = 89\n  89 > 67 (new max)\nComparing arr[5] = 34\nComparing arr[6] = 56\n\nMaximum: 89 (at index 4)\nMinimum: 12 (at index 3)'
    },

    {
      example: 'Example 7: Calculate Sum and Average',
      code: `#include <stdio.h>

int main() {
    float arr[] = {12.5, 23.4, 34.6, 45.2, 56.8};
    int size = 5;
    
    printf("Scores: ");
    for (int i = 0; i < size; i++) printf("%.1f ", arr[i]);
    printf("\\n\\n");
    
    float sum = 0;
    printf("Calculation process:\\n");
    for (int i = 0; i < size; i++) {
        sum += arr[i]; // sum = sum + arr[i]
        printf("After adding arr[%d] (%.1f): sum = %.1f\\n", i, arr[i], sum);
    }
    
    float average = sum / size;
    
    printf("\\nTotal Sum: %.1f\\n", sum);
    printf("Number of elements: %d\\n", size);
    printf("Average: %.1f / %d = %.2f\\n", sum, size, average);
    
    // Count elements above average
    int count = 0;
    printf("\\nElements above average (%.2f):\\n", average);
    for (int i = 0; i < size; i++) {
        if (arr[i] > average) {
            printf("  arr[%d] = %.1f\\n", i, arr[i]);
            count++;
        }
    }
    printf("Count: %d\\n", count);
    
    return 0;
}`,
      explanation: [
        'Sum: Add all elements using loop and += operator',
        'Average: Total sum divided by number of elements',
        'Use += for accumulation (sum += arr[i])',
        'First pass: Calculate sum',
        'Second pass: Compare each element with average',
        'Time Complexity: O(n)',
        'Useful for statistics and analysis',
        'Handle float vs int carefully in calculations'
      ],
      output: 'Scores: 12.5 23.4 34.6 45.2 56.8\n\nCalculation process:\nAfter adding arr[0] (12.5): sum = 12.5\nAfter adding arr[1] (23.4): sum = 35.9\nAfter adding arr[2] (34.6): sum = 70.5\nAfter adding arr[3] (45.2): sum = 115.7\nAfter adding arr[4] (56.8): sum = 172.5\n\nTotal Sum: 172.5\nNumber of elements: 5\nAverage: 172.5 / 5 = 34.50\n\nElements above average (34.50):\n  arr[2] = 34.6\n  arr[3] = 45.2\n  arr[4] = 56.8\nCount: 3'
    },

    {
      example: 'Example 8: Reverse Array',
      code: `#include <stdio.h>

int main() {
    int arr[] = {10, 20, 30, 40, 50, 60, 70};
    int size = 7;
    
    printf("Original array: ");
    for (int i = 0; i < size; i++) printf("%d ", arr[i]);
    printf("\\n\\n");
    
    printf("Reversing process:\\n");
    int left = 0, right = size - 1;
    
    while (left < right) {
        printf("Swap arr[%d](%d) with arr[%d](%d) -> ", 
               left, arr[left], right, arr[right]);
        
        // Swap
        int temp = arr[left];
        arr[left] = arr[right];
        arr[right] = temp;
        
        printf("Array: ");
        for (int i = 0; i < size; i++) printf("%d ", arr[i]);
        printf("\\n");
        
        left++;
        right--;
    }
    
    printf("\\nFinal reversed array: ");
    for (int i = 0; i < size; i++) printf("%d ", arr[i]);
    printf("\\n");
    
    return 0;
}`,
      explanation: [
        'Two pointer approach: left starts at 0, right at size-1',
        'Swap elements at left and right',
        'Move left forward, right backward',
        'Continue until left >= right',
        'Time Complexity: O(n/2) = O(n)',
        'Space Complexity: O(1) - no extra space needed',
        'Alternative: Build new array in reverse order (O(n) space)',
        'Useful for palindrome checking, algorithm applications'
      ],
      output: 'Original array: 10 20 30 40 50 60 70\n\nReversing process:\nSwap arr[0](10) with arr[6](70) -> Array: 70 20 30 40 50 60 10\nSwap arr[1](20) with arr[5](60) -> Array: 70 60 30 40 50 20 10\nSwap arr[2](30) with arr[4](50) -> Array: 70 60 50 40 30 20 10\n\nFinal reversed array: 70 60 50 40 30 20 10'
    },

    {
      example: 'Example 9: Counting Occurrences of Elements',
      code: `#include <stdio.h>

int main() {
    int arr[] = {1, 2, 2, 3, 3, 3, 4, 4, 4, 4, 5};
    int size = 11;
    
    printf("Array: ");
    for (int i = 0; i < size; i++) printf("%d ", arr[i]);
    printf("\\n\\n");
    
    int frequency[10] = {0}; // Array to store count
    
    printf("Counting occurrences:\\n");
    for (int i = 0; i < size; i++) {
        int element = arr[i];
        frequency[element]++;
        printf("arr[%d] = %d, frequency[%d]++\\n", i, element, element);
    }
    
    printf("\\nFrequency result:\\n");
    for (int i = 1; i <= 5; i++) {
        if (frequency[i] > 0) {
            printf("Element %d appears %d time(s)\\n", i, frequency[i]);
        }
    }
    
    return 0;
}`,
      explanation: [
        'Create frequency array initialized to 0',
        'Iterate through main array',
        'For each element, increment its frequency count',
        'frequency[element]++ increments count for that element',
        'Time Complexity: O(n)',
        'Space Complexity: O(max_element)',
        'Useful for statistical analysis',
        'Works for counting any type of data occurrence'
      ],
      output: 'Array: 1 2 2 3 3 3 4 4 4 4 5\n\nCounting occurrences:\narr[0] = 1, frequency[1]++\narr[1] = 2, frequency[2]++\narr[2] = 2, frequency[2]++\narr[3] = 3, frequency[3]++\narr[4] = 3, frequency[3]++\narr[5] = 3, frequency[3]++\narr[6] = 4, frequency[4]++\narr[7] = 4, frequency[4]++\narr[8] = 4, frequency[4]++\narr[9] = 4, frequency[4]++\narr[10] = 5, frequency[5]++\n\nFrequency result:\nElement 1 appears 1 time(s)\nElement 2 appears 2 time(s)\nElement 3 appears 3 time(s)\nElement 4 appears 4 time(s)\nElement 5 appears 1 time(s)'
    },

    {
      example: 'Example 10: Remove Duplicates from Array',
      code: `#include <stdio.h>

int main() {
    int arr[] = {1, 2, 2, 3, 3, 3, 4, 5, 5};
    int size = 9;
    
    printf("Original array: ");
    for (int i = 0; i < size; i++) printf("%d ", arr[i]);
    printf("\\n");
    printf("Size: %d\\n\\n", size);
    
    // First, sort if needed (assumption: sorted array)
    printf("Assuming array is sorted...\\n\\nRemoving duplicates:\\n");
    
    int j = 0; // Position for unique elements
    
    for (int i = 1; i < size; i++) {
        printf("Checking arr[%d]=%d with arr[%d]=%d: ", i, arr[i], j, arr[j]);
        
        if (arr[i] != arr[j]) {
            j++;
            arr[j] = arr[i];
            printf("Different! arr[%d] = %d\\n", j, arr[j]);
        } else {
            printf("Duplicate, skip\\n");
        }
    }
    
    int newSize = j + 1;
    
    printf("\\nArray after removing duplicates: ");
    for (int i = 0; i < newSize; i++) printf("%d ", arr[i]);
    printf("\\n");
    printf("New size: %d (removed %d duplicates)\\n", newSize, size - newSize);
    
    return 0;
}`,
      explanation: [
        'Works on sorted arrays efficiently',
        'Use two pointers: i for iteration, j for unique position',
        'Compare current with previous element',
        'If different, move it to next unique position',
        'Time Complexity: O(n)',
        'Space Complexity: O(1) - in-place modification',
        'Original array gets modified',
        'New size is j + 1',
        'Useful for data cleaning and deduplication'
      ],
      output: 'Original array: 1 2 2 3 3 3 4 5 5\nSize: 9\n\nAssuming array is sorted...\n\nRemoving duplicates:\nChecking arr[1]=2 with arr[0]=1: Different! arr[1] = 2\nChecking arr[2]=2 with arr[1]=2: Duplicate, skip\nChecking arr[3]=3 with arr[1]=2: Different! arr[2] = 3\nChecking arr[4]=3 with arr[2]=3: Duplicate, skip\nChecking arr[5]=3 with arr[2]=3: Duplicate, skip\nChecking arr[6]=4 with arr[2]=3: Different! arr[3] = 4\nChecking arr[7]=5 with arr[3]=4: Different! arr[4] = 5\nChecking arr[8]=5 with arr[4]=5: Duplicate, skip\n\nArray after removing duplicates: 1 2 3 4 5\nNew size: 5 (removed 4 duplicates)'
    }
  ],

  keyPoints: [
    '1D arrays store elements linearly in contiguous memory',
    'Linear Search: O(n) time, works on both sorted and unsorted',
    'Binary Search: O(log n) time, requires sorted array',
    'Finding Min/Max: O(n) time with single pass',
    'Sorting transforms unsorted array to ordered form',
    'Use loops to traverse and process all elements',
    'Understand when to use which search algorithm',
    'Practice with real-world problem solving'
  ]
};
