// FunctionsChapters/chapter6.js - Recursion

export const functionsChapter6 = {
  id: 'functions_chapter_6',
  title: 'Recursion',
  info: `Recursion is a programming technique where a function calls itself with modified parameters, using a base case to terminate. Every recursive function must have a base case (termination condition) and a recursive case that makes progress toward the base case. The function calls itself with simpler or smaller parameters until reaching the base case. Recursion is powerful for problems with recursive structure like tree traversal, factorial calculation, and divide-and-conquer algorithms. Each recursive call adds a new frame to the call stack, consuming memory. Deep recursion can cause stack overflow if not careful. Understanding recursion requires visualizing the call stack and understanding how control returns from nested calls. Recursion elegantly expresses solutions to naturally recursive problems but can be less efficient than iteration for simple cases. Common recursive patterns include linear recursion (tail recursion), tree recursion (multiple recursive calls), and mutual recursion (functions calling each other). Mastering recursion opens powerful problem-solving approaches in data structures and algorithms.`,
  
  useCases: [
    'Calculating factorial and mathematical sequences',
    'Traversing tree and graph structures',
    'Implementing divide-and-conquer algorithms (merge sort, quicksort)',
    'Parsing nested structures like expression trees and JSON',
    'Generating permutations and combinations',
    'Implementing backtracking algorithms for puzzle solving'
  ],

  features: [
    'Function calls itself with modified parameters',
    'Base case provides termination condition',
    'Recursive case makes progress toward base case',
    'Each call adds frame to stack, storing local variables',
    'Return values propagate back through call stack',
    'Elegant expression of recursive problem structures'
  ],

  tricks: [
    {
      title: 'Ensuring Base Case is Reached',
      code: `// Good: Parameters move toward base case
int factorial(int n) {
    if (n <= 1) return 1;  // Base case
    return n * factorial(n - 1);  // n becomes smaller
}

// Bad: Could cause infinite recursion
int badRecursion(int n) {
    if (n == 0) return 1;
    return n * badRecursion(n + 1);  // n grows, never hits base case
}`,
      explanation: 'Always ensure parameters move toward the base case. Incrementing when n > 0 causes infinite recursion and stack overflow.'
    },
    {
      title: 'Tail Recursion Optimization',
      code: `// Tail recursion: recursive call is last operation
int sumTail(int n, int accumulator) {
    if (n == 0) return accumulator;
    return sumTail(n - 1, accumulator + n);  // Tail call
}

// Non-tail recursion: more work after recursive call
int sumNotTail(int n) {
    if (n == 0) return 0;
    return n + sumNotTail(n - 1);  // Not tail call
}`,
      explanation: 'Tail recursion can be optimized to iteration by compiler, improving efficiency and reducing stack usage.'
    },
    {
      title: 'Multiple Recursive Calls (Tree Recursion)',
      code: `// Fibonacci with multiple recursive calls
int fibonacci(int n) {
    if (n <= 1) return n;
    return fibonacci(n - 1) + fibonacci(n - 2);
}

// More efficient: Single recursion with iteration
int fibonacciEfficient(int n) {
    int a = 0, b = 1;
    for (int i = 2; i <= n; i++) {
        int temp = a + b;
        a = b;
        b = temp;
    }
    return b;
}`,
      explanation: 'Tree recursion (multiple calls) grows exponentially. For frequently called functions, consider memoization or iteration.'
    },
    {
      title: 'Passing Information Down and Up Recursion',
      code: `// Pass information down via parameters
void printDownUp(int n) {
    printf("Down: %d\\n", n);  // Print on way down
    if (n > 1) {
        printDownUp(n - 1);
    }
    printf("Up: %d\\n", n);    // Print on way up
}

// Returns computed value up the recursion chain
int powerSum(int n) {
    if (n == 0) return 0;
    return n * n + powerSum(n - 1);  // Accumulate on way up
}`,
      explanation: 'Information flows down through parameters and up through return values. Statements before recursive call execute on descent; after execute on ascent.'
    },
    {
      title: 'Indirect Recursion (Mutual Recursion)',
      code: `void functionA(int n);  // Forward declaration
void functionB(int n);

void functionA(int n) {
    if (n == 0) return;
    printf("A: %d\\n", n);
    functionB(n - 1);
}

void functionB(int n) {
    if (n == 0) return;
    printf("B: %d\\n", n);
    functionA(n - 1);
}`,
      explanation: 'Functions can call each other recursively. Requires forward declaration to prevent undefined reference errors.'
    }
  ],

  codeExamples: [
    {
      title: 'Factorial - Simple Linear Recursion',
      code: `#include <stdio.h>

int factorial(int n) {
    printf("factorial(%d) called\\n", n);
    
    if (n <= 1) {
        printf("Base case: factorial(1) = 1\\n");
        return 1;
    }
    
    int result = n * factorial(n - 1);
    printf("factorial(%d) = %d\\n", n, result);
    return result;
}

int main() {
    printf("Factorial Calculation with Recursion\\n");
    printf("====================================\\n\\n");
    
    int num = 5;
    int fact = factorial(num);
    
    printf("\\nFinal Result: %d! = %d\\n", num, fact);
    return 0;
}`,
      explanation: 'Classic factorial example showing recursion descent (calls) and ascent (returns). Each level computes one multiplication.',
      output: 'Factorial Calculation with Recursion\n====================================\n\nfactorial(5) called\nfactorial(4) called\nfactorial(3) called\nfactorial(2) called\nfactorial(1) called\nBase case: factorial(1) = 1\nfactorial(2) = 2\nfactorial(3) = 6\nfactorial(4) = 24\nfactorial(5) = 120\n\nFinal Result: 5! = 120'
    },
    {
      title: 'Fibonacci - Tree Recursion',
      code: `#include <stdio.h>

int callCount = 0;

int fibonacci(int n) {
    callCount++;
    
    if (n <= 1) {
        return n;
    }
    
    return fibonacci(n - 1) + fibonacci(n - 2);
}

int main() {
    printf("Fibonacci with Tree Recursion\\n");
    printf("=============================\\n\\n");
    
    for (int i = 0; i <= 8; i++) {
        callCount = 0;
        int fib = fibonacci(i);
        printf("fib(%d) = %d (function calls: %d)\\n", i, fib, callCount);
    }
    
    printf("\\nNote: Call count grows exponentially for tree recursion!\\n");
    return 0;
}`,
      explanation: 'Tree recursion makes two recursive calls per function. Shows exponential growth in function calls, demonstrating inefficiency.',
      output: 'Fibonacci with Tree Recursion\n=============================\n\nfib(0) = 0 (function calls: 1)\nfib(1) = 1 (function calls: 1)\nfib(2) = 1 (function calls: 3)\nfib(3) = 2 (function calls: 5)\nfib(4) = 3 (function calls: 9)\nfib(5) = 5 (function calls: 15)\nfib(6) = 8 (function calls: 25)\nfib(7) = 13 (function calls: 41)\nfib(8) = 21 (function calls: 67)\n\nNote: Call count grows exponentially for tree recursion!'
    },
    {
      title: 'Sum of Array Elements - Recursive Processing',
      code: `#include <stdio.h>

int sumArray(int arr[], int size) {
    printf("Summing array of size %d\\n", size);
    
    if (size == 0) {
        return 0;
    }
    
    return arr[size - 1] + sumArray(arr, size - 1);
}

void printArrayRecursive(int arr[], int size, int index) {
    if (index == size) {
        return;
    }
    
    printf("%d ", arr[index]);
    printArrayRecursive(arr, size, index + 1);
}

int main() {
    int numbers[] = {10, 20, 30, 40, 50};
    int size = 5;
    
    printf("Array Recursion Examples\\n");
    printf("========================\\n\\n");
    
    printf("Array elements: ");
    printArrayRecursive(numbers, size, 0);
    printf("\\n\\n");
    
    int sum = sumArray(numbers, size);
    printf("\\nSum of array: %d\\n", sum);
    
    return 0;
}`,
      explanation: 'Demonstrates recursive array processing. One function recursively prints, another recursively sums by reducing array size.',
      output: 'Array Recursion Examples\n========================\n\nArray elements: 10 20 30 40 50\n\nSumming array of size 5\nSumming array of size 4\nSumming array of size 3\nSumming array of size 2\nSumming array of size 1\nSum of array: 150'
    },
    {
      title: 'Binary Search - Efficient Recursive Algorithm',
      code: `#include <stdio.h>

int binarySearch(int arr[], int left, int right, int target) {
    if (left > right) {
        return -1;  // Not found
    }
    
    int mid = left + (right - left) / 2;
    
    if (arr[mid] == target) {
        return mid;  // Found at mid
    }
    
    if (arr[mid] > target) {
        return binarySearch(arr, left, mid - 1, target);  // Search left
    } else {
        return binarySearch(arr, mid + 1, right, target);  // Search right
    }
}

int main() {
    int sortedArray[] = {5, 12, 19, 23, 31, 45, 58, 67, 89, 95};
    int size = 10;
    
    printf("Binary Search (Recursive)\\n");
    printf("=========================\\n\\n");
    
    printf("Sorted array: ");
    for (int i = 0; i < size; i++) {
        printf("%d ", sortedArray[i]);
    }
    printf("\\n\\n");
    
    int targets[] = {23, 50, 95, 5};
    
    for (int i = 0; i < 4; i++) {
        int pos = binarySearch(sortedArray, 0, size - 1, targets[i]);
        if (pos != -1) {
            printf("Target %d found at index %d\\n", targets[i], pos);
        } else {
            printf("Target %d not found\\n", targets[i]);
        }
    }
    
    return 0;
}`,
      explanation: 'Binary search uses recursive divide-and-conquer. Each call searches half the remaining array, achieving O(log n) efficiency.',
      output: 'Binary Search (Recursive)\n=========================\n\nSorted array: 5 12 19 23 31 45 58 67 89 95\n\nTarget 23 found at index 3\nTarget 50 not found\nTarget 95 found at index 9\nTarget 5 found at index 0'
    }
  ],

  realWorldApplications: `Tree traversal in file systems, DOM structures, and XML parsing relies on recursion. Merge sort and quicksort use recursive divide-and-conquer for efficient sorting. Depth-first search in graphs uses recursion for path finding. Compiler parsers use recursion for parsing nested expressions and function definitions. Backtracking algorithms in puzzle solvers (Sudoku, N-Queens) use recursion. Fractal generation for graphics uses recursive geometry. Dynamic programming uses recursion with memoization for optimization problems. Expression evaluation uses recursive descent parsing. Game AI uses recursive minimax algorithms for decision trees. JSON/XML parsing uses recursive descent for nested structure handling. Directory traversal in operating systems uses recursion to descend folder hierarchies.`
};
