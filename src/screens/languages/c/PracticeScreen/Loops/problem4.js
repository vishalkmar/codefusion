// Problem 4: Sum of First N Natural Numbers

export const loopProblem4 = {
  id: 'loop_sum_of_n',
  title: 'Problem 4: Sum of First N Natural Numbers',
  description: 'Calculate sum of first N natural numbers',
  
  cProgram: `#include <stdio.h>

int main() {
    int n, i, sum = 0;
    
    printf("Enter N: ");
    scanf("%d", &n);
    
    for(i = 1; i <= n; i++) {
        sum += i;
    }
    
    printf("Sum of first %d natural numbers: %d\\n", n, sum);
    
    return 0;
}`,

  stepByStep: [
    'Step 1: Include stdio.h library',
    'Step 2: Declare integer variables n, i, sum',
    'Step 3: Initialize sum to 0',
    'Step 4: Input value of n from user',
    'Step 5: Use for loop from i=1 to i<=n',
    'Step 6: In each iteration, add i to sum',
    'Step 7: Loop completes when i > n',
    'Step 8: Print the sum',
    'Step 9: Return 0'
  ],

  dryRun: [
    {
      input: 'n = 5',
      execution: [
        'i=1: sum = 0 + 1 = 1',
        'i=2: sum = 1 + 2 = 3',
        'i=3: sum = 3 + 3 = 6',
        'i=4: sum = 6 + 4 = 10',
        'i=5: sum = 10 + 5 = 15',
        'i=6: exit loop'
      ],
      output: 'sum = 15'
    }
  ],

  output: `Enter N: 5
Sum of first 5 natural numbers: 15`
};
