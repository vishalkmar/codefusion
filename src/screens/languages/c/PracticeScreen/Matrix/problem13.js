// Problem 13: Transpose of Matrix

export const matrixProblem13 = {
  id: 'matrix_transpose',
  title: 'Problem 13: Transpose of Matrix',
  description: 'Find transpose of a matrix',
  
  cProgram: `#include <stdio.h>

int main() {
    int matrix[3][3], transpose[3][3];
    int i, j;
    
    printf("Enter elements of 3x3 matrix:\\n");
    for(i = 0; i < 3; i++) {
        for(j = 0; j < 3; j++) {
            scanf("%d", &matrix[i][j]);
        }
    }
    
    for(i = 0; i < 3; i++) {
        for(j = 0; j < 3; j++) {
            transpose[j][i] = matrix[i][j];
        }
    }
    
    printf("\\n=== Original Matrix ===\\n");
    for(i = 0; i < 3; i++) {
        for(j = 0; j < 3; j++) {
            printf("%d\\t", matrix[i][j]);
        }
        printf("\\n");
    }
    
    printf("\\n=== Transpose Matrix ===\\n");
    for(i = 0; i < 3; i++) {
        for(j = 0; j < 3; j++) {
            printf("%d\\t", transpose[i][j]);
        }
        printf("\\n");
    }
    
    return 0;
}`,

  stepByStep: [
    'Step 1: Include stdio.h library',
    'Step 2: Declare original and transpose matrices',
    'Step 3: Input matrix elements',
    'Step 4: Use nested loops for transpose',
    'Step 5: transpose[j][i] = matrix[i][j]',
    'Step 6: Rows become columns and vice versa',
    'Step 7: Display original matrix',
    'Step 8: Display transpose matrix',
    'Step 9: Return 0'
  ],

  dryRun: [
    {
      input: 'Matrix: 1 2 3 | 4 5 6 | 7 8 9',
      execution: [
        'transpose[0][0] = matrix[0][0] = 1',
        'transpose[1][0] = matrix[0][1] = 2',
        'transpose[2][0] = matrix[0][2] = 3'
      ],
      output: 'Transpose swaps rows and columns'
    }
  ],

  output: `Enter elements of 3x3 matrix:
1 2 3 4 5 6 7 8 9

=== Original Matrix ===
1	2	3
4	5	6
7	8	9

=== Transpose Matrix ===
1	4	7
2	5	8
3	6	9`
};
