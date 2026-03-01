// LoopsIterationChapters/chapter5.js - break and continue

export const loopsChapter5 = {
  id: 'loops_chapter_5',
  title: 'break and continue',
  info: `The break and continue statements are flow control keywords that modify loop execution. The break statement immediately terminates the loop and transfers control to the statement following the loop, useful for exiting early when a condition is met. The continue statement skips the remaining statements in the current iteration and jumps to the next iteration, useful for bypassing unnecessary processing. break is commonly used with search operations, validation checks, and error handling. continue is used for filtering, skipping invalid data, and optimizing performance by avoiding unnecessary calculations. In nested loops, break exits only the innermost enclosing loop, while labeled break statements (in some languages) allow exiting multiple levels. Understanding when and how to use these statements is crucial for writing clean, efficient loops. Misusing break and continue can lead to unexpected behavior and hard-to-debug code, so they should be used judiciously and with clear intent.`,
  
  useCases: [
    'Exiting search loops when target is found',
    'Skipping invalid or unwanted data items',
    'Handling error conditions and terminating early',
    'Implementing early exit strategies for performance',
    'Filtering data items based on conditions',
    'Breaking out of loops in nested structures with labeled breaks'
  ],

  features: [
    'break terminates the innermost enclosing loop immediately',
    'continue skips to the next iteration of the current loop',
    'Both work with for, while, and do-while loops',
    'break transfers control after the loop body',
    'continue transfers control to the loop counter update (if present)',
    'Labeled breaks allow exiting multiple nested loops'
  ],

  tricks: [
    {
      title: 'Using break for Early Exit in Search',
      code: `int found = 0;
for (int i = 0; i < 1000; i++) {
    if (arr[i] == target) {
        found = 1;
        break;  // Exit immediately when found
    }
}
if (found) printf("Target found!\\n");`,
      explanation: 'Using break to exit a search loop immediately upon finding the target prevents unnecessary iterations and improves performance.'
    },
    {
      title: 'Filtering with continue',
      code: `for (int i = 0; i < 100; i++) {
    if (i % 2 == 0) {  // Skip even numbers
        continue;
    }
    printf("%d ", i);  // Only odd numbers printed
}`,
      explanation: 'continue skips the printf statement for even numbers, allowing you to filter data without nested if statements.'
    },
    {
      title: 'Breaking Out of Nested Loops',
      code: `int found = 0;
for (int i = 0; i < 5 && !found; i++) {
    for (int j = 0; j < 5; j++) {
        if (matrix[i][j] == target) {
            found = 1;
            break;  // Breaks inner loop
        }
    }
}
// found controls that inner break also exits outer loop`,
      explanation: 'Use a flag variable to break out of nested loops since a single break only exits the innermost loop.'
    },
    {
      title: 'Skipping Invalid Input Processing',
      code: `for (int i = 0; i < num_entries; i++) {
    if (data[i] < 0 || data[i] > 100) {
        continue;  // Skip invalid entries
    }
    // Process only valid data
    sum += data[i];
    count++;
}`,
      explanation: 'Use continue to skip processing invalid or out-of-range data, keeping the main logic clean and readable.'
    },
    {
      title: 'Complex Break Condition with State',
      code: `int iterations = 0;
int max_iterations = 100;
for (int i = 0; i < n && iterations < max_iterations; i++) {
    if (data[i] == NULL) {
        break;  // Exit on null terminator
    }
    if (data[i] < threshold) {
        continue;  // Skip and don't increment condition
    }
    process(data[i]);
    iterations++;
}`,
      explanation: 'Combine break and continue with multiple conditions to handle complex scenarios like processing until null or reaching iteration limits.'
    }
  ],

  codeExamples: [
    {
      title: 'Using break - Early Exit from Search',
      code: `#include <stdio.h>

int main() {
    int arr[] = {10, 25, 33, 42, 55, 67, 78, 89, 91};
    int size = 9;
    int target = 55;
    
    printf("Searching for %d in array...\\n", target);
    int position = -1;
    
    for (int i = 0; i < size; i++) {
        printf("Checking position %d: %d\\n", i, arr[i]);
        if (arr[i] == target) {
            position = i;
            break;  // Exit loop immediately
        }
    }
    
    if (position != -1) {
        printf("\\nTarget %d found at position %d\\n", target, position);
    } else {
        printf("\\nTarget not found\\n");
    }
    
    return 0;
}`,
      explanation: 'Demonstrates break statement stopping the loop as soon as the target value is found. Without break, the loop would continue unnecessarily.',
      output: 'Searching for 55 in array...\nChecking position 0: 10\nChecking position 1: 25\nChecking position 2: 33\nChecking position 3: 42\nChecking position 4: 55\n\nTarget 55 found at position 4'
    },
    {
      title: 'Using continue - Skip Even Numbers',
      code: `#include <stdio.h>

int main() {
    printf("Printing only odd numbers from 1 to 10:\\n");
    
    for (int i = 1; i <= 10; i++) {
        if (i % 2 == 0) {  // If even
            continue;      // Skip to next iteration
        }
        printf("%d ", i);
    }
    
    printf("\\n\\nDone!\\n");
    return 0;
}`,
      explanation: 'Shows how continue skips the printf statement for even numbers. The loop continues to the next iteration without executing remaining code.',
      output: 'Printing only odd numbers from 1 to 10:\n1 3 5 7 9\n\nDone!'
    },
    {
      title: 'Combining break and continue',
      code: `#include <stdio.h>

int main() {
    printf("Processing numbers with break and continue:\\n");
    printf("Skipping evens, stopping at 15\\n\\n");
    
    for (int i = 1; i <= 20; i++) {
        if (i % 2 == 0) {
            continue;  // Skip even numbers
        }
        
        if (i == 15) {
            printf("%d - STOP HERE\\n", i);
            break;    // Exit loop at 15
        }
        
        printf("%d ", i);
    }
    
    printf("\\nLoop ended\\n");
    return 0;
}`,
      explanation: 'Combines both statements: continue skips even numbers, break exits the loop when reaching 15. Shows how both can work together.',
      output: 'Processing numbers with break and continue:\nSkipping evens, stopping at 15\n\n1 3 5 7 9 11 13 \n15 - STOP HERE\nLoop ended'
    },
    {
      title: 'Input Validation with continue and break',
      code: `#include <stdio.h>

int main() {
    int sum = 0;
    int count = 0;
    int num;
    
    printf("Enter 5 positive numbers (enter -1 to stop early):\\n");
    
    for (int i = 0; i < 5; i++) {
        printf("Number %d: ", i + 1);
        scanf("%d", &num);
        
        if (num == -1) {
            break;  // Stop early if -1
        }
        
        if (num < 0) {
            printf("Negative! Skipping...\\n");
            continue;  // Skip negative numbers
        }
        
        sum += num;
        count++;
    }
    
    if (count > 0) {
        printf("\\nAverage of %d numbers: %.2f\\n", count, (float)sum / count);
    }
    
    return 0;
}`,
      explanation: 'Practical example combining continue to skip invalid negative numbers and break to exit early on sentinel value -1. Shows real-world input processing pattern.',
      output: 'Enter 5 positive numbers (enter -1 to stop early):\nNumber 1: 10\nNumber 2: -5\nNegative! Skipping...\nNumber 3: 20\nNumber 4: -1\n\nAverage of 2 numbers: 15.00'
    }
  ],

  realWorldApplications: `Break and continue statements are essential in data processing pipelines where you need to skip invalid records or stop processing on error conditions. Search engines use break statements to stop scanning results after reaching quota. Database query engines use continue to skip rows that don't match filter criteria. File parsers use break to stop reading on EOF or error conditions. Network protocols use continue to skip malformed packets. Real-time systems use break to stop processing on timeout conditions. Game development uses break to stop animation loops on specific events. Logging systems use continue to skip debug-level logs in production. Compiler optimizations use break to exit when register allocation fails. Financial systems use break to stop transaction processing on insufficient funds or fraud detection.`
};
