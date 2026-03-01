// Problem 14: Check Identity Matrix

export const matrixProblem14 = {
  id: 'matrix_identity_check',
  title: 'Problem 14: Check Identity Matrix',
  description: 'Check if matrix is identity matrix',
  
  cProgram: `#include <stdio.h>

int main() {
    int matrix[3][3], i, j;
    int isIdentity = 1;
    
    printf("Enter elements of 3x3 matrix:\\n");
    for(i = 0; i < 3; i++) {
        for(j = 0; j < 3; j++) {
            scanf("%d", &matrix[i][j]);
        }
    }
    
    for(i = 0; i < 3; i++) {
        for(j = 0; j < 3; j++) {
            if(i == j) {
                if(matrix[i][j] != 1) {
                    isIdentity = 0;
                    break;
                }
            } else {
                if(matrix[i][j] != 0) {
                    isIdentity = 0;
                    break;
                }
            }
        }
        if(!isIdentity) break;
    }
    
    printf("\\n=== Matrix ===\\n");
    for(i = 0; i < 3; i++) {
        for(j = 0; j < 3; j++) {
            printf("%d\\t", matrix[i][j]);
        }
        printf("\\n");
    }
    
    if(isIdentity) {
        printf("\\nThis is an IDENTITY MATRIX\\n");
    } else {
        printf("\\nThis is NOT an identity matrix\\n");
    }
    
    return 0;
}`,

  stepByStep: [
    'Step 1: Include stdio.h library',
    'Step 2: Declare matrix and isIdentity flag',
    'Step 3: Initialize isIdentity to 1',
    'Step 4: Input matrix elements',
    'Step 5: Use nested loops to check',
    'Step 6: Diagonal elements must be 1',
    'Step 7: Non-diagonal elements must be 0',
    'Step 8: If any mismatch, set isIdentity to 0',
    'Step 9: Display matrix and result',
    'Step 10: Return 0'
  ],

  dryRun: [
    {
      input: 'Identity matrix: 1 0 0 | 0 1 0 | 0 0 1',
      execution: [
        'Check diagonal: all are 1',
        'Check non-diagonal: all are 0',
        'isIdentity = 1'
      ],
      output: 'Matrix is identity'
    }
  ],

  output: `Enter elements of 3x3 matrix:
1 0 0 0 1 0 0 0 1

=== Matrix ===
1	0	0
0	1	0
0	0	1

This is an IDENTITY MATRIX`
};
