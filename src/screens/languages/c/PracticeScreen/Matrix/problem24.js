// Problem 24: Rotate Matrix 90 Degrees Clockwise

export const matrixProblem24 = {
  id: 'rotate_90_clockwise',
  title: 'Problem 24: Rotate Matrix 90 Degrees',
  description: 'Rotate a square matrix 90 degrees clockwise',
  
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
    
    // Rotate 90 degrees clockwise
    // rotated[j][n-1-i] = matrix[i][j]
    for(int i = 0; i < n; i++)
        for(int j = 0; j < n; j++)
            rotated[j][n-1-i] = matrix[i][j];
    
    printf("\\nOriginal Matrix:\\n");
    for(int i = 0; i < n; i++) {
        for(int j = 0; j < n; j++)
            printf("%d ", matrix[i][j]);
        printf("\\n");
    }
    
    printf("\\nRotated 90° Clockwise:\\n");
    for(int i = 0; i < n; i++) {
        for(int j = 0; j < n; j++)
            printf("%d ", rotated[i][j]);
        printf("\\n");
    }
    
    return 0;
}`,
  
  stepByStep: [
    'Read original nxn matrix',
    'Use rotation formula: rotated[j][n-1-i] = matrix[i][j]',
    'This transposes and reverses rows',
    'Apply formula for each element',
    'Display original and rotated matrices'
  ],
  
  dryRun: [
    {
      input: 'Matrix: 1 2 3 4 5 6 7 8 9',
      execution: [
        'Original: [1 2 3] [4 5 6] [7 8 9]',
        'rotated[0][2] = matrix[0][0] = 1',
        'rotated[1][2] = matrix[0][1] = 2',
        'rotated[2][2] = matrix[0][2] = 3',
        'Apply for all elements'
      ],
      output: '[7 4 1]\n[8 5 2]\n[9 6 3]'
    }
  ],
  
  output: 'Matrix rotated 90 degrees clockwise'
};
