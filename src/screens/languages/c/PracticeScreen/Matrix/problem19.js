// Problem 19: Check Sparse Matrix

export const matrixProblem19 = {
  id: 'matrix_sparse_check',
  title: 'Problem 19: Check Sparse Matrix',
  description: 'Check if matrix is sparse (mostly zeros)',
  
  cProgram: `#include <stdio.h>

int main() {
    int matrix[3][3], i, j;
    int zeroCount = 0, nonZeroCount = 0;
    
    printf("Enter elements of 3x3 matrix:\\n");
    for(i = 0; i < 3; i++) {
        for(j = 0; j < 3; j++) {
            scanf("%d", &matrix[i][j]);
            if(matrix[i][j] == 0) {
                zeroCount++;
            } else {
                nonZeroCount++;
            }
        }
    }
    
    printf("\\n=== Matrix ===\\n");
    for(i = 0; i < 3; i++) {
        for(j = 0; j < 3; j++) {
            printf("%d\\t", matrix[i][j]);
        }
        printf("\\n");
    }
    
    printf("\\nZero elements: %d\\n", zeroCount);
    printf("Non-zero elements: %d\\n", nonZeroCount);
    
    if(zeroCount > nonZeroCount) {
        printf("\\nThis is a SPARSE MATRIX\\n");
    } else {
        printf("\\nThis is NOT a sparse matrix\\n");
    }
    
    return 0;
}`,

  stepByStep: [
    'Step 1: Include stdio.h library',
    'Step 2: Declare matrix and counters',
    'Step 3: Initialize both counters to 0',
    'Step 4: Input matrix elements',
    'Step 5: Count zeros and non-zeros during input',
    'Step 6: Display matrix',
    'Step 7: Display zero and non-zero counts',
    'Step 8: If zeros > non-zeros, matrix is sparse',
    'Step 9: Display result',
    'Step 10: Return 0'
  ],

  dryRun: [
    {
      input: 'Matrix with 6 zeros and 3 non-zeros',
      execution: [
        'zeroCount = 6',
        'nonZeroCount = 3',
        '6 > 3: sparse'
      ],
      output: 'Matrix is sparse'
    }
  ],

  output: `Enter elements of 3x3 matrix:
1 0 0 0 2 0 0 0 3

=== Matrix ===
1	0	0
0	2	0
0	0	3

Zero elements: 6
Non-zero elements: 3

This is a SPARSE MATRIX`
};
