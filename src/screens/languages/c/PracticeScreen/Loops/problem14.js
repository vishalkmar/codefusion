// Problem 14: Power Function (a^b)

export const loopProblem14 = {
  id: 'loop_power',
  title: 'Problem 14: Power Function (a^b)',
  description: 'Calculate a raised to power b',
  
  cProgram: `#include <stdio.h>

int main() {
    int base, exponent, i, result = 1;
    
    printf("Enter base and exponent: ");
    scanf("%d %d", &base, &exponent);
    
    for(i = 0; i < exponent; i++) {
        result *= base;
    }
    
    printf("%d^%d = %d\\n", base, exponent, result);
    
    return 0;
}`,

  stepByStep: [
    'Step 1: Include stdio.h library',
    'Step 2: Declare variables base, exponent, i, result',
    'Step 3: Initialize result to 1',
    'Step 4: Input base and exponent from user',
    'Step 5: Use for loop from i=0 to i<exponent',
    'Step 6: In each iteration, multiply result by base',
    'Step 7: Loop completes when i reaches exponent',
    'Step 8: Print the power result',
    'Step 9: Return 0'
  ],

  dryRun: [
    {
      input: 'base = 2, exponent = 5',
      execution: [
        'i=0: result = 1 * 2 = 2',
        'i=1: result = 2 * 2 = 4',
        'i=2: result = 4 * 2 = 8',
        'i=3: result = 8 * 2 = 16',
        'i=4: result = 16 * 2 = 32',
        'i=5: exit loop'
      ],
      output: '2^5 = 32'
    }
  ],

  output: `Enter base and exponent: 2 5
2^5 = 32`
};
