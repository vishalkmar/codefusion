// Problem 23: Determinant of 3x3 Matrix

export const matrixProblem23 = {
  id: 'determinant_3x3',
  title: 'Problem 23: Determinant of 3x3 Matrix',
  description: 'Calculate determinant of 3x3 matrix',
  
  cProgram: `#include <stdio.h>

int main() {
    int matrix[3][3];
    int det;
    
    printf("Enter elements of 3x3 matrix:\\n");
    for(int i = 0; i < 3; i++)
        for(int j = 0; j < 3; j++) {
            printf("[%d][%d]: ", i + 1, j + 1);
            scanf("%d", &matrix[i][j]);
        }
    
    det = matrix[0][0] * (matrix[1][1] * matrix[2][2] - 
                         matrix[1][2] * matrix[2][1])
        - matrix[0][1] * (matrix[1][0] * matrix[2][2] - 
                         matrix[1][2] * matrix[2][0])
        + matrix[0][2] * (matrix[1][0] * matrix[2][1] - 
                         matrix[1][1] * matrix[2][0]);
    
    printf("\\nMatrix:\\n");
    for(int i = 0; i < 3; i++) {
        for(int j = 0; j < 3; j++)
            printf("%d ", matrix[i][j]);
        printf("\\n");
    }
    
    printf("\\nDeterminant = %d\\n", det);
    
    return 0;
}`,
  
  stepByStep: [
    'Read 3x3 matrix elements',
    'Use cofactor expansion method',
    'Expand along first row',
    'Calculate 2x2 determinants for each cofactor',
    'Sum according to signs',
    'Display result'
  ],
  
  dryRun: [
    {
      input: 'Matrix: 1 2 3 0 1 4 5 1 0',
      execution: [
        'Expand along first row',
        'det = 1*(1*0-4*1) - 2*(0*0-4*5) + 3*(0*1-1*5)',
        'det = 1*(-4) - 2*(-20) + 3*(-5)',
        'det = -4 + 40 - 15 = 21'
      ],
      output: 'Determinant = 21'
    }
  ],
  
  output: 'Determinant of 3x3 matrix'
};
