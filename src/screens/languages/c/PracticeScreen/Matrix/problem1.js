// Problem 1: Read and Print Matrix

export const matrixProblem1 = {
  id: 'matrix_read_print',
  title: 'Problem 1: Read and Print Matrix',
  description: 'Read a matrix from user and display it',
  
  cProgram: `#include <stdio.h>

int main() {
    int matrix[3][3], i, j;
    
    printf("Enter elements of 3x3 matrix:\\n");
    
    for(i = 0; i < 3; i++) {
        for(j = 0; j < 3; j++) {
            printf("Element [%d][%d]: ", i + 1, j + 1);
            scanf("%d", &matrix[i][j]);
        }
    }
    
    printf("\\n=== Matrix ===\\n");
    
    for(i = 0; i < 3; i++) {
        for(j = 0; j < 3; j++) {
            printf("%d\\t", matrix[i][j]);
        }
        printf("\\n");
    }
    
    return 0;
}`,

  stepByStep: [
    'Step 1: Include stdio.h library',
    'Step 2: Declare 3x3 integer matrix',
    'Step 3: Use nested for loops to input matrix elements',
    'Step 4: Outer loop for rows (i=0 to 2)',
    'Step 5: Inner loop for columns (j=0 to 2)',
    'Step 6: Input each element with prompt',
    'Step 7: Use another nested for loop to display',
    'Step 8: Print each element followed by tab',
    'Step 9: Print newline after each row',
    'Step 10: Return 0'
  ],

  dryRun: [
    {
      input: '3x3 matrix with values 1-9',
      execution: [
        'i=0: input row 0 elements',
        'i=1: input row 1 elements',
        'i=2: input row 2 elements',
        'Display matrix in tabular format'
      ],
      output: 'Matrix displayed in rows and columns'
    }
  ],

  output: `Enter elements of 3x3 matrix:
Element [1][1]: 1
Element [1][2]: 2
Element [1][3]: 3
Element [2][1]: 4
Element [2][2]: 5
Element [2][3]: 6
Element [3][1]: 7
Element [3][2]: 8
Element [3][3]: 9

=== Matrix ===
1	2	3
4	5	6
7	8	9`
};
