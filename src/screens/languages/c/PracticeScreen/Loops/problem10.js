// Problem 10: Count Prime Numbers up to N

export const loopProblem10 = {
  id: 'loop_count_primes',
  title: 'Problem 10: Count Prime Numbers up to N',
  description: 'Count total prime numbers from 1 to N',
  
  cProgram: `#include <stdio.h>
#include <math.h>

int main() {
    int n, i, j, count = 0, is_prime;
    
    printf("Enter N: ");
    scanf("%d", &n);
    
    for(i = 2; i <= n; i++) {
        is_prime = 1;
        for(j = 2; j <= sqrt(i); j++) {
            if(i % j == 0) {
                is_prime = 0;
                break;
            }
        }
        if(is_prime) {
            count++;
        }
    }
    
    printf("Number of primes up to %d: %d\\n", n, count);
    
    return 0;
}`,

  stepByStep: [
    'Step 1: Include stdio.h and math.h libraries',
    'Step 2: Declare variables n, i, j, count, is_prime',
    'Step 3: Initialize count to 0',
    'Step 4: Input value of n from user',
    'Step 5: Outer loop from i=2 to i<=n',
    'Step 6: For each i, check if it is prime',
    'Step 7: Inner loop from j=2 to sqrt(i)',
    'Step 8: If i is divisible by j, set is_prime to 0',
    'Step 9: If is_prime is 1, increment count',
    'Step 10: Print total count'
  ],

  dryRun: [
    {
      input: 'n = 20',
      execution: [
        'i=2: prime, count=1',
        'i=3: prime, count=2',
        'i=4: not prime',
        'i=5: prime, count=3',
        'i=6: not prime',
        'i=7: prime, count=4',
        '...',
        'i=19: prime, count=8',
        'i=20: not prime'
      ],
      output: 'count = 8'
    }
  ],

  output: `Enter N: 20
Number of primes up to 20: 8`
};
