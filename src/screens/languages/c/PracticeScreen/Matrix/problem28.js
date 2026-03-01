// Problem 28: Matrix Scalar Multiplication

export const matrixProblem28 = {
  id: 'matrix_scalar_mult',
  title: 'Problem 28: Scalar Multiplication',
  description: 'Multiply each element of matrix by a scalar value',
  
  cProgram: `#include <stdio.h>

int main() {
    int matrix[3][3], scalar;
    
    printf("Enter 3x3 matrix:\\n");
    for(int i = 0; i < 3; i++)
        for(int j = 0; j < 3; j++) {
            printf("[%d][%d]: ", i + 1, j + 1);
            scanf("%d", &matrix[i][j]);
        }
    
    printf("Enter scalar value: ");
    scanf("%d", &scalar);
    
    printf("\\nOriginal Matrix:\\n");
    for(int i = 0; i < 3; i++) {
        for(int j = 0; j < 3; j++)
            printf("%d ", matrix[i][j]);
        printf("\\n");
    }
    
    // Multiply each element by scalar
    for(int i = 0; i < 3; i++)
        for(int j = 0; j < 3; j++)
            matrix[i][j] *= scalar;
    
    printf("\\nMatrix after multiplying by %d:\\n", scalar);
    for(int i = 0; i < 3; i++) {
        for(int j = 0; j < 3; j++)
            printf("%d ", matrix[i][j]);
        printf("\\n");
    }
    
    return 0;
}`,
  
  stepByStep: [
    'Read the matrix',
    'Read scalar value',
    'Loop through each element',
    'Multiply element by scalar',
    'Display original and resulting matrix'
  ],
  
  dryRun: [
    {
      input: 'Matrix: 1 2 3 4 5 6 7 8 9, Scalar: 2',
      execution: [
        'Original: [1 2 3] [4 5 6] [7 8 9]',
        'Multiply each by 2',
        '[2 4 6] [8 10 12] [14 16 18]'
      ],
      output: '[2 4 6]\n[8 10 12]\n[14 16 18]'
    }
  ],
  
  output: 'Matrix after scalar multiplication'
};
