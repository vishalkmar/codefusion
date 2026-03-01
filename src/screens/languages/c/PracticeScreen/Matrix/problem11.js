// Problem 11: Matrix Subtraction

export const matrixProblem11 = {
  id: 'matrix_subtraction',
  title: 'Problem 11: Matrix Subtraction',
  description: 'Subtract one matrix from another',
  
  cProgram: `#include <stdio.h>

int main() {
    int matrix1[3][3], matrix2[3][3], result[3][3];
    int i, j;
    
    printf("Enter elements of first 3x3 matrix:\\n");
    for(i = 0; i < 3; i++) {
        for(j = 0; j < 3; j++) {
            scanf("%d", &matrix1[i][j]);
        }
    }
    
    printf("\\nEnter elements of second 3x3 matrix:\\n");
    for(i = 0; i < 3; i++) {
        for(j = 0; j < 3; j++) {
            scanf("%d", &matrix2[i][j]);
        }
    }
    
    for(i = 0; i < 3; i++) {
        for(j = 0; j < 3; j++) {
            result[i][j] = matrix1[i][j] - matrix2[i][j];
        }
    }
    
    printf("\\n=== Matrix 1 ===\\n");
    for(i = 0; i < 3; i++) {
        for(j = 0; j < 3; j++) {
            printf("%d\\t", matrix1[i][j]);
        }
        printf("\\n");
    }
    
    printf("\\n=== Matrix 2 ===\\n");
    for(i = 0; i < 3; i++) {
        for(j = 0; j < 3; j++) {
            printf("%d\\t", matrix2[i][j]);
        }
        printf("\\n");
    }
    
    printf("\\n=== Result (Matrix1 - Matrix2) ===\\n");
    for(i = 0; i < 3; i++) {
        for(j = 0; j < 3; j++) {
            printf("%d\\t", result[i][j]);
        }
        printf("\\n");
    }
    
    return 0;
}`,

  stepByStep: [
    'Step 1: Include stdio.h library',
    'Step 2: Declare three 3x3 matrices',
    'Step 3: Input first matrix elements',
    'Step 4: Input second matrix elements',
    'Step 5: Subtract corresponding elements',
    'Step 6: result[i][j] = matrix1[i][j] - matrix2[i][j]',
    'Step 7: Display all three matrices',
    'Step 8: Result shows subtraction',
    'Step 9: Return 0'
  ],

  dryRun: [
    {
      input: 'Matrix1: 9-1, Matrix2: 1-9',
      execution: [
        'result[0][0] = 9 - 1 = 8',
        'Subtract all corresponding elements'
      ],
      output: 'Difference of two matrices'
    }
  ],

  output: `Enter elements of first 3x3 matrix:
9 8 7 6 5 4 3 2 1

Enter elements of second 3x3 matrix:
1 2 3 4 5 6 7 8 9

=== Result (Matrix1 - Matrix2) ===
8	6	4
2	0	-2
-4	-6	-8`
};
