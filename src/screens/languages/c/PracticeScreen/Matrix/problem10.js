// Problem 10: Matrix Addition

export const matrixProblem10 = {
  id: 'matrix_addition',
  title: 'Problem 10: Matrix Addition',
  description: 'Add two matrices and display result',
  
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
            result[i][j] = matrix1[i][j] + matrix2[i][j];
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
    
    printf("\\n=== Result (Matrix1 + Matrix2) ===\\n");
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
    'Step 2: Declare three 3x3 matrices: matrix1, matrix2, result',
    'Step 3: Input elements for first matrix',
    'Step 4: Input elements for second matrix',
    'Step 5: Use nested loops to add matrices',
    'Step 6: result[i][j] = matrix1[i][j] + matrix2[i][j]',
    'Step 7: Display first matrix',
    'Step 8: Display second matrix',
    'Step 9: Display result matrix',
    'Step 10: Return 0'
  ],

  dryRun: [
    {
      input: 'Matrix1: 1-9, Matrix2: 1-9',
      execution: [
        'result[0][0] = 1 + 1 = 2',
        'result[0][1] = 2 + 2 = 4',
        'All elements added'
      ],
      output: 'Sum of two matrices'
    }
  ],

  output: `Enter elements of first 3x3 matrix:
1 2 3 4 5 6 7 8 9

Enter elements of second 3x3 matrix:
1 2 3 4 5 6 7 8 9

=== Matrix 1 ===
1	2	3
4	5	6
7	8	9

=== Matrix 2 ===
1	2	3
4	5	6
7	8	9

=== Result (Matrix1 + Matrix2) ===
2	4	6
8	10	12
14	16	18`
};
