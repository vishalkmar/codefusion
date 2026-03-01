// LoopsIterationChapters/chapter1.js - for Loop

export const loopsChapter1 = {
  id: 'loops_chapter_1',
  title: 'for Loop',
  info: `The for loop is one of the most fundamental and widely used control structures in C programming. It allows you to execute a block of code repeatedly for a specified number of times. The for loop is particularly useful when you know in advance how many times you want to repeat a code block. It combines initialization, condition checking, and increment/decrement in a single statement, making it concise and readable. The for loop is the preferred choice when working with arrays, performing fixed iterations, and implementing counter-based loops. Understanding the for loop is essential as it forms the foundation for more complex looping patterns and nested iterations in C programming.`,
  
  useCases: [
    'Iterating through array elements with a known size',
    'Counting operations a specific number of times',
    'Processing collections of data sequentially',
    'Generating sequences or performing calculations for ranges',
    'Implementing nested loops for multi-dimensional data structures',
    'Creating loops with predictable termination conditions'
  ],

  features: [
    'Three-part initialization, condition, and increment mechanism',
    'Automatic increment/decrement of counter variable',
    'Clear and concise syntax in a single line declaration',
    'Efficient memory usage with minimal overhead',
    'Supports empty statements and multiple operations',
    'Integrates seamlessly with arrays and string manipulation'
  ],

  tricks: [
    {
      title: 'Using Multiple Counters',
      code: `for (int i = 0, j = 10; i < 5; i++, j--) {
    printf("%d + %d = %d\\n", i, j, i + j);
}`,
      explanation: 'You can initialize and update multiple variables in a single for loop using comma operators. This is useful for operations that need parallel counters moving in opposite directions.'
    },
    {
      title: 'Reverse Loop Iteration',
      code: `for (int i = 9; i >= 0; i--) {
    printf("%d ", i);
}`,
      explanation: 'By decreasing the counter with i--, you can iterate backwards through a range, useful for processing arrays or counting down operations.'
    },
    {
      title: 'Skipping Loop Iterations',
      code: `for (int i = 0; i < 10; i += 2) {
    printf("%d ", i);  // Prints: 0 2 4 6 8
}`,
      explanation: 'Modify the increment value to skip through iterations, such as i+=2 for even numbers or i+=3 for every third element.'
    },
    {
      title: 'Nested Loop Optimization',
      code: `int n = 100;
for (int i = 0; i < n; i++) {
    for (int j = i; j < n; j++) {  // Start j from i, not 0
        // Process pairs (i, j)
    }
}`,
      explanation: 'In nested loops, optimize the inner loop starting point to avoid redundant iterations, especially useful in matrix operations.'
    },
    {
      title: 'Infinite for Loop with Break',
      code: `for (int i = 0; ; i++) {  // Missing condition means infinite
    if (i > 5) break;
    printf("%d ", i);
}`,
      explanation: 'Omitting the condition creates an infinite loop, useful when the exit condition is complex and checked inside the loop body.'
    }
  ],

  codeExamples: [
    {
      title: 'Basic for Loop - Number Printing',
      code: `#include <stdio.h>

int main() {
    printf("Numbers from 1 to 10:\\n");
    for (int i = 1; i <= 10; i++) {
        printf("%d ", i);
    }
    printf("\\n");
    return 0;
}`,
      explanation: 'This demonstrates the basic for loop structure. The loop initializes i to 1, continues while i is less than or equal to 10, and increments i by 1 each iteration.',
      output: 'Numbers from 1 to 10:\n1 2 3 4 5 6 7 8 9 10'
    },
    {
      title: 'Array Processing with for Loop',
      code: `#include <stdio.h>

int main() {
    int arr[] = {10, 20, 30, 40, 50};
    int sum = 0;
    int size = 5;
    
    for (int i = 0; i < size; i++) {
        sum += arr[i];
        printf("arr[%d] = %d, Running sum = %d\\n", i, arr[i], sum);
    }
    
    printf("Total sum: %d\\n", sum);
    return 0;
}`,
      explanation: 'This example shows how to use a for loop to iterate through array elements, accessing each element using the index and calculating a running sum.',
      output: 'arr[0] = 10, Running sum = 10\narr[1] = 20, Running sum = 30\narr[2] = 30, Running sum = 60\narr[3] = 40, Running sum = 100\narr[4] = 50, Running sum = 150\nTotal sum: 150'
    },
    {
      title: 'Multiplication Table with Nested for Loops',
      code: `#include <stdio.h>

int main() {
    printf("3x3 Multiplication Table:\\n");
    for (int i = 1; i <= 3; i++) {
        for (int j = 1; j <= 3; j++) {
            printf("%3d ", i * j);
        }
        printf("\\n");
    }
    return 0;
}`,
      explanation: 'Demonstrates nested for loops where the outer loop controls rows and the inner loop controls columns. Each iteration performs a calculation using both indices.',
      output: '3x3 Multiplication Table:\n  1   2   3\n  2   4   6\n  3   6   9'
    },
    {
      title: 'Computing Factorial with for Loop',
      code: `#include <stdio.h>

int main() {
    int num = 5;
    int factorial = 1;
    
    printf("Calculating factorial of %d:\\n", num);
    for (int i = 1; i <= num; i++) {
        factorial *= i;
        printf("%d! = %d\\n", i, factorial);
    }
    
    printf("\\nFinal result: %d! = %d\\n", num, factorial);
    return 0;
}`,
      explanation: 'This example uses a for loop to calculate the factorial of a number by multiplying all integers from 1 to the given number. Shows accumulation pattern.',
      output: 'Calculating factorial of 5:\n1! = 1\n2! = 2\n3! = 6\n4! = 24\n5! = 120\n\nFinal result: 5! = 120'
    }
  ],

  realWorldApplications: `The for loop is used extensively in real-world applications including array processing in data analysis, database queries, file handling operations, and scientific computations. Web servers use for loops to process batch requests. Graphics libraries use nested for loops to iterate through pixels in images. Game engines use for loops for collision detection between multiple objects. Data processing systems use for loops to filter, sort, and transform collections of data. Financial software uses for loops to calculate compound interest, analyze stock prices, and process transaction histories. Machine learning algorithms use for loops in matrix operations and feature extraction. Operating systems use for loops in scheduling and resource allocation.`
};
