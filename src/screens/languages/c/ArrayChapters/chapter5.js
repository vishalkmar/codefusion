// Chapter 5: Common Array Problems - Complete Solutions Guide
export const chapter5 = {
  id: 'array_problems',
  title: 'Chapter 5: Common Array Problems - Real-World Solutions',
  description: 'Master solving classic array problems: sum, max, reverse, and advanced patterns',
  info: `This chapter covers the most common array manipulation problems that appear in interviews, competitive programming, and real-world applications. Mastering these patterns builds strong problem-solving skills.

**Core Problems Covered:**
1. **Finding Sum**: Calculate total of all elements
2. **Finding Maximum/Minimum**: Locate largest/smallest element
3. **Reversing Array**: Flip array order
4. **Duplicate Detection**: Find repeated elements
5. **Two Pointer Techniques**: Efficient array solving
6. **Prefix Sums**: Optimization for range queries
7. **Array Rotation**: Circular shifts
8. **Merging Arrays**: Combine multiple arrays

**Problem-Solving Strategies:**
- Single Pass: O(n) problems
- Two Pass: Requires multiple iterations
- Two Pointers: From start and end simultaneously
- Hashing/Counting: Frequency-based solutions
- Dynamic Programming: Optimal substructure problems

These patterns are foundational for hundreds of interview questions and real-world algorithms.`,

  useCases: [
    { case: 'Data Aggregation', example: 'Sum invoice amounts, total daily sales in e-commerce platform' },
    { case: 'Performance Analysis', example: 'Find maximum response time, minimum latency in API monitoring' },
    { case: 'Image Manipulation', example: 'Reverse pixel order, rotate image matrices for editing' },
    { case: 'Fraud Detection', example: 'Find duplicate transactions, identify repeated suspicious patterns' },
    { case: 'Sliding Window', example: 'Find max sum of consecutive k elements for optimization' },
    { case: 'Database Queries', example: 'Range queries, prefix sums for efficient filtering' }
  ],

  codeExamples: [
    {
      example: 'Example 1: Array Sum - Comprehensive Approach',
      code: `#include <stdio.h>

// Simple sum
int simpleSum(int arr[], int size) {
    int sum = 0;
    for (int i = 0; i < size; i++) {
        sum += arr[i];
    }
    return sum;
}

// Sum with positive/negative tracking
void sumAnalysis(int arr[], int size) {
    int posSum = 0, negSum = 0, total = 0;
    int count = 0;
    
    for (int i = 0; i < size; i++) {
        total += arr[i];
        
        if (arr[i] > 0) posSum += arr[i];
        else if (arr[i] < 0) negSum += arr[i];
        else count++; // Zero count
    }
    
    printf("Sum Analysis:\\n");
    printf("Total Sum: %d\\n", total);
    printf("Positive Sum: %d\\n", posSum);
    printf("Negative Sum: %d\\n", negSum);
    printf("Zeros: %d\\n", count);
    printf("Average: %.2f\\n", (float)total / size);
}

int main() {
    int arr[] = {10, -5, 20, -8, 0, 15, -3};
    int size = 7;
    
    printf("Array: ");
    for (int i = 0; i < size; i++) printf("%d ", arr[i]);
    printf("\\n\\n");
    
    int total = simpleSum(arr, size);
    printf("Total Sum: %d\\n\\n", total);
    
    sumAnalysis(arr, size);
    
    return 0;
}`,
      explanation: [
        'Simple sum: Initialize to 0, add each element',
        'Accumulation pattern: sum += arr[i]',
        'Can track multiple sums simultaneously',
        'Separate positive and negative sums',
        'Count special elements (zeros, etc.)',
        'Time Complexity: O(n) - single pass',
        'Can combine with other statistics',
        'Watch for integer overflow with large sums'
      ],
      output: 'Array: 10 -5 20 -8 0 15 -3\n\nTotal Sum: 29\n\nSum Analysis:\nTotal Sum: 29\nPositive Sum: 45\nNegative Sum: -16\nZeros: 1\nAverage: 4.14'
    },

    {
      example: 'Example 2: Finding Maximum & Minimum',
      code: `#include <stdio.h>
#include <limits.h>

// Find max and min in single pass
void findMaxMin(int arr[], int size) {
    if (size <= 0) {
        printf("Invalid array\\n");
        return;
    }
    
    int max = arr[0], min = arr[0];
    int maxIdx = 0, minIdx = 0;
    
    printf("Traversal process:\\n");
    for (int i = 1; i < size; i++) {
        printf("arr[%d] = %d: ", i, arr[i]);
        
        if (arr[i] > max) {
            max = arr[i];
            maxIdx = i;
            printf("New MAX = %d\\n", max);
        } else if (arr[i] < min) {
            min = arr[i];
            minIdx = i;
            printf("New MIN = %d\\n", min);
        } else {
            printf("No change\\n");
        }
    }
    
    printf("\\nResults:\\n");
    printf("Maximum: %d (at index %d)\\n", max, maxIdx);
    printf("Minimum: %d (at index %d)\\n", min, minIdx);
    printf("Range: %d\\n", max - min);
}

// Multiple max/mins with same value
void findMultipleMaxMin(int arr[], int size) {
    int max = arr[0], min = arr[0];
    int maxCount = 0, minCount = 0;
    
    for (int i = 0; i < size; i++) {
        if (arr[i] > max) {
            max = arr[i];
            maxCount = 1;
        } else if (arr[i] == max) {
            maxCount++;
        }
        
        if (arr[i] < min) {
            min = arr[i];
            minCount = 1;
        } else if (arr[i] == min) {
            minCount++;
        }
    }
    
    printf("\\nWith duplicates:\\n");
    printf("Max: %d appears %d times\\n", max, maxCount);
    printf("Min: %d appears %d times\\n", min, minCount);
}

int main() {
    int arr[] = {45, 23, 67, 12, 89, 34, 89, 56};
    int size = 8;
    
    printf("Array: ");
    for (int i = 0; i < size; i++) printf("%d ", arr[i]);
    printf("\\n\\n");
    
    findMaxMin(arr, size);
    findMultipleMaxMin(arr, size);
    
    return 0;
}`,
      explanation: [
        'Initialize max and min with first element',
        'Compare each subsequent element',
        'Update max if current > max',
        'Update min if current < min',
        'Track indices for maximum element location',
        'Time Complexity: O(n) - single pass',
        'Count occurrences of max/min values',
        'Calculate range (max - min)'
      ],
      output: 'Array: 45 23 67 12 89 34 89 56\n\nTraversal process:\narr[1] = 23: No change\narr[2] = 67: New MAX = 67\narr[3] = 12: New MIN = 12\narr[4] = 89: New MAX = 89\narr[5] = 34: No change\narr[6] = 89: No change\narr[7] = 56: No change\n\nResults:\nMaximum: 89 (at index 4)\nMinimum: 12 (at index 3)\nRange: 77\n\nWith duplicates:\nMax: 89 appears 2 times\nMin: 12 appears 1 time'
    },

    {
      example: 'Example 3: Reversing Array - Multiple Techniques',
      code: `#include <stdio.h>

// Technique 1: Two pointer in-place reverse
void reverseInPlace(int arr[], int size) {
    printf("Reverse In-Place (Two Pointer Technique):\\n");
    int left = 0, right = size - 1;
    
    while (left < right) {
        printf("Swap arr[%d](%d) and arr[%d](%d)\\n", left, arr[left], right, arr[right]);
        
        // Swap
        int temp = arr[left];
        arr[left] = arr[right];
        arr[right] = temp;
        
        left++;
        right--;
    }
}

// Technique 2: Using new array
void reverseToNewArray(int arr[], int size) {
    printf("\\nReverse to New Array:\\n");
    int reversed[100];
    
    for (int i = 0; i < size; i++) {
        reversed[i] = arr[size - 1 - i];
    }
    
    printf("New array: ");
    for (int i = 0; i < size; i++) {
        printf("%d ", reversed[i]);
    }
    printf("\\n");
}

// Technique 3: Recursive reverse
void printReverse(int arr[], int index, int size) {
    if (index == size) return;
    printReverse(arr, index + 1, size);
    printf("%d ", arr[index]);
}

int main() {
    int arr[] = {1, 2, 3, 4, 5};
    int size = 5;
    
    printf("Original: ");
    for (int i = 0; i < size; i++) printf("%d ", arr[i]);
    printf("\\n\\n");
    
    reverseInPlace(arr, size);
    
    printf("\\nResult after reverse: ");
    for (int i = 0; i < size; i++) printf("%d ", arr[i]);
    printf("\\n");
    
    // Reset array
    int arr2[] = {1, 2, 3, 4, 5};
    reverseToNewArray(arr2, size);
    
    printf("\\nRecursive reverse: ");
    printReverse(arr2, 0, size);
    printf("\\n");
    
    printf("\\nComparison:\\n");
    printf("In-Place: O(n) time, O(1) space\\n");
    printf("New Array: O(n) time, O(n) space\\n");
    printf("Recursive: O(n) time, O(n) space (call stack)\\n");
    
    return 0;
}`,
      explanation: [
        'In-place: Two pointers from start and end',
        'Swap elements as pointers move toward center',
        'Time: O(n/2) = O(n), Space: O(1)',
        'New array: Copy elements in reverse order',
        'Time: O(n), Space: O(n) for new array',
        'Recursive: Print array in reverse during recursion',
        'Choose based on space constraints',
        'In-place preferred when memory is limited'
      ],
      output: 'Original: 1 2 3 4 5\n\nReverse In-Place (Two Pointer Technique):\nSwap arr[0](1) and arr[4](5)\nSwap arr[1](2) and arr[3](4)\n\nResult after reverse: 5 4 3 2 1\n\nReverse to New Array:\nNew array: 5 4 3 2 1\n\nRecursive reverse: 5 4 3 2 1\n\nComparison:\nIn-Place: O(n) time, O(1) space\nNew Array: O(n) time, O(n) space\nRecursive: O(n) time, O(n) space (call stack)'
    },

    {
      example: 'Example 4: Finding Duplicates Detection',
      code: `#include <stdio.h>

// Technique 1: Frequency counting
void findDuplicates_Frequency(int arr[], int size) {
    printf("Finding Duplicates Using Frequency Array:\\n\\n");
    
    int freq[100] = {0}; // Frequency counter
    
    // Count frequencies
    for (int i = 0; i < size; i++) {
        freq[arr[i]]++;
    }
    
    // Find duplicates
    printf("Elements with count > 1:\\n");
    int found = 0;
    for (int i = 0; i < 100; i++) {
        if (freq[i] > 1) {
            printf("Element %d appears %d times\\n", i, freq[i]);
            found = 1;
        }
    }
    if (!found) printf("No duplicates found\\n");
}

// Technique 2: Nested loop O(n²)
void findDuplicates_NestedLoop(int arr[], int size) {
    printf("\\nFinding Duplicates Using Nested Loop:\\n\\n");
    
    int hasDuplicate = 0;
    for (int i = 0; i < size; i++) {
        for (int j = i + 1; j < size; j++) {
            if (arr[i] == arr[j]) {
                printf("arr[%d] = arr[%d] = %d (duplicate)\\n", i, j, arr[i]);
                hasDuplicate = 1;
            }
        }
    }
    if (!hasDuplicate) printf("No duplicates found\\n");
}

// Technique 3: Quick – sorted array check
void findDuplicates_Sorted(int arr[], int size) {
    printf("\\nFinding Duplicates in Sorted Array:\\n\\n");
    
    // Assumes array is sorted
    int hasDuplicate = 0;
    for (int i = 0; i < size - 1; i++) {
        if (arr[i] == arr[i + 1]) {
            printf("Duplicate: %d at indices (%d, %d)\\n", arr[i], i, i + 1);
            hasDuplicate = 1;
        }
    }
    if (!hasDuplicate) printf("No duplicates found\\n");
}

int main() {
    int arr[] = {1, 2, 3, 2, 4, 3, 5};
    int size = 7;
    
    printf("Array: ");
    for (int i = 0; i < size; i++) printf("%d ", arr[i]);
    printf("\\n\\n");
    
    findDuplicates_Frequency(arr, size);
    
    int arr2[] = {1, 2, 2, 3, 4};
    printf("\\n\\nArray 2: ");
    for (int i = 0; i < 5; i++) printf("%d ", arr2[i]);
    printf("\\n");
    findDuplicates_Sorted(arr2, 5);
    
    return 0;
}`,
      explanation: [
        'Frequency array: Count each element occurrence',
        'Space-Time tradeoff: O(n) time, O(max_element) space',
        'Nested loop: Compare each with every other',
        'Simple but O(n²) time complexity',
        'Sorted array: Adjacent duplicates only',
        'Fast for sorted: O(n) time, O(1) space',
        'Choose method based on array characteristics',
        'Hash map alternative in other languages'
      ],
      output: 'Array: 1 2 3 2 4 3 5\n\nFinding Duplicates Using Frequency Array:\n\nElements with count > 1:\nElement 2 appears 2 times\nElement 3 appears 2 times\n\nFinding Duplicates in Sorted Array:\n\nArray 2: 1 2 2 3 4\nDuplicate: 2 at indices (1, 2)'
    },

    {
      example: 'Example 5: Sliding Window - Maximum Sum Subarray',
      code: `#include <stdio.h>

// Find maximum sum of k consecutive elements
int maxSumKwindow(int arr[], int size, int k) {
    if (k > size) return -1;
    
    // Calculate sum of first window
    int windowSum = 0;
    for (int i = 0; i < k; i++) {
        windowSum += arr[i];
    }
    
    int maxSum = windowSum;
    printf("Window [0 to %d]: Sum = %d\\n", k-1, windowSum);
    
    // Slide the window
    printf("\\nSliding window:\\n");
    for (int i = k; i < size; i++) {
        // Remove leftmost of previous window, add new rightmost
        windowSum = windowSum - arr[i - k] + arr[i];
        
        printf("Window [%d to %d]: Sum = %d", i-k+1, i, windowSum);
        
        if (windowSum > maxSum) {
            maxSum = windowSum;
            printf(" ← New Max!");
        }
        printf("\\n");
    }
    
    return maxSum;
}

int main() {
    int arr[] = {1, 4, 2, 10, 2, 3, 1, 0, 20};
    int size = 9;
    int k = 4;
    
    printf("Array: ");
    for (int i = 0; i < size; i++) printf("%d ", arr[i]);
    printf("\\n");
    printf("Window size k = %d\\n\\n", k);
    
    int maxSum = maxSumKwindow(arr, size, k);
    
    printf("\\nMaximum sum of %d consecutive elements: %d\\n", k, maxSum);
    
    printf("\\nOptimization:\\n");
    printf("Brute force: O(n*k) - recalculate each window\\n");
    printf("Sliding window: O(n) - only add/remove two elements\\n");
    
    return 0;
}`,
      explanation: [
        'Sliding window: Maintain sum of k consecutive elements',
        'Calculate first window sum (k elements)',
        'For each new position, remove leftmost, add rightmost',
        'Avoids recalculating sum from scratch',
        'Time: O(n) instead of O(n*k) brute force',
        'Important optimization technique',
        'Used for: max/min subarray, regex matching, etc.',
        'Space: O(1) - only storing current sum'
      ],
      output: 'Array: 1 4 2 10 2 3 1 0 20\nWindow size k = 4\n\nWindow [0 to 3]: Sum = 17\n\nSliding window:\nWindow [1 to 4]: Sum = 18\nWindow [2 to 5]: Sum = 17\nWindow [3 to 6]: Sum = 16\nWindow [4 to 7]: Sum = 6\nWindow [5 to 8]: Sum = 24 ← New Max!\n\nMaximum sum of 4 consecutive elements: 24\n\nOptimization:\nBrute force: O(n*k) - recalculate each window\nSliding window: O(n) - only add/remove two elements'
    },

    {
      example: 'Example 6: Prefix Sum Array - Range Query Optimization',
      code: `#include <stdio.h>

// Build prefix sum array
void buildPrefixSum(int arr[], int prefix[], int size) {
    prefix[0] = arr[0];
    
    printf("Building Prefix Sum Array:\\n");
    printf("prefix[0] = %d\\n", prefix[0]);
    
    for (int i = 1; i < size; i++) {
        prefix[i] = prefix[i - 1] + arr[i];
        printf("prefix[%d] = %d\\n", i, prefix[i]);
    }
}

// Query sum from index l to r
int rangeSum(int prefix[], int l, int r) {
    if (l == 0) return prefix[r];
    return prefix[r] - prefix[l - 1];
}

int main() {
    int arr[] = {3, 8, 6, 7, 4, 10};
    int size = 6;
    int prefix[100];
    
    printf("Array: ");
    for (int i = 0; i < size; i++) printf("%d ", arr[i]);
    printf("\\n\\n");
    
    buildPrefixSum(arr, prefix, size);
    
    printf("\\nPrefix Sum Array: ");
    for (int i = 0; i < size; i++) printf("%d ", prefix[i]);
    printf("\\n\\n");
    
    printf("Range Queries (O(1) each):\\n");
    printf("Sum[0,2]: %d\\n", rangeSum(prefix, 0, 2));
    printf("Sum[2,4]: %d\\n", rangeSum(prefix, 2, 4));
    printf("Sum[1,5]: %d\\n", rangeSum(prefix, 1, 5));
    printf("Sum[3,3]: %d\\n", rangeSum(prefix, 3, 3));
    
    printf("\\nOptimization Benefits:\\n");
    printf("Build: O(n)\\n");
    printf("Per Query Without Prefix: O(n)\\n");
    printf("Per Query With Prefix: O(1)\\n");
    printf("For m queries: O(n) + O(m) vs O(n*m)\\n");
    
    return 0;
}`,
      explanation: [
        'Prefix sum: Sum of all elements from 0 to i',
        'prefix[i] = prefix[i-1] + arr[i]',
        'Range sum from l to r = prefix[r] - prefix[l-1]',
        'Build once: O(n) preprocessing',
        'Query any range: O(1) constant time',
        'Huge optimization for many queries',
        'Used in 2D prefix sums for matrix queries',
        'Trade space for time: Store prefix array'
      ],
      output: 'Array: 3 8 6 7 4 10\n\nBuilding Prefix Sum Array:\nprefix[0] = 3\nprefix[1] = 11\nprefix[2] = 17\nprefix[3] = 24\nprefix[4] = 28\nprefix[5] = 38\n\nPrefix Sum Array: 3 11 17 24 28 38\n\nRange Queries (O(1) each):\nSum[0,2]: 17\nSum[2,4]: 17\nSum[1,5]: 35\nSum[3,3]: 7\n\nOptimization Benefits:\nBuild: O(n)\nPer Query Without Prefix: O(n)\nPer Query With Prefix: O(1)\nFor m queries: O(n) + O(m) vs O(n*m)'
    },

    {
      example: 'Example 7: Array Rotation - Multiple Techniques',
      code: `#include <stdio.h>

void printArray(int arr[], int size) {
    for (int i = 0; i < size; i++) printf("%d ", arr[i]);
    printf("\\n");
}

// Technique 1: Rotation using temp array
void rotateLeft_TempArray(int arr[], int size, int d) {
    int temp[100];
    
    // Copy rotated elements to temp
    for (int i = 0; i < size; i++) {
        temp[i] = arr[(i + d) % size];
    }
    
    // Copy back to original
    for (int i = 0; i < size; i++) {
        arr[i] = temp[i];
    }
}

// Technique 2: Rotation by reversing (efficient)
void reverse(int arr[], int start, int end) {
    while (start < end) {
        int temp = arr[start];
        arr[start] = arr[end];
        arr[end] = temp;
        start++;
        end--;
    }
}

void rotateLeft_Reverse(int arr[], int size, int d) {
    d = d % size; // Handle d > size
    reverse(arr, 0, d - 1);
    reverse(arr, d, size - 1);
    reverse(arr, 0, size - 1);
}

int main() {
    int arr1[] = {1, 2, 3, 4, 5};
    int arr2[] = {1, 2, 3, 4, 5};
    int size = 5;
    int d = 2; // Rotate by 2 positions
    
    printf("Original array: ");
    printArray(arr1, size);
    
    printf("\\nRotate left by %d\\n\\n", d);
    
    printf("Method 1 - Using Temp Array:\\n");
    rotateLeft_TempArray(arr1, size, d);
    printf("Result: ");
    printArray(arr1, size);
    
    printf("\\nMethod 2 - Using Reversal technique:\\n");
    printf("Step 1 - Reverse [0, %d]: ", d-1);
    reverse(arr2, 0, d - 1);
    printArray(arr2, size);
    
    printf("Step 2 - Reverse [%d, %d]: ", d, size-1);
    reverse(arr2, d, size - 1);
    printArray(arr2, size);
    
    printf("Step 3 - Reverse whole array: ");
    reverse(arr2, 0, size - 1);
    printArray(arr2, size);
    
    printf("\\nComparison:\\n");
    printf("Temp Array: O(n) time, O(n) space\\n");
    printf("Reverse: O(n) time, O(1) space (preferred)\\n");
    
    return 0;
}`,
      explanation: [
        'Array rotation: Circular shift of elements',
        'Rotate left by d: Elements [0,d-1] move to end',
        'Temp array: Copy to temp, then back',
        'Reversal trick: Reverse [0,d-1], [d,n-1], then all',
        'Modulo d%size handles d > size',
        'Both O(n) time, but reversal uses O(1) space',
        'Used in: circular buffers, array algorithms',
        'Elegant mathematical solution'
      ],
      output: 'Original array: 1 2 3 4 5\n\nRotate left by 2\n\nMethod 1 - Using Temp Array:\nResult: 3 4 5 1 2\n\nMethod 2 - Using Reversal technique:\nStep 1 - Reverse [0, 1]: 2 1 3 4 5\nStep 2 - Reverse [2, 4]: 2 1 5 4 3\nStep 3 - Reverse whole array: 3 4 5 1 2\n\nComparison:\nTemp Array: O(n) time, O(n) space\nReverse: O(n) time, O(1) space (preferred)'
    },

    {
      example: 'Example 8: Merging Two Sorted Arrays',
      code: `#include <stdio.h>

void mergeSortedArrays(int arr1[], int size1, int arr2[], int size2, int merged[]) {
    int i = 0, j = 0, k = 0;
    
    printf("Merging two sorted arrays:\\n\\n");
    
    // Compare and merge
    while (i < size1 && j < size2) {
        printf("Comparing arr1[%d]=%d with arr2[%d]=%d: ", i, arr1[i], j, arr2[j]);
        
        if (arr1[i] <= arr2[j]) {
            merged[k++] = arr1[i++];
            printf("Taking from arr1\\n");
        } else {
            merged[k++] = arr2[j++];
            printf("Taking from arr2\\n");
        }
    }
    
    // Copy remaining from arr1
    while (i < size1) {
        printf("Remaining from arr1: %d\\n", arr1[i]);
        merged[k++] = arr1[i++];
    }
    
    // Copy remaining from arr2
    while (j < size2) {
        printf("Remaining from arr2: %d\\n", arr2[j]);
        merged[k++] = arr2[j++];
    }
}

int main() {
    int arr1[] = {1, 3, 5, 7};
    int arr2[] = {2, 4, 6, 8, 10};
    int size1 = 4, size2 = 5;
    int merged[100];
    
    printf("Array 1 (sorted): ");
    for (int i = 0; i < size1; i++) printf("%d ", arr1[i]);
    printf("\\n");
    
    printf("Array 2 (sorted): ");
    for (int i = 0; i < size2; i++) printf("%d ", arr2[i]);
    printf("\\n\\n");
    
    mergeSortedArrays(arr1, size1, arr2, size2, merged);
    
    printf("\\nMerged Array: ");
    for (int i = 0; i < size1 + size2; i++) printf("%d ", merged[i]);
    printf("\\n");
    
    printf("\\nTime Complexity: O(size1 + size2)\\n");
    printf("Space Complexity: O(size1 + size2) for merged array\\n");
    printf("Key: Two pointer technique for sorted arrays\\n");
    
    return 0;
}`,
      explanation: [
        'Merge two sorted arrays into one sorted array',
        'Use two pointers (i, j) at start of each array',
        'Compare elements and copy smaller one',
        'Move corresponding pointer forward',
        'After one exhausted, copy remaining from other',
        'Time: O(n+m) - linear in total size',
        'Space: O(n+m) for result array',
        'Foundation of merge sort algorithm'
      ],
      output: 'Array 1 (sorted): 1 3 5 7\nArray 2 (sorted): 2 4 6 8 10\n\nMerging two sorted arrays:\n\nComparing arr1[0]=1 with arr2[0]=2: Taking from arr1\nComparing arr1[1]=3 with arr2[0]=2: Taking from arr2\nComparing arr1[1]=3 with arr2[1]=4: Taking from arr1\nComparing arr1[2]=5 with arr2[1]=4: Taking from arr2\nComparing arr1[2]=5 with arr2[2]=6: Taking from arr1\nComparing arr1[3]=7 with arr2[2]=6: Taking from arr2\nComparing arr1[3]=7 with arr2[3]=8: Taking from arr1\nRemaining from arr2: 8\nRemaining from arr2: 10\n\nMerged Array: 1 2 3 4 5 6 7 8 10\n\nTime Complexity: O(size1 + size2)\nSpace Complexity: O(size1 + size2) for merged array\nKey: Two pointer technique for sorted arrays'
    },

    {
      example: 'Example 9: Move Zeros to End',
      code: `#include <stdio.h>

void moveZerosToEnd(int arr[], int size) {
    printf("Moving zeros to end:\\n\\n");
    
    int nonZeroIdx = 0;
    
    // Move all non-zero elements to front
    printf("Step 1 - Collecting non-zero elements:\\n");
    for (int i = 0; i < size; i++) {
        if (arr[i] != 0) {
            printf("arr[%d]=%d moved to arr[%d]\\n", i, arr[i], nonZeroIdx);
            arr[nonZeroIdx++] = arr[i];
        }
    }
    
    // Fill remaining with zeros
    printf("\\nStep 2 - Filling remaining with zeros:\\n");
    while (nonZeroIdx < size) {
        printf("Placing zero at arr[%d]\\n", nonZeroIdx);
        arr[nonZeroIdx++] = 0;
    }
}

int main() {
    int arr[] = {1, 0, 2, 0, 3, 0, 0, 4, 5};
    int size = 9;
    
    printf("Original array: ");
    for (int i = 0; i < size; i++) printf("%d ", arr[i]);
    printf("\\n\\n");
    
    moveZerosToEnd(arr, size);
    
    printf("\\nFinal array: ");
    for (int i = 0; i < size; i++) printf("%d ", arr[i]);
    printf("\\n");
    
    printf("\\nAlgorithm Analysis:\\n");
    printf("1. Move non-zero elements forward\\n");
    printf("2. Fill remainder with zeros\\n");
    printf("Time: O(n) - single pass\\n");
    printf("Space: O(1) - in-place modification\\n");
    
    return 0;
}`,
      explanation: [
        'Move zeros to end while preserving non-zero order',
        'Two-step approach: collect non-zeros, fill zeros',
        'Single pointer tracks next non-zero position',
        'All comparisons in one loop',
        'Time: O(n), Space: O(1)',
        'Order of non-zero elements maintained',
        'Useful for: sparse arrays, sparse matrices',
        'Similar to: remove duplicates, remove element problems'
      ],
      output: 'Original array: 1 0 2 0 3 0 0 4 5\n\nMoving zeros to end:\n\nStep 1 - Collecting non-zero elements:\narr[0]=1 moved to arr[0]\narr[2]=2 moved to arr[1]\narr[4]=3 moved to arr[2]\narr[7]=4 moved to arr[3]\narr[8]=5 moved to arr[4]\n\nStep 2 - Filling remaining with zeros:\nPlacing zero at arr[5]\nPlacing zero at arr[6]\nPlacing zero at arr[7]\nPlacing zero at arr[8]\n\nFinal array: 1 2 3 4 5 0 0 0 0\n\nAlgorithm Analysis:\n1. Move non-zero elements forward\n2. Fill remainder with zeros\nTime: O(n) - single pass\nSpace: O(1) - in-place modification'
    },

    {
      example: 'Example 10: Contains Duplicate (Interview Question)',
      code: `#include <stdio.h>

// Method 1: Nested loop O(n²)
int containsDuplicate_Nested(int arr[], int size) {
    for (int i = 0; i < size; i++) {
        for (int j = i + 1; j < size; j++) {
            if (arr[i] == arr[j]) return 1;
        }
    }
    return 0;
}

// Method 2: Frequency array
int containsDuplicate_Frequency(int arr[], int size) {
    int freq[100] = {0};
    
    for (int i = 0; i < size; i++) {
        if (freq[arr[i]] > 0) return 1;
        freq[arr[i]]++;
    }
    return 0;
}

int main() {
    int arr1[] = {1, 2, 3, 4, 5};
    int arr2[] = {1, 2, 3, 2, 5};
    int size = 5;
    
    printf("Array 1: ");
    for (int i = 0; i < size; i++) printf("%d ", arr1[i]);
    printf("\\n");
    
    printf("Contains duplicate? %s\\n\\n", 
           containsDuplicate_Frequency(arr1, size) ? "YES" : "NO");
    
    printf("Array 2: ");
    for (int i = 0; i < size; i++) printf("%d ", arr2[i]);
    printf("\\n");
    
    printf("Contains duplicate? %s\\n\\n", 
           containsDuplicate_Frequency(arr2, size) ? "YES" : "NO");
    
    printf("Algorithm Comparison:\\n");
    printf("Nested Loop: O(n²) time, O(1) space\\n");
    printf("Frequency: O(n) time, O(max_element) space\\n");
    printf("Best for interview: Frequency approach\\n");
    
    return 0;
}`,
      explanation: [
        'Classic interview question: detect duplicates',
        'Nested: Simple but O(n²)',
        'Frequency: O(n) using extra space',
        'Return 1 if found, 0 if not',
        'Early return on first duplicate found',
        'Frequency array tracks seen elements',
        'If freq[element] > 0, already seen',
        'Hash set optimal in other languages'
      ],
      output: 'Array 1: 1 2 3 4 5\nContains duplicate? NO\n\nArray 2: 1 2 3 2 5\nContains duplicate? YES\n\nAlgorithm Comparison:\nNested Loop: O(n²) time, O(1) space\nFrequency: O(n) time, O(max_element) space\nBest for interview: Frequency approach'
    }
  ],

  keyPoints: [
    'Sum: Initialize to 0, use += for accumulation',
    'Max/Min: Update only when condition met',
    'Reverse: Two-pointer or create new array',
    'Duplicates: Frequency counting or sorted check',
    'Sliding Window: Efficient for consecutive elements',
    'Prefix Sum: Preprocess for O(1) range queries',
    'Rotation: Reversal technique is most efficient',
    'Merge: Two-pointer technique for sorted arrays',
    'Move Elements: Two-pointer for in-place operations',
    'Always consider time/space tradeoffs',
    'Know multiple approaches and choose wisely',
    'Test boundary cases and edge conditions'
  ]
};
