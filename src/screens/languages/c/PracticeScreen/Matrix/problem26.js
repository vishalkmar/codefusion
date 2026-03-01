// Problem 26: Transpose of Matrix

export const matrixProblem26 = {
  id: 'transpose_matrix',
  title: 'Problem 26: Transpose of Matrix',
  description: 'Find the transpose of a matrix (swap rows and columns)',
  
  cProgram: `#include <stdio.h>

int main() {
    int matrix[3][3], transpose[3][3];
    
    printf("Enter 3x3 matrix:\\n");
    for(int i = 0; i < 3; i++)
        for(int j = 0; j < 3; j++) {
            printf("[%d][%d]: ", i + 1, j + 1);
            scanf("%d", &matrix[i][j]);
        }
    
    // Transpose: transpose[j][i] = matrix[i][j]
    for(int i = 0; i < 3; i++)
        for(int j = 0; j < 3; j++)
            transpose[j][i] = matrix[i][j];
    
    printf("\\nOriginal Matrix:\\n");
    for(int i = 0; i < 3; i++) {
        for(int j = 0; j < 3; j++)
            printf("%d ", matrix[i][j]);
        printf("\\n");
    }
    
    printf("\\nTranspose Matrix:\\n");
    for(int i = 0; i < 3; i++) {
        for(int j = 0; j < 3; j++)
            printf("%d ", transpose[i][j]);
        printf("\\n");
    }
    
    return 0;
}`,
  
  stepByStep: [
    'Read the matrix',
    'Transpose formula: transpose[j][i] = matrix[i][j]',
    'Rows become columns and columns become rows',
    'Apply transformation for all elements',
    'Display original and transposed matrices'
  ],
  
  dryRun: [
    {
      input: 'Matrix: 1 2 3 4 5 6 7 8 9',
      execution: [
        'Original: [1 2 3] [4 5 6] [7 8 9]',
        'Transpose column 0: [1 4 7]',
        'Transpose column 1: [2 5 8]',
        'Transpose column 2: [3 6 9]'
      ],
      output: '[1 4 7]\n[2 5 8]\n[3 6 9]'
    }
  ],
  
  output: 'Transposed matrix'
};
