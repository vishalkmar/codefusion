// Problem 25: Sum 1+2+...+n (Formula)

export const loopProblem25 = {
  id: 'loop_sum_formula',
  title: 'Problem 25: Sum 1+2+...+n (Formula)',
  description: 'Calculate sum using both loop and formula',
  
  cProgram: `#include <stdio.h>

int main() {
    int n, i, sum1 = 0;
    long sum2;
    
    printf("Enter N: ");
    scanf("%d", &n);
    
    for(i = 1; i <= n; i++) {
        sum1 += i;
    }
    
    sum2 = (long)n * (n + 1) / 2;
    
    printf("Sum using loop: %d\\n", sum1);
    printf("Sum using formula: %ld\\n", sum2);
    
    return 0;
}`,

  stepByStep: [
    'Step 1: Include stdio.h library',
    'Step 2: Declare variables n, i, sum1, sum2',
    'Step 3: Initialize sum1 to 0',
    'Step 4: Input value of n from user',
    'Step 5: Use for loop to calculate sum (1+2+...+n)',
    'Step 6: Calculate sum using formula: n*(n+1)/2',
    'Step 7: Print sum calculated using loop',
    'Step 8: Print sum calculated using formula',
    'Step 9: Both methods should give same result',
    'Step 10: Return 0'
  ],

  dryRun: [
    {
      input: 'n = 10',
      execution: [
        'Loop: sum1 = 1+2+3+...+10 = 55',
        'Formula: sum2 = 10*11/2 = 55',
        'Both results are equal'
      ],
      output: 'Both methods give same value'
    }
  ],

  output: `Enter N: 10
Sum using loop: 55
Sum using formula: 55`
};
