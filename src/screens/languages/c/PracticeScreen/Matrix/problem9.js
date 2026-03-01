// Problem 9: Sum of Each Column

export const matrixProblem9 = {
  id: 'matrix_column_sum',
  title: 'Problem 9: Sum of Each Column',
  description: 'Calculate and display sum of each column',
  
  cProgram: `#include <stdio.h>

int main() {
    int matrix[3][3], i, j;
    int colSum;
    
    printf("Enter elements of 3x3 matrix:\\n");
    
    for(i = 0; i < 3; i++) {
        for(j = 0; j < 3; j++) {
            scanf("%d", &matrix[i][j]);
        }
    }
    
    printf("\\n=== Matrix ===\\n");
    for(i = 0; i < 3; i++) {
        for(j = 0; j < 3; j++) {
            printf("%d\\t", matrix[i][j]);
        }
        printf("\\n");
    }
    
    printf("\\n=== Column Sums ===\\n");
    for(j = 0; j < 3; j++) {
        colSum = 0;
        for(i = 0; i < 3; i++) {
            colSum += matrix[i][j];
        }
        printf("Column %d sum: %d\\n", j + 1, colSum);
    }
    
    return 0;
}`,

  stepByStep: [
    'Step 1: Include stdio.h library',
    'Step 2: Declare matrix and colSum variable',
    'Step 3: Input matrix elements',
    'Step 4: Display complete matrix',
    'Step 5: Use outer loop for each column',
    'Step 6: Initialize colSum to 0 for each column',
    'Step 7: Use inner loop with varying rows',
    'Step 8: Sum matrix[i][j] for all rows',
    'Step 9: Display sum for current column',
    'Step 10: Return 0'
  ],

  dryRun: [
    {
      input: 'Matrix: 1-9',
      execution: [
        'Column 1: 1+4+7 = 12',
        'Column 2: 2+5+8 = 15',
        'Column 3: 3+6+9 = 18'
      ],
      output: 'Column sums: 12, 15, 18'
    }
  ],

  output: `Enter elements of 3x3 matrix:
1 2 3 4 5 6 7 8 9

=== Matrix ===
1	2	3
4	5	6
7	8	9

=== Column Sums ===
Column 1 sum: 12
Column 2 sum: 15
Column 3 sum: 18`
};
