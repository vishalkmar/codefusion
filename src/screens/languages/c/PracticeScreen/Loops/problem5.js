// Problem 5: Factorial

export const loopProblem5 = {
  id: 'loop_factorial',
  title: 'Problem 5: Factorial',
  description: 'Calculate factorial of a given number',
  
  cProgram: `#include <stdio.h>

int main() {
    int n, i, factorial = 1;
    
    printf("Enter a number: ");
    scanf("%d", &n);
    
    for(i = 1; i <= n; i++) {
        factorial *= i;
    }
    
    printf("Factorial of %d: %d\\n", n, factorial);
    
    return 0;
}`,

  stepByStep: [
    'Step 1: Include stdio.h library',
    'Step 2: Declare integer variables n, i, factorial',
    'Step 3: Initialize factorial to 1',
    'Step 4: Input value of n from user',
    'Step 5: Use for loop from i=1 to i<=n',
    'Step 6: In each iteration, multiply factorial by i',
    'Step 7: Loop completes when i > n',
    'Step 8: Print the factorial value',
    'Step 9: Return 0'
  ],

  dryRun: [
    {
      input: 'n = 5',
      execution: [
        'i=1: factorial = 1 * 1 = 1',
        'i=2: factorial = 1 * 2 = 2',
        'i=3: factorial = 2 * 3 = 6',
        'i=4: factorial = 6 * 4 = 24',
        'i=5: factorial = 24 * 5 = 120',
        'i=6: exit loop'
      ],
      output: 'factorial = 120'
    }
  ],

  output: `Enter a number: 5
Factorial of 5: 120`
};
