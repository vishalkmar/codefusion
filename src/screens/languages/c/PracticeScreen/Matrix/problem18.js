// Problem 18: Matrix Multiplication

export const matrixProblem18 = {
  id: 'matrix_multiplication',
  title: 'Problem 18: Matrix Multiplication',
  description: 'Multiply two matrices',
  
  cProgram: `#include <stdio.h>

int main() {
    int matrix1[2][3], matrix2[3][2], result[2][2];
    int i, j, k;
    
    printf("Enter elements of 2x3 matrix (Matrix1):\\n");
    for(i = 0; i < 2; i++) {
        for(j = 0; j < 3; j++) {
            scanf("%d", &matrix1[i][j]);
        }
    }
    
    printf("\\nEnter elements of 3x2 matrix (Matrix2):\\n");
    for(i = 0; i < 3; i++) {
        for(j = 0; j < 2; j++) {
            scanf("%d", &matrix2[i][j]);
        }
    }
    
    for(i = 0; i < 2; i++) {
        for(j = 0; j < 2; j++) {
            result[i][j] = 0;
            for(k = 0; k < 3; k++) {
                result[i][j] += matrix1[i][k] * matrix2[k][j];
            }
        }
    }
    
    printf("\\n=== Matrix 1 (2x3) ===\\n");
    for(i = 0; i < 2; i++) {
        for(j = 0; j < 3; j++) {
            printf("%d\\t", matrix1[i][j]);
        }
        printf("\\n");
    }
    
    printf("\\n=== Matrix 2 (3x2) ===\\n");
    for(i = 0; i < 3; i++) {
        for(j = 0; j < 2; j++) {
            printf("%d\\t", matrix2[i][j]);
        }
        printf("\\n");
    }
    
    printf("\\n=== Result (2x2) ===\\n");
    for(i = 0; i < 2; i++) {
        for(j = 0; j < 2; j++) {
            printf("%d\\t", result[i][j]);
        }
        printf("\\n");
    }
    
    return 0;
}`,

  stepByStep: [
    'Step 1: Include stdio.h library',
    'Step 2: Declare matrix1(2x3), matrix2(3x2), result(2x2)',
    'Step 3: Input matrix1 elements',
    'Step 4: Input matrix2 elements',
    'Step 5: Use triple nested loops for multiplication',
    'Step 6: Columns of matrix1 = rows of matrix2 (3)',
    'Step 7: result[i][j] = sum of matrix1[i][k] * matrix2[k][j]',
    'Step 8: Display original matrices',
    'Step 9: Display result matrix',
    'Step 10: Return 0'
  ],

  dryRun: [
    {
      input: 'Matrix1: 1 2 3 | 4 5 6, Matrix2: 7 8 | 9 10 | 11 12',
      execution: [
        'result[0][0] = 1*7 + 2*9 + 3*11 = 7+18+33 = 58',
        'result[0][1] = 1*8 + 2*10 + 3*12 = 8+20+36 = 64'
      ],
      output: 'Matrix multiplication result'
    }
  ],

  output: `Enter elements of 2x3 matrix (Matrix1):
1 2 3 4 5 6

Enter elements of 3x2 matrix (Matrix2):
7 8 9 10 11 12

=== Matrix 1 (2x3) ===
1	2	3
4	5	6

=== Matrix 2 (3x2) ===
7	8
9	10
11	12

=== Result (2x2) ===
58	64
139	154`
};
