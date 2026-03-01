// Problem 4: Find Min and Max in Matrix

export const matrixProblem4 = {
  id: 'matrix_min_max',
  title: 'Problem 4: Find Min and Max in Matrix',
  description: 'Find minimum and maximum elements in matrix',
  
  cProgram: `#include <stdio.h>

int main() {
    int matrix[3][3], i, j;
    int min, max;
    
    printf("Enter elements of 3x3 matrix:\\n");
    
    for(i = 0; i < 3; i++) {
        for(j = 0; j < 3; j++) {
            scanf("%d", &matrix[i][j]);
        }
    }
    
    min = max = matrix[0][0];
    
    for(i = 0; i < 3; i++) {
        for(j = 0; j < 3; j++) {
            if(matrix[i][j] < min) {
                min = matrix[i][j];
            }
            if(matrix[i][j] > max) {
                max = matrix[i][j];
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
    
    printf("\\nMinimum element: %d\\n", min);
    printf("Maximum element: %d\\n", max);
    
    return 0;
}`,

  stepByStep: [
    'Step 1: Include stdio.h library',
    'Step 2: Declare 3x3 matrix and min, max variables',
    'Step 3: Input matrix elements',
    'Step 4: Initialize min and max to matrix[0][0]',
    'Step 5: Use nested for loops to traverse matrix',
    'Step 6: Compare each element with min and max',
    'Step 7: Update min if element is smaller',
    'Step 8: Update max if element is larger',
    'Step 9: Display matrix, min, and max',
    'Step 10: Return 0'
  ],

  dryRun: [
    {
      input: 'Matrix: 3 7 2 | 8 1 6 | 4 9 5',
      execution: [
        'min = max = 3',
        'Compare all: 1 < 3, min=1',
        'Compare all: 9 > 3, max=9'
      ],
      output: 'Min=1, Max=9'
    }
  ],

  output: `Enter elements of 3x3 matrix:
3 7 2 8 1 6 4 9 5

=== Matrix ===
3	7	2
8	1	6
4	9	5

Minimum element: 1
Maximum element: 9`
};
