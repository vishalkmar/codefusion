// Problem 28: Perfect Number

export const loopProblem28 = {
  id: 'loop_perfect_number',
  title: 'Problem 28: Perfect Number',
  description: 'Check if a number is perfect (sum of proper divisors)',
  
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
    
    if(sum == n) {
        printf("%d is a perfect number\\n", n);
    } else {
        printf("%d is not a perfect number\\n", n);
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
    'Step 8: Compare sum with original number',
    'Step 9: Print if perfect or not',
    'Step 10: Return 0'
  ],

  dryRun: [
    {
      input: 'n = 28',
      execution: [
        'i=1: 28%1=0, sum=1',
        'i=2: 28%2=0, sum=3',
        'i=4: 28%4=0, sum=7',
        'i=7: 28%7=0, sum=14',
        'i=14: 28%14=0, sum=28',
        '28 == 28: true'
      ],
      output: '28 is a perfect number (1+2+4+7+14=28)'
    }
  ],

  output: `Enter a number: 28
28 is a perfect number`
};
