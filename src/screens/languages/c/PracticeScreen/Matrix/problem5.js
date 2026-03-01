// Problem 5: Count Even and Odd Elements

export const matrixProblem5 = {
  id: 'matrix_count_even_odd',
  title: 'Problem 5: Count Even and Odd Elements',
  description: 'Count even and odd elements in matrix',
  
  cProgram: `#include <stdio.h>

int main() {
    int matrix[3][3], i, j;
    int even_count = 0, odd_count = 0;
    
    printf("Enter elements of 3x3 matrix:\\n");
    
    for(i = 0; i < 3; i++) {
        for(j = 0; j < 3; j++) {
            scanf("%d", &matrix[i][j]);
            
            if(matrix[i][j] % 2 == 0) {
                even_count++;
            } else {
                odd_count++;
            }
        }
    }
    
    printf("\\n=== Matrix ===\\n");
    for(i = 0; i < 3; i++) {
        for(j = 0; j < 3; j++) {
            printf("%d\\t", matrix[i][j]);
        }
        printf("\\n");
    }
    
    printf("\\nEven elements: %d\\n", even_count);
    printf("Odd elements: %d\\n", odd_count);
    
    return 0;
}`,

  stepByStep: [
    'Step 1: Include stdio.h library',
    'Step 2: Declare matrix and counters',
    'Step 3: Initialize even_count and odd_count to 0',
    'Step 4: Input matrix elements',
    'Step 5: Check if each element is even or odd',
    'Step 6: Use modulo operator: element % 2 == 0 (even)',
    'Step 7: Increment even_count for even elements',
    'Step 8: Increment odd_count for odd elements',
    'Step 9: Display matrix, counts',
    'Step 10: Return 0'
  ],

  dryRun: [
    {
      input: 'Matrix: 1 2 3 | 4 5 6 | 7 8 9',
      execution: [
        'Even: 2, 4, 6, 8 = 4',
        'Odd: 1, 3, 5, 7, 9 = 5'
      ],
      output: 'Even=4, Odd=5'
    }
  ],

  output: `Enter elements of 3x3 matrix:
1 2 3 4 5 6 7 8 9

=== Matrix ===
1	2	3
4	5	6
7	8	9

Even elements: 4
Odd elements: 5`
};
