// Problem 9: Check for Prime Number

export const loopProblem9 = {
  id: 'loop_prime_check',
  title: 'Problem 9: Check for Prime Number',
  description: 'Check if a number is prime',
  
  cProgram: `#include <stdio.h>
#include <math.h>

int main() {
    int n, i, is_prime = 1;
    
    printf("Enter a number: ");
    scanf("%d", &n);
    
    if(n <= 1) {
        is_prime = 0;
    } else {
        for(i = 2; i <= sqrt(n); i++) {
            if(n % i == 0) {
                is_prime = 0;
                break;
            }
        }
    }
    
    if(is_prime) {
        printf("%d is a prime number\\n", n);
    } else {
        printf("%d is not a prime number\\n", n);
    }
    
    return 0;
}`,

  stepByStep: [
    'Step 1: Include stdio.h and math.h libraries',
    'Step 2: Declare variables n, i, is_prime',
    'Step 3: Initialize is_prime to 1 (true)',
    'Step 4: Input value of n from user',
    'Step 5: Check if n <= 1, if yes set is_prime to 0',
    'Step 6: Loop from i=2 to sqrt(n)',
    'Step 7: If n is divisible by i, set is_prime to 0 and break',
    'Step 8: If is_prime is 1, print prime',
    'Step 9: Otherwise, print not prime',
    'Step 10: Return 0'
  ],

  dryRun: [
    {
      input: 'n = 17',
      execution: [
        'n = 17, is_prime = 1',
        'n > 1: continue checking',
        'i=2: 17%2 != 0, continue',
        'i=3: 17%3 != 0, continue',
        'i=4: 17%4 != 0, continue',
        'i>sqrt(17): exit loop',
        'is_prime = 1: true'
      ],
      output: '17 is a prime number'
    }
  ],

  output: `Enter a number: 17
17 is a prime number`
};
