// Problem 2: Sum of All Matrix Elements

export const matrixProblem2 = {
  id: 'matrix_sum_all',
  title: 'Problem 2: Sum of All Matrix Elements',
  description: 'Calculate sum of all elements in a matrix',
  
  cProgram: `#include <stdio.h>

int main() {
    int matrix[3][3], i, j;
    int sum = 0;
    
    printf("Enter elements of 3x3 matrix:\\n");
    
    for(i = 0; i < 3; i++) {
        for(j = 0; j < 3; j++) {
            scanf("%d", &matrix[i][j]);
            sum += matrix[i][j];
        }
    }
    
    printf("\\n=== Matrix ===\\n");
    for(i = 0; i < 3; i++) {
        for(j = 0; j < 3; j++) {
            printf("%d\\t", matrix[i][j]);
        }
        printf("\\n");
    }
    
    printf("\\nSum of all elements: %d\\n", sum);
    
    return 0;
}`,

  stepByStep: [
    'Step 1: Include stdio.h library',
    'Step 2: Declare 3x3 matrix and sum variable',
    'Step 3: Initialize sum to 0',
    'Step 4: Use nested for loops to input',
    'Step 5: Add each element to sum during input',
    'Step 6: Display the matrix in tabular format',
    'Step 7: Print total sum after matrix',
    'Step 8: Return 0'
  ],

  dryRun: [
    {
      input: 'Matrix: 1-9',
      execution: [
        'Input and accumulate: sum = 1+2+3+...+9 = 45',
        'Display matrix',
        'Print sum = 45'
      ],
      output: 'Sum = 45'
    }
  ],

  output: `Enter elements of 3x3 matrix:
1 2 3 4 5 6 7 8 9

=== Matrix ===
1	2	3
4	5	6
7	8	9

Sum of all elements: 45`
};
