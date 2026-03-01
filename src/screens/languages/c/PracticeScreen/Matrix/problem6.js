// Problem 6: Display Specific Row

export const matrixProblem6 = {
  id: 'matrix_display_row',
  title: 'Problem 6: Display Specific Row',
  description: 'Display elements of a specific row from matrix',
  
  cProgram: `#include <stdio.h>

int main() {
    int matrix[3][3], i, j, row;
    
    printf("Enter elements of 3x3 matrix:\\n");
    
    for(i = 0; i < 3; i++) {
        for(j = 0; j < 3; j++) {
            scanf("%d", &matrix[i][j]);
        }
    }
    
    printf("\\n=== Matrix ===\\n");
    for(i = 0; i < 3; i++) {
        for(j = 0; j < 3; j++) {
            printf("%d\\t", matrix[i][j]);
        }
        printf("\\n");
    }
    
    printf("\\nEnter row number to display (1-3): ");
    scanf("%d", &row);
    
    if(row >= 1 && row <= 3) {
        printf("\\nRow %d elements: ", row);
        for(j = 0; j < 3; j++) {
            printf("%d\\t", matrix[row - 1][j]);
        }
        printf("\\n");
    } else {
        printf("Invalid row number!\\n");
    }
    
    return 0;
}`,

  stepByStep: [
    'Step 1: Include stdio.h library',
    'Step 2: Declare matrix and row variable',
    'Step 3: Input matrix elements using nested loops',
    'Step 4: Display complete matrix',
    'Step 5: Input row number from user (1-3)',
    'Step 6: Validate row number range',
    'Step 7: If valid, use single for loop to display row',
    'Step 8: Access matrix[row-1][j] (0-indexed)',
    'Step 9: Display all elements in that row',
    'Step 10: Return 0'
  ],

  dryRun: [
    {
      input: 'Matrix 1-9, display row 2',
      execution: [
        'Input matrix',
        'Display matrix',
        'Read row = 2',
        'Validate: 2 >= 1 && 2 <= 3: true',
        'Display: matrix[1][0], matrix[1][1], matrix[1][2]'
      ],
      output: 'Row 2: 4 5 6'
    }
  ],

  output: `Enter elements of 3x3 matrix:
1 2 3 4 5 6 7 8 9

=== Matrix ===
1	2	3
4	5	6
7	8	9

Enter row number to display (1-3): 2

Row 2 elements: 4	5	6`
};
