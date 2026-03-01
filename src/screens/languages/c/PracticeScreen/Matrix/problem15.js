// Problem 15: Diagonal Sum

export const matrixProblem15 = {
  id: 'matrix_diagonal_sum',
  title: 'Problem 15: Diagonal Sum',
  description: 'Calculate sum of diagonal elements',
  
  cProgram: `#include <stdio.h>

int main() {
    int matrix[3][3], i, j;
    int primarySum = 0, secondarySum = 0;
    
    printf("Enter elements of 3x3 matrix:\\n");
    for(i = 0; i < 3; i++) {
        for(j = 0; j < 3; j++) {
            scanf("%d", &matrix[i][j]);
        }
    }
    
    for(i = 0; i < 3; i++) {
        primarySum += matrix[i][i];
        secondarySum += matrix[i][3 - 1 - i];
    }
    
    printf("\\n=== Matrix ===\\n");
    for(i = 0; i < 3; i++) {
        for(j = 0; j < 3; j++) {
            printf("%d\\t", matrix[i][j]);
        }
        printf("\\n");
    }
    
    printf("\\nPrimary diagonal (top-left to bottom-right) sum: %d\\n", primarySum);
    printf("Secondary diagonal (top-right to bottom-left) sum: %d\\n", secondarySum);
    printf("Total diagonal sum: %d\\n", primarySum + secondarySum);
    
    return 0;
}`,

  stepByStep: [
    'Step 1: Include stdio.h library',
    'Step 2: Declare matrix and sum variables',
    'Step 3: Initialize both sums to 0',
    'Step 4: Input matrix elements',
    'Step 5: Use loop for both diagonals',
    'Step 6: Primary diagonal: matrix[i][i]',
    'Step 7: Secondary diagonal: matrix[i][3-1-i]',
    'Step 8: Add to respective sum variables',
    'Step 9: Display both diagonal sums',
    'Step 10: Return 0'
  ],

  dryRun: [
    {
      input: 'Matrix: 1-9',
      execution: [
        'Primary: 1+5+9 = 15',
        'Secondary: 3+5+7 = 15',
        'Note: 5 appears in both'
      ],
      output: 'Both sums calculated'
    }
  ],

  output: `Enter elements of 3x3 matrix:
1 2 3 4 5 6 7 8 9

=== Matrix ===
1	2	3
4	5	6
7	8	9

Primary diagonal (top-left to bottom-right) sum: 15
Secondary diagonal (top-right to bottom-left) sum: 15
Total diagonal sum: 30`
};
