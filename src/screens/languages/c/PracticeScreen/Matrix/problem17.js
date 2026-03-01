// Problem 17: Check Lower Triangular Matrix

export const matrixProblem17 = {
  id: 'matrix_lower_triangular',
  title: 'Problem 17: Check Lower Triangular Matrix',
  description: 'Check if matrix is lower triangular',
  
  cProgram: `#include <stdio.h>

int main() {
    int matrix[3][3], i, j;
    int isLowerTriangular = 1;
    
    printf("Enter elements of 3x3 matrix:\\n");
    for(i = 0; i < 3; i++) {
        for(j = 0; j < 3; j++) {
            scanf("%d", &matrix[i][j]);
        }
    }
    
    for(i = 0; i < 3; i++) {
        for(j = i + 1; j < 3; j++) {
            if(matrix[i][j] != 0) {
                isLowerTriangular = 0;
                break;
            }
        }
        if(!isLowerTriangular) break;
    }
    
    printf("\\n=== Matrix ===\\n");
    for(i = 0; i < 3; i++) {
        for(j = 0; j < 3; j++) {
            printf("%d\\t", matrix[i][j]);
        }
        printf("\\n");
    }
    
    if(isLowerTriangular) {
        printf("\\nThis is a LOWER TRIANGULAR MATRIX\\n");
    } else {
        printf("\\nThis is NOT a lower triangular matrix\\n");
    }
    
    return 0;
}`,

  stepByStep: [
    'Step 1: Include stdio.h library',
    'Step 2: Declare matrix and isLowerTriangular flag',
    'Step 3: Initialize flag to 1',
    'Step 4: Input matrix elements',
    'Step 5: Lower triangular has zeros above diagonal',
    'Step 6: Use nested loops',
    'Step 7: Check if matrix[i][j] == 0 for i < j',
    'Step 8: If any non-zero found above diagonal, flag = 0',
    'Step 9: Display matrix and result',
    'Step 10: Return 0'
  ],

  dryRun: [
    {
      input: 'Lower triangular: 1 0 0 | 2 3 0 | 4 5 6',
      execution: [
        'Check above diagonal:',
        'matrix[0][1] = 0, matrix[0][2] = 0: ok',
        'matrix[1][2] = 0: ok'
      ],
      output: 'Matrix is lower triangular'
    }
  ],

  output: `Enter elements of 3x3 matrix:
1 0 0 2 3 0 4 5 6

=== Matrix ===
1	0	0
2	3	0
4	5	6

This is a LOWER TRIANGULAR MATRIX`
};
