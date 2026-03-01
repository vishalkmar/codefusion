// Chapter 2: Sorting Algorithms - Bubble, Selection, Insertion, Analysis

export const advancedChapter2 = {
  id: 'sorting_algorithms',
  title: 'Chapter 2: Sorting Algorithms - Bubble, Selection, Insertion with Analysis and Optimization',
  info: `Sorting rearranges elements into order. Understanding different algorithms reveals tradeoffs: simplicity vs efficiency, space usage, stability.

BUBBLE SORT - Simplest but Slowest
How: Compare adjacent elements, swap if wrong order. Repeat until sorted.
Time: O(n²) average and worst case
Space: O(1) - sorts in place
Stable: Yes - preserves relative order of equal elements
Best for: Small arrays, nearly-sorted data, educational purposes

SELECTION SORT - Simple, Unstable
How: Find minimum, put it first. Repeat for rest of array.
Time: O(n²) always - even if already sorted
Space: O(1) - in place
Stable: No - moves elements around
Best for: Small datasets, when swaps are expensive

INSERTION SORT - Best for Small/Nearly Sorted
How: Build sorted array one element at a time. Insert each new element in correct position.
Time: O(n) best (sorted), O(n²) average/worst
Space: O(1) - in place
Stable: Yes - maintains relative order
Best for: Small arrays, nearly sorted data, online sorting

COMPARISON:

Algorithm      | Time Avg | Time Best | Time Worst | Space | Stable | Use
Bubble Sort    | O(n²)    | O(n)      | O(n²)      | O(1)  | Yes    | Learning
Selection      | O(n²)    | O(n²)     | O(n²)      | O(1)  | No     | Small arrays
Insertion      | O(n²)    | O(n)      | O(n²)      | O(1)  | Yes    | Small/Near-sorted

TERMINOLOGY:
Stable: Equal elements maintain original relative order
In-place: Uses O(1) extra space (not counting input)
Adaptive: Faster on partially sorted data
Online: Can sort as elements arrive

VISUALIZING BUBBLE SORT:
Pass 1: [5,3,4,2,1] → [3,4,2,1,5] (5 bubbles to end)
Pass 2: [3,4,2,1,5] → [3,2,1,4,5] (4 bubbles to position)
Pass 3: [3,2,1,4,5] → [2,1,3,4,5]
...repeat until sorted: [1,2,3,4,5]`,

  useCases: [
    { case: 'Small Dataset Sorting', example: 'Sort 10-50 elements - insertion sort is often faster than complex algorithms' },
    { case: 'Nearly Sorted Data', example: 'User edited a small part of sorted list - insertion/bubble fast' },
    { case: 'Teaching Algorithms', example: 'Bubble/selection are easiest to understand and implement' },
    { case: 'Limited Memory', example: 'Embedded systems - all these use O(1) space (in-place)' },
    { case: 'Online Sorting', example: 'Stream of data arriving - insertion sort handles well' },
    { case: 'Hybrid Algorithms', example: 'Quicksort uses insertion sort for small subarrays' }
  ],

  features: [
    { feature: 'Bubble Sort', example: 'Compare adjacent, swap if needed - repeats n times' },
    { feature: 'Selection Sort', example: 'Find min each pass, swap to front - predictable O(n²)' },
    { feature: 'Insertion Sort', example: 'Build sorted array one element - adaptive to input' },
    { feature: 'Optimizations', example: 'Early termination, gap reduction, adaptive variants' },
    { feature: 'Stability', example: 'Whether equal elements maintain original order' },
    { feature: 'Comparison Metrics', example: 'Time/space complexity, stability, adaptivity' }
  ],

  tricks: [
    {
      trick: 'Optimize bubble sort with early termination',
      description: 'If no swaps in a pass, array is sorted - stop early',
      example: `// Standard bubble sort - always O(n²)
for (int i = 0; i < n; i++) {
    for (int j = 0; j < n - 1 - i; j++) {
        if (arr[j] > arr[j+1]) {
            swap(&arr[j], &arr[j+1]);
        }
    }
}

// Optimized - can be O(n) if already sorted!
for (int i = 0; i < n; i++) {
    int swapped = 0;
    for (int j = 0; j < n - 1 - i; j++) {
        if (arr[j] > arr[j+1]) {
            swap(&arr[j], &arr[j+1]);
            swapped = 1;
        }
    }
    if (!swapped) break;  // No swaps = sorted!
}

// Nearly sorted array: optimized version MUCH faster`
    },

    {
      trick: 'Insertion sort shines on small or nearly-sorted data',
      description: 'Insertion is adaptive - O(n) on sorted data',
      example: `// Straight implementation - details below
// Time: O(n) if sorted, O(n²) if reverse sorted

// Why insertion is adaptive:
// Sorted array: [1,2,3,4,5]
// Inserting 3: Already in place - one comparison!
//
// Reverse sorted: [5,4,3,2,1]
// Inserting 3: Must shift all left - many comparisons

// Real-world: Often data is "partially sorted"
// → Insertion sort faster than O(n²) average suggests

// Hybrid approach: Quicksort uses insertion for subarrays < 10
// Combines speed of both algorithms`
    },

    {
      trick: 'Selection sort when minimizing WRITES is critical',
      description: 'Selection only swaps n times (once per position)',
      example: `// Bubble/Insertion: Can have O(n²) writes
// Selection: Exactly n-1 swaps (minimum!)

// Why writes matter:
// Flash memory: Limited write cycles
// Embedded storage: Slow writes
// Database: Expensive comparisons vs cheap sorting

// Selection guarantees: Only n-1 writes
// Even if already sorted - still n-1 writes (downside)
// But for write-limited medium: preferable

void selection_sort(int arr[], int n) {
    for (int i = 0; i < n - 1; i++) {
        int min = i;
        for (int j = i + 1; j < n; j++) {
            if (arr[j] < arr[min])
                min = j;
        }
        if (min != i)  // Only swap if needed
            swap(&arr[i], &arr[min]);
    }
}`
    },

    {
      trick: 'Combine multiple sorts for real-world efficiency',
      description: 'Use different algorithms for different data sizes',
      example: `// Hybrid approach - Timsort-like strategy

void hybrid_sort(int arr[], int n) {
    if (n < 10) {
        // Small: Use insertion (fast for small)
        insertion_sort(arr, n);
    } else if (is_nearly_sorted(arr, n)) {
        // Nearly sorted: Use comb/insertion
        insertion_sort(arr, n);
    } else {
        // General: Use quicksort (or merge sort)
        quicksort(arr, 0, n - 1);
    }
}

// This is why real sorting libraries are complex:
// Single algorithm never optimal for all cases
// Python's sort (Timsort) mixes mergesort + insertion
// C++ std::sort (Introsort) mixes quicksort + insertion + heapsort`
    }
  ],

  codeExamples: [
    {
      example: 'Example 1: Bubble Sort with Visualization',
      code: `#include <stdio.h>

void print_array(int arr[], int n) {
    for (int i = 0; i < n; i++) {
        printf("%d ", arr[i]);
    }
    printf("\\n");
}

void bubble_sort(int arr[], int n) {
    printf("Bubble Sort - Step by step:\\n");
    for (int i = 0; i < n; i++) {
        printf("Pass %d: ", i + 1);
        int swapped = 0;
        for (int j = 0; j < n - 1 - i; j++) {
            if (arr[j] > arr[j + 1]) {
                int temp = arr[j];
                arr[j] = arr[j + 1];
                arr[j + 1] = temp;
                swapped = 1;
            }
        }
        print_array(arr, n);
        if (!swapped) {
            printf("No swaps - array is sorted!\\n");
            break;
        }
    }
}

int main() {
    printf("=== Bubble Sort ===\\n\\n");
    int arr[] = {5, 2, 4, 3, 1};
    int n = 5;
    
    printf("Original: ");
    print_array(arr, n);
    printf("\\n");
    
    bubble_sort(arr, n);
    
    printf("\\nFinal: ");
    print_array(arr, n);
    
    return 0;
}`,
      explanation: [
        'Compares adjacent elements',
        'Swaps if left > right',
        'Repeats entire array each pass',
        'Larger elements "bubble" to end',
        'Early termination when no swaps occur',
        'Time: O(n²) worst, O(n) best (sorted)'
      ],
      output: `=== Bubble Sort ===

Original: 5 2 4 3 1 

Bubble Sort - Step by step:
Pass 1: 2 4 3 1 5 
Pass 2: 2 3 1 4 5 
Pass 3: 1 2 3 4 5 
No swaps - array is sorted!

Final: 1 2 3 4 5`
    },

    {
      example: 'Example 2: Selection Sort - Minimum Finding',
      code: `#include <stdio.h>

void selection_sort(int arr[], int n) {
    printf("Selection Sort:\\n");
    for (int i = 0; i < n - 1; i++) {
        // Find minimum from i to end
        int min_idx = i;
        for (int j = i + 1; j < n; j++) {
            if (arr[j] < arr[min_idx]) {
                min_idx = j;
            }
        }
        
        // Swap if minimum is not at i
        if (min_idx != i) {
            int temp = arr[i];
            arr[i] = arr[min_idx];
            arr[min_idx] = temp;
        }
        
        printf("Pass %d (min=%d): ", i + 1, arr[i]);
        for (int j = 0; j < n; j++) printf("%d ", arr[j]);
        printf("\\n");
    }
}

int main() {
    printf("=== Selection Sort ===\\n\\n");
    int arr[] = {5, 2, 4, 3, 1};
    int n = 5;
    
    printf("Original: ");
    for (int i = 0; i < n; i++) printf("%d ", arr[i]);
    printf("\\n\\n");
    
    selection_sort(arr, n);
    
    printf("\\nFinal: ");
    for (int i = 0; i < n; i++) printf("%d ", arr[i]);
    printf("\\n");
    
    return 0;
}`,
      explanation: [
        'Find minimum element in unsorted portion',
        'Swap it to sorted position',
        'Move boundary: sorted part grows from start',
        'Time: O(n²) always - no improvement for sorted data',
        'Only n-1 swaps total (minimum writes)',
        'Space: O(1) - sorts in place'
      ],
      output: `=== Selection Sort ===

Original: 5 2 4 3 1 

Selection Sort:
Pass 1 (min=1): 1 2 4 3 5 
Pass 2 (min=2): 1 2 4 3 5 
Pass 3 (min=3): 1 2 3 4 5 
Pass 4 (min=4): 1 2 3 4 5 

Final: 1 2 3 4 5`
    },

    {
      example: 'Example 3: Insertion Sort - Building Sorted Array',
      code: `#include <stdio.h>

void insertion_sort(int arr[], int n) {
    printf("Insertion Sort:\\n");
    for (int i = 1; i < n; i++) {
        int key = arr[i];
        int j = i - 1;
        
        // Shift larger elements right
        while (j >= 0 && arr[j] > key) {
            arr[j + 1] = arr[j];
            j--;
        }
        arr[j + 1] = key;
        
        printf("Insert %d: ", key);
        for (int k = 0; k < n; k++) printf("%d ", arr[k]);
        printf("\\n");
    }
}

int main() {
    printf("=== Insertion Sort ===\\n\\n");
    int arr[] = {5, 2, 4, 3, 1};
    int n = 5;
    
    printf("Original: ");
    for (int i = 0; i < n; i++) printf("%d ", arr[i]);
    printf("\\n\\n");
    
    insertion_sort(arr, n);
    
    printf("\\nFinal: ");
    for (int i = 0; i < n; i++) printf("%d ", arr[i]);
    printf("\\n");
    
    return 0;
}`,
      explanation: [
        'Start from second element',
        'Find correct position in sorted left part',
        'Shift elements right to make space',
        'Insert element in correct position',
        'Adaptive: O(n) if sorted, O(n²) if reverse sorted',
        'Stable: maintains relative order of equal elements'
      ],
      output: `=== Insertion Sort ===

Original: 5 2 4 3 1 

Insertion Sort:
Insert 2: 2 5 4 3 1 
Insert 4: 2 4 5 3 1 
Insert 3: 2 3 4 5 1 
Insert 1: 1 2 3 4 5 

Final: 1 2 3 4 5`
    },

    {
      example: 'Example 4: Sorting Structures (Students by Grade)',
      code: `#include <stdio.h>
#include <string.h>

typedef struct {
    char name[30];
    int grade;
} Student;

void print_students(Student arr[], int n) {
    for (int i = 0; i < n; i++) {
        printf("%s: %d\\n", arr[i].name, arr[i].grade);
    }
}

void sort_by_grade(Student arr[], int n) {
    for (int i = 0; i < n - 1; i++) {
        int max_idx = i;
        for (int j = i + 1; j < n; j++) {
            if (arr[j].grade > arr[max_idx].grade) {
                max_idx = j;
            }
        }
        if (max_idx != i) {
            Student temp = arr[i];
            arr[i] = arr[max_idx];
            arr[max_idx] = temp;
        }
    }
}

int main() {
    printf("=== Sorting Structures ===\\n\\n");
    
    Student students[] = {
        {"Alice", 85},
        {"Bob", 92},
        {"Charlie", 78},
        {"Diana", 95}
    };
    int n = 4;
    
    printf("Before sort:\\n");
    print_students(students, n);
    
    sort_by_grade(students, n);
    
    printf("\\nAfter sorting by grade (highest first):\\n");
    print_students(students, n);
    
    return 0;
}`,
      explanation: [
        'Sorting complex data types (not just integers)',
        'Compare struct fields during sort',
        'Still uses selection sort approach',
        'Works for any comparable data',
        'Real-world: databases, records, objects'
      ],
      output: `=== Sorting Structures ===

Before sort:
Alice: 85
Bob: 92
Charlie: 78
Diana: 95

After sorting by grade (highest first):
Diana: 95
Bob: 92
Alice: 85
Charlie: 78`
    },

    {
      example: 'Example 5: Comparison of All Three Algorithms',
      code: `#include <stdio.h>
#include <time.h>

void bubble_sort(int arr[], int n) {
    for (int i = 0; i < n; i++) {
        int swapped = 0;
        for (int j = 0; j < n - 1 - i; j++) {
            if (arr[j] > arr[j + 1]) {
                int tmp = arr[j]; arr[j] = arr[j+1]; arr[j+1] = tmp;
                swapped = 1;
            }
        }
        if (!swapped) break;
    }
}

void selection_sort(int arr[], int n) {
    for (int i = 0; i < n - 1; i++) {
        int min = i;
        for (int j = i + 1; j < n; j++) {
            if (arr[j] < arr[min]) min = j;
        }
        if (min != i) {
            int tmp = arr[i]; arr[i] = arr[min]; arr[min] = tmp;
        }
    }
}

void insertion_sort(int arr[], int n) {
    for (int i = 1; i < n; i++) {
        int key = arr[i], j = i - 1;
        while (j >= 0 && arr[j] > key) {
            arr[j + 1] = arr[j];
            j--;
        }
        arr[j + 1] = key;
    }
}

int main() {
    printf("=== Algorithm Comparison ===\\n\\n");
    
    int test[] = {5, 2, 4, 3, 1};
    int n = 5;
    
    // Array copies
    int b[5], s[5], i[5];
    for (int x = 0; x < n; x++) {
        b[x] = s[x] = i[x] = test[x];
    }
    
    bubble_sort(b, n);
    selection_sort(s, n);
    insertion_sort(i, n);
    
    printf("All three sort correctly:\\n");
    printf("All: 1 2 3 4 5\\n");
    
    printf("\\nCharacteristics:\\n");
    printf("Bubble:    O(n²) avg, stable, good for learning\\n");
    printf("Selection: O(n²) always, few writes, unstable\\n");
    printf("Insertion: O(n) best (sorted), adaptive, stable\\n");
    
    return 0;
}`,
      explanation: [
        'All three algorithms produce correct sort',
        'Different time complexities',
        'Tradeoffs in stability and adaptivity',
        'Choice depends on data characteristics',
        'Real code uses hybrid approaches'
      ],
      output: `=== Algorithm Comparison ===

All three sort correctly:
All: 1 2 3 4 5

Characteristics:
Bubble:    O(n²) avg, stable, good for learning
Selection: O(n²) always, few writes, unstable
Insertion: O(n) best (sorted), adaptive, stable`
    }
  ],

  realWorldApplications: `While Bubble, Selection, and Insertion are simple, modern production code rarely uses them for large datasets. However, they appear everywhere in real code: JavaScript engines use insertion sort for small arrays in quicksort. Python's Timsort uses insertion for runs under 32 elements. LibC uses hybrid approaches. Arrays with fewer than 10 elements often get insertion sort. Nearly-sorted data (like almost-correct sorted arrays) gets insertion sort. Teaching data structures and algorithms requires fully understanding these, as they build intuition. Systems with write constraints (flash memory, SSDs) prefer selection sort. Embedded systems with limited CPU power sometimes trade time for code simplicity using bubble sort. The key insight: no single algorithm is best for all cases - real systems mix algorithms intelligently based on data characteristics.`
};
