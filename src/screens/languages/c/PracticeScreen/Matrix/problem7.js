// Problem 7: Display Specific Column

export const matrixProblem7 = {
  id: 'matrix_display_column',
  title: 'Problem 7: Display Specific Column',
  description: 'Display elements of a specific column from matrix',
  
  cProgram: `#include <stdio.h>

int main() {
    int matrix[3][3], i, j, col;
    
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
    
    printf("\\nEnter column number to display (1-3): ");
    scanf("%d", &col);
    
    if(col >= 1 && col <= 3) {
        printf("\\nColumn %d elements: ", col);
        for(i = 0; i < 3; i++) {
            printf("%d\\t", matrix[i][col - 1]);
        }
        printf("\\n");
    } else {
        printf("Invalid column number!\\n");
    }
    
    return 0;
}`,

  stepByStep: [
    'Step 1: Include stdio.h library',
    'Step 2: Declare matrix and col variable',
    'Step 3: Input matrix elements',
    'Step 4: Display complete matrix',
    'Step 5: Input column number from user (1-3)',
    'Step 6: Validate column number range',
    'Step 7: If valid, use for loop with varying rows',
    'Step 8: Access matrix[i][col-1] (0-indexed)',
    'Step 9: Display all elements in that column',
    'Step 10: Return 0'
  ],

  dryRun: [
    {
      input: 'Matrix 1-9, display column 2',
      execution: [
        'Input matrix',
        'Display matrix',
        'Read col = 2',
        'Validate: 2 >= 1 && 2 <= 3: true',
        'Display: matrix[0][1], matrix[1][1], matrix[2][1]'
      ],
      output: 'Column 2: 2 5 8'
    }
  ],

  output: `Enter elements of 3x3 matrix:
1 2 3 4 5 6 7 8 9

=== Matrix ===
1	2	3
4	5	6
7	8	9

Enter column number to display (1-3): 2

Column 2 elements: 2	5	8`
};
