// Problem 39: Abundant Number

export const loopProblem39 = {
  id: 'loop_abundant_number',
  title: 'Problem 39: Abundant Number',
  description: 'Check if a number is abundant (sum of divisors > number)',
  
  cProgram: `#include <stdio.h>

int main() {
    int n, i, sum = 0;
    
    printf("Enter a number: ");
    scanf("%d", &n);
    
    for(i = 1; i < n; i++) {
        if(n % i == 0) {
            sum += i;
        }
    }
    
    if(sum > n) {
        printf("%d is an abundant number\\n", n);
        printf("Sum of divisors: %d\\n", sum);
    } else {
        printf("%d is not an abundant number\\n", n);
    }
    
    return 0;
}`,

  stepByStep: [
    'Step 1: Include stdio.h library',
    'Step 2: Declare variables n, i, sum',
    'Step 3: Initialize sum to 0',
    'Step 4: Input number from user',
    'Step 5: Use for loop from i=1 to i<n',
    'Step 6: Check if n is divisible by i',
    'Step 7: If divisible, add i to sum',
    'Step 8: Compare sum with n',
    'Step 9: If sum > n, it is abundant',
    'Step 10: Print result'
  ],

  dryRun: [
    {
      input: 'n = 12',
      execution: [
        'i=1: 12%1=0, sum=1',
        'i=2: 12%2=0, sum=3',
        'i=3: 12%3=0, sum=6',
        'i=4: 12%4=0, sum=10',
        'i=6: 12%6=0, sum=16',
        'sum(16) > n(12): abundant'
      ],
      output: '12 is abundant (divisors: 1,2,3,4,6, sum=16)'
    }
  ],

  output: `Enter a number: 12
12 is an abundant number
Sum of divisors: 16`
};
