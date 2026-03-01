// Problem 18: Count Prime Digits

export const loopProblem18 = {
  id: 'loop_count_prime_digits',
  title: 'Problem 18: Count Prime Digits',
  description: 'Count the number of prime digits in a number',
  
  cProgram: `#include <stdio.h>

int main() {
    int n, count = 0, digit;
    
    printf("Enter a number: ");
    scanf("%d", &n);
    
    while(n > 0) {
        digit = n % 10;
        if(digit == 2 || digit == 3 || digit == 5 || digit == 7) {
            count++;
        }
        n = n / 10;
    }
    
    printf("Number of prime digits: %d\\n", count);
    
    return 0;
}`,

  stepByStep: [
    'Step 1: Include stdio.h library',
    'Step 2: Declare variables n, count, digit',
    'Step 3: Initialize count to 0',
    'Step 4: Input number from user',
    'Step 5: Use while loop while n > 0',
    'Step 6: Extract last digit using n % 10',
    'Step 7: Check if digit is prime (2, 3, 5, or 7)',
    'Step 8: If prime, increment count',
    'Step 9: Remove digit using n / 10',
    'Step 10: Print total prime digit count'
  ],

  dryRun: [
    {
      input: 'n = 2357',
      execution: [
        'n=2357: digit=7, prime, count=1, n=235',
        'n=235: digit=5, prime, count=2, n=23',
        'n=23: digit=3, prime, count=3, n=2',
        'n=2: digit=2, prime, count=4, n=0',
        'n=0: exit loop'
      ],
      output: 'count = 4'
    }
  ],

  output: `Enter a number: 2357
Number of prime digits: 4`
};
