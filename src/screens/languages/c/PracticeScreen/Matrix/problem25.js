// Problem 25: Rotate Matrix 90 Degrees Counter-Clockwise

export const matrixProblem25 = {
  id: 'rotate_90_counterclockwise',
  title: 'Problem 25: Rotate Counter-Clockwise',
  description: 'Rotate a square matrix 90 degrees counter-clockwise',
  
  cProgram: `#include <stdio.h>

int main() {
    int matrix[3][3], rotated[3][3];
    int n = 3;
    
    printf("Enter 3x3 matrix:\\n");
    for(int i = 0; i < n; i++)
        for(int j = 0; j < n; j++) {
            printf("[%d][%d]: ", i + 1, j + 1);
            scanf("%d", &matrix[i][j]);
        }
    
    // Rotate 90 degrees counter-clockwise
    // rotated[n-1-j][i] = matrix[i][j]
    for(int i = 0; i < n; i++)
        for(int j = 0; j < n; j++)
            rotated[n-1-j][i] = matrix[i][j];
    
    printf("\\nOriginal Matrix:\\n");
    for(int i = 0; i < n; i++) {
        for(int j = 0; j < n; j++)
            printf("%d ", matrix[i][j]);
        printf("\\n");
    }
    
    printf("\\nRotated 90° Counter-Clockwise:\\n");
    for(int i = 0; i < n; i++) {
        for(int j = 0; j < n; j++)
            printf("%d ", rotated[i][j]);
        printf("\\n");
    }
    
    return 0;
}`,
  
  stepByStep: [
    'Read original nxn matrix',
    'Use formula: rotated[n-1-j][i] = matrix[i][j]',
    'Apply formula for each element',
    'This rotates counter-clockwise',
    'Display both matrices'
  ],
  
  dryRun: [
    {
      input: 'Matrix: 1 2 3 4 5 6 7 8 9',
      execution: [
        'Original: [1 2 3] [4 5 6] [7 8 9]',
        'rotated[2][0] = matrix[0][0] = 1',
        'rotated[1][0] = matrix[0][1] = 2',
        'rotated[0][0] = matrix[0][2] = 3'
      ],
      output: '[3 6 9]\n[2 5 8]\n[1 4 7]'
    }
  ],
  
  output: 'Matrix rotated 90 degrees counter-clockwise'
};
