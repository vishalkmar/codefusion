// Problem 12: Scalar Multiplication

export const matrixProblem12 = {
  id: 'matrix_scalar_multiply',
  title: 'Problem 12: Scalar Multiplication',
  description: 'Multiply matrix by a scalar value',
  
  cProgram: `#include <stdio.h>

int main() {
    int matrix[3][3], result[3][3];
    int i, j, scalar;
    
    printf("Enter elements of 3x3 matrix:\\n");
    for(i = 0; i < 3; i++) {
        for(j = 0; j < 3; j++) {
            scanf("%d", &matrix[i][j]);
        }
    }
    
    printf("\\nEnter scalar value: ");
    scanf("%d", &scalar);
    
    for(i = 0; i < 3; i++) {
        for(j = 0; j < 3; j++) {
            result[i][j] = matrix[i][j] * scalar;
        }
    }
    
    printf("\\n=== Original Matrix ===\\n");
    for(i = 0; i < 3; i++) {
        for(j = 0; j < 3; j++) {
            printf("%d\\t", matrix[i][j]);
        }
        printf("\\n");
    }
    
    printf("\\n=== Result (Matrix * %d) ===\\n", scalar);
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
    'Step 2: Declare matrix and scalar variable',
    'Step 3: Input matrix elements',
    'Step 4: Input scalar value',
    'Step 5: Use nested loops to multiply',
    'Step 6: result[i][j] = matrix[i][j] * scalar',
    'Step 7: Display original matrix',
    'Step 8: Display result matrix',
    'Step 9: Return 0'
  ],

  dryRun: [
    {
      input: 'Matrix: 1-9, scalar=2',
      execution: [
        'result[0][0] = 1 * 2 = 2',
        'result[0][1] = 2 * 2 = 4',
        'All elements multiplied by 2'
      ],
      output: 'Matrix multiplied by scalar'
    }
  ],

  output: `Enter elements of 3x3 matrix:
1 2 3 4 5 6 7 8 9

Enter scalar value: 2

=== Original Matrix ===
1	2	3
4	5	6
7	8	9

=== Result (Matrix * 2) ===
2	4	6
8	10	12
14	16	18`
};
