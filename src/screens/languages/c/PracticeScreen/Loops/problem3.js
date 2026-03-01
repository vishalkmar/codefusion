// Problem 3: Multiplication Table

export const loopProblem3 = {
  id: 'loop_multiplication_table',
  title: 'Problem 3: Multiplication Table',
  description: 'Print the multiplication table of a given number',
  
  cProgram: `#include <stdio.h>

int main() {
    int n, i;
    
    printf("Enter a number: ");
    scanf("%d", &n);
    
    printf("\\nMultiplication table of %d:\\n", n);
    
    for(i = 1; i <= 10; i++) {
        printf("%d x %d = %d\\n", n, i, n * i);
    }
    
    return 0;
}`,

  stepByStep: [
    'Step 1: Include stdio.h library',
    'Step 2: Declare integer variables n and i',
    'Step 3: Input value of n from user',
    'Step 4: Print header message',
    'Step 5: Use for loop from i=1 to i<=10',
    'Step 6: In each iteration, calculate n * i',
    'Step 7: Print the multiplication result',
    'Step 8: Loop continues until i reaches 10',
    'Step 9: Return 0'
  ],

  dryRun: [
    {
      input: 'n = 5',
      execution: [
        'i=1: 5 x 1 = 5',
        'i=2: 5 x 2 = 10',
        'i=3: 5 x 3 = 15',
        '...',
        'i=10: 5 x 10 = 50'
      ],
      output: 'Multiplication table from 5 to 50'
    }
  ],

  output: `Enter a number: 5

Multiplication table of 5:
5 x 1 = 5
5 x 2 = 10
5 x 3 = 15
5 x 4 = 20
5 x 5 = 25
5 x 6 = 30
5 x 7 = 35
5 x 8 = 40
5 x 9 = 45
5 x 10 = 50`
};
