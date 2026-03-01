// Problem 22: Determinant of 2x2 Matrix

export const matrixProblem22 = {
  id: 'determinant_2x2',
  title: 'Problem 22: Determinant of 2x2 Matrix',
  description: 'Calculate determinant of 2x2 matrix',
  
  cProgram: `#include <stdio.h>

int main() {
    int matrix[2][2];
    int det;
    
    printf("Enter elements of 2x2 matrix:\\n");
    for(int i = 0; i < 2; i++)
        for(int j = 0; j < 2; j++) {
            printf("[%d][%d]: ", i + 1, j + 1);
            scanf("%d", &matrix[i][j]);
        }
    
    det = (matrix[0][0] * matrix[1][1]) - 
          (matrix[0][1] * matrix[1][0]);
    
    printf("\\nMatrix:\\n");
    for(int i = 0; i < 2; i++) {
        for(int j = 0; j < 2; j++)
            printf("%d ", matrix[i][j]);
        printf("\\n");
    }
    
    printf("\\nDeterminant = %d\\n", det);
    
    return 0;
}`,
  
  stepByStep: [
    'Read 2x2 matrix elements',
    'Formula: det = (a*d) - (b*c)',
    'Where matrix is: [a b; c d]',
    'Calculate determinant using the formula',
    'Display the result'
  ],
  
  dryRun: [
    {
      input: 'Matrix: 2 3 4 5',
      execution: [
        'a=2, b=3, c=4, d=5',
        'det = (2*5) - (3*4)',
        'det = 10 - 12',
        'det = -2'
      ],
      output: 'Determinant = -2'
    }
  ],
  
  output: 'Determinant of 2x2 matrix'
};
