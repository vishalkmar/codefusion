// Problem 21: Swap Two Columns

export const matrixProblem21 = {
  id: 'swap_columns',
  title: 'Problem 21: Swap Two Columns',
  description: 'Swap two specific columns in a matrix',
  
  cProgram: `#include <stdio.h>

int main() {
    int matrix[3][3], temp;
    int col1, col2, i;
    
    printf("Enter 3x3 matrix:\\n");
    for(i = 0; i < 3; i++)
        for(int j = 0; j < 3; j++)
            scanf("%d", &matrix[i][j]);
    
    printf("Column 1 (0-2): ");
    scanf("%d", &col1);
    printf("Column 2 (0-2): ");
    scanf("%d", &col2);
    
    for(i = 0; i < 3; i++) {
        temp = matrix[i][col1];
        matrix[i][col1] = matrix[i][col2];
        matrix[i][col2] = temp;
    }
    
    printf("\\nAfter column swap:\\n");
    for(i = 0; i < 3; i++) {
        for(int j = 0; j < 3; j++)
            printf("%d ", matrix[i][j]);
        printf("\\n");
    }
    
    return 0;
}`,
  
  stepByStep: [
    'Read the 3x3 matrix from user',
    'Read two column indices (col1 and col2) to swap',
    'Loop through each row of the matrix',
    'In each row, swap elements at col1 and col2 using temp variable',
    'Display the matrix after column swap'
  ],
  
  dryRun: [
    {
      input: 'Matrix: 1 2 3 4 5 6 7 8 9, Swap columns: 0 2',
      execution: [
        'Original matrix: [1 2 3] [4 5 6] [7 8 9]',
        'Row 0: swap 1 and 3 → [3 2 1]',
        'Row 1: swap 4 and 6 → [6 5 4]',
        'Row 2: swap 7 and 9 → [9 8 7]'
      ],
      output: '3 2 1\n6 5 4\n9 8 7'
    }
  ],
  
  output: 'Matrix after swapping specified columns'
};
