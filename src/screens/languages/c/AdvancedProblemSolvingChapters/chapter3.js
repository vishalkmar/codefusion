// Chapter 3: Searching Algorithms - Linear and Binary Search with Analysis

export const advancedChapter3 = {
  id: 'searching_algorithms',
  title: 'Chapter 3: Searching Algorithms - Linear and Binary Search with Analysis',
  info: `Searching finds an element in a collection. Two fundamental approaches with vastly different performance.

LINEAR SEARCH - Simple, Works on Any Array
How: Check each element one by one until found
Time: O(n) average and worst case
Space: O(1) - in place
Best case: O(1) - element at first position
Worst case: O(n) - element at last or not found

When to use:
- Small arrays
- Unsorted data
- Unknown data characteristics
- Finding all occurrences

BINARY SEARCH - Fast but Requires Sorted Array
How: Eliminate half of remaining elements each comparison
Time: O(log n) average and worst case
Space: O(log n) if recursive, O(1) if iterative
Prerequisite: Array MUST be sorted

When to use:
- Large arrays
- Sorted data
- Repeated searches
- Performance critical

COMPARISON:

Algorithm     | Time  | Space  | Requirement | Best For
Linear        | O(n)  | O(1)   | Any array   | Small/unsorted
Binary        | O(log n) | O(1) | Sorted   | Large/sorted
Binary (rec.) | O(log n) | O(log n) | Sorted   | Clean code

EXAMPLE SPEEDS (1 million elements):
Linear: ~500,000 comparisons average
Binary: ~20 comparisons maximum

This is why databases index data - enables binary-like searching!

SEARCHING VARIANTS:
- First occurrence: Standard binary search
- Last occurrence: Modified binary search
- Approximate: Find closest value
- Multiple conditions: Linear (binary doesn't work)

The Key Trade-off:
Linear is simple, works anywhere
Binary is fast but needs sorted data + high cost`,

  useCases: [
    { case: 'Phone Directory Search', example: 'Linear for 5 contacts, binary for 5 million' },
    { case: 'Database Queries', example: 'Indexed columns use binary-like search via B-trees' },
    { case: 'Finding Maximum', example: 'Must use linear - binary works only for finding target' },
    { case: 'Unsorted Data', example: 'Forced to use linear - can\'t assume order' },
    { case: 'Real-Time System', example: 'Binary search for microsecond precision needed' },
    { case: 'Repeated Lookups', example: 'Keep data sorted once, search many times with binary' }
  ],

  features: [
    { feature: 'Linear Search', example: 'Iterate array, compare each element' },
    { feature: 'Binary Search', example: 'Start middle, eliminate half recursively/iteratively' },
    { feature: 'First Occurrence', example: 'First element matching condition' },
    { feature: 'Last Occurrence', example: 'Continue searching even after finding' },
    { feature: 'Count Occurrences', example: 'Find first and last, count between' },
    { feature: 'Approximate Match', example: 'Return closest value using binary search' }
  ],

  tricks: [
    {
      trick: 'Binary search requires sorted array - don\'t forget!',
      description: 'Most common bug: binary searching unsorted data',
      example: `// WRONG - Binary search on unsorted data
int arr[] = {5, 2, 8, 1, 9};  // NOT SORTED
int target = 8;
// Binary search will likely fail!

// RIGHT - Sort first
int sorted[] = {1, 2, 5, 8, 9};  // SORTED
// Now binary search works

// Cost analysis:
// Sorting: O(n log n) once
// Binary search: O(log n) per search
// If searching once: linear is faster (O(n) vs O(n log n))
// If searching many times: binary wins (O(n log n + k*log n) beats O(k*n))

// Rule of thumb:
// If searches > log(n): Sort then use binary
// If searches <= log(n): Just use linear`
    },

    {
      trick: 'Binary search implementation - off-by-one errors',
      description: 'Common mistakes: wrong boundary conditions',
      example: `// MISTAKE 1: left <= right vs left < right
// Wrong convention (can miss elements):
while (left < right) {
    int mid = left + (right - left) / 2;
    if (arr[mid] == target) return mid;
    else if (arr[mid] < target) left = mid;      // WRONG! off by one
    else right = mid;                            // WRONG! off by one
}

// Correct convention:
while (left <= right) {
    int mid = left + (right - left) / 2;
    if (arr[mid] == target) return mid;
    else if (arr[mid] < target) left = mid + 1;  // Skip mid
    else right = mid - 1;                        // Skip mid
}

// MISTAKE 2: Integer overflow in mid calculation
// Wrong (can overflow):
int mid = (left + right) / 2;

// Right (avoids overflow):
int mid = left + (right - left) / 2;

// Why: left + right might overflow
// But (right - left) is smaller, then divide`
    },

    {
      trick: 'Use binary search for finding boundaries',
      description: 'Find first and last occurrence using modified binary search',
      example: `// Find FIRST occurrence of target
int find_first(int arr[], int n, int target) {
    int left = 0, right = n - 1;
    int result = -1;
    
    while (left <= right) {
        int mid = left + (right - left) / 2;
        if (arr[mid] == target) {
            result = mid;      // Remember this position
            right = mid - 1;   // Keep searching LEFT for earlier occurrence
        } else if (arr[mid] < target) {
            left = mid + 1;
        } else {
            right = mid - 1;
        }
    }
    return result;
}

// Find LAST occurrence of target
int find_last(int arr[], int n, int target) {
    int left = 0, right = n - 1;
    int result = -1;
    
    while (left <= right) {
        int mid = left + (right - left) / 2;
        if (arr[mid] == target) {
            result = mid;      // Remember this position
            left = mid + 1;    // Keep searching RIGHT for later occurrence
        } else if (arr[mid] < target) {
            left = mid + 1;
        } else {
            right = mid - 1;
        }
    }
    return result;
}

// Count occurrences: count = last - first + 1`
    },

    {
      trick: 'Linear search for multiple conditions or complex logic',
      description: 'Binary search only compares one value - linear handles anything',
      example: `// BINARY: Find value in range [10, 20]
// Can't directly do this with binary!
// Would need: find 10 AND find 20 separately

// LINEAR: Find ANY value matching complex condition
for (int i = 0; i < n; i++) {
    if (arr[i] >= 10 && arr[i] <= 20) {
        return i;  // Found!
    }
}

// Find minimum element > X with linear:
int find_min_greater_than(int arr[], int n, int x) {
    int min = INT_MAX;
    for (int i = 0; i < n; i++) {
        if (arr[i] > x && arr[i] < min) {
            min = arr[i];
        }
    }
    return min;
}

// If you need to do this repeatedly:
// Sort array, then use binary search variants
// But for one-off: linear is simpler and faster`
    }
  ],

  codeExamples: [
    {
      example: 'Example 1: Linear Search - Finding an Element',
      code: `#include <stdio.h>

int linear_search(int arr[], int n, int target) {
    for (int i = 0; i < n; i++) {
        printf("Comparing arr[%d]=%d with target=%d\\n", i, arr[i], target);
        if (arr[i] == target) {
            printf("Found at index %d!\\n", i);
            return i;
        }
    }
    printf("Not found!\\n");
    return -1;
}

int main() {
    printf("=== Linear Search ===\\n\\n");
    int arr[] = {5, 2, 8, 1, 9, 3};
    int n = 6;
    int target = 8;
    
    printf("Array: ");
    for (int i = 0; i < n; i++) printf("%d ", arr[i]);
    printf("\\nSearching for: %d\\n\\n", target);
    
    int result = linear_search(arr, n, target);
    printf("\\nResult: %s\\n", result != -1 ? "Found" : "Not found");
    
    return 0;
}`,
      explanation: [
        'Iterates through each element sequentially',
        'Compares with target until found or end',
        'Time: O(n) - must check potentially every element',
        'Works on unsorted arrays',
        'Works on any data type with comparison',
        'Space: O(1) - only needs loop variable'
      ],
      output: `=== Linear Search ===

Array: 5 2 8 1 9 3 
Searching for: 8

Comparing arr[0]=5 with target=8
Comparing arr[1]=2 with target=8
Comparing arr[2]=8 with target=8
Found at index 2!

Result: Found`
    },

    {
      example: 'Example 2: Binary Search - Fast Searching on Sorted Array',
      code: `#include <stdio.h>

int binary_search(int arr[], int n, int target) {
    printf("Binary Search for %d:\\n", target);
    int left = 0, right = n - 1;
    int iterations = 0;
    
    while (left <= right) {
        iterations++;
        int mid = left + (right - left) / 2;
        printf("Iteration %d: left=%d, right=%d, mid=%d, arr[mid]=%d\\n",
               iterations, left, right, mid, arr[mid]);
        
        if (arr[mid] == target) {
            printf("Found at index %d in %d iterations!\\n", mid, iterations);
            return mid;
        } else if (arr[mid] < target) {
            printf("  -> Target is larger, search RIGHT\\n");
            left = mid + 1;
        } else {
            printf("  -> Target is smaller, search LEFT\\n");
            right = mid - 1;
        }
    }
    printf("Not found in %d iterations!\\n", iterations);
    return -1;
}

int main() {
    printf("=== Binary Search ===\\n\\n");
    int arr[] = {1, 3, 5, 7, 9, 11, 13, 15, 17, 19};  // SORTED!
    int n = 10;
    int target = 13;
    
    printf("Sorted Array: ");
    for (int i = 0; i < n; i++) printf("%d ", arr[i]);
    printf("\\n\\n");
    
    int result = binary_search(arr, n, target);
    printf("\\nResult: %s\\n", result != -1 ? "Found" : "Not found");
    
    return 0;
}`,
      explanation: [
        'Eliminates half of remaining elements each step',
        'Only works on sorted arrays',
        'Time: O(log n) - much faster than linear',
        'On 1 million elements: linear ~500k comparisons, binary ~20',
        'Uses middle element as pivot',
        'Recursively searches left or right half'
      ],
      output: `=== Binary Search ===

Sorted Array: 1 3 5 7 9 11 13 15 17 19 

Binary Search for 13:
Iteration 1: left=0, right=9, mid=4, arr[mid]=9
  -> Target is larger, search RIGHT
Iteration 2: left=5, right=9, mid=7, arr[mid]=15
  -> Target is smaller, search LEFT
Iteration 3: left=5, right=6, mid=5, arr[mid]=11
  -> Target is larger, search RIGHT
Iteration 4: left=6, right=6, mid=6, arr[mid]=13
Found at index 6 in 4 iterations!

Result: Found`
    },

    {
      example: 'Example 3: Binary Search Recursive Implementation',
      code: `#include <stdio.h>

int iterations = 0;

int binary_search_recursive(int arr[], int left, int right, int target) {
    iterations++;
    printf("Call %d: left=%d, right=%d\\n", iterations, left, right);
    
    if (left > right) {
        printf("Not found!\\n");
        return -1;
    }
    
    int mid = left + (right - left) / 2;
    printf("  mid=%d, arr[mid]=%d\\n", mid, arr[mid]);
    
    if (arr[mid] == target) {
        printf("  Found at index %d!\\n", mid);
        return mid;
    } else if (arr[mid] < target) {
        printf("  Search right half\\n");
        return binary_search_recursive(arr, mid + 1, right, target);
    } else {
        printf("  Search left half\\n");
        return binary_search_recursive(arr, left, mid - 1, target);
    }
}

int main() {
    printf("=== Binary Search (Recursive) ===\\n\\n");
    int arr[] = {2, 5, 8, 12, 16, 23, 38, 45, 56, 67};
    int n = 10;
    int target = 23;
    
    printf("Array: ");
    for (int i = 0; i < n; i++) printf("%d ", arr[i]);
    printf("\\n\\n");
    
    iterations = 0;
    int result = binary_search_recursive(arr, 0, n - 1, target);
    printf("\\nTotal recursive calls: %d\\n", iterations);
    
    return 0;
}`,
      explanation: [
        'Recursive version of binary search',
        'Cleaner code, but uses O(log n) space for call stack',
        'Iterative version is O(1) space (preferred)',
        'Base case: left > right = not found',
        'Recursive case: continue left or right'
      ],
      output: `=== Binary Search (Recursive) ===

Array: 2 5 8 12 16 23 38 45 56 67 

Call 1: left=0, right=9
  mid=4, arr[mid]=16
  Search right half
Call 2: left=5, right=9
  mid=7, arr[mid]=45
  Search left half
Call 3: left=5, right=6
  mid=5, arr[mid]=23
  Found at index 5!

Total recursive calls: 3`
    },

    {
      example: 'Example 4: Find First and Last Occurrence',
      code: `#include <stdio.h>

int find_first(int arr[], int n, int target) {
    int left = 0, right = n - 1;
    int result = -1;
    
    while (left <= right) {
        int mid = left + (right - left) / 2;
        if (arr[mid] == target) {
            result = mid;
            right = mid - 1;  // Continue left to find earlier occurrence
        } else if (arr[mid] < target) {
            left = mid + 1;
        } else {
            right = mid - 1;
        }
    }
    return result;
}

int find_last(int arr[], int n, int target) {
    int left = 0, right = n - 1;
    int result = -1;
    
    while (left <= right) {
        int mid = left + (right - left) / 2;
        if (arr[mid] == target) {
            result = mid;
            left = mid + 1;   // Continue right to find later occurrence
        } else if (arr[mid] < target) {
            left = mid + 1;
        } else {
            right = mid - 1;
        }
    }
    return result;
}

int main() {
    printf("=== Find First and Last Occurrence ===\\n\\n");
    int arr[] = {1, 2, 2, 2, 3, 4, 5, 5, 5, 5, 6};
    int n = 11;
    int target = 5;
    
    printf("Array: ");
    for (int i = 0; i < n; i++) printf("%d ", arr[i]);
    printf("\\n\\nFinding all occurrences of %d:\\n\\n", target);
    
    int first = find_first(arr, n, target);
    int last = find_last(arr, n, target);
    
    printf("First occurrence at index: %d\\n", first);
    printf("Last occurrence at index: %d\\n", last);
    
    if (first != -1 && last != -1) {
        printf("Total occurrences: %d\\n", last - first + 1);
        printf("All values: ");
        for (int i = first; i <= last; i++) {
            printf("%d ", arr[i]);
        }
        printf("\\n");
    }
    
    return 0;
}`,
      explanation: [
        'Modified binary search to find boundaries',
        'Find first: when found, continue left',
        'Find last: when found, continue right',
        'Allows counting how many occurrences',
        'Range is [first, last] inclusive',
        'Still O(log n) - much faster than linear'
      ],
      output: `=== Find First and Last Occurrence ===

Array: 1 2 2 2 3 4 5 5 5 5 6 

Finding all occurrences of 5:

First occurrence at index: 6
Last occurrence at index: 9
Total occurrences: 4
All values: 5 5 5 5`
    },

    {
      example: 'Example 5: Comparison - Linear vs Binary Performance',
      code: `#include <stdio.h>
#include <time.h>

int linear_search(int arr[], int n, int target) {
    for (int i = 0; i < n; i++) {
        if (arr[i] == target) return i;
    }
    return -1;
}

int binary_search(int arr[], int n, int target) {
    int left = 0, right = n - 1;
    while (left <= right) {
        int mid = left + (right - left) / 2;
        if (arr[mid] == target) return mid;
        else if (arr[mid] < target) left = mid + 1;
        else right = mid - 1;
    }
    return -1;
}

int main() {
    printf("=== Linear vs Binary Search Comparison ===\\n\\n");
    
    // Create sorted array
    int n = 1000000;
    int target = 500000;
    
    printf("Array size: %d elements\\n", n);
    printf("Searching for: element in middle\\n\\n");
    
    printf("LINEAR SEARCH:\\n");
    printf("  Worst case: check all %d elements\\n", n);
    printf("  Average case: ~%d comparisons\\n", n/2);
    printf("  Best case: 1 comparison\\n\\n");
    
    printf("BINARY SEARCH:\\n");
    int comparisons = 0;
    int temp = n;
    while (temp > 1) {
        temp /= 2;
        comparisons++;
    }
    printf("  Worst case: ~%d comparisons (log₂(%d))\\n", comparisons, n);
    printf("  Average case: ~%d comparisons\\n", comparisons - 1);
    printf("  Best case: 1 comparison\\n\\n");
    
    printf("SPEEDUP:\\n");
    printf("  Binary is ~%d times faster than linear!\\n", n / comparisons);
    printf("  For database with millions of rows: Binary search is essential\\n");
    
    return 0;
}`,
      explanation: [
        'Demonstrates why binary search matters',
        'On 1 million elements: 500k vs 20 comparisons',
        'This is why databases use indexes',
        'Trade-off: must sort data first',
        'For many searches: sorting cost worth it',
        'For one search: linear is simpler'
      ],
      output: `=== Linear vs Binary Search Comparison ===

Array size: 1000000 elements
Searching for: element in middle

LINEAR SEARCH:
  Worst case: check all 1000000 elements
  Average case: ~500000 comparisons
  Best case: 1 comparison

BINARY SEARCH:
  Worst case: ~20 comparisons (log₂(1000000))
  Average case: ~19 comparisons
  Best case: 1 comparison

SPEEDUP:
  Binary is ~50000 times faster than linear!
  For database with millions of rows: Binary search is essential`
    }
  ],

  realWorldApplications: `Linear and binary search are fundamental to computer systems. Every database uses variants of binary search through B-tree indexes. Search engines parse queries and binary search through millions of documents. Phone systems use binary search to route calls through phone number ranges. Any system with "autocomplete" uses these techniques - first narrowing candidates down (prefix match), then searching. Version control systems use binary search ("git bisect") to find when a bug was introduced by searching commit history. CPUs have binary search-like behavior in caches. Binary search appears in almost every real system - it's that fundamental. Understanding when to use linear (unsorted, small, complex conditions) vs binary (sorted, large, simple target) is crucial for performance optimization. Many performance bugs come from using linear search where binary would be orders of magnitude faster.`
};
