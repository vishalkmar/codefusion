// Problem 16: Check Upper Triangular Matrix

export const matrixProblem16 = {
  id: 'matrix_upper_triangular',
  title: 'Problem 16: Check Upper Triangular Matrix',
  description: 'Check if matrix is upper triangular',
  
  cProgram: `#include <stdio.h>

int main() {
    int matrix[3][3], i, j;
    int isUpperTriangular = 1;
    
    printf("Enter elements of 3x3 matrix:\\n");
    for(i = 0; i < 3; i++) {
        for(j = 0; j < 3; j++) {
            scanf("%d", &matrix[i][j]);
        }
    }
    
    for(i = 0; i < 3; i++) {
        for(j = 0; j < i; j++) {
            if(matrix[i][j] != 0) {
                isUpperTriangular = 0;
                break;
            }
        }
        if(!isUpperTriangular) break;
    }
    
    printf("\\n=== Matrix ===\\n");
    for(i = 0; i < 3; i++) {
        for(j = 0; j < 3; j++) {
            printf("%d\\t", matrix[i][j]);
        }
        printf("\\n");
    }
    
    if(isUpperTriangular) {
        printf("\\nThis is an UPPER TRIANGULAR MATRIX\\n");
    } else {
        printf("\\nThis is NOT an upper triangular matrix\\n");
    }
    
    return 0;
}`,

  stepByStep: [
    'Step 1: Include stdio.h library',
    'Step 2: Declare matrix and isUpperTriangular flag',
    'Step 3: Initialize flag to 1',
    'Step 4: Input matrix elements',
    'Step 5: Upper triangular has zeros below diagonal',
    'Step 6: Use nested loops',
    'Step 7: Check if matrix[i][j] == 0 for i > j',
    'Step 8: If any non-zero found below diagonal, flag = 0',
    'Step 9: Display matrix and result',
    'Step 10: Return 0'
  ],

  dryRun: [
    {
      input: 'Upper triangular: 1 2 3 | 0 4 5 | 0 0 6',
      execution: [
        'Check below diagonal:',
        'matrix[1][0] = 0: ok',
        'matrix[2][0] = 0, matrix[2][1] = 0: ok'
      ],
      output: 'Matrix is upper triangular'
    }
  ],

  output: `Enter elements of 3x3 matrix:
1 2 3 0 4 5 0 0 6

=== Matrix ===
1	2	3
0	4	5
0	0	6

This is an UPPER TRIANGULAR MATRIX`
};
