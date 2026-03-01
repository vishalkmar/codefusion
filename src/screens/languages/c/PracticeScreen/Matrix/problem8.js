// Problem 8: Sum of Each Row

export const matrixProblem8 = {
  id: 'matrix_row_sum',
  title: 'Problem 8: Sum of Each Row',
  description: 'Calculate and display sum of each row',
  
  cProgram: `#include <stdio.h>

int main() {
    int matrix[3][3], i, j;
    int rowSum;
    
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
    
    printf("\\n=== Row Sums ===\\n");
    for(i = 0; i < 3; i++) {
        rowSum = 0;
        for(j = 0; j < 3; j++) {
            rowSum += matrix[i][j];
        }
        printf("Row %d sum: %d\\n", i + 1, rowSum);
    }
    
    return 0;
}`,

  stepByStep: [
    'Step 1: Include stdio.h library',
    'Step 2: Declare matrix and rowSum variable',
    'Step 3: Input matrix elements',
    'Step 4: Display complete matrix',
    'Step 5: Use outer loop for each row',
    'Step 6: Initialize rowSum to 0 for each row',
    'Step 7: Use inner loop to sum row elements',
    'Step 8: Display sum for current row',
    'Step 9: Repeat for all rows',
    'Step 10: Return 0'
  ],

  dryRun: [
    {
      input: 'Matrix: 1-9',
      execution: [
        'Row 1: 1+2+3 = 6',
        'Row 2: 4+5+6 = 15',
        'Row 3: 7+8+9 = 24'
      ],
      output: 'Row sums: 6, 15, 24'
    }
  ],

  output: `Enter elements of 3x3 matrix:
1 2 3 4 5 6 7 8 9

=== Matrix ===
1	2	3
4	5	6
7	8	9

=== Row Sums ===
Row 1 sum: 6
Row 2 sum: 15
Row 3 sum: 24`
};
