// LoopsIterationChapters/chapter4.js - Nested Loops

export const loopsChapter4 = {
  id: 'loops_chapter_4',
  title: 'Nested Loops',
  info: `Nested loops are loops placed inside other loops, creating multiple levels of iteration. They are essential for processing multi-dimensional data structures such as 2D arrays and matrices. The outer loop controls one dimension while inner loops control other dimensions. Nested loops execute the inner loop completely for each iteration of the outer loop, resulting in exponential execution counts. For example, two nested loops with 10 iterations each execute 100 times total. Nested loops are widely used in matrix operations, pattern printing, searching algorithms, and complex data processing. Understanding nested loop performance is crucial as they can significantly impact execution time and resource usage. Proper optimization techniques for nested loops, such as breaking early on certain conditions, are essential for writing efficient code. Common patterns like triangular patterns, multiplication tables, and matrix transposition rely heavily on nested loops.`,
  
  useCases: [
    'Processing 2D arrays and matrix operations',
    'Printing patterns and ASCII art',
    'Comparing all pairs of elements (bubble sort, finding duplicates)',
    'Generating combinations and permutations',
    'Searching in multi-dimensional data structures',
    'Transposing matrices and performing linear algebra operations'
  ],

  features: [
    'Outer loop controls primary iteration dimension',
    'Inner loops control secondary and tertiary dimensions',
    'Total iterations equal product of all loop iteration counts',
    'allows breaking out of inner loops with labeled breaks',
    'Each loop has independent counter variable',
    'Supports mixing different types of loops (for, while, do-while)'
  ],

  tricks: [
    {
      title: 'Breaking Out of Nested Loops with Labels',
      code: `outer: for (int i = 0; i < 5; i++) {
    for (int j = 0; j < 5; j++) {
        if (i == 2 && j == 3) {
            printf("Breaking out of both loops!\\n");
            break outer;  // Breaks outer loop, not just inner
        }
        printf("(%d, %d) ", i, j);
    }
}`,
      explanation: 'Use labeled break statements to exit multiple nested loops at once. This prevents executing remaining outer loop iterations.'
    },
    {
      title: 'Skipping Nested Loop Iterations',
      code: `for (int i = 0; i < 5; i++) {
    for (int j = 0; j < 5; j++) {
        if (j == 2) continue;  // Skip j=2, go to next j
        printf("(%d, %d) ", i, j);
    }
    printf("\\n");
}`,
      explanation: 'Use continue in nested loops to skip to the next iteration of the inner loop without executing remaining code in that iteration.'
    },
    {
      title: 'Optimizing Nested Loops - Triangular Access',
      code: `for (int i = 0; i < n; i++) {
    for (int j = i; j < n; j++) {  // Start j from i
        // Process only upper triangle
        printf("(%d, %d) ", i, j);
    }
}`,
      explanation: 'For triangular matrices or pair comparisons, start the inner loop from the outer loop counter to avoid redundant iterations.'
    },
    {
      title: 'Nested Loop Performance Optimization',
      code: `int rows = 100, cols = 100;
for (int i = 0; i < rows; i++) {
    for (int j = 0; j < cols; j++) {
        if (arr[i][j] == target) {
            goto found;  // Jump out immediately
        }
    }
}
found:
    printf("Target found or loop completed\\n");`,
      explanation: 'Use goto statements (though debated) to break out of nested loops immediately when a condition is found, avoiding multiple break statements.'
    },
    {
      title: 'Mixing Different Loop Types',
      code: `int count = 0;
for (int i = 0; i < 3; i++) {      // for loop
    int j = 0;
    while (j < 3) {                 // while loop
        count++;
        printf("i=%d, j=%d\\n", i, j);
        j++;
    }
}
printf("Total iterations: %d\\n", count);`,
      explanation: 'Combine different loop types (for, while, do-while) in nested structures for maximum flexibility in different scenarios.'
    }
  ],

  codeExamples: [
    {
      title: 'Multiplication Table with Nested Loops',
      code: `#include <stdio.h>

int main() {
    printf("Multiplication Table (1-5):\\n");
    printf("    1    2    3    4    5\\n");
    printf("-----------------------------\\n");
    
    for (int i = 1; i <= 5; i++) {
        printf("%d | ", i);
        for (int j = 1; j <= 5; j++) {
            printf("%4d ", i * j);
        }
        printf("\\n");
    }
    
    return 0;
}`,
      explanation: 'Classic nested loop example creating a multiplication table. Outer loop controls rows, inner loop controls columns. Each cell contains product of row and column numbers.',
      output: 'Multiplication Table (1-5):\n    1    2    3    4    5\n-----------------------------\n1 |    1    2    3    4    5\n2 |    2    4    6    8   10\n3 |    3    6    9   12   15\n4 |    4    8   12   16   20\n5 |    5   10   15   20   25'
    },
    {
      title: 'Finding Duplicates with Nested Loops',
      code: `#include <stdio.h>

int main() {
    int arr[] = {1, 2, 3, 2, 4, 3, 5};
    int size = 7;
    
    printf("Finding duplicate numbers:\\n");
    
    for (int i = 0; i < size; i++) {
        for (int j = i + 1; j < size; j++) {
            if (arr[i] == arr[j]) {
                printf("Duplicate found: %d at positions %d and %d\\n", 
                       arr[i], i, j);
            }
        }
    }
    
    return 0;
}`,
      explanation: 'Uses nested loops to compare each element with all following elements. The inner loop starts from i+1 to avoid comparing elements with themselves.',
      output: 'Finding duplicate numbers:\nDuplicate found: 2 at positions 1 and 3\nDuplicate found: 3 at positions 2 and 5'
    },
    {
      title: 'Printing Pyramid Pattern',
      code: `#include <stdio.h>

int main() {
    int rows = 5;
    
    printf("Number Pyramid Pattern:\\n");
    for (int i = 1; i <= rows; i++) {
        // Print leading spaces
        for (int j = 0; j < rows - i; j++) {
            printf(" ");
        }
        // Print numbers
        for (int j = 1; j <= i; j++) {
            printf("%d ", j);
        }
        printf("\\n");
    }
    
    return 0;
}`,
      explanation: 'Demonstrates three nested loops: outer for rows, first inner for spacing, second inner for numbers. Shows how multiple nested levels control different aspects of output.',
      output: 'Number Pyramid Pattern:\n    1\n   1 2\n  1 2 3\n 1 2 3 4\n1 2 3 4 5'
    },
    {
      title: 'Matrix Transpose with 2D Arrays',
      code: `#include <stdio.h>

int main() {
    int matrix[3][3] = {{1, 2, 3}, {4, 5, 6}, {7, 8, 9}};
    int transpose[3][3];
    
    printf("Original Matrix:\\n");
    for (int i = 0; i < 3; i++) {
        for (int j = 0; j < 3; j++) {
            printf("%d ", matrix[i][j]);
        }
        printf("\\n");
    }
    
    // Transpose: swap rows and columns
    for (int i = 0; i < 3; i++) {
        for (int j = 0; j < 3; j++) {
            transpose[j][i] = matrix[i][j];
        }
    }
    
    printf("\\nTransposed Matrix:\\n");
    for (int i = 0; i < 3; i++) {
        for (int j = 0; j < 3; j++) {
            printf("%d ", transpose[i][j]);
        }
        printf("\\n");
    }
    
    return 0;
}`,
      explanation: 'Performs matrix transpose where rows become columns and vice versa. Demonstrates practical nested loop application for mathematical operations on 2D arrays.',
      output: 'Original Matrix:\n1 2 3\n4 5 6\n7 8 9\n\nTransposed Matrix:\n1 4 7\n2 5 8\n3 6 9'
    }
  ],

  realWorldApplications: `Nested loops are fundamental in image processing where outer loops iterate through rows and inner loops through pixels/columns. Database query optimization relies on nested loops for join operations between multiple tables. Game development uses nested loops for collision detection between all game objects. Computer graphics rendering uses nested loops for rasterization and scanline algorithms. Machine learning uses nested loops in matrix operations and neural network calculations. Speech recognition uses nested loops in acoustic feature extraction. Scientific simulations use nested loops for spatial grid operations. Data compression algorithms use nested loops for pattern matching. Compiler optimization uses nested loops for register allocation. Search engines use nested loops for relevance ranking computations.`
};
