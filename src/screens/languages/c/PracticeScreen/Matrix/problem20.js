// Problem 20: Swap Rows

export const matrixProblem20 = {
  id: 'matrix_swap_rows',
  title: 'Problem 20: Swap Rows',
  description: 'Swap two rows in a matrix',
  
  cProgram: `#include <stdio.h>

int main() {
    int matrix[3][3], i, j;
    int row1, row2, temp;
    
    printf("Enter elements of 3x3 matrix:\\n");
    for(i = 0; i < 3; i++) {
        for(j = 0; j < 3; j++) {
            scanf("%d", &matrix[i][j]);
        }
    }
    
    printf("\\n=== Original Matrix ===\\n");
    for(i = 0; i < 3; i++) {
        for(j = 0; j < 3; j++) {
            printf("%d\\t", matrix[i][j]);
        }
        printf("\\n");
    }
    
    printf("\\nEnter first row to swap (1-3): ");
    scanf("%d", &row1);
    
    printf("Enter second row to swap (1-3): ");
    scanf("%d", &row2);
    
    if(row1 >= 1 && row1 <= 3 && row2 >= 1 && row2 <= 3) {
        for(j = 0; j < 3; j++) {
            temp = matrix[row1 - 1][j];
            matrix[row1 - 1][j] = matrix[row2 - 1][j];
            matrix[row2 - 1][j] = temp;
        }
        
        printf("\\n=== Matrix After Swapping Row %d and Row %d ===\\n", row1, row2);
        for(i = 0; i < 3; i++) {
            for(j = 0; j < 3; j++) {
                printf("%d\\t", matrix[i][j]);
            }
            printf("\\n");
        }
    } else {
        printf("Invalid row numbers!\\n");
    }
    
    return 0;
}`,

  stepByStep: [
    'Step 1: Include stdio.h library',
    'Step 2: Declare matrix and swap variables',
    'Step 3: Input matrix elements',
    'Step 4: Display original matrix',
    'Step 5: Input row numbers to swap (1-3)',
    'Step 6: Validate row numbers',
    'Step 7: Use for loop to swap elements',
    'Step 8: temp = matrix[row1][j]',
    'Step 9: matrix[row1][j] = matrix[row2][j]',
    'Step 10: matrix[row2][j] = temp'
  ],

  dryRun: [
    {
      input: 'Matrix 1-9, swap row 1 and row 3',
      execution: [
        'row1=1, row2=3 (0-indexed: 0, 2)',
        'Swap all elements in row 0 with row 2'
      ],
      output: 'Rows 1 and 3 swapped'
    }
  ],

  output: `Enter elements of 3x3 matrix:
1 2 3 4 5 6 7 8 9

=== Original Matrix ===
1	2	3
4	5	6
7	8	9

Enter first row to swap (1-3): 1
Enter second row to swap (1-3): 3

=== Matrix After Swapping Row 1 and Row 3 ===
7	8	9
4	5	6
1	2	3`
};
