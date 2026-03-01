// Problem 34: Collatz Conjecture

export const loopProblem34 = {
  id: 'loop_collatz_conjecture',
  title: 'Problem 34: Collatz Conjecture',
  description: 'Find Collatz sequence for a number',
  
  cProgram: `#include <stdio.h>

int main() {
    long n;
    int steps = 0;
    
    printf("Enter a number: ");
    scanf("%ld", &n);
    
    printf("Collatz sequence: ");
    
    while(n != 1) {
        printf("%ld ", n);
        if(n % 2 == 0) {
            n = n / 2;
        } else {
            n = 3 * n + 1;
        }
        steps++;
    }
    
    printf("1\\n");
    printf("Total steps: %d\\n", steps);
    
    return 0;
}`,

  stepByStep: [
    'Step 1: Include stdio.h library',
    'Step 2: Declare variables n and steps',
    'Step 3: Initialize steps to 0',
    'Step 4: Input number from user',
    'Step 5: Use while loop until n becomes 1',
    'Step 6: If n is even, divide by 2',
    'Step 7: If n is odd, multiply by 3 and add 1',
    'Step 8: Print each value in sequence',
    'Step 9: Increment steps counter',
    'Step 10: Print total steps'
  ],

  dryRun: [
    {
      input: 'n = 10',
      execution: [
        'n=10 (even): 10/2=5, steps=1',
        'n=5 (odd): 3*5+1=16, steps=2',
        'n=16 (even): 16/2=8, steps=3',
        'n=8 (even): 8/2=4, steps=4',
        'n=4 (even): 4/2=2, steps=5',
        'n=2 (even): 2/2=1, steps=6'
      ],
      output: 'Sequence: 10 5 16 8 4 2 1, steps=6'
    }
  ],

  output: `Enter a number: 10
Collatz sequence: 10 5 16 8 4 2 1
Total steps: 6`
};
