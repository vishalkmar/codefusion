// Problem 26: Sum of Squares 1^2+2^2+...+n^2

export const loopProblem26 = {
  id: 'loop_sum_of_squares',
  title: 'Problem 26: Sum of Squares 1^2+2^2+...+n^2',
  description: 'Calculate sum of squares of first N numbers',
  
  cProgram: `#include <stdio.h>

int main() {
    int n, i;
    long sum = 0;
    
    printf("Enter N: ");
    scanf("%d", &n);
    
    for(i = 1; i <= n; i++) {
        sum += i * i;
    }
    
    printf("Sum of squares: %ld\\n", sum);
    
    return 0;
}`,

  stepByStep: [
    'Step 1: Include stdio.h library',
    'Step 2: Declare variables n, i, sum',
    'Step 3: Initialize sum to 0',
    'Step 4: Input value of n from user',
    'Step 5: Use for loop from i=1 to i<=n',
    'Step 6: In each iteration, add i*i to sum',
    'Step 7: Loop completes when i > n',
    'Step 8: Print total sum of squares',
    'Step 9: Return 0'
  ],

  dryRun: [
    {
      input: 'n = 5',
      execution: [
        'i=1: sum = 0 + 1 = 1',
        'i=2: sum = 1 + 4 = 5',
        'i=3: sum = 5 + 9 = 14',
        'i=4: sum = 14 + 16 = 30',
        'i=5: sum = 30 + 25 = 55'
      ],
      output: 'sum = 55 (1+4+9+16+25)'
    }
  ],

  output: `Enter N: 5
Sum of squares: 55`
};
