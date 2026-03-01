// Problem 3: Average of Matrix Elements

export const matrixProblem3 = {
  id: 'matrix_average',
  title: 'Problem 3: Average of Matrix Elements',
  description: 'Calculate average of all matrix elements',
  
  cProgram: `#include <stdio.h>

int main() {
    int matrix[3][3], i, j;
    int sum = 0;
    float average;
    int total_elements = 3 * 3;
    
    printf("Enter elements of 3x3 matrix:\\n");
    
    for(i = 0; i < 3; i++) {
        for(j = 0; j < 3; j++) {
            scanf("%d", &matrix[i][j]);
            sum += matrix[i][j];
        }
    }
    
    average = (float)sum / total_elements;
    
    printf("\\n=== Matrix ===\\n");
    for(i = 0; i < 3; i++) {
        for(j = 0; j < 3; j++) {
            printf("%d\\t", matrix[i][j]);
        }
        printf("\\n");
    }
    
    printf("\\nSum: %d\\n", sum);
    printf("Average: %.2f\\n", average);
    
    return 0;
}`,

  stepByStep: [
    'Step 1: Include stdio.h library',
    'Step 2: Declare matrix, sum, average variables',
    'Step 3: Calculate total_elements = rows * columns',
    'Step 4: Input matrix elements and calculate sum',
    'Step 5: Calculate average = sum / total_elements',
    'Step 6: Use type casting: (float)sum',
    'Step 7: Display matrix in tabular format',
    'Step 8: Print sum and average',
    'Step 9: Return 0'
  ],

  dryRun: [
    {
      input: 'Matrix: 1-9',
      execution: [
        'sum = 45',
        'total_elements = 9',
        'average = 45/9 = 5.00'
      ],
      output: 'Average = 5.00'
    }
  ],

  output: `Enter elements of 3x3 matrix:
1 2 3 4 5 6 7 8 9

=== Matrix ===
1	2	3
4	5	6
7	8	9

Sum: 45
Average: 5.00`
};
