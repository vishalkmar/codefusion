// Problem 27: Matrix Inverse (2x2)

export const matrixProblem27 = {
  id: 'matrix_inverse_2x2',
  title: 'Problem 27: Matrix Inverse (2x2)',
  description: 'Find inverse of 2x2 matrix',
  
  cProgram: `#include <stdio.h>

int main() {
    float matrix[2][2], inverse[2][2];
    float det;
    
    printf("Enter 2x2 matrix:\\n");
    for(int i = 0; i < 2; i++)
        for(int j = 0; j < 2; j++) {
            printf("[%d][%d]: ", i + 1, j + 1);
            scanf("%f", &matrix[i][j]);
        }
    
    det = (matrix[0][0] * matrix[1][1]) - 
          (matrix[0][1] * matrix[1][0]);
    
    if(det == 0) {
        printf("Matrix is singular. Inverse doesn't exist.\\n");
        return 0;
    }
    
    inverse[0][0] = matrix[1][1] / det;
    inverse[0][1] = -matrix[0][1] / det;
    inverse[1][0] = -matrix[1][0] / det;
    inverse[1][1] = matrix[0][0] / det;
    
    printf("\\nOriginal Matrix:\\n");
    for(int i = 0; i < 2; i++) {
        for(int j = 0; j < 2; j++)
            printf("%.2f ", matrix[i][j]);
        printf("\\n");
    }
    
    printf("\\nInverse Matrix:\\n");
    for(int i = 0; i < 2; i++) {
        for(int j = 0; j < 2; j++)
            printf("%.2f ", inverse[i][j]);
        printf("\\n");
    }
    
    return 0;
}`,
  
  stepByStep: [
    'Read 2x2 matrix',
    'Calculate determinant',
    'Check if determinant is zero (no inverse)',
    'Formula: A^-1 = (1/det) * adj(A)',
    'Calculate inverse elements',
    'Display inverse matrix'
  ],
  
  dryRun: [
    {
      input: 'Matrix: 4 7 2 6',
      execution: [
        'det = 4*6 - 7*2 = 24 - 14 = 10',
        'inverse[0][0] = 6/10 = 0.6',
        'inverse[0][1] = -7/10 = -0.7',
        'inverse[1][0] = -2/10 = -0.2',
        'inverse[1][1] = 4/10 = 0.4'
      ],
      output: '[0.6 -0.7]\n[-0.2 0.4]'
    }
  ],
  
  output: 'Inverse of 2x2 matrix'
};
